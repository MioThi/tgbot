/*CMD
  command: _getResult
  help: 
  need_reply: false
  auto_retry_time: 
  folder: api

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

const rpjson = JSON.parse(content)

if (rpjson.msg) {
  if (rpjson.msgCode === 0) {
    User.setProp({
      name: "winloss",
      value: rpjson.data.list[0].state === 1
    })
  } else Bot.sendMessage(rpjson.msg)
}

