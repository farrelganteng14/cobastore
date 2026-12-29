export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.QRISS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "QRISS_API_KEY belum diset di Vercel" });
  }

  const paymentId = String(req.query?.payment_id || "").trim();
  if (!paymentId) {
    return res.status(400).json({ error: "payment_id wajib diisi" });
  }

  try {
    const resp = await fetch(
      `https://qris.kaskuy.com/api/v1/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
        },
      },
    );

    const json = await resp.json().catch(() => ({}));
    if (!resp.ok || json?.success === false) {
      return res.status(resp.status || 502).json({
        error: json?.error?.message || "Gagal cek status QRIS",
        detail: json,
      });
    }

    return res.status(200).json(json?.data || json);
  } catch (err) {
    return res.status(500).json({ error: "Server error", detail: String(err?.message || err) });
  }
}
