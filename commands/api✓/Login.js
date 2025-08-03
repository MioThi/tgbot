/*CMD
  command: Login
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
  phonetype: -1,
  logintype: "mobile",
  language: 0,
  pwd: options.password,
  username: options.username,
  language: 0,
  random: random_key()
}
data.signature = sign(data).toUpperCase()
data.timestamp = Math.floor(Date.now() / 1000)

const uurl = baseUrl + "Login"
HTTP.post({
  url: uurl,
  success: "_Login ",
  error: "onError",
  body: data, // body params
  headers: header
  // cookies: "" // cookies
  // headers: { "content-type": null } // - if you need headers
  // folow_redirects: true, // if you need folow by redirects
})

