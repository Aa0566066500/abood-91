// ===================================================
// DISCORD BOT - استقبال أوامر لالتقاط لقطة الشاشة
// ===================================================

const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMessages] });

const TOKEN = 'YOUR_DISCORD_BOT_TOKEN';

client.on('ready', () => {
    console.log(`✅ بوت ديسكورد جاهز!`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (message.content === '!screenshot') {
        await message.reply('📸 جاري التقاط لقطة الشاشة...');
        // هنا يمكنك استدعاء سكربت Scriptable عبر API
        // أو إرسال طلب إلى خادم وسيط
    }
});

client.login(TOKEN);