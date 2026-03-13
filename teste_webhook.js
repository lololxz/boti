const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

// Configuração do Cliente
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Substitua pelo seu Token real entre as aspas
const TOKEN = 'MTQ4MTc3MjgwNDU5NTY0NjU0Ng.GVfHko.qIecTyA1OeYKsztfNcbM3-GV0X3aD0a2MDrZ5k'; 

client.once('clientReady', () => {
    console.log(`✅ Logado com sucesso como: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '!teste') {
        try {
            // Criando um embed para garantir que a mensagem nunca vá vazia
            const embed = new EmbedBuilder()
                .setTitle('Teste de Vendas')
                .setDescription('O sistema está operando normalmente!')
                .setColor(0x00FF00)
                .setTimestamp();

            await message.channel.send({ embeds: [embed] });
        } catch (error) {
            console.error("Erro ao enviar mensagem:", error.message);
        }
    }
});

// Tratamento de erro para o Token ou Conexão
client.login(TOKEN).catch(err => {
    if (err.code === 'TokenInvalid') {
        console.error("❌ ERRO: O Token fornecido é inválido. Verifique no Discord Developer Portal.");
    } else {
        console.error("❌ Erro ao conectar:", err);
    }
});