export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const { chat_id, text } = req.body || {};
  if (!token || !chat_id || !text) {
    return res.status(400).json({ ok: false, error: "Missing config/payload" });
  }

  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id, text, parse_mode: "Markdown" }),
  });

  const data = await r.json();
  return res.status(r.ok ? 200 : 500).json(data);
}
