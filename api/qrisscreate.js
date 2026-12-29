export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.QRISS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "QRISS_API_KEY belum diset di Vercel" });
  }

  const invoice = String(req.body?.invoice || "").trim();
  const amount = Math.round(Number(req.body?.amount || 0));
  const description = String(req.body?.description || "Order fawzyystore").slice(0, 500);

  if (!invoice || !Number.isInteger(amount) || amount < 1) {
    return res.status(400).json({ error: "invoice atau amount tidak valid" });
  }

  try {
    const resp = await fetch("https://qris.kaskuy.com/api/v1/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": invoice.slice(0, 190),
      },
      body: JSON.stringify({
        invoice,
        amount,
        description,
        expires_in: 900,
      }),
    });

    const json = await resp.json().catch(() => ({}));
    if (!resp.ok || json?.success === false) {
      return res.status(resp.status || 502).json({
        error: json?.error?.message || json?.message || "Gagal membuat QRIS dinamis",
        detail: json,
      });
    }

    const d = json?.data || json;
    return res.status(200).json({
      payment_id: d.payment_id || d.id || null,
      invoice: d.invoice || invoice,
      amount: d.amount ?? amount,
      unique_code: d.unique_code ?? 0,
      total_amount: d.total_amount ?? amount,
      qr_string: d.qr_string || d.qris_payload || null,
      qr_url: d.qr_url || d.qr_image_url || null,
      expires_at: d.expires_at || null,
      status: d.status || "PENDING",
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error", detail: String(err?.message || err) });
  }
}
