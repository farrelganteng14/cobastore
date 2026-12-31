document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "6282120455523";
  const ADMIN_EMAIL = "fawzybangkit@gmail.com";
  const TELEGRAM_ADMIN_CHAT_ID = "1007701636";
  const GOOGLE_CLIENT_ID =
    "571088132754-78seinpkcbv05l1ndtgml26e9u4657la.apps.googleusercontent.com";
  const DISCORD_CLIENT_ID = "1572462788977369108";
  const ASSET_BASE = "";

  const DEFAULT_FACE_AVATAR =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="999" fill="#23242b"/><circle cx="32" cy="24" r="11" fill="#71717a"/><path d="M12 56c2-11 10-17 20-17s18 6 20 17" fill="#71717a"/></svg>`,
    );

  const i18nDict = {
    id: {
      nav_robux: "Top Up Robux",
      nav_products: "Produk",
      nav_review: "Review",
      nav_leaderboard: '<i class="fa-solid fa-trophy"></i> Leaderboard',
      search_placeholder: "Cari game favoritmu...",
      btn_login: "Masuk",
      btn_register: "Daftar",
      stat_rbx_title: "RBX Terjual",
      stat_rbx_sub: "Akumulasi Robux sukses terkirim",
      stat_orders_title: "Total Pesanan",
      stat_orders_sub: "Transaksi selesai terverifikasi",
      stat_rating_title: "Rating Toko",
      stat_reviews_sub_prefix: "Dari",
      stat_reviews_sub_suffix: "ulasan pembeli",
      live_tx_title: "Transaksi Sukses Terbaru",
      live_tx_badge: "REAL-TIME VERIFIED",
      tx_empty: "Belum ada transaksi selesai. Data akan muncul otomatis setelah pesanan terverifikasi.",
      tx_just_now: "Selesai",
      faq_kicker: "BANTUAN & INFO",
      faq_title: "Pertanyaan yang Sering Ditanyakan",
      faq_subtitle: "Info singkat seputar order, pengiriman, dan cara belanja di fawzyystore",
      faq_q1: "fawzyystore itu jualan apa aja?",
      faq_a1: "Di fawzyystore kamu bisa top up Robux, ambil gamepass, dan item dalam game dengan harga ramah di kantong.",
      faq_q2: "Perlu bikin akun dulu nggak sebelum order?",
      faq_a2: "Bisa login cepat pakai akun yang kamu punya biar riwayat transaksi, status pesanan, dan promo di fawzyystore gampang dicek kapan aja.",
      faq_q3: "Belanja di fawzyystore aman nggak?",
      faq_a3: "Aman. Tiap pesanan dicatat sistem, pembayaran lewat jalur resmi, dan kalau ada kendala di tengah jalan tinggal kabarin admin fawzyystore.",
      faq_q4: "Proses kirimnya berapa lama?",
      faq_a4: "Tergantung jenis paketnya. Paket instan/gamepass diproses cepat setelah pembayaran masuk, sedangkan sistem pending/pre-order ngikutin estimasi di kartu produk fawzyystore.",
      faq_q5: "Minimal beli Robux di fawzyystore berapa?",
      faq_a5: "Fleksibel kok, mulai dari nominal kecil buat ngepasin kebutuhan sampai paket besar sesuai stok yang lagi ready di fawzyystore.",
      faq_q6: "Bayarnya bisa pakai metode apa aja?",
      faq_a6: "Support QRIS, e-wallet populer, transfer bank, sampai metode bayar praktis lain yang aktif di checkout fawzyystore.",
      faq_q7: "Kalau pesanan nyangkut atau salah input gimana?",
      faq_a7: "Langsung hubungi admin fawzyystore bawa bukti bayarnya, nanti dibantu cek dan arahin solusinya sampai beres.",
      cta_pill: "SIAP TOP UP",
      cta_title: 'Gas Isi <span class="cta-highlight">Robux &amp; Gamepass</span> Sekarang',
      cta_desc: "Pilih paket favoritmu di fawzyystore atau tanya admin dulu kalau butuh bantuan.",
      cta_btn_primary: '<i class="fa-solid fa-bolt"></i><span>Mulai Top Up</span>',
      cta_btn_secondary: '<i class="fa-regular fa-comment-dots"></i><span>Tanya admin dulu</span>',
      footer_about: "Lapak top up Robux, gamepass, dan item game dengan proses praktis serta pencatatan transaksi transparan.",
      footer_status: "Layanan Online • Siap Proses",
      footer_nav_title: "Navigasi",
      footer_faq_link: "FAQ",
      footer_help_title: "Kontak Admin fawzyystore",
      footer_wa_admin: "WA Admin",
      footer_help_center: "Pusat Pertanyaan (FAQ)",
      footer_note: "Simpan bukti bayar saat order biar pengecekan sama admin fawzyystore lebih cepat.",
      footer_copy: "© 2026 fawzyystore. Hak cipta dilindungi.",
      theme_light_label: "Tema Terang",
      theme_dark_label: "Tema Gelap",
    },
    en: {
      nav_robux: "Top Up Robux",
      nav_products: "Products",
      nav_review: "Review",
      nav_leaderboard: '<i class="fa-solid fa-trophy"></i> Leaderboard',
      search_placeholder: "Search your favorite game...",
      btn_login: "Login",
      btn_register: "Register",
      stat_rbx_title: "RBX Sold",
      stat_rbx_sub: "Total Robux successfully delivered",
      stat_orders_title: "Total Orders",
      stat_orders_sub: "Verified completed transactions",
      stat_rating_title: "Store Rating",
      stat_reviews_sub_prefix: "From",
      stat_reviews_sub_suffix: "buyer reviews",
      live_tx_title: "Latest Completed Transactions",
      live_tx_badge: "REAL-TIME VERIFIED",
      tx_empty: "No completed transactions yet. Data will appear automatically once orders are verified.",
      tx_just_now: "Completed",
      faq_kicker: "HELP & INFO",
      faq_title: "Frequently Asked Questions",
      faq_subtitle: "Quick info about orders, delivery, and shopping at fawzyystore",
      faq_q1: "What does fawzyystore sell?",
      faq_a1: "At fawzyystore you can top up Robux, grab gamepasses, and get in-game items at wallet-friendly prices.",
      faq_q2: "Do I need an account before ordering?",
      faq_a2: "You can log in quickly using your account so your transaction history, order status, and promos at fawzyystore are easy to check anytime.",
      faq_q3: "Is shopping at fawzyystore safe?",
      faq_a3: "Safe. Every order is logged by the system, payments go through official channels, and if any issue comes up just reach out to fawzyystore admin.",
      faq_q4: "How long does delivery take?",
      faq_a4: "Depends on the package type. Instant/gamepass packages are processed right after payment, while pending/pre-order follows the estimate on the fawzyystore product card.",
      faq_q5: "What is the minimum Robux purchase?",
      faq_a5: "Super flexible—from small amounts to top off your balance up to large bundles depending on ready stock at fawzyystore.",
      faq_q6: "What payment methods are supported?",
      faq_a6: "Supports QRIS, popular e-wallets, bank transfers, and other convenient payment methods active at fawzyystore checkout.",
      faq_q7: "What if my order gets stuck or I made a typo?",
      faq_a7: "Contact fawzyystore admin right away with your payment receipt, and we will help check and resolve it for you.",
      cta_pill: "READY TO TOP UP",
      cta_title: 'Top Up <span class="cta-highlight">Robux &amp; Gamepass</span> Now',
      cta_desc: "Pick your favorite bundle at fawzyystore or ask admin first if you need help.",
      cta_btn_primary: '<i class="fa-solid fa-bolt"></i><span>Start Top Up</span>',
      cta_btn_secondary: '<i class="fa-regular fa-comment-dots"></i><span>Ask admin first</span>',
      footer_about: "Robux, gamepass, and in-game item top-up store with practical processing and transparent transaction records.",
      footer_status: "Service Online • Ready to Process",
      footer_nav_title: "Navigation",
      footer_faq_link: "FAQ",
      footer_help_title: "fawzyystore Admin Contact",
      footer_wa_admin: "Admin WA",
      footer_help_center: "Help Center (FAQ)",
      footer_note: "Keep your payment receipt when ordering so fawzyystore admin can verify it faster.",
      footer_copy: "© 2026 fawzyystore. All rights reserved.",
      theme_light_label: "Light Mode",
      theme_dark_label: "Dark Mode",
    },
  };

  const FLAG_SVG = {
    id: `<svg viewBox="0 0 2 2" preserveAspectRatio="xMidYMid slice"><rect width="2" height="1" y="0" fill="#dc2626"/><rect width="2" height="1" y="1" fill="#ffffff"/></svg>`,
    en: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="6"/><path d="M30,0 v30 M0,15 h60" stroke="#ffffff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`,
  };

  const GAMES_CATALOG = [
    {
      id: "drag-drive-simulator",
      name: "Drag Drive Simulator",
      category: "gift",
      badge: "POPULER",
      cover: "poster.jpg",
      desc: "Gamepass & Cash DDS untuk Drag Drive Simulator (bukan private server).",
      popular: 1,
      rating: 5.0,
      items: [
        { id: 1, name: "Dragspec Pass", section: "Game Passes", price: 10900, desc: "Akses Drag Bikes", image: "Dragspec.jpg" },
        { id: 2, name: "Advance Paint Pass", section: "Game Passes", price: 5900, desc: "Warna kendaraan lebih bebas", image: "cat.jpg" },
        { id: 3, name: "Luxury Pass", section: "Game Passes", price: 11900, desc: "Akses Sport Bikes", image: "Luxury.jpg" },
        { id: 4, name: "BackFire Pro", section: "Game Passes", price: 5900, desc: "Letupan Api Knalpot", image: "back.jpg" },
        { id: 5, name: "Exclusive Rims", section: "Game Passes", price: 7900, desc: "Velg eksklusif", image: "velg.jpg" },
        { id: 6, name: "Custom Plate Pass", section: "Game Passes", price: 7900, desc: "Kustom plat kendaraan", image: "plat.jpg" },
        { id: 7, name: "Boombox Radio", section: "Game Passes", price: 2900, desc: "Putar musik favorit", image: "boombox.jpg" },
        { id: 8, name: "Premium Accessories", section: "Game Passes", price: 5900, desc: "Aksesori premium", image: "premium.jpg" },
        { id: 9, name: "Suspension Pro", section: "Game Passes", price: 2900, desc: "Fitur tuning kendaraan", image: "suspensi.jpg" },
        { id: 10, name: "Police Pass", section: "Game Passes", price: 14900, desc: "Roleplay sebagai polisi", image: "polisi.jpg" },
        { id: 11, name: "Slot Limit Unlocker", section: "Game Passes", price: 8900, desc: "Tambahan slot kendaraan", image: "slot.jpg" },
        { id: 12, name: "2x Paycheck", section: "Game Passes", price: 49900, desc: "Bonus paycheck pekerjaan", image: "2x.jpg" },
        { id: 13, name: "Cash DDS 1 Juta", section: "Cash", price: 900, desc: "Uang dalam game", image: "uang.jpg" },
        { id: 14, name: "Cash DDS 5 Juta", section: "Cash", price: 1800, desc: "Uang dalam game", image: "uang.jpg" },
        { id: 15, name: "Cash DDS 10 Juta", section: "Cash", price: 3500, desc: "Uang dalam game", image: "uang.jpg" },
        { id: 16, name: "Cash DDS 50 Juta", section: "Cash", price: 5900, desc: "Uang dalam game", image: "uang.jpg" },
        { id: 17, name: "Cash DDS 100 Juta", section: "Cash", price: 9900, desc: "Uang dalam game", image: "uang.jpg" },
        { id: 18, name: "Cash DDS 500 Juta", section: "Cash", price: 39900, desc: "Uang dalam game", image: "uang.jpg" },
      ],
    },
    {
      id: "fish-it",
      name: "Fish It!",
      category: "gift",
      badge: "COMING SOON",
      comingSoon: true,
      cover: "wel2.jpg",
      desc: "Segera hadir! Daftar item & paket Fish It! sedang disiapkan.",
      popular: 2,
      rating: null,
      items: [],
    },
    {
      id: "robux-topup",
      name: "Top Up Robux",
      category: "robux",
      badge: "INSTAN",
      cover: "robux.jpg",
      desc: "Robux legal via Gamepass / T-Shirt / Username Roblox.",
      popular: 3,
      rating: 5.0,
      items: [
        { id: 19, name: "100 Robux", section: "Paket Robux", price: 16000, desc: "Robux legal via Gamepass / T-Shirt", image: "robux.jpg", rbxAmount: 100 },
        { id: 20, name: "500 Robux", section: "Paket Robux", price: 77500, desc: "Robux legal via Username Roblox", image: "500.jpg", rbxAmount: 500 },
      ],
    },
  ];

  const RANK_TIERS = [
    { name: "Pemula", minSpend: 0, discount: 0, badge: "Bronze" },
    { name: "Langganan", minSpend: 100000, discount: 2, badge: "Silver" },
    { name: "Juragan", minSpend: 500000, discount: 5, badge: "Gold" },
    { name: "Sultan", minSpend: 1500000, discount: 8, badge: "VIP" },
  ];

  const STATUSES_MERGED = ["MENUNGGU_KONFIRMASI", "PENDING", "DIPROSES", "SIAP DIAMBIL", "SELESAI"];
  const PAYMENT_INFO_MERGED = {
    qris: "Scan QRIS Dinamis. Setelah bayar, klik 'Saya Sudah Bayar' agar masuk ke panel admin untuk dikonfirmasi.",
    dana: "DANA: 082120455523 a.n. Farrel A.F",
    gopay: "GoPay: 082120455523 a.n. Farrel A.F",
    shopeepay: "ShopeePay: 082120455523 a.n. Farrel A.F",
    seabank: "SeaBank: 901432823323 a.n. Farrel A.F",
    ovo: "OVO: 082120455523 a.n. Farrel A.F",
  };

  const SESSION_DURATION_MS = 6 * 60 * 60 * 1000;
  const PENDING_USERS_KEY = "fawzyy_pending_users_v1";
  const USER_META_KEY = "fawzyy_user_meta_v1";

  let currentLang = localStorage.getItem("fawzyy_lang") || "id";
  let mergedOrders = [];
  let mergedCart = [];
  let mergedCategory = "all";
  let selectedGameId = null;
  let mergedCheckout = null;
  let dynamicQrisData = null;
  let qrisPollTimer = null;
  let qrisCountdownTimer = null;
  let qrisOrderSaved = false;
  let verifiedRoblox = null;
  let robloxLookupTimer = null;
  let robloxLookupSeq = 0;
  const robloxCache = new Map();
  const processedPendingEmails = new Set();

  let reviewsData = (() => {
    try {
      return JSON.parse(localStorage.getItem("fawzyy_reviews")) || [];
    } catch (_) {
      return [];
    }
  })();

  const rp = (n) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
  const escM = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const assetUrl = (file) => `${ASSET_BASE}${String(file || "").replace(/^\/+/, "")}`;

  const themeToast = document.getElementById("themeToast");
  let toastTimer;
  function showThemeToast(text) {
    if (!themeToast) return;
    themeToast.textContent = text;
    themeToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => themeToast.classList.remove("show"), 2800);
  }

  function stopQrisWatchers() {
    if (qrisPollTimer) { clearInterval(qrisPollTimer); qrisPollTimer = null; }
    if (qrisCountdownTimer) { clearInterval(qrisCountdownTimer); qrisCountdownTimer = null; }
  }

  function formatRemainingMs(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function getRegisteredUsers() {
    try { return JSON.parse(localStorage.getItem("fawzyy_registered_users")) || []; } catch (_) { return []; }
  }
  function getPendingUsers() {
    try { return JSON.parse(localStorage.getItem(PENDING_USERS_KEY)) || []; } catch (_) { return []; }
  }
  function savePendingUsers(list) {
    localStorage.setItem(PENDING_USERS_KEY, JSON.stringify(list));
  }
  function getUserMetaMap() {
    try { return JSON.parse(localStorage.getItem(USER_META_KEY)) || {}; } catch (_) { return {}; }
  }
  function saveUserMetaMap(map) {
    localStorage.setItem(USER_META_KEY, JSON.stringify(map));
  }
  function getCurrentUserMeta() {
    if (!currentUser?.email) return { wa: "", publicName: true, coins: 0, coinLogs: [], devices: [] };
    const map = getUserMetaMap();
    const key = currentUser.email.toLowerCase();
    return map[key] || { wa: "", publicName: true, coins: 0, coinLogs: [], devices: [] };
  }
  function recordCurrentDevice() {
    if (!currentUser?.email) return;
    const map = getUserMetaMap();
    const key = currentUser.email.toLowerCase();
    const meta = map[key] || { wa: "", publicName: true, coins: 0, coinLogs: [], devices: [] };
    const label = `${navigator.platform || "Device"} • ${navigator.userAgent.includes("Chrome") ? "Chrome" : "Browser"}`;
    const existing = meta.devices.find((d) => d.label === label);
    if (existing) existing.lastSeen = Date.now();
    else meta.devices.unshift({ id: `${Date.now()}`, label, lastSeen: Date.now() });
    meta.devices = meta.devices.slice(0, 6);
    map[key] = meta;
    saveUserMetaMap(map);
  }

  function checkUserSession() {
    const raw = localStorage.getItem("fawzyy_user_session");
    if (!raw) return null;
    try {
      const s = JSON.parse(raw);
      if (Date.now() - s.loginTime > SESSION_DURATION_MS) {
        localStorage.removeItem("fawzyy_user_session");
        return null;
      }
      return s;
    } catch (_) { return null; }
  }

  let currentUser = checkUserSession();
  let pendingUsersMerged = getPendingUsers();

  async function notifyTelegram(text) {
    try {
      await fetch("/api/telegram-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_ADMIN_CHAT_ID, text }),
      });
    } catch (_) {}
  }

  function fileToBase64(file) {
    return new Promise((resolve) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  // AUTH PAGE
  const authFullscreenPage = document.getElementById("authFullscreenPage");
  function openAuthPage(mode = "login") {
    if (!authFullscreenPage) return;
    authFullscreenPage.classList.add("active");
    document.body.style.overflow = "hidden";
    switchAuthTab(mode);
  }
  function closeAuthPage() {
    if (!authFullscreenPage) return;
    authFullscreenPage.classList.remove("active");
    document.body.style.overflow = "";
  }
  function switchAuthTab(mode) {
    const isLogin = mode === "login";
    document.getElementById("tabLoginBtn")?.classList.toggle("active", isLogin);
    document.getElementById("tabRegisterBtn")?.classList.toggle("active", !isLogin);
    document.getElementById("loginPanel")?.classList.toggle("active", isLogin);
    document.getElementById("registerPanel")?.classList.toggle("active", !isLogin);
  }
  document.getElementById("tabLoginBtn")?.addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("tabRegisterBtn")?.addEventListener("click", () => switchAuthTab("register"));
  document.getElementById("authCloseBtn")?.addEventListener("click", closeAuthPage);

  document.querySelectorAll(".toggle-pwd").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      const icon = btn.querySelector("i");
      if (!input || !icon) return;
      input.type = input.type === "password" ? "text" : "password";
      icon.className = input.type === "password" ? "fa-regular fa-eye" : "fa-regular fa-eye-slash";
    });
  });

  function closeAccountDropdowns() {
    document.querySelectorAll(".account-dropdown-panel.open").forEach((p) => p.classList.remove("open"));
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".account-menu-wrap")) closeAccountDropdowns();
  });

  function getUserRankInfo() {
    const doneOrders = getCompletedOrders();
    const mine = currentUser?.email
      ? doneOrders.filter((o) => (o.email || "").toLowerCase() === currentUser.email.toLowerCase())
      : [];
    const totalSpend = mine.reduce((s, o) => s + (Number(o.total) || 0), 0);
    let current = RANK_TIERS[0];
    let next = RANK_TIERS[1] || null;
    for (let i = 0; i < RANK_TIERS.length; i++) {
      if (totalSpend >= RANK_TIERS[i].minSpend) {
        current = RANK_TIERS[i];
        next = RANK_TIERS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.max(0, Math.round(((totalSpend - current.minSpend) / (next.minSpend - current.minSpend)) * 100)))
      : 100;
    return { doneCount: mine.length, totalSpend, current, next, pct };
  }

  function renderAccountModal(tab = "profile") {
    if (!currentUser) return;
    const meta = getCurrentUserMeta();
    const rank = getUserRankInfo();
    const initial = (currentUser.name || "F").charAt(0).toUpperCase();

    document.querySelectorAll("#accountTabs [data-acc-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.accTab === tab);
    });
    document.getElementById("accTabProfile").style.display = tab === "profile" ? "block" : "none";
    document.getElementById("accTabSettings").style.display = tab === "settings" ? "block" : "none";
    document.getElementById("accTabDevices").style.display = tab === "devices" ? "block" : "none";
    document.getElementById("accTabCoins").style.display = tab === "coins" ? "block" : "none";

    document.getElementById("accAvatarBadge").textContent = initial;
    document.getElementById("accDisplayName").textContent = currentUser.name;
    document.getElementById("accRankBadge").textContent = `${rank.current.name} • ${rank.current.badge}`;
    document.getElementById("accEmailText").textContent = currentUser.email;
    document.getElementById("accTotalSpend").textContent = rp(rank.totalSpend);
    document.getElementById("accDoneOrders").textContent = String(rank.doneCount);
    document.getElementById("accRankProgressText").textContent = rank.next
      ? `Menuju ${rank.next.name} (${rp(rank.next.minSpend)})`
      : "Rank tertinggi tercapai";
    document.getElementById("accRankPct").textContent = `${rank.pct}%`;
    document.getElementById("accRankBar").style.width = `${rank.pct}%`;

    const achievements = [
      { label: "Order Pertama", ok: rank.doneCount >= 1 },
      { label: "5 Order Selesai", ok: rank.doneCount >= 5 },
      { label: "Member Aktif", ok: rank.totalSpend >= 100000 },
      { label: "Reviewer", ok: reviewsData.some((r) => (r.name || "").toLowerCase() === (currentUser.name || "").toLowerCase()) },
    ];
    document.getElementById("accAchievements").innerHTML = achievements
      .map(
        (a) =>
          `<div class="achievement-chip ${a.ok ? "unlocked" : ""}"><strong>${a.ok ? "✅" : "🔒"} ${escM(a.label)}</strong></div>`,
      )
      .join("");

    document.getElementById("accEditName").value = currentUser.name || "";
    document.getElementById("accEditWa").value = meta.wa || "";
    document.getElementById("accPublicNameToggle").checked = meta.publicName !== false;

    const devices = meta.devices || [];
    document.getElementById("accDevicesList").innerHTML = devices.length
      ? devices
          .map(
            (d) =>
              `<div class="device-row"><div><strong>${escM(d.label)}</strong><div style="font-size:11px;color:var(--text-muted)">Aktif: ${new Date(d.lastSeen).toLocaleString("id-ID")}</div></div><span class="live-badge">SESI</span></div>`,
          )
          .join("")
      : `<div class="device-row"><span>Sesi browser saat ini</span></div>`;

    document.getElementById("accCoinBalance").textContent = `${Number(meta.coins || 0).toLocaleString("id-ID")} Koin`;
    const logs = meta.coinLogs || [];
    document.getElementById("accCoinHistory").innerHTML = logs.length
      ? logs
          .map(
            (l) =>
              `<div class="merged-order-item"><strong>${escM(l.title)}</strong><div style="font-size:11px;color:var(--text-muted)">${new Date(l.time).toLocaleString("id-ID")}</div></div>`,
          )
          .join("")
      : `<div class="merged-order-item" style="color:var(--text-muted)">Belum ada riwayat koin.</div>`;
  }

  function renderMembershipModal() {
    const rank = getUserRankInfo();
    const box = document.getElementById("membershipTierList");
    if (!box) return;
    box.innerHTML = RANK_TIERS.map((t) => {
      const unlocked = rank.totalSpend >= t.minSpend;
      return `
        <div class="merged-order-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <strong>${escM(t.name)}</strong> <span class="live-badge">${escM(t.badge)}</span>
            <div style="font-size:12px;color:var(--text-muted)">Minimal belanja: ${rp(t.minSpend)} • Estimasi benefit: ${t.discount}%</div>
          </div>
          <span style="font-size:12px;font-weight:700;color:${unlocked ? "#4ade80" : "var(--text-dim)"}">${unlocked ? "AKTIF" : "TERKUNCI"}</span>
        </div>`;
    }).join("");
  }

  function bindAuthActionListeners() {
    document.querySelectorAll("#navLoginBtn, #drawerLoginBtn").forEach((b) => {
      b.onclick = () => openAuthPage("login");
    });
    document.querySelectorAll("#navRegisterBtn, #drawerRegisterBtn").forEach((b) => {
      b.onclick = () => openAuthPage("register");
    });
    document.querySelectorAll('[data-auth-trigger]').forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const panel = b.closest(".account-menu-wrap")?.querySelector(".account-dropdown-panel");
        const isOpen = panel?.classList.contains("open");
        closeAccountDropdowns();
        if (panel && !isOpen) panel.classList.add("open");
      };
    });
    document.querySelectorAll('[data-auth-action="account"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        renderAccountModal("profile");
        openMergedModal("accountModal");
      };
    });
    document.querySelectorAll('[data-auth-action="settings"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        renderAccountModal("settings");
        openMergedModal("accountModal");
      };
    });
    document.querySelectorAll('[data-auth-action="coins"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        renderAccountModal("coins");
        openMergedModal("accountModal");
      };
    });
    document.querySelectorAll('[data-auth-action="orders"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        renderMyOrdersMerged();
        openMergedModal("myOrdersModal");
      };
    });
    document.querySelectorAll('[data-auth-action="admin"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        renderAdminMerged();
        renderAdminPendingUsers();
        openMergedModal("adminModal");
      };
    });
    document.querySelectorAll('[data-auth-action="logout"]').forEach((b) => {
      b.onclick = () => {
        closeAccountDropdowns();
        localStorage.removeItem("fawzyy_user_session");
        currentUser = null;
        renderNavbarAuth();
        showThemeToast("Berhasil keluar akun");
      };
    });
  }

  function renderNavbarAuth() {
    const authNavActions = document.getElementById("authNavActions");
    const drawerAuthActions = document.getElementById("drawerAuthActions");
    const dict = i18nDict[currentLang];
    const reviewNameEl = document.getElementById("reviewName");
    if (!authNavActions) return;

    if (currentUser) {
      recordCurrentDevice();
      const meta = getCurrentUserMeta();
      const rank = getUserRankInfo();
      if (reviewNameEl) reviewNameEl.value = currentUser.name;
      const isAdminUser = (currentUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
      const initial = (currentUser.name || "F").charAt(0).toUpperCase();

      const menuHtml = `
        <div class="account-menu-wrap">
          <button type="button" class="account-trigger-btn" data-auth-trigger>
            <span class="account-avatar-dot">${escM(initial)}</span>
            <span>${escM(currentUser.name)}</span>
            <i class="fa-solid fa-chevron-down" style="font-size:10px"></i>
          </button>
          <div class="account-dropdown-panel">
            <div class="account-dropdown-header">
              <div class="account-dropdown-name">${escM(currentUser.name)}</div>
              <div class="account-dropdown-email">${escM(currentUser.email)} • ${escM(rank.current.name)}</div>
            </div>
            <button type="button" class="account-dropdown-item" data-auth-action="coins"><i class="fa-solid fa-coins"></i> Koin: ${Number(meta.coins || 0).toLocaleString("id-ID")}</button>
            <button type="button" class="account-dropdown-item" data-auth-action="orders"><i class="fa-solid fa-receipt"></i> Pesanan Saya</button>
            <button type="button" class="account-dropdown-item" data-auth-action="account"><i class="fa-solid fa-user"></i> Profil &amp; Rank</button>
            <button type="button" class="account-dropdown-item" data-auth-action="settings"><i class="fa-solid fa-gear"></i> Pengaturan</button>
            ${isAdminUser ? `<button type="button" class="account-dropdown-item" data-auth-action="admin" style="color:#22c55e;font-weight:700"><i class="fa-solid fa-shield-halved"></i> Panel Admin</button>` : ""}
            <button type="button" class="account-dropdown-item danger" data-auth-action="logout"><i class="fa-solid fa-right-from-bracket"></i> Keluar</button>
          </div>
        </div>`;
      authNavActions.innerHTML = menuHtml;
      if (drawerAuthActions) drawerAuthActions.innerHTML = menuHtml;
    } else {
      if (reviewNameEl) reviewNameEl.value = "";
      const html = `<button type="button" class="btn-login" id="navLoginBtn">${dict.btn_login}</button><button type="button" class="btn-register" id="navRegisterBtn">${dict.btn_register}</button>`;
      authNavActions.innerHTML = html;
      if (drawerAuthActions) drawerAuthActions.innerHTML = html;
    }
    bindAuthActionListeners();
  }

  document.getElementById("accountTabs")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-acc-tab]");
    if (btn) renderAccountModal(btn.dataset.accTab);
  });

  document.getElementById("saveAccountSettingsBtn")?.addEventListener("click", () => {
    if (!currentUser?.email) return;
    const newName = (document.getElementById("accEditName")?.value || "").trim();
    const newWa = (document.getElementById("accEditWa")?.value || "").trim();
    const publicName = Boolean(document.getElementById("accPublicNameToggle")?.checked);
    if (newName) {
      currentUser.name = newName;
      localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
    }
    const map = getUserMetaMap();
    const key = currentUser.email.toLowerCase();
    const prev = map[key] || { coins: 0, coinLogs: [], devices: [] };
    map[key] = { ...prev, wa: newWa, publicName };
    saveUserMetaMap(map);
    renderNavbarAuth();
    renderAccountModal("settings");
    showThemeToast("Pengaturan akun tersimpan!");
  });

  document.getElementById("logoutAllDevicesBtn")?.addEventListener("click", () => {
    localStorage.removeItem("fawzyy_user_session");
    currentUser = null;
    closeMergedModal();
    renderNavbarAuth();
    showThemeToast("Sesi perangkat ini telah dikeluarin.");
  });

  document.getElementById("accClaimDemoCoinBtn")?.addEventListener("click", () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo Admin, mau tanya info top up koin untuk akun ${currentUser?.email || "-"}`)}`,
      "_blank",
    );
  });

  document.getElementById("joinGiveawayBtn")?.addEventListener("click", () => {
    if (!currentUser) {
      closeMergedModal();
      openAuthPage("login");
      return showThemeToast("Login dulu untuk mencatat minat giveaway.");
    }
    notifyTelegram(`🎁 *Minat Giveaway*\nNama: ${currentUser.name}\nEmail: ${currentUser.email}`);
    showThemeToast("Minat giveaway tercatat!");
  });

  document.getElementById("googleLoginBtn")?.addEventListener("click", () => {
    if (typeof google === "undefined" || !google.accounts?.oauth2) return showThemeToast("SDK Google belum siap.");
    const client = google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
      prompt: "select_account",
      callback: (res) => {
        if (!res?.access_token) return;
        fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${res.access_token}`)
          .then((r) => r.json())
          .then((u) => {
            if (!u?.name) return;
            currentUser = { name: u.name.toUpperCase(), email: (u.email || "").toLowerCase(), avatar: u.picture || "", loginTime: Date.now() };
            localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
            renderNavbarAuth();
            renderMyOrdersMerged();
            closeAuthPage();
            showThemeToast(`Berhasil masuk sebagai ${currentUser.name}`);
          });
      },
    });
    client.requestAccessToken();
  });

  document.getElementById("discordLoginBtn")?.addEventListener("click", () => {
    const redirectUri = encodeURIComponent(window.location.origin + window.location.pathname);
    window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=token&scope=identify%20email`;
  });

  document.getElementById("formLogin")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    if (pendingUsersMerged.some((u) => (u.email || "").toLowerCase() === email)) {
      return showThemeToast("Akun masih menunggu verifikasi admin.");
    }
    const found = getRegisteredUsers().find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!found) return showThemeToast("Email belum terdaftar/terverifikasi atau password salah!");
    currentUser = { name: found.name, email: found.email.toLowerCase(), avatar: "", loginTime: Date.now() };
    localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
    renderNavbarAuth();
    renderMyOrdersMerged();
    closeAuthPage();
    showThemeToast(`Selamat datang, ${currentUser.name}!`);
  });

  document.getElementById("formRegister")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    const termsChecked = Boolean(document.getElementById("regTerms")?.checked);

    if (!termsChecked) return showThemeToast("Centang persetujuan ketentuan layanan dulu.");
    if (password.length < 6) return showThemeToast("Kata sandi minimal 6 karakter.");
    if (password !== confirmPassword) return showThemeToast("Konfirmasi sandi tidak cocok!");

    const verifyToken = Math.random().toString(36).slice(2, 12);
    const newPending = { name, username, email, phone, password, verifyToken, status: "PENDING", createdAt: Date.now(), docId: null };
    if (window.db && window.firebaseCollections) {
      try {
        const { collection, addDoc } = window.firebaseCollections;
        const ref = await addDoc(collection(window.db, "pending_users"), newPending);
        newPending.docId = ref.id;
      } catch (_) {}
    }
    pendingUsersMerged.unshift(newPending);
    savePendingUsers(pendingUsersMerged);
    renderAdminPendingUsers();
    notifyTelegram(`🆕 *Akun Baru Menunggu ACC*\nNama: ${name}\nUser: @${username}\nEmail: ${email}`);
    e.target.reset();
    switchAuthTab("login");
    showThemeToast("Pendaftaran terkirim! Menunggu verifikasi admin.");
  });

  document.querySelector(".forgot-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("loginEmail").value.trim();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo Admin, lupa password akun: ${emailInput || "-"}`)}`, "_blank");
  });

  // UI & THEME & LANG
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => document.getElementById("mobileDrawer")?.classList.toggle("open"));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("searchInput")?.focus();
    }
  });
  document.querySelectorAll(".faq-card").forEach((card) => {
    card.querySelector(".faq-trigger")?.addEventListener("click", () => {
      card.classList.toggle("open", !card.classList.contains("open"));
    });
  });

  function applyTheme(theme, withWipe = false) {
    const dict = i18nDict[currentLang];
    const overlay = document.getElementById("themeWipeOverlay");
    const label = document.getElementById("themeTextLabel");
    if (withWipe && overlay) {
      overlay.style.backgroundColor = theme === "light" ? "rgba(244,244,246,0.78)" : "rgba(18,18,21,0.82)";
      overlay.classList.remove("active");
      void overlay.offsetWidth;
      overlay.classList.add("active");
      setTimeout(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("lawzyy_theme", theme);
        if (label) label.textContent = theme === "dark" ? dict.theme_light_label : dict.theme_dark_label;
      }, 300);
      setTimeout(() => overlay.classList.remove("active"), 880);
    } else {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("lawzyy_theme", theme);
      if (label) label.textContent = theme === "dark" ? dict.theme_light_label : dict.theme_dark_label;
    }
  }
  applyTheme(localStorage.getItem("lawzyy_theme") || "dark", false);
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(curr === "dark" ? "light" : "dark", true);
  });

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("fawzyy_lang", currentLang);
    const dict = i18nDict[currentLang];
    document.getElementById("langFlag").innerHTML = FLAG_SVG[currentLang];
    document.getElementById("langLabel").textContent = currentLang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (dict[k] !== undefined) el.placeholder = dict[k];
    });
    renderNavbarAuth();
    renderStatsAndTx();
  }
  document.getElementById("langToggle")?.addEventListener("click", () => applyLanguage(currentLang === "id" ? "en" : "id"));

  // SLIDER
  const sliderWrapper = document.querySelector(".slider-wrapper");
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let slideIdx = 0;
  let sliderPaused = false;
  function showSlide(i) {
    if (!slides.length) return;
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === slideIdx));
    dots.forEach((d, n) => d.classList.toggle("active", n === slideIdx));
  }
  document.getElementById("nextBtn")?.addEventListener("click", () => showSlide(slideIdx + 1));
  document.getElementById("prevBtn")?.addEventListener("click", () => showSlide(slideIdx - 1));
  dots.forEach((d, n) => d.addEventListener("click", () => showSlide(n)));
  sliderWrapper?.addEventListener("mouseenter", () => { sliderPaused = true; });
  sliderWrapper?.addEventListener("mouseleave", () => { sliderPaused = false; });
  setInterval(() => {
    if (!sliderPaused && document.visibilityState === "visible") showSlide(slideIdx + 1);
  }, 6500);

  // STATS & TRANSAKSI SUKSES TERBARU
  function getCompletedOrders() {
    return mergedOrders.filter((o) => String(o.status || "").trim().toUpperCase() === "SELESAI");
  }
  function parseNumericAmount(val) {
    if (typeof val === "number") return Number.isFinite(val) && val > 0 ? val : 0;
    const cleaned = String(val ?? "").replace(/[^\d]/g, "");
    const n = Number(cleaned);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  function extractOrderRbx(order) {
    const direct = parseNumericAmount(order?.rbxAmount ?? order?.robux ?? order?.rbx);
    if (direct > 0) return direct;
    let total = 0;
    if (Array.isArray(order?.items)) {
      for (const it of order.items) {
        const qty = Math.max(1, Number(it?.qty) || 1);
        const itemRbx = parseNumericAmount(it?.rbxAmount ?? it?.robux ?? it?.rbx);
        if (itemRbx > 0) { total += itemRbx * qty; continue; }
        const label = typeof it === "string" ? it : `${it?.name || ""} ${it?.title || ""}`;
        const match = label.match(/(\d[\d.,]*)\s*(?:robux|rbx)\b/i);
        if (match) {
          const parsed = parseNumericAmount(match[1]);
          if (parsed > 0) total += parsed * qty;
        }
      }
    }
    return total;
  }

  function renderStatsAndTx() {
    const dict = i18nDict[currentLang];
    const doneOrders = getCompletedOrders();
    const totalRbx = doneOrders.reduce((acc, o) => acc + extractOrderRbx(o), 0);
    const reviewCount = reviewsData.length;
    const avgRating = reviewCount > 0 ? reviewsData.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) / reviewCount : 0.0;

    const rbxEl = document.getElementById("statRbxValue");
    const ordEl = document.getElementById("statOrdersValue");
    const ratEl = document.getElementById("statRatingValue");
    const subEl = document.getElementById("statReviewsSub");
    const txGrid = document.getElementById("txGrid");

    if (rbxEl) rbxEl.textContent = totalRbx.toLocaleString("id-ID");
    if (ordEl) ordEl.textContent = doneOrders.length.toLocaleString("id-ID");
    if (ratEl) ratEl.textContent = avgRating.toFixed(1);
    if (subEl) subEl.textContent = `${dict.stat_reviews_sub_prefix} ${reviewCount} ${dict.stat_reviews_sub_suffix}`;

    if (txGrid) {
      if (!doneOrders.length) {
        txGrid.innerHTML = `<div class="tx-empty-state"><i class="fa-solid fa-receipt"></i><span>${dict.tx_empty}</span></div>`;
      } else {
        txGrid.innerHTML = doneOrders.slice(0, 3).map((o) => {
          const firstItem = (o.items && o.items[0]) || { name: "Pesanan", image: DEFAULT_FACE_AVATAR };
          const buyer = o.buyer || o.roblox || "Buyer";
          return `
            <div class="tx-card">
              <div class="tx-media">
                <img src="${escM(assetUrl(firstItem.image || DEFAULT_FACE_AVATAR))}" alt="${escM(firstItem.name)}" class="tx-item-img" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
                <div class="tx-buyer-avatar">${escM(buyer.charAt(0).toUpperCase())}</div>
              </div>
              <div class="tx-details">
                <div class="tx-item-title">${escM(firstItem.name)}${o.items?.length > 1 ? ` +${o.items.length - 1}` : ""}</div>
                <div class="tx-meta">${escM(buyer)} • ${dict.tx_just_now}</div>
                <div class="tx-price">${rp(o.total || 0)}</div>
              </div>
            </div>`;
        }).join("");
      }
    }
  }

  // LEADERBOARD MODAL
  function renderLeaderboardModal() {
    const box = document.getElementById("leaderboardList");
    if (!box) return;
    const doneOrders = getCompletedOrders();
    const map = new Map();

    for (const o of doneOrders) {
      const key = (o.email || o.roblox || o.buyer || "buyer").toLowerCase();
      const prev = map.get(key) || {
        name: o.buyer || o.roblox || "Buyer",
        roblox: o.roblox || "-",
        avatar: o.robloxAvatar || o.avatar || DEFAULT_FACE_AVATAR,
        totalSpend: 0,
        totalRbx: 0,
        orders: 0,
      };
      prev.totalSpend += Number(o.total) || 0;
      prev.totalRbx += extractOrderRbx(o);
      prev.orders += 1;
      if (o.robloxAvatar) prev.avatar = o.robloxAvatar;
      map.set(key, prev);
    }

    const ranking = [...map.values()].sort((a, b) => b.totalSpend - a.totalSpend).slice(0, 10);
    if (!ranking.length) {
      box.innerHTML = `<div class="tx-empty-state"><i class="fa-solid fa-trophy"></i><span>Belum ada data leaderboard dari pesanan SELESAI.</span></div>`;
      return;
    }

    box.innerHTML = ranking.map((r, i) => {
      const rankClass = i === 0 ? "top-1" : i === 1 ? "top-2" : i === 2 ? "top-3" : "";
      return `
        <div class="lb-row" style="animation-delay:${i * 0.04}s">
          <div class="lb-rank ${rankClass}">${i + 1}</div>
          <img src="${escM(r.avatar || DEFAULT_FACE_AVATAR)}" alt="${escM(r.name)}" class="lb-avatar" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
          <div class="lb-info">
            <div class="lb-name">${escM(r.name)}</div>
            <div class="lb-meta">@${escM(r.roblox)} • ${r.orders} order selesai • ${r.totalRbx.toLocaleString("id-ID")} RBX</div>
          </div>
          <div class="lb-score">${rp(r.totalSpend)}</div>
        </div>`;
    }).join("");
  }

  // KATALOG GAME
  function getGameMinPrice(game) {
    const prices = (game.items || []).map((i) => Number(i.price) || 0);
    return prices.length ? Math.min(...prices) : 0;
  }
  function getFilteredGames() {
    const q = (document.getElementById("searchInput")?.value || document.getElementById("mobileSearchInput")?.value || "").trim().toLowerCase();
    const sort = document.getElementById("sortSelect")?.value || "popular";
    let list = GAMES_CATALOG.filter((g) => {
      const matchCat = mergedCategory === "all" || g.category === mergedCategory;
      const matchQ = !q || g.name.toLowerCase().includes(q) || g.items.some((i) => i.name.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
    if (sort === "low") list.sort((a, b) => getGameMinPrice(a) - getGameMinPrice(b));
    else if (sort === "high") list.sort((a, b) => getGameMinPrice(b) - getGameMinPrice(a));
    else if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => a.popular - b.popular);
    return list;
  }

  function renderGameList() {
    selectedGameId = null;
    document.getElementById("gameListView").style.display = "block";
    document.getElementById("gameDetailView").style.display = "none";
    document.getElementById("catalogHeading").textContent = "Pilih Game Favoritmu";
    document.getElementById("allCount").textContent = String(GAMES_CATALOG.length);

    const grid = document.getElementById("gameGrid");
    const games = getFilteredGames();
    grid.innerHTML = games.length
      ? games.map((g) => {
          const ratingText = g.comingSoon || typeof g.rating !== "number" ? "Belum ada rating" : `★ ${g.rating.toFixed(1)}`;
          return `
            <div class="game-card" data-open-game="${escM(g.id)}">
              <div class="game-card-cover">
                <img src="${escM(assetUrl(g.cover))}" alt="${escM(g.name)}" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
                <span class="game-card-pill">${escM(g.badge)}</span>
              </div>
              <div class="game-card-body">
                <div class="game-card-title">${escM(g.name)}</div>
                <div class="game-card-sub">${g.comingSoon ? "Segera hadir" : `${g.items.length} item tersedia`} • ${ratingText}</div>
                <div class="game-card-price">${g.comingSoon ? "Coming Soon" : `Mulai ${rp(getGameMinPrice(g))}`}</div>
              </div>
            </div>`;
        }).join("")
      : `<div class="tx-empty-state">Game tidak ditemukan.</div>`;
  }

  function openGameDetail(gameId) {
    const game = GAMES_CATALOG.find((g) => g.id === gameId);
    if (!game) return;
    selectedGameId = game.id;
    document.getElementById("gameListView").style.display = "none";
    document.getElementById("gameDetailView").style.display = "block";
    document.getElementById("catalogHeading").textContent = game.name;
    document.getElementById("detailGameImg").src = assetUrl(game.cover);
    document.getElementById("detailGameBadge").textContent = game.comingSoon ? "COMING SOON" : game.category === "robux" ? "ROBUX" : "GIFT IN GAME";
    document.getElementById("detailGameTitle").textContent = game.name;
    document.getElementById("detailGameDesc").textContent = game.desc;
    document.getElementById("detailGameStats").textContent = game.comingSoon || typeof game.rating !== "number"
      ? "Coming Soon • Belum ada rating"
      : `★ ${game.rating.toFixed(1)} • ${game.items.length} item tersedia`;
    document.getElementById("detailGamePrice").textContent = game.comingSoon ? "Coming Soon" : `Mulai ${rp(getGameMinPrice(game))}`;
    document.getElementById("itemSearchInput").value = "";

    if (game.comingSoon) {
      document.getElementById("gameItemsContainer").innerHTML = `
        <div class="tx-empty-state" style="padding:28px;text-align:center">
          <i class="fa-solid fa-clock"></i>
          <div style="margin-top:8px;font-weight:700">Coming Soon</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px">Item ${escM(game.name)} belum dibuka untuk order.</div>
        </div>`;
      renderSidebarCart();
      return;
    }
    renderGameItems(game);
    renderSidebarCart();
  }

  function renderGameItems(game) {
    if (game?.comingSoon) return;
    const q = (document.getElementById("itemSearchInput")?.value || "").trim().toLowerCase();
    const container = document.getElementById("gameItemsContainer");
    const items = (game.items || []).filter((it) => !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q));
    const sections = [...new Set(items.map((i) => i.section))];

    container.innerHTML = sections.length
      ? sections.map((sec) => `
          <div class="game-section-title">${escM(sec)}</div>
          <div class="game-items-grid">
            ${items.filter((i) => i.section === sec).map((it) => `
              <div class="merged-product-card">
                <img src="${escM(assetUrl(it.image))}" alt="${escM(it.name)}" class="merged-product-img" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
                <strong>${escM(it.name)}</strong>
                <small style="color:var(--text-muted)">${escM(it.desc)}</small>
                <strong style="color:var(--accent-red)">${rp(it.price)}</strong>
                <button type="button" class="auth-submit-btn" data-add-item="${game.id}:${it.id}">+ Keranjang</button>
              </div>`).join("")}
          </div>`).join("")
      : `<div class="tx-empty-state">Item tidak ditemukan.</div>`;
  }

  document.getElementById("gameGrid")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-game]");
    if (card) openGameDetail(card.dataset.openGame);
  });
  document.getElementById("backToGamesBtn")?.addEventListener("click", renderGameList);
  document.getElementById("itemSearchInput")?.addEventListener("input", () => {
    const game = GAMES_CATALOG.find((g) => g.id === selectedGameId);
    if (game && !game.comingSoon) renderGameItems(game);
  });

  document.getElementById("categoryTabs")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    mergedCategory = btn.dataset.category;
    document.querySelectorAll("#categoryTabs [data-category]").forEach((b) => b.classList.toggle("active", b === btn));
    renderGameList();
  });

  document.querySelectorAll("[data-nav-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      mergedCategory = link.dataset.navCat || "all";
      renderGameList();
    });
  });

  const syncSearch = () => {
    const a = document.getElementById("searchInput");
    const b = document.getElementById("mobileSearchInput");
    if (document.activeElement === a && b) b.value = a.value;
    if (document.activeElement === b && a) a.value = b.value;
    renderGameList();
  };
  document.getElementById("searchInput")?.addEventListener("input", syncSearch);
  document.getElementById("mobileSearchInput")?.addEventListener("input", syncSearch);
  document.getElementById("sortSelect")?.addEventListener("change", renderGameList);

  document.getElementById("gameItemsContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-item]");
    if (!btn) return;
    const [gameId, itemId] = btn.dataset.addItem.split(":");
    const game = GAMES_CATALOG.find((g) => g.id === gameId);
    if (game?.comingSoon) return showThemeToast(`${game.name} masih Coming Soon.`);
    const item = game?.items.find((i) => String(i.id) === itemId);
    if (!item) return;
    const existing = mergedCart.find((c) => c.id === item.id && c.gameId === game.id);
    if (existing) existing.qty += 1;
    else mergedCart.push({ ...item, gameId: game.id, gameName: game.name, qty: 1 });
    renderCartMerged();
    showThemeToast(`${item.name} masuk keranjang`);
  });

  // MODALS
  const MODAL_IDS = [
    "leaderboardModal",
    "accountModal",
    "membershipModal",
    "giveawayModal",
    "contactModal",
    "myOrdersModal",
    "cartModal",
    "paymentModal",
    "checkOrderModal",
    "adminModal",
  ];
  function openMergedModal(id) {
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (!backdrop) return;
    MODAL_IDS.forEach((m) => {
      const el = document.getElementById(m);
      if (el) el.style.display = m === id ? "block" : "none";
    });
    backdrop.style.display = "flex";
  }
  function closeMergedModal() {
    stopQrisWatchers();
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (backdrop) backdrop.style.display = "none";
  }
  document.querySelectorAll("[data-close-merged]").forEach((b) => b.addEventListener("click", closeMergedModal));
  document.getElementById("openCartBtn")?.addEventListener("click", () => openMergedModal("cartModal"));
  document.getElementById("openCheckOrderBtn")?.addEventListener("click", () => openMergedModal("checkOrderModal"));

  document.querySelectorAll("#openLeaderboardBtn, #drawerLeaderboardBtn").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("mobileDrawer")?.classList.remove("open");
      renderLeaderboardModal();
      openMergedModal("leaderboardModal");
    }),
  );
  document.querySelectorAll("#openMembershipBtn, #drawerMembershipBtn").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("mobileDrawer")?.classList.remove("open");
      renderMembershipModal();
      openMergedModal("membershipModal");
    }),
  );
  document.querySelectorAll("#openGiveawayBtn, #drawerGiveawayBtn").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("mobileDrawer")?.classList.remove("open");
      openMergedModal("giveawayModal");
    }),
  );
  document.querySelectorAll("#openContactBtn, #drawerContactBtn").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("mobileDrawer")?.classList.remove("open");
      openMergedModal("contactModal");
    }),
  );

  // CART
  function renderSidebarCart() {
    const listEl = document.getElementById("sidebarCartList");
    const totalEl = document.getElementById("sidebarCartTotal");
    if (!listEl || !totalEl) return;
    const total = mergedCart.reduce((s, i) => s + i.price * i.qty, 0);
    totalEl.textContent = rp(total);
    listEl.innerHTML = mergedCart.length
      ? mergedCart.map((i, idx) => `
          <div class="merged-cart-row" style="padding:6px 0;border-bottom:1px solid var(--border-subtle)">
            <div style="min-width:0">
              <div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escM(i.name)}</div>
              <div style="font-size:11px;color:var(--accent-red)">${rp(i.price * i.qty)}</div>
            </div>
            <div class="merged-cart-controls">
              <button type="button" class="merged-qty-btn" data-cart-dec="${idx}">-</button>
              <span>${i.qty}</span>
              <button type="button" class="merged-qty-btn" data-cart-inc="${idx}">+</button>
            </div>
          </div>`).join("")
      : `<div style="font-size:12px;color:var(--text-dim);padding:8px 0">Belum ada item dipilih.</div>`;
  }

  function renderCartMerged() {
    const box = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    const countEl = document.getElementById("cartCount");
    const qty = mergedCart.reduce((s, i) => s + i.qty, 0);
    const total = mergedCart.reduce((s, i) => s + i.price * i.qty, 0);
    if (countEl) countEl.textContent = String(qty);
    if (totalEl) totalEl.textContent = rp(total);
    if (box) {
      box.innerHTML = mergedCart.length
        ? mergedCart.map((i, idx) => `
            <div class="merged-order-item merged-cart-row">
              <div><strong>${escM(i.name)}</strong><div style="font-size:11px;color:var(--text-muted)">${escM(i.gameName)} • ${rp(i.price * i.qty)}</div></div>
              <div class="merged-cart-controls">
                <button type="button" class="merged-qty-btn" data-cart-dec="${idx}">-</button>
                <span>${i.qty}</span>
                <button type="button" class="merged-qty-btn" data-cart-inc="${idx}">+</button>
                <button type="button" class="merged-qty-btn" data-cart-del="${idx}">✕</button>
              </div>
            </div>`).join("")
        : "<p>Keranjang kosong.</p>";
    }
    renderSidebarCart();
  }

  const handleCartClick = (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    const inc = e.target.closest("[data-cart-inc]");
    const del = e.target.closest("[data-cart-del]");
    if (dec) {
      const idx = Number(dec.dataset.cartDec);
      if (--mergedCart[idx].qty <= 0) mergedCart.splice(idx, 1);
      renderCartMerged();
    } else if (inc) {
      mergedCart[Number(inc.dataset.cartInc)].qty += 1;
      renderCartMerged();
    } else if (del) {
      mergedCart.splice(Number(del.dataset.cartDel), 1);
      renderCartMerged();
    }
  };
  document.getElementById("cartItems")?.addEventListener("click", handleCartClick);
  document.getElementById("sidebarCartList")?.addEventListener("click", handleCartClick);
  document.getElementById("clearGameCartBtn")?.addEventListener("click", () => { mergedCart = []; renderCartMerged(); });

  // ROBLOX VERIFY
  function syncRobloxVerifyCard({ displayName, username, userId, avatarUrl, statusText, statusClass = "", verified = false }) {
    const setBox = (prefix) => {
      const img = document.getElementById(`${prefix}Avatar`);
      const nameEl = document.getElementById(`${prefix}Name`);
      const badgeEl = document.getElementById(`${prefix}Badge`);
      const handleEl = document.getElementById(`${prefix}Handle`);
      const st = document.getElementById(`${prefix}Status`);
      if (img) img.src = avatarUrl || DEFAULT_FACE_AVATAR;
      if (nameEl) nameEl.textContent = displayName || username || "Ketik username";
      if (badgeEl) badgeEl.style.display = verified ? "inline-flex" : "none";
      if (handleEl) handleEl.textContent = username ? `@${username}` : "@username";
      if (st) { st.textContent = statusText || ""; st.className = `roblox-sheet-status ${statusClass}`.trim(); }
    };
    setBox("robloxPreview");
    setBox("sidebarRoblox");
    const link = document.getElementById("robloxProfileLink");
    if (link) link.href = userId ? `https://www.roblox.com/users/${userId}/profile` : "https://www.roblox.com";
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try { return await fetch(url, { ...options, signal: controller.signal }); }
    finally { clearTimeout(timer); }
  }

  async function lookupRobloxAccount(raw) {
    const username = String(raw || "").trim().replace(/^@+/, "");
    const seq = ++robloxLookupSeq;
    verifiedRoblox = null;
    if (!username) return syncRobloxVerifyCard({ displayName: "Ketik username", username: "", statusText: "Cek akun otomatis" });
    if (username.length < 2 || username.length > 25) return syncRobloxVerifyCard({ displayName: username, username, statusText: "Username minimal 2 karakter", statusClass: "err", verified: false });

    const cacheKey = username.toLowerCase();
    if (robloxCache.has(cacheKey)) {
      const c = robloxCache.get(cacheKey);
      verifiedRoblox = c;
      return syncRobloxVerifyCard({ displayName: c.displayName, username: c.username, userId: c.id, avatarUrl: c.avatarUrl, statusText: c.id ? `User ID: ${c.id}` : c.statusText, statusClass: c.id ? "ok" : "err", verified: Boolean(c.id) });
    }

    syncRobloxVerifyCard({ displayName: username, username, statusText: `Mengecek @${username}...` });

    try {
      const apiRes = await fetchWithTimeout(`/api/roblox?username=${encodeURIComponent(username)}`, {}, 4500);
      if (seq !== robloxLookupSeq) return null;
      if (apiRes.ok) {
        const d = await apiRes.json();
        if (d?.id) {
          const obj = { id: d.id, username: d.username || username, displayName: d.displayName || d.username || username, avatarUrl: d.avatarUrl || DEFAULT_FACE_AVATAR };
          verifiedRoblox = obj;
          robloxCache.set(cacheKey, obj);
          syncRobloxVerifyCard({ displayName: obj.displayName, username: obj.username, userId: obj.id, avatarUrl: obj.avatarUrl, statusText: `User ID: ${obj.id}`, statusClass: "ok", verified: true });
          return obj;
        }
      }
    } catch (_) {}

    const fb = { id: null, username, displayName: username, avatarUrl: DEFAULT_FACE_AVATAR, statusText: "Cek manual (tetap bisa lanjut)" };
    verifiedRoblox = fb;
    syncRobloxVerifyCard({ displayName: fb.displayName, username: fb.username, statusText: fb.statusText, statusClass: "err", verified: false });
    return fb;
  }

  const robloxInputEl = document.getElementById("robloxUsername");
  const sidebarRobloxEl = document.getElementById("sidebarRobloxInput");
  const bindRobloxInput = (el, other) => {
    el?.addEventListener("input", () => {
      if (other) other.value = el.value;
      clearTimeout(robloxLookupTimer);
      robloxLookupTimer = setTimeout(() => lookupRobloxAccount(el.value), 450);
    });
  };
  bindRobloxInput(robloxInputEl, sidebarRobloxEl);
  bindRobloxInput(sidebarRobloxEl, robloxInputEl);
  document.getElementById("sidebarCheckoutBtn")?.addEventListener("click", () => {
    if (robloxInputEl && sidebarRobloxEl) robloxInputEl.value = sidebarRobloxEl.value;
    document.getElementById("startCheckoutBtn")?.click();
  });

  // CHECKOUT & QRIS DINAMIS + KONFIRMASI ADMIN
  async function finalizeOrder(targetStatus = "MENUNGGU_KONFIRMASI", proofBase64 = null) {
    if (qrisOrderSaved || !mergedCheckout) return;
    if (!window.db || !window.firebaseCollections) {
      return showThemeToast("Koneksi database belum siap. Coba muat ulang halaman.");
    }
    qrisOrderSaved = true;
    stopQrisWatchers();

    const { collection, addDoc } = window.firebaseCollections;
    const paymentMethod = document.getElementById("paymentMethodSelect")?.value || "qris";
    const qrisMeta = dynamicQrisData?.payment_id
      ? {
          payment_id: dynamicQrisData.payment_id,
          total_amount: dynamicQrisData.total_amount ?? mergedCheckout.total,
          unique_code: dynamicQrisData.unique_code ?? 0,
        }
      : null;

    const orderPayload = {
      ...mergedCheckout,
      status: targetStatus,
      paymentMethod,
      paymentConfirmedByBuyer: true,
      proofImage: proofBase64 || null,
      qris: qrisMeta,
    };

    try {
      await addDoc(collection(window.db, "orders"), orderPayload);
    } catch (err) {
      qrisOrderSaved = false;
      return showThemeToast(`Gagal menyimpan pesanan: ${err?.message || "error"}`);
    }

    const itemsSummary = (orderPayload.items || []).map((i) => `${i.name} x${i.qty}`).join(", ");
    notifyTelegram(
      `🛒 *Pesanan Baru (${targetStatus})*\n` +
      `Invoice: *${orderPayload.orderNo}*\n` +
      `Buyer: ${orderPayload.buyer} (${orderPayload.email})\n` +
      `Roblox: \`${orderPayload.roblox}\`\n` +
      `Item: ${itemsSummary}\n` +
      `Total: *${rp(orderPayload.total)}* (${paymentMethod.toUpperCase()})\n` +
      `Silakan cek & ACC di Panel Admin.`,
    );

    mergedCart = [];
    mergedCheckout = null;
    dynamicQrisData = null;
    verifiedRoblox = null;
    const proofInput = document.getElementById("paymentProofInput");
    if (proofInput) proofInput.value = "";
    renderCartMerged();
    closeMergedModal();
    renderMyOrdersMerged();
    openMergedModal("myOrdersModal");
    showThemeToast("Pesanan masuk panel admin! Menunggu konfirmasi pembayaran kamu.");
  }

  function startQrisWatchers(data) {
    stopQrisWatchers();
    qrisOrderSaved = false;
    const expiresAtMs = data?.expires_at ? Date.parse(data.expires_at) : Date.now() + 30 * 60 * 1000;
    const updateCountdown = () => {
      const cdEl = document.getElementById("qrisCountdownText");
      if (!cdEl) return;
      const sisa = expiresAtMs - Date.now();
      if (sisa <= 0) { cdEl.textContent = "Waktu QRIS habis."; stopQrisWatchers(); return; }
      cdEl.textContent = `Sisa waktu bayar: ${formatRemainingMs(sisa)}`;
    };
    updateCountdown();
    qrisCountdownTimer = setInterval(updateCountdown, 1000);

    if (!data?.payment_id) return;
    const checkOnce = async () => {
      if (qrisOrderSaved || Date.now() >= expiresAtMs) return;
      try {
        const stRes = await fetch(`/api/qris-status?payment_id=${encodeURIComponent(data.payment_id)}`);
        const stData = await stRes.json();
        if (stRes.ok && String(stData?.status || "").toUpperCase() === "PAID") {
          const badge = document.getElementById("qrisPaidHint");
          if (badge) badge.textContent = "Status API: PAID terdeteksi. Klik 'Saya Sudah Bayar' untuk masuk panel admin.";
        }
      } catch (_) {}
    };
    setTimeout(checkOnce, 5000);
    qrisPollTimer = setInterval(checkOnce, 8000);
  }

  async function renderPaymentInfoMerged(method) {
    stopQrisWatchers();
    const box = document.getElementById("paymentInfoBox");
    if (!box) return;
    const text = PAYMENT_INFO_MERGED[method] || PAYMENT_INFO_MERGED.qris;

    if (method !== "qris") {
      dynamicQrisData = null;
      if (mergedCheckout) document.getElementById("modalTotalPay").textContent = `Total: ${rp(mergedCheckout.total)}`;
      box.innerHTML = `<div>${escM(text)}</div>`;
      return;
    }
    if (!mergedCheckout) {
      box.innerHTML = `<div>${escM(text)}</div><img src="${escM(assetUrl("qriss2.jpg"))}" alt="QRIS" class="merged-qris-img" />`;
      return;
    }

    box.innerHTML = `<div>Membuat QRIS dinamis untuk <strong>${rp(mergedCheckout.total)}</strong>...</div>`;
    try {
      const res = await fetch("/api/qris-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoice: mergedCheckout.orderNo,
          amount: Math.round(Number(mergedCheckout.total || 0)),
          description: `Order ${mergedCheckout.orderNo} (${mergedCheckout.roblox})`,
        }),
      });
      const data = await res.json();
      if (!res.ok || (!data?.qr_string && !data?.qr_url)) throw new Error(data?.error || "QRIS dinamis gagal dibuat");

      dynamicQrisData = data;
      const payTotal = Number(data.total_amount ?? mergedCheckout.total);
      const adminFee = Number(data.unique_code || 0);
      document.getElementById("modalTotalPay").textContent = `Total Bayar: ${rp(payTotal)} (Biaya admin: ${rp(adminFee)})`;

      box.innerHTML = `
        <div style="text-align:center">
          <div style="font-size:12.5px;margin-bottom:6px">Scan QRIS Dinamis • ID: <code>${escM(data.payment_id || "-")}</code></div>
          <div id="qrisCountdownText" style="font-size:12.5px;font-weight:700;color:#4ade80;margin-bottom:8px">Sisa waktu bayar: 30:00</div>
          <div id="dynamicQrCanvas" style="display:flex;justify-content:center;padding:8px;background:#fff;border-radius:12px;width:max-content;margin:0 auto"></div>
          <div id="qrisPaidHint" style="font-size:11.5px;color:var(--text-muted);margin-top:8px">Setelah scan &amp; bayar, klik <strong>Saya Sudah Bayar</strong> untuk ACC di panel admin.</div>
        </div>`;

      const qrEl = document.getElementById("dynamicQrCanvas");
      if (data.qr_url) qrEl.innerHTML = `<img src="${escM(data.qr_url)}" alt="QRIS Dinamis" class="merged-qris-img" style="margin:0" />`;
      else if (data.qr_string && typeof QRCode !== "undefined") new QRCode(qrEl, { text: data.qr_string, width: 210, height: 210 });
      startQrisWatchers(data);
    } catch (err) {
      dynamicQrisData = null;
      box.innerHTML = `
        <div style="color:#f87171;font-size:12px;margin-bottom:6px">QRIS otomatis gagal (${escM(err.message)}), pakai QRIS cadangan:</div>
        <div>Scan QRIS (qriss2.jpg) lalu klik Saya Sudah Bayar.</div>
        <img src="${escM(assetUrl("qriss2.jpg"))}" alt="QRIS" class="merged-qris-img" onerror="this.onerror=null;this.src='${escM(assetUrl("qriss.jpg"))}';" />`;
    }
  }

  document.getElementById("startCheckoutBtn")?.addEventListener("click", async () => {
    if (!currentUser) { closeMergedModal(); openAuthPage("login"); return showThemeToast("Login dulu sebelum checkout."); }
    if (!mergedCart.length) return showThemeToast("Keranjang masih kosong.");
    const roblox = (document.getElementById("robloxUsername")?.value || "").trim().replace(/^@+/, "");
    if (!roblox) return showThemeToast("Isi username Roblox dulu.");
    const acc = verifiedRoblox?.username?.toLowerCase() === roblox.toLowerCase() ? verifiedRoblox : await lookupRobloxAccount(roblox);
    const now = new Date();
    const orderNo = `FS${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${Math.floor(1000 + Math.random() * 9000)}`;
    dynamicQrisData = null;
    qrisOrderSaved = false;
    mergedCheckout = {
      orderNo,
      buyer: currentUser.name,
      email: currentUser.email,
      avatar: currentUser.avatar || "",
      roblox: acc.username,
      robloxId: acc.id,
      robloxAvatar: acc.avatarUrl,
      items: mergedCart.map(({ name, qty, price, image, rbxAmount, gameName }) => ({ name, qty, price, image, rbxAmount: rbxAmount || 0, gameName })),
      total: mergedCart.reduce((s, i) => s + i.price * i.qty, 0),
      createdAt: Date.now(),
      status: "PENDING",
      adminNote: "",
    };
    document.getElementById("modalOrderNo").textContent = orderNo;
    document.getElementById("modalTotalPay").textContent = `Total: ${rp(mergedCheckout.total)}`;
    openMergedModal("paymentModal");
    await renderPaymentInfoMerged(document.getElementById("paymentMethodSelect")?.value || "qris");
  });

  document.getElementById("paymentMethodSelect")?.addEventListener("change", (e) => renderPaymentInfoMerged(e.target.value));

  document.getElementById("submitProofBtn")?.addEventListener("click", async () => {
    if (!mergedCheckout) return;
    const file = document.getElementById("paymentProofInput")?.files?.[0] || null;
    const proofBase64 = file ? await fileToBase64(file) : null;
    await finalizeOrder("MENUNGGU_KONFIRMASI", proofBase64);
  });

  // RIWAYAT BUYER
  function renderMyOrdersMerged() {
    const box = document.getElementById("myOrdersList");
    if (!box) return;
    if (!currentUser?.email) return (box.innerHTML = "<p>Silakan login dulu untuk melihat riwayat pesanan.</p>");
    const mine = mergedOrders.filter((o) => (o.email || "").toLowerCase() === currentUser.email.toLowerCase());
    box.innerHTML = mine.length
      ? mine.map((o) => `
          <div class="merged-order-item">
            <div style="display:flex;justify-content:space-between;"><strong>${escM(o.orderNo)}</strong><span style="color:var(--accent-red);font-weight:700">${escM(o.status)}</span></div>
            <div>Roblox: <code>${escM(o.roblox)}</code> • Total: <strong>${rp(o.total || 0)}</strong></div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px">${(o.items || []).map((i) => `${escM(i.name)} x${i.qty}`).join(", ")}</div>
            ${o.adminNote ? `<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(34,197,94,0.12);color:#4ade80;font-size:12px">Catatan Admin: ${escM(o.adminNote)}</div>` : ""}
          </div>`).join("")
      : "<p>Belum ada pesanan untuk akun ini.</p>";
  }

  // PANEL ADMIN
  function renderAdminMerged() {
    const summaryBox = document.getElementById("adminSummary");
    const box = document.getElementById("adminOrderList");
    if (!box) return;

    const searchQ = (document.getElementById("adminSearchInput")?.value || "").trim().toLowerCase();
    const filterSt = document.getElementById("adminFilter")?.value || "ALL";

    if (summaryBox) {
      const totalAll = mergedOrders.length;
      const waitAcc = mergedOrders.filter((o) => String(o.status || "").toUpperCase() === "MENUNGGU_KONFIRMASI").length;
      const procCnt = mergedOrders.filter((o) => String(o.status || "").toUpperCase() === "DIPROSES").length;
      const doneCnt = getCompletedOrders().length;
      summaryBox.innerHTML = `
        <div class="merged-order-item" style="margin:0;padding:8px"><strong>${totalAll}</strong><div style="font-size:11px;color:var(--text-muted)">Total</div></div>
        <div class="merged-order-item" style="margin:0;padding:8px"><strong>${waitAcc}</strong><div style="font-size:11px;color:#facc15">Perlu ACC</div></div>
        <div class="merged-order-item" style="margin:0;padding:8px"><strong>${procCnt}</strong><div style="font-size:11px;color:var(--text-muted)">Diproses</div></div>
        <div class="merged-order-item" style="margin:0;padding:8px"><strong>${doneCnt}</strong><div style="font-size:11px;color:var(--text-muted)">Selesai</div></div>`;
    }

    const filtered = mergedOrders.filter((o) => {
      const matchSt = filterSt === "ALL" || String(o.status || "").toUpperCase() === filterSt;
      const hay = `${o.orderNo || ""} ${o.email || ""} ${o.roblox || ""} ${o.buyer || ""}`.toLowerCase();
      return matchSt && (!searchQ || hay.includes(searchQ));
    });

    box.innerHTML = filtered.length
      ? filtered.map((o) => {
          const itemsList = Array.isArray(o.items) && o.items.length
            ? o.items.map((i) => {
                const name = typeof i === "string" ? i : i?.name || "Item";
                const qty = typeof i === "string" ? 1 : Number(i?.qty) || 1;
                const game = typeof i === "object" && i?.gameName ? ` (${i.gameName})` : "";
                return `<li>${escM(name)}${escM(game)} <strong>x${qty}</strong></li>`;
              }).join("")
            : "<li>Detail item tidak tercatat</li>";

          const payMethod = escM((o.paymentMethod || "-").toUpperCase());
          const qrisId = o.qris?.payment_id ? ` • QRIS: <code>${escM(o.qris.payment_id)}</code>` : "";
          const proofHtml = o.proofImage ? `<img src="${escM(o.proofImage)}" alt="Bukti Bayar" class="merged-qris-img" style="max-width:180px;margin:8px 0 0" />` : "";

          return `
            <div class="merged-order-item">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <strong>${escM(o.orderNo)}</strong>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="color:#facc15;font-weight:700">${escM(o.status)}</span>
                  <button type="button" class="admin-delete-btn" data-adm-del="${escM(o.id)}"><i class="fa-solid fa-trash"></i> Hapus</button>
                </div>
              </div>
              <small>${escM(o.buyer || "-")} • Roblox: ${escM(o.roblox || "-")} • ${rp(o.total || 0)} • ${payMethod}${qrisId}</small>
              <ul style="margin:6px 0 8px 18px;font-size:12.5px;line-height:1.45">${itemsList}</ul>
              ${proofHtml}
              <input type="text" class="admin-note-input" id="admNote-${escM(o.id)}" value="${escM(o.adminNote || "")}" placeholder="Tulis catatan admin untuk buyer (misal: pembayaran dikonfirmasi / sudah di-gift)..." />
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                <button type="button" class="lang-toggle active" data-adm-id="${escM(o.id)}" data-adm-st="DIPROSES">✅ ACC Bayar &amp; Proses</button>
                ${STATUSES_MERGED.filter((st) => st !== "DIPROSES").map((st) => `<button type="button" class="lang-toggle" data-adm-id="${escM(o.id)}" data-adm-st="${st}">${st}</button>`).join("")}
              </div>
            </div>`;
        }).join("")
      : "<p>Belum ada pesanan.</p>";
  }

  document.getElementById("adminSearchInput")?.addEventListener("input", renderAdminMerged);
  document.getElementById("adminFilter")?.addEventListener("change", renderAdminMerged);

  document.getElementById("adminOrderList")?.addEventListener("click", async (e) => {
    if (!window.db || !window.firebaseCollections) return;
    const { doc, updateDoc, deleteDoc } = window.firebaseCollections;

    const delBtn = e.target.closest("[data-adm-del]");
    if (delBtn) {
      if (!confirm("Hapus pesanan ini secara permanen?")) return;
      await deleteDoc(doc(window.db, "orders", delBtn.dataset.admDel));
      showThemeToast("Pesanan dihapus.");
      return;
    }

    const btn = e.target.closest("[data-adm-id]");
    if (!btn) return;
    const id = btn.dataset.admId;
    const status = btn.dataset.admSt;
    const note = document.getElementById(`admNote-${id}`)?.value || "";
    await updateDoc(doc(window.db, "orders", id), { status, adminNote: note });
    showThemeToast(`Order diupdate ke ${status}`);
  });

  function renderAdminPendingUsers() {
    const box = document.getElementById("adminPendingUsersList");
    if (!box) return;
    if (!pendingUsersMerged.length) return (box.innerHTML = "<p>Tidak ada akun menunggu verifikasi.</p>");
    box.innerHTML = pendingUsersMerged.map((u, idx) => `
      <div class="merged-order-item">
        <strong>${escM(u.name)}</strong> (@${escM(u.username)}) — ${escM(u.email)}
        <div style="display:flex;gap:6px;margin-top:8px;">
          <button type="button" class="lang-toggle" data-approve-user="${idx}">✅ Verifikasi</button>
          <button type="button" class="lang-toggle" data-reject-user="${idx}">❌ Tolak</button>
        </div>
      </div>`).join("");
  }

  document.getElementById("adminPendingUsersList")?.addEventListener("click", async (e) => {
    const appBtn = e.target.closest("[data-approve-user]");
    const rejBtn = e.target.closest("[data-reject-user]");
    const idx = appBtn ? Number(appBtn.dataset.approveUser) : rejBtn ? Number(rejBtn.dataset.rejectUser) : -1;
    if (idx < 0 || !pendingUsersMerged[idx]) return;
    const target = pendingUsersMerged[idx];
    const targetEmail = (target.email || "").toLowerCase();
    processedPendingEmails.add(targetEmail);

    if (appBtn) {
      const users = getRegisteredUsers();
      if (!users.some((x) => x.email.toLowerCase() === targetEmail)) {
        users.push({ name: target.name, username: target.username, email: target.email, phone: target.phone, password: target.password });
        localStorage.setItem("fawzyy_registered_users", JSON.stringify(users));
      }
    }
    if (window.db && window.firebaseCollections) {
      const { collection, getDocs, doc, deleteDoc } = window.firebaseCollections;
      if (target.docId) await deleteDoc(doc(window.db, "pending_users", target.docId)).catch(() => {});
      try {
        const snap = await getDocs(collection(window.db, "pending_users"));
        for (const d of snap.docs) {
          if (String(d.data()?.email || "").toLowerCase() === targetEmail) {
            await deleteDoc(doc(window.db, "pending_users", d.id)).catch(() => {});
          }
        }
      } catch (_) {}
    }

    pendingUsersMerged = pendingUsersMerged.filter((u) => (u.email || "").toLowerCase() !== targetEmail);
    savePendingUsers(pendingUsersMerged);
    renderAdminPendingUsers();
    showThemeToast(appBtn ? `Akun ${target.email} diverifikasi!` : `Akun ${target.email} ditolak.`);
  });

  document.getElementById("searchInvoiceBtn")?.addEventListener("click", () => {
    const code = (document.getElementById("searchInvoiceInput")?.value || "").trim().toUpperCase();
    const found = mergedOrders.find((o) => (o.orderNo || "").toUpperCase() === code);
    const res = document.getElementById("searchInvoiceResult");
    res.innerHTML = found
      ? `<div class="merged-order-item"><strong>${escM(found.orderNo)}</strong> — ${escM(found.status)}<br>Total: ${rp(found.total || 0)}${found.adminNote ? `<br><small style="color:#4ade80">Catatan Admin: ${escM(found.adminNote)}</small>` : ""}</div>`
      : "<p>ID FS tidak ditemukan.</p>";
  });

  // ULASAN
  function renderReviewsMerged() {
    const list = document.getElementById("reviewsList");
    if (!list) return;
    list.innerHTML = reviewsData.length
      ? reviewsData.map((r) => `
          <div class="merged-order-item">
            <div style="display:flex;justify-content:space-between;"><strong>${escM(r.name)}</strong><span>${"⭐".repeat(Math.max(1, Math.min(5, Number(r.rating) || 5)))}</span></div>
            <p style="margin-top:6px;">${escM(r.text)}</p>
          </div>`).join("")
      : `<div class="tx-empty-state">Belum ada ulasan pembeli.</div>`;
  }

  document.getElementById("submitReviewBtn")?.addEventListener("click", () => {
    if (!currentUser) { openAuthPage("login"); return showThemeToast("Login dulu untuk menulis ulasan."); }
    const text = (document.getElementById("reviewText")?.value || "").trim();
    const rating = Math.max(1, Math.min(5, Number(document.getElementById("reviewRating")?.value || 5)));
    if (!text) return showThemeToast("Tulis ulasan dulu ya.");
    reviewsData.unshift({ name: currentUser.name, rating, text });
    localStorage.setItem("fawzyy_reviews", JSON.stringify(reviewsData));
    document.getElementById("reviewText").value = "";
    renderReviewsMerged();
    renderStatsAndTx();
    showThemeToast("Ulasan tersimpan!");
  });

  // FIRESTORE REAL-TIME
  let firestoreListenersAttached = false;
  function initFirestoreListeners() {
    if (firestoreListenersAttached || !window.db || !window.firebaseCollections) return;
    firestoreListenersAttached = true;
    const { collection, onSnapshot } = window.firebaseCollections;
    onSnapshot(collection(window.db, "orders"), (snap) => {
      mergedOrders = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      renderMyOrdersMerged();
      renderAdminMerged();
      renderStatsAndTx();
      renderLeaderboardModal();
    });
    onSnapshot(collection(window.db, "pending_users"), (snap) => {
      const remote = snap.docs
        .map((d) => ({ docId: d.id, ...d.data() }))
        .filter((u) => !processedPendingEmails.has(String(u.email || "").toLowerCase()));
      const localOnly = pendingUsersMerged.filter(
        (l) => !remote.some((r) => (r.email || "").toLowerCase() === (l.email || "").toLowerCase()) &&
               !processedPendingEmails.has(String(l.email || "").toLowerCase()),
      );
      pendingUsersMerged = [...remote, ...localOnly].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      savePendingUsers(pendingUsersMerged);
      renderAdminPendingUsers();
    });
  }

  window.addEventListener("firebase-ready", initFirestoreListeners);
  initFirestoreListeners();
  applyLanguage(currentLang);
  renderGameList();
  renderCartMerged();
  renderReviewsMerged();
  renderAdminPendingUsers();
  renderStatsAndTx();
});
