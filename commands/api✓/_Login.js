/*CMD
  command: _Login
  help: 
  need_reply: false
  auto_retry_time: 
  folder: api✓

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

const rpjson = JSON.parse(content)

if (rpjson.msgCode === 0) {
  User.setProp({
    name: "auth",
    value: rpjson.data.tokenHeader + rpjson.data.token
  })
  Bot.runCommand("GameAcc")
}
if (rpjson.msg) Bot.sendMessage(rpjson.msg)

