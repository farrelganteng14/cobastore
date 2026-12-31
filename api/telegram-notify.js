fetch("/api/telegram-notify", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ chat_id: "1007701636", text: "Tes notif fawzyystore" })
}).then(async r => console.log(r.status, await r.text()));
