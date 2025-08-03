/*CMD
  command: placeBet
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

const logAmt = Math.floor(Math.log10(options.amount))

const expo = options.amount < 1000 ? logAmt : logAmt - 1
const times = 10 ** expo

let data = {
  typeId: 1,
  issuenumber: User.getProp("period"),
  gameType: 2,
  amount: times,
  betCount: Math.floor(_amt / amount),
  selectType: options.BigSmall,
  language: 0,
  random: random_key()
}
data.signature = sign(data).toUpperCase()
data.timestamp = Math.floor(Date.now() / 1000)

const uurl = baseUrl + "GameBetting"
HTTP.post({
  url: uurl,
  success: "_placeBet ",
  error: "onError",
  body: data, // body params
  headers: header
  // cookies: "" // cookies
  // headers: { "content-type": null } // - if you need headers
  // folow_redirects: true, // if you need folow by redirects
})

