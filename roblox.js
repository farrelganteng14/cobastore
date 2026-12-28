export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

  const raw = String(req.query?.username || "")
    .trim()
    .replace(/^@+/, "");
  if (!raw || raw.length < 2 || raw.length > 25) {
    return res.status(400).json({ error: "Username tidak valid" });
  }

  try {
    const userResp = await fetch(
      "https://users.roblox.com/v1/usernames/users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "User-Agent": "Mozilla/5.0",
        },
        body: JSON.stringify({
          usernames: [raw],
          excludeBannedUsers: false,
        }),
      },
    );

    if (!userResp.ok) {
      return res
        .status(502)
        .json({ error: "Roblox user API gagal", status: userResp.status });
    }

    const userJson = await userResp.json();
    const user = userJson?.data?.[0];
    if (!user?.id) {
      return res.status(404).json({ error: "Username tidak ditemukan" });
    }

    let avatarUrl = null;
    try {
      const thumbUrl = `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=false`;
      const thumbResp = await fetch(thumbUrl, {
        headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" },
      });
      if (thumbResp.ok) {
        const thumbJson = await thumbResp.json();
        avatarUrl = thumbJson?.data?.[0]?.imageUrl || null;
      }
    } catch (_) {}

    return res.status(200).json({
      id: user.id,
      username: user.requestedUsername || user.name || raw,
      displayName: user.displayName || user.name || raw,
      avatarUrl,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ error: "Server error", detail: String(err?.message || err) });
  }
}
