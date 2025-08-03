/*CMD
  command: /Login
  help: 
  need_reply: true
  auto_retry_time: 
  folder: user✓

  <<ANSWER
⭐ ဒီပုံစံနဲ့ ပို့ပေးပါ
⭐ phone password
  ANSWER
  keyboard: /Login, /Setting
  aliases: 
  group: 
CMD*/

const acc = message.trim().split(/\s+/)
if (acc.length === 2) {
  User.deleteProp("auth")
  Bot.runCommand("Login", {
    username: acc[0],
    password: acc[1],
  })
} else {
  Bot.sendMessage("❎Invalid login data")
}

