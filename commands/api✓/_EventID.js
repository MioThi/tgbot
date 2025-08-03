/*CMD
  command: _EventID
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
  if (rpjson.msgCode === 0) {
    User.setProp({
      name: "period",
      value: rpjson.data.issueNumber
    })
    Bot.sendMessage(rpjson.data.issueNumber)
    Bot.clearRunAfter({ label: "EventID" })
    Bot.run({ 
      command: "EventID",
       run_after: 60 - new Date().getUTCSeconds() })
  } else Bot.sendMessage(rpjson.msg)
}

