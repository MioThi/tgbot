/*CMD
  command: @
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

const baseUrl = "https://ckygjf6r.com/api/webapi/"

function random_key() {
  return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var s = (Math.random() * 16) | 0,
      n = e === "x" ? s : (s & 3) | 8
    return n.toString(16)
  })
}

// Step 1: Create the `sign` function
function sign(obj) {
  // Create a sorted copy of the object
  const sortedObj = Object.keys(obj)
    .sort()
    .reduce((acc, key) => {
      acc[key] = obj[key]
      return acc
    }, {})

  // Convert the sorted object to a JSON string without spaces or whitespace
  const jsonString = JSON.stringify(sortedObj).replace(/\s+/g, "")

  // Generate and return the MD5 hash
  return CryptoJS.MD5(jsonString).toString()
}

var header = {
  Accept: "application/json, text/plain, */*",
  "Content-Type": "application/json;charset=UTF-8"
}
if (User.getProp("auth")) {
  header.Authorization = User.getProp("auth")
}

