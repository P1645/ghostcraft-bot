const http = require('http');
const mineflayer = require('mineflayer');

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('GhostCraft Bot is online!\n');
}).listen(port, () => console.log(`[WEB] Сервер слушает порт ${port}`));

const config = {
  host: '91.197.6.226',
  port: 20137,
  username: 'GhostGuard',
  version: '1.21.4',
  auth: 'offline'
};

const BOT_PASSWORD = 'BotPassword12345';

function createBot() {
  const bot = mineflayer.createBot(config);

  bot.once('spawn', () => {
    console.log(`[OK] Бот ${config.username} зашёл на сервер!`);
    setTimeout(() => {
      bot.chat(`/register ${BOT_PASSWORD} ${BOT_PASSWORD}`);
      setTimeout(() => {
        bot.chat(`/login ${BOT_PASSWORD}`);
      }, 1500);
    }, 3000);

    const antiAfkInterval = setInterval(() => {
      if (!bot.entity) return;
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
      bot.look(Math.random() * Math.PI * 2, 0, true);
    }, 45000);

    bot.once('end', () => clearInterval(antiAfkInterval));
  });

  bot.on('messagestr', (message) => {
    if (message.trim()) console.log(`[ЧАТ] ${message}`);
  });

  bot.on('end', (reason) => {
    console.log(`[ОТКЛЮЧЁН] Причина: ${reason}. Перезаход через 15 сек...`);
    setTimeout(createBot, 15000);
  });

  bot.on('error', (err) => {
    console.log(`[ОШИБКА] ${err.message}`);
  });
}

createBot();
