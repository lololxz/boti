const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// Substitua pelo seu webhook do DISCORD
const DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/1481777194874310737/ZQS3yKB_Peq--63vo08WjhtEnOsZfzNR5ijHJPP2KutefGOmHOoSPvnxIALNvngANzA_';
app.post('/webhook', async (req, res) => {
    const data = req.body;
    console.log("Recebido do Roblox:", data);

    // O Roblox Cloud Webhook envia o tipo de evento no cabeçalho ou no body
    // Aqui formatamos para o estilo da sua imagem
    const embed = {
        title: "💰 Nova Venda Detectada",
        color: 0x00FF00,
        fields: [
            { 
                name: "Comprador", 
                value: data.EventDetails?.AgentName || "Usuário Desconhecido", 
                inline: true 
            },
            { 
                name: "Valor", 
                value: `${data.EventDetails?.CurrencyAmount || 0} Robux`, 
                inline: true 
            },
            { 
                name: "Produto", 
                value: data.EventDetails?.DetailsName || "Item de Grupo", 
                inline: false 
            }
        ],
        footer: { text: "Valtrix System" },
        timestamp: new Date()
    };

    try {
        await axios.post(DISCORD_WEBHOOK, { embeds: [embed] });
        res.status(200).send('Enviado ao Discord');
    } catch (err) {
        res.status(500).send('Erro ao repassar');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Rodando na porta ${PORT}`));