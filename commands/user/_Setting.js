/*CMD
  command: /Setting
  help: 
  need_reply: false
  auto_retry_time: 
  folder: user

  <<ANSWER
Give me
(stoploss) (stop profit) (bs pattern)

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.runCommand("settingStop")

const sets = message.trim().split(/\s+/)
if (sets.length === 3) {
  User.setProp({
    name: "stopL",
    value: User.getProp("balance") - sets[0]
  })
  User.setProp({
    name: "stopP",
    value: User.getProp("balance") + sets[1]
  })
  User.setProp({
    name: "pattern",
    value: sets[2]
  })
} else {
  Bot.sendMessage("❎Invalid login data")
}

