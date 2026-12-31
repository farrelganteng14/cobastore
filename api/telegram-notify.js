export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const defaultChatId = process.env.TELEGRAM_ADMIN_CHAT_ID || "1007701636";
  const { chat_id, text } = req.body || {};
  const targetChatId = chat_id || defaultChatId;

  if (!token || !targetChatId || !text) {
    return res.status(400).json({ ok: false, error: "Missing config/payload" });
  }

  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: targetChatId, text, parse_mode: "Markdown" }),
  });

  const data = await r.json().catch(() => ({}));
  return res.status(r.ok ? 200 : 500).json(data);
}
