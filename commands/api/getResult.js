/*CMD
  command: getResult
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

let data = {
  issueNumber: [ User.getProp("period")]
  language: 0,
  random: random_key()
}
data.signature = sign(data).toUpperCase()
data.timestamp = Math.floor(Date.now() / 1000)

const uurl = baseUrl + "GetWinTheLotteryResult"
HTTP.post({
  url: uurl,
  success: "_CheckResult ",
  error: "onError",
  body: data, // body params
  headers: header
  // cookies: "" // cookies
  // headers: { "content-type": null } // - if you need headers
  // folow_redirects: true, // if you need folow by redirects
})
