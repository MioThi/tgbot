/*CMD
  command: _GameAcc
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
    const { userId: uid, amount: cash } = rpjson.data
    User.setProp({
      name: "uid",
      value: uid
    })
    User.setProp({
      name: "balance",
      value: cash
    })
    Bot.sendMessage(`⭐Game ID:   ${uid}\n\n💲လက်ကျန်ငွေ:   ${cash}`)
  } else Bot.sendMessage(rpjson.msg)
}

