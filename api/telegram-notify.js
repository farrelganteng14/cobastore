export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return res.status(500).json({ ok: false, error: "TELEGRAM_BOT_TOKEN durung diset" });
  }

  try {
    const { chat_id, text } = req.body || {};
    const targetChatId = chat_id || process.env.TELEGRAM_CHAT_ID;

    if (!targetChatId || !text) {
      return res.status(400).json({ ok: false, error: "chat_id utawa text kosong" });
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: targetChatId,
        text: String(text),
        parse_mode: "Markdown",
      }),
    });

    const data = await tgRes.json();
    if (!tgRes.ok || !data.ok) {
      return res.status(502).json({ ok: false, telegram: data });
    }

    return res.status(200).json({ ok: true, result: data.result });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || "Server error" });
  }
}
