const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
host: 'SUNUCU_IP',
port: 25565,
username: 'AFKBot',
auth: 'offline',
version: '1.21.8'
})

bot.on('spawn', () => {
console.log('Bot giriş yaptı')

```
setInterval(() => {
    bot.setControlState('jump', true)

    setTimeout(() => {
        bot.setControlState('jump', false)
    }, 500)
}, 30000)
```

})

bot.on('error', (err) => {
console.log('HATA:', err)
})

bot.on('kicked', (reason) => {
console.log('KICK:', reason)
})

bot.on('end', () => {
console.log('Bağlantı koptu')
})
