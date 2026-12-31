document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "6282120455523";
  const ADMIN_EMAIL = "fawzybangkit@gmail.com";
  const TELEGRAM_CHAT_ID = "1007701636";
  const GOOGLE_CLIENT_ID =
    "571088132754-78seinpkcbv05l1ndtgml26e9u4657la.apps.googleusercontent.com";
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
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="999" fill="#18181f"/><circle cx="32" cy="24" r="11" fill="#ef4444"/><path d="M12 56c2-11 10-17 20-17s18 6 20 17" fill="#ef4444"/></svg>`,
    );

  const i18nDict = {
    id: {
      nav_robux: "Top Up Robux",
      nav_products: "Produk",
      nav_review: "Review",
      nav_leaderboard: "Leaderboard",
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
      nav_leaderboard: "Leaderboard",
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
      rating: 5.0,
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

  const STATUSES_MERGED = ["MENUNGGU_BAYAR", "PENDING", "DIPROSES", "SIAP DIAMBIL", "SELESAI"];
  const PAYMENT_INFO_MERGED = {
    qris: "Scan QRIS Dinamis (deteksi lunas otomatis).",
    dana: "DANA: 082120455523 a.n. Farrel A.F",
    gopay: "GoPay: 082120455523 a.n. Farrel A.F",
    shopeepay: "ShopeePay: 082120455523 a.n. Farrel A.F",
    seabank: "SeaBank: 901432823323 a.n. Farrel A.F",
    ovo: "OVO: 082120455523 a.n. Farrel A.F",
  };

  const SESSION_DURATION_MS = 6 * 60 * 60 * 1000;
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
  let leaderboardRange = "month";
  let appliedDiscount = 0;
  let appliedVoucherId = "";
  const robloxCache = new Map();

  let reviewsData = (() => {
    try { return JSON.parse(localStorage.getItem("fawzyy_reviews")) || []; } catch (_) { return []; }
  })();

  const rp = (n) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Math.max(0, n || 0));
  const escM = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const assetUrl = (file) => `${ASSET_BASE}${String(file || "").replace(/^\/+/, "")}`;

  function maskName(raw) {
    const clean = String(raw || "Buyer").trim();
    if (clean.length <= 3) return `${clean[0] || "B"}***`;
    return `${clean.slice(0, 2)}${"*".repeat(Math.min(4, clean.length - 3))}${clean.slice(-2)}`;
  }

  function getTierBadge(totalSpent) {
    if (totalSpent >= 1000000) return { label: "Crazy Rich", cls: "tier-rich" };
    if (totalSpent >= 250000) return { label: "Sultan", cls: "tier-sultan" };
    return { label: "Langganan", cls: "tier-reg" };
  }

  function extractItemRbx(item) {
    const direct = Number(item?.rbxAmount || item?.rbx || item?.robux || 0);
    if (direct > 0) return direct;
    const name = String(item?.name || item?.title || "");
    if (!/\b(robux|rbx)\b/i.test(name)) return 0;
    const match = name.match(/(\d[\d.,]*)/);
    if (!match) return 0;
    const parsed = Number(match[1].replace(/[.,]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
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

  function stopQrisWatchers() {
    if (qrisPollTimer) { clearInterval(qrisPollTimer); qrisPollTimer = null; }
    if (qrisCountdownTimer) { clearInterval(qrisCountdownTimer); qrisCountdownTimer = null; }
  }

  function formatRemainingMs(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  // PAGE NAVIGATION (HOME vs LEADERBOARD TERPISAH)
  function setActivePage(page) {
    const isLb = page === "leaderboard";
    const homeEl = document.getElementById("homePageView");
    const lbEl = document.getElementById("leaderboardPageView");
    if (homeEl) homeEl.style.display = isLb ? "none" : "block";
    if (lbEl) lbEl.style.display = isLb ? "block" : "none";
    document.getElementById("navLeaderboardLink")?.classList.toggle("active", isLb);
    document.getElementById("mobileDrawer")?.classList.remove("open");
    if (isLb) renderLeaderboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const targetPage = el.dataset.pageNav || "home";
      const navCat = el.dataset.navCat;
      if (navCat) {
        mergedCategory = navCat;
        document.querySelectorAll("#categoryTabs [data-category]").forEach((b) => b.classList.toggle("active", b.dataset.category === navCat));
        renderGameList();
      }
      if (targetPage === "leaderboard") {
        e.preventDefault();
        setActivePage("leaderboard");
      } else {
        setActivePage("home");
      }
    });
  });
  document.getElementById("backToStoreFromLbBtn")?.addEventListener("click", () => setActivePage("home"));

  // KOIN FC
  function getCoinWalletMap() {
    try { return JSON.parse(localStorage.getItem("fawzyy_coin_wallets")) || {}; } catch (_) { return {}; }
  }
  function getUserCoins(email) {
    if (!email) return 0;
    return Number(getCoinWalletMap()[email.toLowerCase()] || 0);
  }
  async function setUserCoins(email, coins) {
    if (!email) return;
    const key = email.toLowerCase();
    const safeCoins = Math.max(0, Math.floor(coins));
    const map = getCoinWalletMap();
    map[key] = safeCoins;
    localStorage.setItem("fawzyy_coin_wallets", JSON.stringify(map));
    updateNavbarCoins();
    if (window.db && window.firebaseCollections) {
      try {
        await window.firebaseCollections.setDoc(
          window.firebaseCollections.doc(window.db, "user_wallets", key),
          { email: key, coins: safeCoins, updatedAt: Date.now() },
          { merge: true },
        );
      } catch (_) {}
    }
  }

  function checkUserSession() {
    const raw = localStorage.getItem("fawzyy_user_session");
    if (!raw) return null;
    try {
      const s = JSON.parse(raw);
      if (Date.now() - s.loginTime > SESSION_DURATION_MS) return null;
      return s;
    } catch (_) { return null; }
  }
  let currentUser = checkUserSession();

  function updateNavbarCoins() {
    const coins = currentUser?.email ? getUserCoins(currentUser.email) : 0;
    const pill = document.getElementById("navCoinValue");
    const menuCoin = document.getElementById("accountMenuCoins");
    if (pill) pill.textContent = coins.toLocaleString("id-ID");
    if (menuCoin) menuCoin.textContent = `${coins.toLocaleString("id-ID")} FC`;
  }

  // TELEGRAM NOTIF (via backend proxy aman)
  async function notifyTelegramOrder(order, eventLabel = "PESANAN BARU") {
    try {
      const itemsText = (order.items || []).map((i) => `• ${i.name} x${i.qty}`).join("\n");
      const text = [
        `🔔 *${eventLabel} — FAWZY STORE*`,
        `Order: \`${order.orderNo}\``,
        `Buyer: ${order.buyer || "-"}`,
        `Roblox: @${order.roblox || "-"}`,
        `Total: *${rp(order.total || 0)}*`,
        `Status: ${order.status || "MENUNGGU_BAYAR"}`,
        itemsText ? `Item:\n${itemsText}` : "",
      ].filter(Boolean).join("\n");

      await fetch("/api/telegram-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      });
    } catch (_) {}
  }

  // DROPDOWN AKUN
  const accountDropdown = document.getElementById("accountDropdown");
  function renderNavbarAuth() {
    const authNavActions = document.getElementById("authNavActions");
    const drawerAuth = document.getElementById("drawerAuthActions");
    const dict = i18nDict[currentLang];
    const reviewNameEl = document.getElementById("reviewName");
    if (!authNavActions) return;

    if (currentUser) {
      if (reviewNameEl) reviewNameEl.value = currentUser.name;
      const initial = (currentUser.name || "F").charAt(0).toUpperCase();
      authNavActions.innerHTML = `
        <button type="button" class="account-pill-btn" id="accountMenuTrigger">
          <span class="account-avatar-dot">${escM(initial)}</span>
          <span class="account-pill-name">${escM(currentUser.name)}</span>
          <i class="fa-solid fa-chevron-down" style="font-size:10px"></i>
        </button>`;
      if (drawerAuth) {
        drawerAuth.innerHTML = `<button type="button" class="btn-login" id="drawerOrdersBtn">Riwayat</button><button type="button" class="btn-register" id="drawerLogoutBtn">Keluar</button>`;
      }
      document.getElementById("accountMenuName").textContent = currentUser.name;
      document.getElementById("accountMenuEmail").textContent = currentUser.email || "-";
      document.getElementById("accountMenuAvatar").textContent = initial;
      updateNavbarCoins();

      document.getElementById("accountMenuTrigger")?.addEventListener("click", (e) => {
        e.stopPropagation();
        accountDropdown?.classList.toggle("open");
      });
      document.getElementById("drawerOrdersBtn")?.addEventListener("click", () => { renderMyOrdersMerged(); openMergedModal("myOrdersModal"); });
      document.getElementById("drawerLogoutBtn")?.addEventListener("click", () => {
        localStorage.removeItem("fawzyy_user_session");
        currentUser = null;
        renderNavbarAuth();
      });
    } else {
      if (reviewNameEl) reviewNameEl.value = "";
      const html = `<button type="button" class="btn-login" id="navLoginBtn">${dict.btn_login}</button><button type="button" class="btn-register" id="navRegisterBtn">${dict.btn_register}</button>`;
      authNavActions.innerHTML = html;
      if (drawerAuth) drawerAuth.innerHTML = html;
      document.querySelectorAll("#navLoginBtn, #drawerLoginBtn").forEach((b) => b.addEventListener("click", () => openAuthPage("login")));
      document.querySelectorAll("#navRegisterBtn, #drawerRegisterBtn").forEach((b) => b.addEventListener("click", () => openAuthPage("register")));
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
    renderAdminMerged();
    openMergedModal("adminModal");
  });
  document.getElementById("menuLogoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("fawzyy_user_session");
    currentUser = null;
    accountDropdown?.classList.remove("open");
    renderNavbarAuth();
    showThemeToast("Berhasil keluar");
  });

  // AUTH
  const authFullscreenPage = document.getElementById("authFullscreenPage");
  function openAuthPage(mode = "login") {
    authFullscreenPage?.classList.add("active");
    document.body.style.overflow = "hidden";
    const isLogin = mode === "login";
    document.getElementById("tabLoginBtn")?.classList.toggle("active", isLogin);
    document.getElementById("tabRegisterBtn")?.classList.toggle("active", !isLogin);
    document.getElementById("loginPanel")?.classList.toggle("active", isLogin);
    document.getElementById("registerPanel")?.classList.toggle("active", !isLogin);
  }
  function closeAuthPage() { authFullscreenPage?.classList.remove("active"); document.body.style.overflow = ""; }
  document.getElementById("tabLoginBtn")?.addEventListener("click", () => openAuthPage("login"));
  document.getElementById("tabRegisterBtn")?.addEventListener("click", () => openAuthPage("register"));
  document.getElementById("authCloseBtn")?.addEventListener("click", closeAuthPage);
  document.querySelectorAll(".toggle-pwd").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inp = btn.previousElementSibling;
      const ic = btn.querySelector("i");
      if (!inp || !ic) return;
      inp.type = inp.type === "password" ? "text" : "password";
      ic.className = inp.type === "password" ? "fa-regular fa-eye" : "fa-regular fa-eye-slash";
    });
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
            closeAuthPage();
            showThemeToast(`Masuk sebagai ${currentUser.name}`);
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
    const users = JSON.parse(localStorage.getItem("fawzyy_registered_users") || "[]");
    const found = users.find((u) => u.email.toLowerCase() === email);
    currentUser = { name: (found?.name || email.split("@")[0]).toUpperCase(), email, avatar: "", loginTime: Date.now() };
    localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
    renderNavbarAuth();
    closeAuthPage();
    showThemeToast(`Selamat datang, ${currentUser.name}`);
  });

  document.getElementById("formRegister")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    if (password !== document.getElementById("regConfirmPassword").value) return showThemeToast("Konfirmasi sandi tidak cocok!");
    const users = JSON.parse(localStorage.getItem("fawzyy_registered_users") || "[]");
    users.push({ name, email, password });
    localStorage.setItem("fawzyy_registered_users", JSON.stringify(users));
    e.target.reset();
    openAuthPage("login");
    showThemeToast("Akun terdaftar! Silakan masuk.");
  });

  // THEME & LANG & FAQ & SLIDER
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => document.getElementById("mobileDrawer")?.classList.toggle("open"));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("searchInput")?.focus();
    }
  });
  document.querySelectorAll(".faq-card").forEach((card) => {
    card.querySelector(".faq-trigger")?.addEventListener("click", () => card.classList.toggle("open"));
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

  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let slideIdx = 0;
  function showSlide(i) {
    if (!slides.length) return;
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === slideIdx));
    dots.forEach((d, n) => d.classList.toggle("active", n === slideIdx));
  }
  document.getElementById("nextBtn")?.addEventListener("click", () => showSlide(slideIdx + 1));
  document.getElementById("prevBtn")?.addEventListener("click", () => showSlide(slideIdx - 1));
  dots.forEach((d, n) => d.addEventListener("click", () => showSlide(n)));
  setInterval(() => showSlide(slideIdx + 1), 6500);

  // KOIN & VOUCHER
  function renderCoinsModal() {
    const box = document.getElementById("coinsModalBody");
    if (!box) return;
    if (!currentUser?.email) return (box.innerHTML = "<p>Login dulu untuk memakai koin FC.</p>");
    const coins = getUserCoins(currentUser.email);
    box.innerHTML = `
      <div class="merged-order-item" style="display:flex;justify-content:space-between;align-items:center">
        <div><strong>Saldo Koin Kamu</strong><div style="font-size:12px;color:var(--text-muted)">Dapat ${Math.round(COIN_REWARD_RATE * 100)}% dari order SELESAI</div></div>
        <strong style="color:#facc15;font-size:18px">${coins.toLocaleString("id-ID")} FC</strong>
      </div>
      ${COIN_VOUCHERS.map((v) => {
        const active = appliedVoucherId === v.id;
        return `
          <div class="merged-order-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div><strong>${escM(v.title)}</strong><div style="font-size:12px;color:var(--text-muted)">Butuh ${v.cost} FC</div></div>
            <button type="button" class="lang-toggle ${active ? "active" : ""}" data-redeem-voucher="${v.id}" ${coins < v.cost && !active ? "disabled" : ""}>
              ${active ? "Dipakai (Lepas)" : "Tukarkan"}
            </button>
          </div>`;
      }).join("")}`;
  }

  document.getElementById("coinsModalBody")?.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-redeem-voucher]");
    if (!btn || !currentUser?.email) return;
    const v = COIN_VOUCHERS.find((x) => x.id === btn.dataset.redeemVoucher);
    if (!v) return;
    const coins = getUserCoins(currentUser.email);
    if (appliedVoucherId === v.id) {
      appliedVoucherId = "";
      appliedDiscount = 0;
      await setUserCoins(currentUser.email, coins + v.cost);
      showThemeToast("Voucher dilepas, koin dikembalikan.");
    } else {
      if (coins < v.cost) return showThemeToast("Koin belum cukup.");
      appliedVoucherId = v.id;
      appliedDiscount = v.discount;
      await setUserCoins(currentUser.email, coins - v.cost);
      showThemeToast(`${v.title} aktif di checkout!`);
    }
    renderCoinsModal();
    renderCartMerged();
  });

  // LEADERBOARD
  function filterOrdersByRange(orders) {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    return orders.filter((o) => {
      if (String(o.status || "").toUpperCase() !== "SELESAI") return false;
      const t = Number(o.createdAt || 0);
      if (leaderboardRange === "today") return now - t <= dayMs;
      if (leaderboardRange === "week") return now - t <= 7 * dayMs;
      if (leaderboardRange === "month") return now - t <= 30 * dayMs;
      return true;
    });
  }

  function renderLeaderboard() {
    const podiumEl = document.getElementById("leaderboardPodium");
    const listEl = document.getElementById("leaderboardList");
    const countEl = document.getElementById("lbBuyerCount");
    if (!podiumEl || !listEl) return;

    const doneOrders = filterOrdersByRange(mergedOrders);
    const map = new Map();
    for (const o of doneOrders) {
      const key = String(o.email || o.roblox || o.buyer || "guest").toLowerCase();
      const prev = map.get(key) || {
        masked: maskName(o.buyer || o.roblox || "Buyer"),
        avatar: o.robloxAvatar || DEFAULT_FACE_AVATAR,
        totalSpent: 0,
        orderCount: 0,
      };
      prev.totalSpent += Number(o.total) || 0;
      prev.orderCount += 1;
      if (o.robloxAvatar) prev.avatar = o.robloxAvatar;
      map.set(key, prev);
    }

    const ranked = [...map.values()].sort((a, b) => b.totalSpent - a.totalSpent);
    if (countEl) countEl.textContent = `Top ${Math.min(25, ranked.length)} dari ${ranked.length} pembeli`;

    if (!ranked.length) {
      podiumEl.innerHTML = "";
      listEl.innerHTML = `<div class="tx-empty-state">Belum ada pesanan SELESAI pada periode ini.</div>`;
      return;
    }

    podiumEl.innerHTML = ranked.slice(0, 3).map((u, i) => {
      const rank = i + 1;
      const tier = getTierBadge(u.totalSpent);
      return `
        <div class="lb-podium-card rank-${rank}">
          ${rank === 1 ? `<div class="lb-crown"><i class="fa-solid fa-crown"></i></div>` : ""}
          <img src="${escM(u.avatar)}" alt="${escM(u.masked)}" class="lb-avatar" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
          <div class="lb-name">${escM(u.masked)}</div>
          <span class="lb-tier ${tier.cls}">${tier.label}</span>
          <div class="lb-total">${rp(u.totalSpent)}</div>
          <div class="lb-orders">${u.orderCount} pesanan</div>
          <div class="lb-pedestal">${rank}</div>
        </div>`;
    }).join("");

    listEl.innerHTML = ranked.slice(3, 12).map((u, i) => {
      const tier = getTierBadge(u.totalSpent);
      return `
        <div class="lb-row">
          <div class="lb-row-rank">${i + 4}</div>
          <img src="${escM(u.avatar)}" alt="${escM(u.masked)}" class="lb-row-avatar" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
          <div class="lb-row-info">
            <div class="lb-row-name">${escM(u.masked)} <span class="lb-tier ${tier.cls}">${tier.label}</span></div>
            <div class="lb-row-meta">${u.orderCount} pesanan</div>
          </div>
          <div class="lb-row-total">${rp(u.totalSpent)}</div>
        </div>`;
    }).join("");
  }

  document.getElementById("lbFilterBar")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lb-range]");
    if (!btn) return;
    leaderboardRange = btn.dataset.lbRange;
    document.querySelectorAll("#lbFilterBar [data-lb-range]").forEach((b) => b.classList.toggle("active", b === btn));
    renderLeaderboard();
  });

  // STATS & TX
  function renderStatsAndTx() {
    const dict = i18nDict[currentLang];
    const doneOrders = mergedOrders.filter((o) => String(o.status || "").toUpperCase() === "SELESAI");
    const totalRbx =
      BASE_RBX_OFFSET +
      doneOrders.reduce((sum, o) => {
        const items = Array.isArray(o.items) ? o.items : [];
        return sum + items.reduce((s, it) => s + extractItemRbx(it) * (Number(it.qty) || 1), 0);
      }, 0);
    const avgRating = reviewsData.length ? reviewsData.reduce((s, r) => s + (Number(r.rating) || 5), 0) / reviewsData.length : 0;

    document.getElementById("statRbxValue").textContent = totalRbx.toLocaleString("id-ID");
    document.getElementById("statOrdersValue").textContent = doneOrders.length.toLocaleString("id-ID");
    document.getElementById("statRatingValue").textContent = avgRating.toFixed(1);
    document.getElementById("statReviewsSub").textContent = `${dict.stat_reviews_sub_prefix} ${reviewsData.length} ${dict.stat_reviews_sub_suffix}`;

    const txGrid = document.getElementById("txGrid");
    if (txGrid) {
      txGrid.innerHTML = doneOrders.length
        ? doneOrders.slice(0, 3).map((o) => {
            const first = o.items?.[0] || { name: "Pesanan", image: DEFAULT_FACE_AVATAR };
            return `
              <div class="tx-card">
                <div class="tx-media">
                  <img src="${escM(assetUrl(first.image))}" class="tx-item-img" onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';" />
                  <div class="tx-buyer-avatar">${escM(maskName(o.buyer || o.roblox).charAt(0))}</div>
                </div>
                <div class="tx-details">
                  <div class="tx-item-title">${escM(first.name)}</div>
                  <div class="tx-meta">${escM(maskName(o.buyer || o.roblox))} • ${dict.tx_just_now}</div>
                  <div class="tx-price">${rp(o.total || 0)}</div>
                </div>
              </div>`;
          }).join("")
        : `<div class="tx-empty-state"><i class="fa-solid fa-receipt"></i><span>${dict.tx_empty}</span></div>`;
    }
    renderLeaderboard();
  }

  // CATALOG & CART
  function getGameMinPrice(game) {
    const prices = (game.items || []).map((i) => Number(i.price) || 0);
    return prices.length ? Math.min(...prices) : 0;
  }

  function renderGameList() {
    selectedGameId = null;
    document.getElementById("gameListView").style.display = "block";
    document.getElementById("gameDetailView").style.display = "none";
    document.getElementById("allCount").textContent = String(GAMES_CATALOG.length);
    const q = (document.getElementById("searchInput")?.value || document.getElementById("mobileSearchInput")?.value || "").trim().toLowerCase();
    const sort = document.getElementById("sortSelect")?.value || "popular";
    const list = GAMES_CATALOG.filter((g) => (mergedCategory === "all" || g.category === mergedCategory) && (!q || g.name.toLowerCase().includes(q)));
    if (sort === "low") list.sort((a, b) => getGameMinPrice(a) - getGameMinPrice(b));
    else if (sort === "high") list.sort((a, b) => getGameMinPrice(b) - getGameMinPrice(a));
    else if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => a.popular - b.popular);

    document.getElementById("gameGrid").innerHTML = list.map((g) => `
      <div class="game-card" data-open-game="${g.id}">
        <div class="game-card-cover"><img src="${escM(assetUrl(g.cover))}" alt="${escM(g.name)}" /><span class="game-card-pill">${escM(g.badge)}</span></div>
        <div class="game-card-body">
          <div class="game-card-title">${escM(g.name)}</div>
          <div class="game-card-sub">${g.comingSoon ? "Segera hadir" : `${g.items.length} item`} • ★ ${g.rating.toFixed(1)}</div>
          <div class="game-card-price">${g.comingSoon ? "Coming Soon" : `Mulai ${rp(getGameMinPrice(g))}`}</div>
        </div>
      </div>`).join("");
  }

  function openGameDetail(gameId) {
    const game = GAMES_CATALOG.find((g) => g.id === gameId);
    if (!game) return;
    selectedGameId = game.id;
    document.getElementById("gameListView").style.display = "none";
    document.getElementById("gameDetailView").style.display = "block";
    document.getElementById("detailGameImg").src = assetUrl(game.cover);
    document.getElementById("detailGameTitle").textContent = game.name;
    document.getElementById("detailGameDesc").textContent = game.desc;
    document.getElementById("detailGameStats").textContent = game.comingSoon ? "Coming Soon" : `★ ${game.rating.toFixed(1)} • ${game.items.length} item`;
    document.getElementById("detailGamePrice").textContent = game.comingSoon ? "Coming Soon" : `Mulai ${rp(getGameMinPrice(game))}`;

    if (game.comingSoon) {
      document.getElementById("gameItemsContainer").innerHTML = `<div class="tx-empty-state">Coming Soon</div>`;
      return;
    }
    const secs = [...new Set(game.items.map((i) => i.section))];
    document.getElementById("gameItemsContainer").innerHTML = secs.map((sec) => `
      <div class="game-section-title">${escM(sec)}</div>
      <div class="game-items-grid">${game.items.filter((i) => i.section === sec).map((it) => `
        <div class="merged-product-card">
          <img src="${escM(assetUrl(it.image))}" class="merged-product-img" />
          <strong>${escM(it.name)}</strong>
          <small style="color:var(--text-muted)">${escM(it.desc)}</small>
          <strong style="color:var(--accent-red)">${rp(it.price)}</strong>
          <button type="button" class="auth-submit-btn" data-add-item="${game.id}:${it.id}">+ Keranjang</button>
        </div>`).join("")}</div>`).join("");
  }

  document.getElementById("gameGrid")?.addEventListener("click", (e) => { const c = e.target.closest("[data-open-game]"); if (c) openGameDetail(c.dataset.openGame); });
  document.getElementById("backToGamesBtn")?.addEventListener("click", renderGameList);
  document.getElementById("categoryTabs")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-category]");
    if (!b) return;
    mergedCategory = b.dataset.category;
    document.querySelectorAll("#categoryTabs [data-category]").forEach((x) => x.classList.toggle("active", x === b));
    renderGameList();
  });
  document.getElementById("searchInput")?.addEventListener("input", renderGameList);
  document.getElementById("mobileSearchInput")?.addEventListener("input", renderGameList);
  document.getElementById("sortSelect")?.addEventListener("change", renderGameList);

  document.getElementById("gameItemsContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-item]");
    if (!btn) return;
    const [gid, iid] = btn.dataset.addItem.split(":");
    const game = GAMES_CATALOG.find((g) => g.id === gid);
    const item = game?.items.find((i) => String(i.id) === iid);
    if (!item) return;
    const found = mergedCart.find((c) => c.id === item.id && c.gameId === game.id);
    if (found) found.qty += 1;
    else mergedCart.push({ ...item, gameId: game.id, gameName: game.name, qty: 1 });
    renderCartMerged();
    showThemeToast(`${item.name} masuk keranjang`);
  });

  function renderCartMerged() {
    const subtotal = mergedCart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = Math.max(0, subtotal - appliedDiscount);
    const qty = mergedCart.reduce((s, i) => s + i.qty, 0);
    document.getElementById("cartCount").textContent = String(qty);
    document.getElementById("cartTotal").textContent = rp(total);
    document.getElementById("sidebarCartTotal").textContent = rp(total);
    document.getElementById("checkoutDiscountLabel").textContent = appliedDiscount ? `-${rp(appliedDiscount)}` : "Rp0";
    const html = mergedCart.length
      ? mergedCart.map((i, idx) => `<div class="merged-order-item merged-cart-row"><div><strong>${escM(i.name)}</strong><div style="font-size:11px;color:var(--text-muted)">${rp(i.price * i.qty)}</div></div><div class="merged-cart-controls"><button type="button" class="merged-qty-btn" data-dec="${idx}">-</button><span>${i.qty}</span><button type="button" class="merged-qty-btn" data-inc="${idx}">+</button></div></div>`).join("")
      : "<p>Keranjang kosong.</p>";
    document.getElementById("cartItems").innerHTML = html;
    document.getElementById("sidebarCartList").innerHTML = html;
  }

  const onCartQty = (e) => {
    const dec = e.target.closest("[data-dec]");
    const inc = e.target.closest("[data-inc]");
    if (dec) { const idx = Number(dec.dataset.dec); if (--mergedCart[idx].qty <= 0) mergedCart.splice(idx, 1); renderCartMerged(); }
    if (inc) { mergedCart[Number(inc.dataset.inc)].qty += 1; renderCartMerged(); }
  };
  document.getElementById("cartItems")?.addEventListener("click", onCartQty);
  document.getElementById("sidebarCartList")?.addEventListener("click", onCartQty);
  document.getElementById("clearGameCartBtn")?.addEventListener("click", () => { mergedCart = []; renderCartMerged(); });

  // MODALS & CHECKOUT
  function openMergedModal(id) {
    document.getElementById("mergedModalBackdrop").style.display = "flex";
    ["myOrdersModal", "cartModal", "paymentModal", "checkOrderModal", "adminModal", "coinsModal"].forEach((m) => {
      const el = document.getElementById(m);
      if (el) el.style.display = m === id ? "block" : "none";
    });
  }
  function closeMergedModal() { stopQrisWatchers(); document.getElementById("mergedModalBackdrop").style.display = "none"; }
  document.querySelectorAll("[data-close-merged]").forEach((b) => b.addEventListener("click", closeMergedModal));
  document.getElementById("openCartBtn")?.addEventListener("click", () => openMergedModal("cartModal"));
  document.getElementById("openCheckOrderBtn")?.addEventListener("click", () => openMergedModal("checkOrderModal"));

  async function handleCheckout() {
    if (!currentUser) { closeMergedModal(); return openAuthPage("login"); }
    if (!mergedCart.length) return showThemeToast("Keranjang masih kosong.");
    const roblox = (document.getElementById("robloxUsername")?.value || document.getElementById("sidebarRobloxInput")?.value || "Guest").trim();
    const subtotal = mergedCart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = Math.max(0, subtotal - appliedDiscount);
    const orderNo = `FS${Date.now().toString().slice(-8)}`;
    mergedCheckout = {
      orderNo,
      buyer: currentUser.name,
      email: currentUser.email,
      roblox,
      robloxAvatar: currentUser.avatar || DEFAULT_FACE_AVATAR,
      items: mergedCart.map(({ name, qty, price, image, rbxAmount }) => ({ name, qty, price, image, rbxAmount: rbxAmount || 0 })),
      subtotal,
      discount: appliedDiscount,
      total,
      createdAt: Date.now(),
      status: "MENUNGGU_BAYAR",
    };
    if (window.db && window.firebaseCollections) {
      const ref = await window.firebaseCollections.addDoc(window.firebaseCollections.collection(window.db, "orders"), mergedCheckout);
      mergedCheckout.firestoreId = ref.id;
    }
    await notifyTelegramOrder(mergedCheckout, "PESANAN MASUK");
    document.getElementById("modalOrderNo").textContent = orderNo;
    document.getElementById("modalTotalPay").textContent = `Total: ${rp(total)}`;
    document.getElementById("paymentInfoBox").innerHTML = `<div>${escM(PAYMENT_INFO_MERGED.qris)}</div><img src="qriss2.jpg" class="merged-qris-img" />`;
    openMergedModal("paymentModal");
  }
  document.getElementById("sidebarCheckoutBtn")?.addEventListener("click", handleCheckout);
  document.getElementById("modalCheckoutBtn")?.addEventListener("click", handleCheckout);

  document.getElementById("submitProofBtn")?.addEventListener("click", async () => {
    if (!mergedCheckout) return;
    if (window.db && window.firebaseCollections && mergedCheckout.firestoreId) {
      await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", mergedCheckout.firestoreId), { status: "PENDING" });
    }
    await notifyTelegramOrder({ ...mergedCheckout, status: "PENDING" }, "KONFIRMASI BAYAR");
    mergedCart = [];
    appliedDiscount = 0;
    appliedVoucherId = "";
    renderCartMerged();
    closeMergedModal();
    showThemeToast("Konfirmasi terkirim, admin & Telegram sudah dinotif!");
  });

  document.getElementById("searchInvoiceBtn")?.addEventListener("click", () => {
    const code = (document.getElementById("searchInvoiceInput")?.value || "").trim().toUpperCase();
    const found = mergedOrders.find((o) => (o.orderNo || "").toUpperCase() === code);
    document.getElementById("searchInvoiceResult").innerHTML = found
      ? `<div class="merged-order-item"><strong>${escM(found.orderNo)}</strong> — ${escM(found.status)} • ${rp(found.total || 0)}</div>`
      : "<p>ID FS tidak ditemukan.</p>";
  });

  function renderMyOrdersMerged() {
    const box = document.getElementById("myOrdersList");
    if (!box || !currentUser?.email) return;
    const mine = mergedOrders.filter((o) => (o.email || "").toLowerCase() === currentUser.email.toLowerCase());
    box.innerHTML = mine.length ? mine.map((o) => `<div class="merged-order-item"><strong>${escM(o.orderNo)}</strong> — ${escM(o.status)} • ${rp(o.total || 0)}</div>`).join("") : "<p>Belum ada pesanan.</p>";
  }

  function renderAdminMerged() {
    const box = document.getElementById("adminOrderList");
    if (!box) return;
    box.innerHTML = mergedOrders.map((o) => `
      <div class="merged-order-item">
        <strong>${escM(o.orderNo)}</strong> — <span style="color:#4ade80">${escM(o.status)}</span> (${rp(o.total || 0)})
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
          ${STATUSES_MERGED.map((st) => `<button type="button" class="lang-toggle" data-adm-id="${escM(o.id)}" data-adm-st="${st}">${st}</button>`).join("")}
        </div>
      </div>`).join("");
  }

  document.getElementById("adminOrderList")?.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-adm-id]");
    if (!btn || !window.db) return;
    const id = btn.dataset.admId;
    const status = btn.dataset.admSt;
    const order = mergedOrders.find((o) => o.id === id);
    const { doc, updateDoc } = window.firebaseCollections;
    await updateDoc(doc(window.db, "orders", id), { status });
    if (status === "SELESAI" && order?.email && !order.coinRewarded) {
      const reward = Math.max(10, Math.round((Number(order.total) || 0) * COIN_REWARD_RATE));
      await setUserCoins(order.email, getUserCoins(order.email) + reward);
      await updateDoc(doc(window.db, "orders", id), { coinRewarded: true });
      showThemeToast(`Order SELESAI! Buyer dapat +${reward} FC`);
    }
  });

  function renderReviewsMerged() {
    const list = document.getElementById("reviewsList");
    if (!list) return;
    list.innerHTML = reviewsData.length ? reviewsData.map((r) => `<div class="merged-order-item"><strong>${escM(r.name)}</strong> ${"⭐".repeat(Number(r.rating) || 5)}<p style="margin-top:4px">${escM(r.text)}</p></div>`).join("") : `<div class="tx-empty-state">Belum ada ulasan pembeli.</div>`;
  }

  document.getElementById("submitReviewBtn")?.addEventListener("click", () => {
    if (!currentUser) return openAuthPage("login");
    const text = (document.getElementById("reviewText")?.value || "").trim();
    if (!text) return showThemeToast("Tulis ulasan dulu.");
    reviewsData.unshift({ name: currentUser.name, rating: Number(document.getElementById("reviewRating")?.value || 5), text });
    localStorage.setItem("fawzyy_reviews", JSON.stringify(reviewsData));
    document.getElementById("reviewText").value = "";
    renderReviewsMerged();
    renderStatsAndTx();
  });

  function initFirestoreListeners() {
    if (!window.db || !window.firebaseCollections) return;
    const { collection, onSnapshot } = window.firebaseCollections;
    onSnapshot(collection(window.db, "orders"), (snap) => {
      mergedOrders = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      renderMyOrdersMerged();
      renderAdminMerged();
      renderStatsAndTx();
    });
  }

  window.addEventListener("firebase-ready", initFirestoreListeners);
  initFirestoreListeners();
  applyLanguage(currentLang);
  renderGameList();
  renderCartMerged();
  renderReviewsMerged();
  renderStatsAndTx();
});
