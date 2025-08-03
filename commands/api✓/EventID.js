/*CMD
  command: EventID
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

let data = {
  typeId:1,
  language: 0,
  random: random_key()
}
data.signature = sign(data).toUpperCase()
data.timestamp = Math.floor(Date.now() / 1000)

const uurl = baseUrl + "GetGameIssue"
HTTP.post({
  url: uurl,
  success: "_EventID",
  error: "onError",
  body: data, // body params
  headers: header
  // cookies: "" // cookies
  // headers: { "content-type": null } // - if you need headers
  // folow_redirects: true, // if you need folow by redirects
})
