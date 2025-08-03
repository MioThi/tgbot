/*CMD
  command: _placeBet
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

if (rpjson.msg) {
  if (rpjson.code === 0) {
    //Logic Here
    Bot.sendMessage(`{User.getProp('period')}: Betting Succeed`)
  }
  Bot.sendMessage(rpjson.msg)
}

