document.addEventListener("DOMContentLoaded", () => {
  const ADMIN_EMAIL = "fawzybangkit@gmail.com";
  const TELEGRAM_CHAT_ID = "1007701636";
  const GOOGLE_CLIENT_ID = "571088132754-78seinpkcbv05l1ndtgml26e9u4657la.apps.googleusercontent.com";
  const DISCORD_CLIENT_ID = "1572462788977369108";
  const ASSET_BASE = "";

  // Isi kalau ada angka RBX historis di luar Firestore (kalau di Firestore sudah ada semua, biarkan 0)
  const BASE_RBX_OFFSET = 0;

  const COIN_REWARD_RATE = 0.01;
  const COIN_VOUCHERS = [
    { id: "disc-5k", title: "Diskon Rp5.000", cost: 100, discount: 5000 },
    { id: "disc-15k", title: "Diskon Rp15.000", cost: 280, discount: 15000 },
    { id: "disc-30k", title: "Diskon Rp30.000", cost: 520, discount: 30000 },
  ];

  const DEFAULT_FACE_AVATAR =
    "data:image/svg+xml," +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="999" fill="#18181f"/><circle cx="32" cy="24" r="11" fill="#ef4444"/><path d="M12 56c2-11 10-17 20-17s18 6 20 17" fill="#ef4444"/></svg>`);

  const i18nDict = {
    id: {
      nav_robux: "Top Up Robux", nav_products: "Produk", nav_review: "Review", nav_leaderboard: "Leaderboard",
      search_placeholder: "Cari game favoritmu...", btn_login: "Masuk", btn_register: "Daftar",
      stat_rbx_title: "RBX Terjual", stat_rbx_sub: "Akumulasi Robux sukses terkirim",
      stat_orders_title: "Total Pesanan", stat_orders_sub: "Transaksi selesai terverifikasi",
      stat_rating_title: "Rating Toko", stat_reviews_sub_prefix: "Dari", stat_reviews_sub_suffix: "ulasan pembeli",
      live_tx_title: "Transaksi Sukses Terbaru", live_tx_badge: "REAL-TIME VERIFIED",
      tx_empty: "Belum ada transaksi selesai.", tx_just_now: "Selesai",
      faq_kicker: "BANTUAN & INFO", faq_title: "Pertanyaan yang Sering Ditanyakan",
      faq_subtitle: "Info singkat seputar order, pengiriman, dan cara belanja di fawzyystore",
      faq_q1: "fawzyystore itu jualan apa aja?", faq_a1: "Di fawzyystore kamu bisa top up Robux, ambil gamepass, dan item dalam game dengan harga ramah di kantong.",
      faq_q3: "Belanja di fawzyystore aman nggak?", faq_a3: "Aman. Tiap pesanan dicatat sistem, pembayaran lewat jalur resmi, dan kalau ada kendala tinggal kabarin admin fawzyystore.",
      cta_pill: "SIAP TOP UP", cta_title: 'Gas Isi <span class="cta-highlight">Robux &amp; Gamepass</span> Sekarang',
      cta_desc: "Pilih paket favoritmu di fawzyystore atau tanya admin dulu kalau butuh bantuan.",
      cta_btn_primary: '<i class="fa-solid fa-bolt"></i><span>Mulai Top Up</span>',
      cta_btn_secondary: '<i class="fa-regular fa-comment-dots"></i><span>Tanya admin dulu</span>',
      footer_about: "Lapak top up Robux, gamepass, dan item game dengan proses praktis serta pencatatan transaksi transparan.",
      footer_status: "Layanan Online • Siap Proses", footer_nav_title: "Navigasi", footer_faq_link: "FAQ",
      footer_help_title: "Kontak Admin fawzyystore", footer_wa_admin: "WA Admin",
      footer_note: "Simpan bukti bayar saat order biar pengecekan sama admin fawzyystore lebih cepat.",
      footer_copy: "© 2026 fawzyystore. Hak cipta dilindungi.", theme_light_label: "Tema Terang", theme_dark_label: "Tema Gelap",
    },
    en: {
      nav_robux: "Top Up Robux", nav_products: "Products", nav_review: "Review", nav_leaderboard: "Leaderboard",
      search_placeholder: "Search your favorite game...", btn_login: "Login", btn_register: "Register",
      stat_rbx_title: "RBX Sold", stat_rbx_sub: "Total Robux successfully delivered",
      stat_orders_title: "Total Orders", stat_orders_sub: "Verified completed transactions",
      stat_rating_title: "Store Rating", stat_reviews_sub_prefix: "From", stat_reviews_sub_suffix: "buyer reviews",
      live_tx_title: "Latest Completed Transactions", live_tx_badge: "REAL-TIME VERIFIED",
      tx_empty: "No completed transactions yet.", tx_just_now: "Completed",
      faq_kicker: "HELP & INFO", faq_title: "Frequently Asked Questions",
      faq_subtitle: "Quick info about orders, delivery, and shopping at fawzyystore",
      faq_q1: "What does fawzyystore sell?", faq_a1: "Robux top-ups, gamepasses, and in-game items at friendly prices.",
      faq_q3: "Is shopping at fawzyystore safe?", faq_a3: "Yes, every order is recorded and verified.",
      cta_pill: "READY TO TOP UP", cta_title: 'Top Up <span class="cta-highlight">Robux &amp; Gamepass</span> Now',
      cta_desc: "Pick your favorite bundle or ask admin first.",
      cta_btn_primary: '<i class="fa-solid fa-bolt"></i><span>Start Top Up</span>',
      cta_btn_secondary: '<i class="fa-regular fa-comment-dots"></i><span>Ask admin first</span>',
      footer_about: "Robux, gamepass, and in-game item top-up store.",
      footer_status: "Service Online • Ready to Process", footer_nav_title: "Navigation", footer_faq_link: "FAQ",
      footer_help_title: "fawzyystore Admin Contact", footer_wa_admin: "Admin WA",
      footer_note: "Keep your payment receipt for faster verification.",
      footer_copy: "© 2026 fawzyystore. All rights reserved.", theme_light_label: "Light Mode", theme_dark_label: "Dark Mode",
    },
  };

  const FLAG_SVG = {
    id: `<svg viewBox="0 0 2 2" preserveAspectRatio="xMidYMid slice"><rect width="2" height="1" y="0" fill="#dc2626"/><rect width="2" height="1" y="1" fill="#ffffff"/></svg>`,
    en: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="6"/><path d="M30,0 v30 M0,15 h60" stroke="#ffffff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`,
  };

  const GAMES_CATALOG = [
    {
      id: "drag-drive-simulator", name: "Drag Drive Simulator", category: "gift", badge: "POPULER", cover: "poster.jpg",
      desc: "Gamepass & Cash DDS untuk Drag Drive Simulator.", popular: 1, rating: 5.0,
      items: [
        { id: 1, name: "Dragspec Pass", section: "Game Passes", price: 10900, desc: "Akses Drag Bikes", image: "Dragspec.jpg" },
        { id: 2, name: "Advance Paint Pass", section: "Game Passes", price: 5900, desc: "Warna kendaraan bebas", image: "cat.jpg" },
        { id: 3, name: "Luxury Pass", section: "Game Passes", price: 11900, desc: "Akses Sport Bikes", image: "Luxury.jpg" },
        { id: 13, name: "Cash DDS 1 Juta", section: "Cash", price: 900, desc: "Uang dalam game", image: "uang.jpg" },
      ],
    },
    { id: "fish-it", name: "Fish It!", category: "gift", badge: "COMING SOON", comingSoon: true, cover: "wel2.jpg", desc: "Segera hadir.", popular: 2, rating: 5.0, items: [] },
    {
      id: "robux-topup", name: "Top Up Robux", category: "robux", badge: "INSTAN", cover: "robux.jpg",
      desc: "Robux legal via Gamepass / T-Shirt / Username Roblox.", popular: 3, rating: 5.0,
      items: [
        { id: 19, name: "100 Robux", section: "Paket Robux", price: 16000, desc: "Robux legal", image: "robux.jpg", rbxAmount: 100 },
        { id: 20, name: "500 Robux", section: "Paket Robux", price: 77500, desc: "Robux legal", image: "500.jpg", rbxAmount: 500 },
      ],
    },
  ];

  const STATUSES_MERGED = ["MENUNGGU_BAYAR", "PENDING", "DIPROSES", "SIAP DIAMBIL", "SELESAI"];
  const PAYMENT_INFO_MERGED = {
    qris: "Scan QRIS Dinamis.",
    dana: "DANA: 082120455523 a.n. Farrel A.F",
    gopay: "GoPay: 082120455523 a.n. Farrel A.F",
    shopeepay: "ShopeePay: 082120455523 a.n. Farrel A.F",
    seabank: "SeaBank: 901432823323 a.n. Farrel A.F",
    ovo: "OVO: 082120455523 a.n. Farrel A.F",
  };

  let currentLang = localStorage.getItem("fawzyy_lang") || "id";
  let mergedOrders = [];
  let mergedCart = [];
  let mergedCategory = "all";
  let mergedCheckout = null;
  let leaderboardRange = "month";
  let appliedDiscount = 0;
  let appliedVoucherId = "";
  let reviewsData = (() => { try { return JSON.parse(localStorage.getItem("fawzyy_reviews")) || []; } catch (_) { return []; } })();

  const rp = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Math.max(0, n || 0));
  const escM = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const assetUrl = (file) => `${ASSET_BASE}${String(file || "").replace(/^\/+/, "")}`;
  const maskName = (raw) => { const c = String(raw || "Buyer").trim(); return c.length <= 3 ? `${c[0] || "B"}***` : `${c.slice(0, 2)}${"*".repeat(Math.min(4, c.length - 3))}${c.slice(-2)}`; };
  const getTierBadge = (t) => t >= 1000000 ? { label: "Crazy Rich", cls: "tier-rich" } : t >= 250000 ? { label: "Sultan", cls: "tier-sultan" } : { label: "Langganan", cls: "tier-reg" };

  function extractItemRbx(item) {
    const direct = Number(item?.rbxAmount || 0);
    if (direct > 0) return direct;
    const name = String(item?.name || "");
    if (!/\b(robux|rbx)\b/i.test(name)) return 0;
    const m = name.match(/(\d[\d.,]*)/);
    if (!m) return 0;
    const n = Number(m[1].replace(/[.,]/g, ""));
    return Number.isFinite(n) ? n : 0;
  }

  const themeToast = document.getElementById("themeToast");
  let toastTimer;
  function showThemeToast(text) {
    if (!themeToast) return;
    themeToast.textContent = text;
    themeToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => themeToast.classList.remove("show"), 2600);
  }

  function setActivePage(page) {
    const isLb = page === "leaderboard";
    document.getElementById("homePageView").style.display = isLb ? "none" : "block";
    document.getElementById("leaderboardPageView").style.display = isLb ? "block" : "none";
    document.getElementById("navLeaderboardLink")?.classList.toggle("active", isLb);
    document.getElementById("mobileDrawer")?.classList.remove("open");
    if (isLb) renderLeaderboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.querySelectorAll("[data-page-nav]").forEach((el) => el.addEventListener("click", (e) => {
    if (el.dataset.pageNav === "leaderboard") { e.preventDefault(); setActivePage("leaderboard"); }
    else setActivePage("home");
  }));
  document.getElementById("backToStoreFromLbBtn")?.addEventListener("click", () => setActivePage("home"));

  function getCoinMap() { try { return JSON.parse(localStorage.getItem("fawzyy_coin_wallets")) || {}; } catch (_) { return {}; } }
  const getUserCoins = (email) => email ? Number(getCoinMap()[email.toLowerCase()] || 0) : 0;
  async function setUserCoins(email, coins) {
    if (!email) return;
    const k = email.toLowerCase(), safe = Math.max(0, Math.floor(coins));
    const map = getCoinMap(); map[k] = safe; localStorage.setItem("fawzyy_coin_wallets", JSON.stringify(map));
    updateNavbarCoins();
    if (window.db && window.firebaseCollections) {
      try { await window.firebaseCollections.setDoc(window.firebaseCollections.doc(window.db, "user_wallets", k), { email: k, coins: safe, updatedAt: Date.now() }, { merge: true }); } catch (_) {}
    }
  }

  let currentUser = (() => {
    try { const s = JSON.parse(localStorage.getItem("fawzyy_user_session")); return s && Date.now() - s.loginTime < 6 * 3600 * 1000 ? s : null; } catch (_) { return null; }
  })();

  function updateNavbarCoins() {
    const c = currentUser?.email ? getUserCoins(currentUser.email) : 0;
    const p = document.getElementById("navCoinValue"), m = document.getElementById("accountMenuCoins");
    if (p) p.textContent = c.toLocaleString("id-ID");
    if (m) m.textContent = `${c.toLocaleString("id-ID")} FC`;
  }

  async function notifyTelegramOrder(order, eventLabel = "PESANAN BARU") {
    try {
      const itemsText = (order.items || []).map((i) => `• ${i.name} x${i.qty}`).join("\n");
      const text = [`🔔 *${eventLabel} — FAWZY STORE*`, `Order: \`${order.orderNo}\``, `Buyer: ${order.buyer || "-"}`, `Roblox: @${order.roblox || "-"}`, `Total: *${rp(order.total || 0)}*`, `Status: ${order.status || "MENUNGGU_BAYAR"}`, itemsText].filter(Boolean).join("\n");
      await fetch("/api/telegram-notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }) });
    } catch (_) {}
  }

  const accountDropdown = document.getElementById("accountDropdown");
  function renderNavbarAuth() {
    const box = document.getElementById("authNavActions");
    if (!box) return;
    if (currentUser) {
      const init = (currentUser.name || "F").charAt(0).toUpperCase();
      box.innerHTML = `<button type="button" class="account-pill-btn" id="accountMenuTrigger"><span class="account-avatar-dot">${escM(init)}</span><span class="account-pill-name">${escM(currentUser.name)}</span><i class="fa-solid fa-chevron-down" style="font-size:10px"></i></button>`;
      document.getElementById("accountMenuName").textContent = currentUser.name;
      document.getElementById("accountMenuEmail").textContent = currentUser.email || "-";
      document.getElementById("accountMenuAvatar").textContent = init;
      updateNavbarCoins();
      document.getElementById("accountMenuTrigger")?.addEventListener("click", (e) => { e.stopPropagation(); accountDropdown?.classList.toggle("open"); });
    } else {
      box.innerHTML = `<button type="button" class="btn-login" id="navLoginBtn">Masuk</button><button type="button" class="btn-register" id="navRegisterBtn">Daftar</button>`;
      document.getElementById("navLoginBtn")?.addEventListener("click", () => openAuthPage("login"));
      document.getElementById("navRegisterBtn")?.addEventListener("click", () => openAuthPage("register"));
    }
  }
  document.addEventListener("click", () => accountDropdown?.classList.remove("open"));
  accountDropdown?.addEventListener("click", (e) => e.stopPropagation());
  document.getElementById("menuOrdersBtn")?.addEventListener("click", () => { accountDropdown?.classList.remove("open"); renderMyOrdersMerged(); openMergedModal("myOrdersModal"); });
  document.getElementById("menuCoinsBtn")?.addEventListener("click", () => { accountDropdown?.classList.remove("open"); renderCoinsModal(); openMergedModal("coinsModal"); });
  document.getElementById("openCoinsBtn")?.addEventListener("click", () => { renderCoinsModal(); openMergedModal("coinsModal"); });
  document.getElementById("menuAdminBtn")?.addEventListener("click", () => {
    accountDropdown?.classList.remove("open");
    if ((currentUser?.email || "").toLowerCase() !== ADMIN_EMAIL.toLowerCase()) return showThemeToast("Khusus akun admin.");
    renderAdminMerged(); openMergedModal("adminModal");
  });
  document.getElementById("menuLogoutBtn")?.addEventListener("click", () => { localStorage.removeItem("fawzyy_user_session"); currentUser = null; renderNavbarAuth(); });

  const authPage = document.getElementById("authFullscreenPage");
  const openAuthPage = (mode = "login") => {
    authPage?.classList.add("active"); document.body.style.overflow = "hidden";
    document.getElementById("tabLoginBtn")?.classList.toggle("active", mode === "login");
    document.getElementById("tabRegisterBtn")?.classList.toggle("active", mode !== "login");
    document.getElementById("loginPanel")?.classList.toggle("active", mode === "login");
    document.getElementById("registerPanel")?.classList.toggle("active", mode !== "login");
  };
  const closeAuthPage = () => { authPage?.classList.remove("active"); document.body.style.overflow = ""; };
  document.getElementById("tabLoginBtn")?.addEventListener("click", () => openAuthPage("login"));
  document.getElementById("tabRegisterBtn")?.addEventListener("click", () => openAuthPage("register"));
  document.getElementById("authCloseBtn")?.addEventListener("click", closeAuthPage);
  document.getElementById("formLogin")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    currentUser = { name: email.split("@")[0].toUpperCase(), email, avatar: "", loginTime: Date.now() };
    localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
    renderNavbarAuth(); closeAuthPage();
  });

  document.querySelectorAll(".faq-card").forEach((c) => c.querySelector(".faq-trigger")?.addEventListener("click", () => c.classList.toggle("open")));
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = (document.documentElement.getAttribute("data-theme") || "dark") === "dark" ? "light" : "dark";
    const ov = document.getElementById("themeWipeOverlay");
    if (ov) { ov.style.backgroundColor = next === "light" ? "rgba(244,244,246,0.78)" : "rgba(18,18,21,0.82)"; ov.classList.remove("active"); void ov.offsetWidth; ov.classList.add("active"); }
    setTimeout(() => { document.documentElement.setAttribute("data-theme", next); localStorage.setItem("lawzyy_theme", next); }, 250);
    setTimeout(() => ov?.classList.remove("active"), 880);
  });
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("fawzyy_lang", currentLang);
    const d = i18nDict[currentLang];
    document.getElementById("langFlag").innerHTML = FLAG_SVG[currentLang];
    document.getElementById("langLabel").textContent = currentLang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (d[k]) el.innerHTML = d[k]; });
    renderNavbarAuth(); renderStatsAndTx();
  }
  document.getElementById("langToggle")?.addEventListener("click", () => applyLanguage(currentLang === "id" ? "en" : "id"));

  function renderCoinsModal() {
    const box = document.getElementById("coinsModalBody");
    if (!currentUser?.email) return (box.innerHTML = "<p>Login dulu untuk pakai koin FC.</p>");
    const coins = getUserCoins(currentUser.email);
    box.innerHTML = `<div class="merged-order-item" style="display:flex;justify-content:space-between"><strong>Saldo Koin</strong><strong style="color:#facc15">${coins} FC</strong></div>` +
      COIN_VOUCHERS.map((v) => `<div class="merged-order-item" style="display:flex;justify-content:space-between;align-items:center"><div><strong>${escM(v.title)}</strong><div style="font-size:12px;color:var(--text-muted)">${v.cost} FC</div></div><button type="button" class="lang-toggle ${appliedVoucherId === v.id ? "active" : ""}" data-redeem-voucher="${v.id}">${appliedVoucherId === v.id ? "Lepas" : "Tukarkan"}</button></div>`).join("");
  }
  document.getElementById("coinsModalBody")?.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-redeem-voucher]"); if (!btn || !currentUser?.email) return;
    const v = COIN_VOUCHERS.find((x) => x.id === btn.dataset.redeemVoucher); const coins = getUserCoins(currentUser.email);
    if (appliedVoucherId === v.id) { appliedVoucherId = ""; appliedDiscount = 0; await setUserCoins(currentUser.email, coins + v.cost); }
    else { if (coins < v.cost) return showThemeToast("Koin kurang."); appliedVoucherId = v.id; appliedDiscount = v.discount; await setUserCoins(currentUser.email, coins - v.cost); }
    renderCoinsModal(); renderCartMerged();
  });

  function renderLeaderboard() {
    const podiumEl = document.getElementById("leaderboardPodium"), listEl = document.getElementById("leaderboardList"), countEl = document.getElementById("lbBuyerCount");
    const now = Date.now(), dayMs = 86400000;
    const done = mergedOrders.filter((o) => String(o.status || "").toUpperCase() === "SELESAI" && (leaderboardRange === "today" ? now - (o.createdAt || 0) <= dayMs : leaderboardRange === "week" ? now - (o.createdAt || 0) <= 7 * dayMs : leaderboardRange === "month" ? now - (o.createdAt || 0) <= 30 * dayMs : true));
    const map = new Map();
    for (const o of done) {
      const k = String(o.email || o.roblox || o.buyer || "guest").toLowerCase();
      const prev = map.get(k) || { masked: maskName(o.buyer || o.roblox), avatar: o.robloxAvatar || DEFAULT_FACE_AVATAR, totalSpent: 0, orderCount: 0 };
      prev.totalSpent += Number(o.total) || 0; prev.orderCount += 1; map.set(k, prev);
    }
    const ranked = [...map.values()].sort((a, b) => b.totalSpent - a.totalSpent);
    if (countEl) countEl.textContent = `Top ${Math.min(25, ranked.length)} dari ${ranked.length} pembeli`;
    podiumEl.innerHTML = ranked.slice(0, 3).map((u, i) => { const t = getTierBadge(u.totalSpent); return `<div class="lb-podium-card rank-${i + 1}">${i === 0 ? '<div class="lb-crown"><i class="fa-solid fa-crown"></i></div>' : ""}<img src="${escM(u.avatar)}" class="lb-avatar" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';"/><div class="lb-name">${escM(u.masked)}</div><span class="lb-tier ${t.cls}">${t.label}</span><div class="lb-total">${rp(u.totalSpent)}</div><div class="lb-orders">${u.orderCount} pesanan</div><div class="lb-pedestal">${i + 1}</div></div>`; }).join("");
    listEl.innerHTML = ranked.slice(3, 12).map((u, i) => { const t = getTierBadge(u.totalSpent); return `<div class="lb-row"><div class="lb-row-rank">${i + 4}</div><img src="${escM(u.avatar)}" class="lb-row-avatar" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';"/><div class="lb-row-info"><div class="lb-row-name">${escM(u.masked)} <span class="lb-tier ${t.cls}">${t.label}</span></div><div class="lb-row-meta">${u.orderCount} pesanan</div></div><div class="lb-row-total">${rp(u.totalSpent)}</div></div>`; }).join("");
  }
  document.getElementById("lbFilterBar")?.addEventListener("click", (e) => { const b = e.target.closest("[data-lb-range]"); if (!b) return; leaderboardRange = b.dataset.lbRange; document.querySelectorAll("#lbFilterBar [data-lb-range]").forEach((x) => x.classList.toggle("active", x === b)); renderLeaderboard(); });

  function renderStatsAndTx() {
    const d = i18nDict[currentLang];
    const done = mergedOrders.filter((o) => String(o.status || "").toUpperCase() === "SELESAI");
    const totalRbx = BASE_RBX_OFFSET + done.reduce((sum, o) => sum + (Array.isArray(o.items) ? o.items.reduce((s, it) => s + extractItemRbx(it) * (Number(it.qty) || 1), 0) : 0), 0);
    const avg = reviewsData.length ? reviewsData.reduce((s, r) => s + (Number(r.rating) || 5), 0) / reviewsData.length : 0;
    document.getElementById("statRbxValue").textContent = totalRbx.toLocaleString("id-ID");
    document.getElementById("statOrdersValue").textContent = done.length.toLocaleString("id-ID");
    document.getElementById("statRatingValue").textContent = avg.toFixed(1);
    document.getElementById("statReviewsSub").textContent = `${d.stat_reviews_sub_prefix} ${reviewsData.length} ${d.stat_reviews_sub_suffix}`;
    document.getElementById("txGrid").innerHTML = done.length ? done.slice(0, 3).map((o) => { const f = o.items?.[0] || { name: "Pesanan", image: DEFAULT_FACE_AVATAR }; return `<div class="tx-card"><div class="tx-media"><img src="${escM(assetUrl(f.image))}" class="tx-item-img" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';"/><div class="tx-buyer-avatar">${escM(maskName(o.buyer || o.roblox).charAt(0))}</div></div><div class="tx-details"><div class="tx-item-title">${escM(f.name)}</div><div class="tx-meta">${escM(maskName(o.buyer || o.roblox))} • ${d.tx_just_now}</div><div class="tx-price">${rp(o.total || 0)}</div></div></div>`; }).join("") : `<div class="tx-empty-state">${d.tx_empty}</div>`;
    renderLeaderboard();
  }

  function renderGameList() {
    document.getElementById("gameListView").style.display = "block"; document.getElementById("gameDetailView").style.display = "none";
    document.getElementById("allCount").textContent = String(GAMES_CATALOG.length);
    const list = GAMES_CATALOG.filter((g) => mergedCategory === "all" || g.category === mergedCategory);
    document.getElementById("gameGrid").innerHTML = list.map((g) => `<div class="game-card" data-open-game="${g.id}"><div class="game-card-cover"><img src="${escM(assetUrl(g.cover))}"/><span class="game-card-pill">${escM(g.badge)}</span></div><div class="game-card-body"><div class="game-card-title">${escM(g.name)}</div><div class="game-card-sub">${g.comingSoon ? "Segera hadir" : `${g.items.length} item`}</div><div class="game-card-price">${g.comingSoon ? "Coming Soon" : `Mulai ${rp(Math.min(...g.items.map((i) => i.price)))}`}</div></div></div>`).join("");
  }
  document.getElementById("gameGrid")?.addEventListener("click", (e) => {
    const c = e.target.closest("[data-open-game]"); if (!c) return;
    const g = GAMES_CATALOG.find((x) => x.id === c.dataset.openGame); if (!g) return;
    document.getElementById("gameListView").style.display = "none"; document.getElementById("gameDetailView").style.display = "block";
    document.getElementById("detailGameImg").src = assetUrl(g.cover); document.getElementById("detailGameTitle").textContent = g.name; document.getElementById("detailGameDesc").textContent = g.desc;
    document.getElementById("gameItemsContainer").innerHTML = g.comingSoon ? `<div class="tx-empty-state">Coming Soon</div>` : `<div class="game-items-grid">${g.items.map((it) => `<div class="merged-product-card"><img src="${escM(assetUrl(it.image))}" class="merged-product-img"/><strong>${escM(it.name)}</strong><strong style="color:var(--accent-red)">${rp(it.price)}</strong><button type="button" class="auth-submit-btn" data-add-item="${g.id}:${it.id}">+ Keranjang</button></div>`).join("")}</div>`;
  });
  document.getElementById("backToGamesBtn")?.addEventListener("click", renderGameList);
  document.getElementById("gameItemsContainer")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add-item]"); if (!b) return;
    const [gid, iid] = b.dataset.addItem.split(":"); const g = GAMES_CATALOG.find((x) => x.id === gid); const it = g?.items.find((x) => String(x.id) === iid); if (!it) return;
    const f = mergedCart.find((x) => x.id === it.id); if (f) f.qty += 1; else mergedCart.push({ ...it, qty: 1 });
    renderCartMerged(); showThemeToast(`${it.name} masuk keranjang`);
  });

  function renderCartMerged() {
    const sub = mergedCart.reduce((s, i) => s + i.price * i.qty, 0), tot = Math.max(0, sub - appliedDiscount);
    document.getElementById("cartCount").textContent = String(mergedCart.reduce((s, i) => s + i.qty, 0));
    document.getElementById("cartTotal").textContent = rp(tot); document.getElementById("sidebarCartTotal").textContent = rp(tot);
    document.getElementById("checkoutDiscountLabel").textContent = appliedDiscount ? `-${rp(appliedDiscount)}` : "Rp0";
    const h = mergedCart.length ? mergedCart.map((i) => `<div class="merged-order-item merged-cart-row"><strong>${escM(i.name)} x${i.qty}</strong><span>${rp(i.price * i.qty)}</span></div>`).join("") : "<p>Keranjang kosong.</p>";
    document.getElementById("cartItems").innerHTML = h; document.getElementById("sidebarCartList").innerHTML = h;
  }

  function openMergedModal(id) { document.getElementById("mergedModalBackdrop").style.display = "flex"; ["coinsModal", "myOrdersModal", "cartModal", "paymentModal", "checkOrderModal", "adminModal"].forEach((m) => { const el = document.getElementById(m); if (el) el.style.display = m === id ? "block" : "none"; }); }
  const closeMergedModal = () => { document.getElementById("mergedModalBackdrop").style.display = "none"; };
  document.querySelectorAll("[data-close-merged]").forEach((b) => b.addEventListener("click", closeMergedModal));
  document.getElementById("openCartBtn")?.addEventListener("click", () => openMergedModal("cartModal"));
  document.getElementById("openCheckOrderBtn")?.addEventListener("click", () => openMergedModal("checkOrderModal"));

  async function handleCheckout() {
    if (!currentUser) { closeMergedModal(); return openAuthPage("login"); }
    if (!mergedCart.length) return showThemeToast("Keranjang kosong.");
    const roblox = (document.getElementById("robloxUsername")?.value || document.getElementById("sidebarRobloxInput")?.value || "Guest").trim();
    const total = Math.max(0, mergedCart.reduce((s, i) => s + i.price * i.qty, 0) - appliedDiscount);
    mergedCheckout = { orderNo: `FS${Date.now().toString().slice(-8)}`, buyer: currentUser.name, email: currentUser.email, roblox, robloxAvatar: currentUser.avatar || DEFAULT_FACE_AVATAR, items: mergedCart.map(({ name, qty, price, image, rbxAmount }) => ({ name, qty, price, image, rbxAmount: rbxAmount || 0 })), total, createdAt: Date.now(), status: "MENUNGGU_BAYAR" };
    if (window.db && window.firebaseCollections) { const ref = await window.firebaseCollections.addDoc(window.firebaseCollections.collection(window.db, "orders"), mergedCheckout); mergedCheckout.firestoreId = ref.id; }
    await notifyTelegramOrder(mergedCheckout, "PESANAN MASUK");
    document.getElementById("modalOrderNo").textContent = mergedCheckout.orderNo; document.getElementById("modalTotalPay").textContent = `Total: ${rp(total)}`;
    document.getElementById("paymentInfoBox").innerHTML = `<div>${escM(PAYMENT_INFO_MERGED.qris)}</div><img src="qriss2.jpg" class="merged-qris-img"/>`;
    openMergedModal("paymentModal");
  }
  document.getElementById("sidebarCheckoutBtn")?.addEventListener("click", handleCheckout);
  document.getElementById("modalCheckoutBtn")?.addEventListener("click", handleCheckout);

  document.getElementById("submitProofBtn")?.addEventListener("click", async () => {
    if (!mergedCheckout) return;
    if (window.db && window.firebaseCollections && mergedCheckout.firestoreId) await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", mergedCheckout.firestoreId), { status: "PENDING" });
    await notifyTelegramOrder({ ...mergedCheckout, status: "PENDING" }, "KONFIRMASI BAYAR");
    mergedCart = []; appliedDiscount = 0; appliedVoucherId = ""; renderCartMerged(); closeMergedModal(); showThemeToast("Konfirmasi terkirim!");
  });

  function renderMyOrdersMerged() {
    const box = document.getElementById("myOrdersList"); if (!box || !currentUser?.email) return;
    const mine = mergedOrders.filter((o) => (o.email || "").toLowerCase() === currentUser.email.toLowerCase());
    box.innerHTML = mine.length ? mine.map((o) => `<div class="merged-order-item"><strong>${escM(o.orderNo)}</strong> — ${escM(o.status)} • ${rp(o.total || 0)}</div>`).join("") : "<p>Belum ada pesanan.</p>";
  }
  function renderAdminMerged() {
    const box = document.getElementById("adminOrderList"); if (!box) return;
    box.innerHTML = mergedOrders.map((o) => `<div class="merged-order-item"><strong>${escM(o.orderNo)}</strong> — <span style="color:#4ade80">${escM(o.status)}</span> (${rp(o.total || 0)})<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${STATUSES_MERGED.map((st) => `<button type="button" class="lang-toggle" data-adm-id="${escM(o.id)}" data-adm-st="${st}">${st}</button>`).join("")}</div></div>`).join("");
  }
  document.getElementById("adminOrderList")?.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-adm-id]"); if (!b || !window.db) return;
    const id = b.dataset.admId, status = b.dataset.admSt, order = mergedOrders.find((o) => o.id === id);
    await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", id), { status });
    if (status === "SELESAI" && order?.email && !order.coinRewarded) {
      const reward = Math.max(10, Math.round((Number(order.total) || 0) * COIN_REWARD_RATE));
      await setUserCoins(order.email, getUserCoins(order.email) + reward);
      await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", id), { coinRewarded: true });
      showThemeToast(`Order SELESAI! +${reward} FC`);
    }
  });

  function initFirestoreListeners() {
    if (!window.db || !window.firebaseCollections) return;
    window.firebaseCollections.onSnapshot(window.firebaseCollections.collection(window.db, "orders"), (snap) => {
      mergedOrders = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      renderMyOrdersMerged(); renderAdminMerged(); renderStatsAndTx();
    });
  }
  window.addEventListener("firebase-ready", initFirestoreListeners);
  initFirestoreListeners(); applyLanguage(currentLang); renderGameList(); renderCartMerged(); renderStatsAndTx();
});
