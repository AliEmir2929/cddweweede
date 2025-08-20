const Discord = require('discord.js');
const fyrix = require('./ayarlar.json');
const bot = new Discord.Client()
const fyrix2 = new Discord.ShardingManager('./fyrix.js', {
    totalShards: 1,
    token: fyrix.token
});

fyrix2.spawn(); 

fyrix2.on('launch', shard => {
  console.log(`**${shard.id}** ID'li shard başlatıldı.`)
});

setTimeout(() => {
    fyrix2.broadcastEval("process.exit()");
}, 21600000);