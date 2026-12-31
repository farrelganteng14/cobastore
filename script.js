(() => {
  "use strict";

  const ADMIN_EMAIL = "fawzybangkit@gmail.com";
  const GOOGLE_CLIENT_ID = "105396069630-56k98374a873d70g628c1g6r3g99k9c3.apps.googleusercontent.com";
  const DISCORD_CLIENT_ID = "1448545753774239784";
  const DISCORD_REDIRECT_URI = "https://fawzyy-store.firebaseapp.com";
  const PAYMENT_ACCOUNTS = {
    dana: "082120455523 (a.n Fawzy Store)",
    gopay: "082120455523 (a.n Fawzy Store)",
    shopeepay: "082120455523 (a.n Fawzy Store)",
    seabank: "901234567890 (a.n Fawzy Store)",
    ovo: "082120455523 (a.n Fawzy Store)",
  };

  const ORDER_STATUSES = [
    "MENUNGGU_KONFIRMASI",
    "PENDING",
    "DIPROSES",
    "SIAP DIAMBIL",
    "SELESAI",
  ];

  const STORAGE_KEYS = {
    THEME: "fawzyy_theme_v1",
    LANG: "fawzyy_lang_v1",
    SESSION: "fawzyy_user_session",
    USERS_DB: "fawzyy_users_db_v1",
    USER_META: "fawzyy_user_meta_v1",
    CART: "fawzyy_cart_v1",
    ORDERS_CACHE: "fawzyy_orders_cache_v1",
    REVIEWS_CACHE: "fawzyy_reviews_cache_v1",
  };

  const RANKS = [
    { name: "Pemula", min: 0, discount: 0 },
    { name: "Langganan", min: 150000, discount: 0.03 },
    { name: "VIP", min: 500000, discount: 0.06 },
    { name: "Sultan", min: 1500000, discount: 0.1 },
  ];

  const GAME_CATALOG = [
    {
      id: "drag-drive",
      name: "Drag Drive Simulator",
      category: "gift",
      cover: "poster.jpg",
      badge: "GIFT IN GAME",
      desc: "Gift mobil, tuning, dan item di Drag Drive Simulator langsung ke akun Roblox kamu.",
      stats: "Proses cepat • Server siap join",
      items: [
        { id: "dds-1", name: "Starter Pack Gift", category: "gift", price: 15000, img: "poster.jpg", desc: "Paket gift awal untuk pemula." },
        { id: "dds-2", name: "Pro Tuning Gift", category: "gift", price: 35000, img: "poster.jpg", desc: "Upgrade performa & tampilan." },
        { id: "dds-3", name: "Sultan Garage Gift", category: "gift", price: 75000, img: "poster.jpg", desc: "Bundle item eksklusif." },
      ],
    },
    {
      id: "robux-pkg",
      name: "Robux Instant / Gamepass",
      category: "robux",
      cover: "robux.jpg",
      badge: "ROBUX",
      desc: "Top up Robux & Gamepass dengan pencatatan order otomatis.",
      stats: "Minimal fleksibel • Aman",
      items: [
        { id: "rbx-80", name: "80 Robux", category: "robux", price: 16000, img: "robux.jpg", desc: "Paket hemat 80 RBX." },
        { id: "rbx-240", name: "240 Robux", category: "robux", price: 46000, img: "robux.jpg", desc: "Paket 240 RBX." },
        { id: "rbx-500", name: "500 Robux", category: "robux", price: 92000, img: "500.jpg", desc: "Paket populer 500 RBX." },
        { id: "rbx-1000", name: "1000 Robux", category: "robux", price: 180000, img: "robux.jpg", desc: "Paket besar 1000 RBX." },
      ],
    },
    {
      id: "fish-it",
      name: "Fish It!",
      category: "gift",
      cover: "wel2.jpg",
      badge: "GIFT IN GAME",
      desc: "Item & gift in-game untuk Fish It!",
      stats: "Ready stock",
      items: [
        { id: "fi-1", name: "Rod Bundle", category: "gift", price: 25000, img: "wel2.jpg", desc: "Bundle item memancing." },
      ],
    },
    {
      id: "cdid",
      name: "Car Driving Indonesia",
      category: "gift",
      cover: "wel1.jpg",
      badge: "GIFT IN GAME",
      desc: "Gift & paket CDID.",
      stats: "Ready stock",
      items: [
        { id: "cdid-1", name: "CDID Gift Pack", category: "gift", price: 20000, img: "wel1.jpg", desc: "Gift in-game CDID." },
      ],
    },
  ];

  const I18N = {
    id: {
      search_placeholder: "Cari game favoritmu...",
      nav_robux: "Top Up Robux",
      nav_products: "Produk",
      nav_review: "Review",
      stat_rbx_title: "RBX Terjual",
      stat_rbx_sub: "Akumulasi Robux sukses terkirim",
      stat_orders_title: "Total Pesanan",
      stat_orders_sub: "Transaksi selesai terverifikasi",
      stat_rating_title: "Rating Toko",
      live_tx_title: "Transaksi Sukses Terbaru",
      live_tx_badge: "REAL-TIME VERIFIED",
      faq_kicker: "BANTUAN & INFO",
      faq_title: "Pertanyaan yang Sering Ditanyakan",
      faq_subtitle: "Info singkat seputar order, pengiriman, dan cara belanja di fawzyystore",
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
    },
    en: {
      search_placeholder: "Search your favorite game...",
      nav_robux: "Robux Top Up",
      nav_products: "Products",
      nav_review: "Reviews",
      stat_rbx_title: "RBX Sold",
      stat_rbx_sub: "Total Robux delivered",
      stat_orders_title: "Total Orders",
      stat_orders_sub: "Verified completed orders",
      stat_rating_title: "Store Rating",
      live_tx_title: "Latest Completed Orders",
      live_tx_badge: "REAL-TIME VERIFIED",
      faq_kicker: "HELP & INFO",
      faq_title: "Frequently Asked Questions",
      faq_subtitle: "Quick info about orders, delivery, and shopping at fawzyystore",
      cta_pill: "READY TO TOP UP",
      cta_title: 'Top Up <span class="cta-highlight">Robux &amp; Gamepass</span> Now',
      cta_desc: "Pick your favorite bundle at fawzyystore or ask admin first.",
      cta_btn_primary: '<i class="fa-solid fa-bolt"></i><span>Start Top Up</span>',
      cta_btn_secondary: '<i class="fa-regular fa-comment-dots"></i><span>Ask admin</span>',
      footer_about: "Robux, gamepass, and in-game item store with transparent order tracking.",
      footer_status: "Online • Ready to Process",
      footer_nav_title: "Navigation",
      footer_faq_link: "FAQ",
      footer_help_title: "fawzyystore Admin Contact",
      footer_wa_admin: "Admin WhatsApp",
      footer_help_center: "Help Center (FAQ)",
      footer_note: "Save your payment proof when ordering for faster verification.",
      footer_copy: "© 2026 fawzyystore. All rights reserved.",
    },
  };

  let state = {
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "id",
    session: readJson(STORAGE_KEYS.SESSION, null),
    cart: readJson(STORAGE_KEYS.CART, []),
    orders: readJson(STORAGE_KEYS.ORDERS_CACHE, []),
    reviews: readJson(STORAGE_KEYS.REVIEWS_CACHE, []),
    users: [],
    activeCategory: "all",
    sortBy: "popular",
    searchQuery: "",
    activeGameId: null,
    itemSearch: "",
    pendingCheckoutOrder: null,
    lbPeriod: "month",
    lbCustomStart: null,
    lbCustomEnd: null,
    verifiedRoblox: { username: "", displayName: "", id: null, avatar: "", ok: false },
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function formatRp(n) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(n) || 0);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function maskName(name) {
    const clean = String(name || "").trim();
    if (clean.length <= 3) return `${clean.slice(0, 1)}***`;
    return `${clean.slice(0, 2)}****${clean.slice(-2)}`;
  }

  function showToast(msg) {
    const toast = document.getElementById("themeToast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function isAdmin() {
    return Boolean(state.session?.email && state.session.email.toLowerCase() === ADMIN_EMAIL);
  }

  function getUserMetaMap() {
    return readJson(STORAGE_KEYS.USER_META, {});
  }

  function getCurrentUserMeta() {
    if (!state.session?.email) return { wa: "", publicName: true, devices: [], coins: 0, coinHistory: [] };
    const map = getUserMetaMap();
    const key = state.session.email.toLowerCase();
    return map[key] || { wa: "", publicName: true, devices: [], coins: 0, coinHistory: [] };
  }

  function saveCurrentUserMeta(patch) {
    if (!state.session?.email) return;
    const map = getUserMetaMap();
    const key = state.session.email.toLowerCase();
    map[key] = { ...getCurrentUserMeta(), ...patch };
    writeJson(STORAGE_KEYS.USER_META, map);
  }

  function recordCurrentDevice() {
    if (!state.session?.email) return;
    const meta = getCurrentUserMeta();
    const label = `${navigator.platform || "Device"} • ${/Mobile|Android/i.test(navigator.userAgent) ? "Mobile" : "Desktop"}`;
    const list = Array.isArray(meta.devices) ? meta.devices : [];
    const existing = list.find((d) => d.label === label);
    if (existing) existing.lastSeen = Date.now();
    else list.unshift({ id: `dev-${Date.now().toString(36)}`, label, lastSeen: Date.now() });
    saveCurrentUserMeta({ devices: list.slice(0, 8) });
  }

  function getCompletedOrdersForEmail(email) {
    if (!email) return [];
    const target = email.toLowerCase();
    return state.orders.filter(
      (o) => String(o.email || "").toLowerCase() === target && String(o.status || "").toUpperCase() === "SELESAI"
    );
  }

  function getRankInfo(totalSpend) {
    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (totalSpend >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.max(0, Math.round(((totalSpend - current.min) / (next.min - current.min)) * 100)))
      : 100;
    return { current, next, pct };
  }

  /* THEME & LANG */
  function applyTheme(theme, animate = false) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    writeJson(STORAGE_KEYS.THEME, state.theme);
    const label = document.getElementById("themeTextLabel");
    if (label) label.textContent = state.theme === "light" ? "Tema Gelap" : "Tema Terang";

    if (animate) {
      const overlay = document.getElementById("themeWipeOverlay");
      if (overlay) {
        overlay.style.background = state.theme === "light" ? "#ffffff" : "#0b0b0d";
        overlay.classList.add("active");
        setTimeout(() => overlay.classList.remove("active"), 750);
      }
      showToast(state.theme === "light" ? "Tema terang aktif" : "Tema gelap aktif");
    }
  }

  function applyLang(lang) {
    state.lang = lang === "en" ? "en" : "id";
    writeJson(STORAGE_KEYS.LANG, state.lang);
    const dict = I18N[state.lang] || I18N.id;
    const flag = document.getElementById("langFlag");
    const label = document.getElementById("langLabel");
    if (label) label.textContent = state.lang.toUpperCase();
    if (flag) {
      flag.innerHTML =
        state.lang === "id"
          ? `<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#dc2626"/><rect y="12" width="24" height="12" fill="#ffffff"/></svg>`
          : `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#1d4ed8"/><rect y="10" width="24" height="4" fill="#ffffff"/><rect x="10" width="4" height="24" fill="#ffffff"/></svg>`;
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
  }

  /* AUTH */
  function openAuth(mode = "login") {
    const page = document.getElementById("authFullscreenPage");
    if (!page) return;
    page.classList.add("active");
    document.body.style.overflow = "hidden";
    switchAuthTab(mode);
  }

  function closeAuth() {
    const page = document.getElementById("authFullscreenPage");
    if (!page) return;
    page.classList.remove("active");
    document.body.style.overflow = "";
  }

  function switchAuthTab(mode) {
    const isLogin = mode === "login";
    document.getElementById("tabLoginBtn")?.classList.toggle("active", isLogin);
    document.getElementById("tabRegisterBtn")?.classList.toggle("active", !isLogin);
    document.getElementById("loginPanel")?.classList.toggle("active", isLogin);
    document.getElementById("registerPanel")?.classList.toggle("active", !isLogin);
  }

  function setSession(user) {
    state.session = user;
    writeJson(STORAGE_KEYS.SESSION, user);
    recordCurrentDevice();
    renderNavbarAuth();
    syncReviewNameInput();
  }

  function logout() {
    state.session = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    renderNavbarAuth();
    syncReviewNameInput();
    showToast("Kamu telah keluar.");
  }

  function syncReviewNameInput() {
    const input = document.getElementById("reviewName");
    if (!input) return;
    input.value = state.session?.name || state.session?.email || "";
  }

  function renderNavbarAuth() {
    const wrap = document.getElementById("authNavActions");
    const drawerAuth = document.getElementById("drawerAuthActions");
    if (!wrap) return;

    if (!state.session) {
      wrap.innerHTML = `
        <button type="button" class="btn-login" id="navLoginBtn">Masuk</button>
        <button type="button" class="btn-register" id="navRegisterBtn">Daftar</button>
      `;
      document.getElementById("navLoginBtn")?.addEventListener("click", () => openAuth("login"));
      document.getElementById("navRegisterBtn")?.addEventListener("click", () => openAuth("register"));
      if (drawerAuth) {
        drawerAuth.innerHTML = `
          <button type="button" class="btn-login" id="drawerLoginBtn">Masuk</button>
          <button type="button" class="btn-register" id="drawerRegisterBtn">Daftar</button>
        `;
        document.getElementById("drawerLoginBtn")?.addEventListener("click", () => openAuth("login"));
        document.getElementById("drawerRegisterBtn")?.addEventListener("click", () => openAuth("register"));
      }
      return;
    }

    const displayName = state.session.name || state.session.email.split("@")[0];
    const initial = displayName.charAt(0).toUpperCase();
    const doneOrders = getCompletedOrdersForEmail(state.session.email);
    const totalSpend = doneOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const rank = getRankInfo(totalSpend);

    wrap.innerHTML = `
      <div class="account-menu-wrap" id="accountMenuWrap">
        <button type="button" class="account-trigger-btn" id="accountTriggerBtn" aria-expanded="false">
          <span class="account-avatar-dot">${escapeHtml(initial)}</span>
          <span>${escapeHtml(displayName)}</span>
          <i class="fa-solid fa-chevron-down" style="font-size:10px"></i>
        </button>
        <div class="account-dropdown-panel" id="accountDropdownPanel">
          <div class="account-dropdown-header">
            <div class="account-dropdown-name">${escapeHtml(displayName)}</div>
            <div class="account-dropdown-email">${escapeHtml(state.session.email)} • ${rank.current.name}</div>
          </div>
          <a href="orders.html" target="_blank" rel="noopener noreferrer" class="account-dropdown-item">
            <i class="fa-regular fa-file-lines"></i> Pesanan
          </a>
          <a href="servers.html" target="_blank" rel="noopener noreferrer" class="account-dropdown-item">
            <i class="fa-solid fa-gamepad"></i> Daftar Server
          </a>
          <button type="button" class="account-dropdown-item" data-auth-action="account">
            <i class="fa-regular fa-user"></i> Profil
          </button>
          <button type="button" class="account-dropdown-item" data-auth-action="settings">
            <i class="fa-solid fa-gear"></i> Pengaturan
          </button>
          <button type="button" class="account-dropdown-item" data-auth-action="coins">
            <i class="fa-solid fa-coins"></i> Koin
          </button>
          ${
            isAdmin()
              ? `<button type="button" class="account-dropdown-item" data-auth-action="admin">
                   <i class="fa-solid fa-shield-halved"></i> Panel Admin
                 </button>`
              : ""
          }
          <button type="button" class="account-dropdown-item danger" data-auth-action="logout">
            <i class="fa-solid fa-right-from-bracket"></i> Keluar
          </button>
        </div>
      </div>
    `;

    const trigger = document.getElementById("accountTriggerBtn");
    const panel = document.getElementById("accountDropdownPanel");
    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      panel?.classList.toggle("open");
    });
    panel?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-auth-action]");
      if (!btn) return;
      panel.classList.remove("open");
      const act = btn.getAttribute("data-auth-action");
      if (act === "account") openMergedModal("accountModal", () => switchAccountTab("profile"));
      else if (act === "settings") openMergedModal("accountModal", () => switchAccountTab("settings"));
      else if (act === "coins") openMergedModal("accountModal", () => switchAccountTab("coins"));
      else if (act === "admin") openMergedModal("adminModal", renderAdminPanel);
      else if (act === "logout") logout();
    });

    if (drawerAuth) {
      drawerAuth.innerHTML = `<button type="button" class="btn-register" id="drawerLogoutBtn">Keluar (${escapeHtml(displayName)})</button>`;
      document.getElementById("drawerLogoutBtn")?.addEventListener("click", logout);
    }
  }

  /* MODALS */
  function openMergedModal(modalId, onOpen) {
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (!backdrop) return;
    backdrop.classList.toggle("fullscreen-mode", modalId === "leaderboardModal");
    backdrop.style.display = "flex";
    document.body.style.overflow = "hidden";
    backdrop.querySelectorAll(".merged-modal-card").forEach((c) => {
      c.style.display = c.id === modalId ? "block" : "none";
    });
    if (typeof onOpen === "function") onOpen();
  }

  function closeMergedModal() {
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (!backdrop) return;
    backdrop.classList.remove("fullscreen-mode");
    backdrop.style.display = "none";
    document.body.style.overflow = "";
  }

  /* ACCOUNT MODAL TABS */
  function switchAccountTab(tab) {
    document.querySelectorAll("#accountTabs .lang-toggle").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-acc-tab") === tab);
    });
    document.getElementById("accTabProfile").style.display = tab === "profile" ? "block" : "none";
    document.getElementById("accTabSettings").style.display = tab === "settings" ? "block" : "none";
    document.getElementById("accTabDevices").style.display = tab === "devices" ? "block" : "none";
    document.getElementById("accTabCoins").style.display = tab === "coins" ? "block" : "none";

    if (!state.session) return;
    const meta = getCurrentUserMeta();
    const doneOrders = getCompletedOrdersForEmail(state.session.email);
    const totalSpend = doneOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const rank = getRankInfo(totalSpend);
    const name = state.session.name || state.session.email.split("@")[0];

    document.getElementById("accAvatarBadge").textContent = name.charAt(0).toUpperCase();
    document.getElementById("accDisplayName").textContent = name;
    document.getElementById("accRankBadge").textContent = `${rank.current.name} (-${Math.round(rank.current.discount * 100)}%)`;
    document.getElementById("accEmailText").textContent = state.session.email;
    document.getElementById("accTotalSpend").textContent = formatRp(totalSpend);
    document.getElementById("accDoneOrders").textContent = String(doneOrders.length);
    document.getElementById("accRankPct").textContent = `${rank.pct}%`;
    document.getElementById("accRankBar").style.width = `${rank.pct}%`;
    document.getElementById("accRankProgressText").textContent = rank.next
      ? `Menuju ${rank.next.name} (${formatRp(Math.max(0, rank.next.min - totalSpend))} lagi)`
      : "Rank tertinggi tercapai";

    const hasReview = state.reviews.some((r) => (r.email || "").toLowerCase() === state.session.email.toLowerCase());
    const ach = [
      { title: "Order Pertama", ok: doneOrders.length >= 1 },
      { title: "5 Order Selesai", ok: doneOrders.length >= 5 },
      { title: "Ulasan Pertama", ok: hasReview },
      { title: "Rank VIP+", ok: totalSpend >= 500000 },
    ];
    document.getElementById("accAchievements").innerHTML = ach
      .map(
        (a) => `<div class="achievement-chip ${a.ok ? "unlocked" : ""}">
          <strong>${a.ok ? "✓" : "○"} ${a.title}</strong>
        </div>`
      )
      .join("");

    document.getElementById("accEditName").value = name;
    document.getElementById("accEditWa").value = meta.wa || "";
    document.getElementById("accPublicNameToggle").checked = meta.publicName !== false;

    const devs = Array.isArray(meta.devices) ? meta.devices : [];
    document.getElementById("accDevicesList").innerHTML = devs.length
      ? devs.map((d) => `<div class="device-row"><span>${escapeHtml(d.label)}</span><span class="live-badge">AKTIF</span></div>`).join("")
      : `<div class="device-row"><span>Perangkat ini</span><span class="live-badge">AKTIF</span></div>`;

    document.getElementById("accCoinBalance").textContent = `${Number(meta.coins || 0)} Koin`;
    const hist = Array.isArray(meta.coinHistory) ? meta.coinHistory : [];
    document.getElementById("accCoinHistory").innerHTML = hist.length
      ? hist.map((h) => `<div class="merged-order-item"><strong>${escapeHtml(h.note)}</strong><div style="font-size:11.5px;color:var(--text-muted)">${h.amount > 0 ? "+" : ""}${h.amount} Koin</div></div>`).join("")
      : `<div class="merged-order-item" style="font-size:12px;color:var(--text-muted)">Belum ada riwayat koin.</div>`;
  }

  /* LEADERBOARD FULLSCREEN ALA REFERENSI */
  function getPeriodStartMs(period) {
    const now = new Date();
    if (period === "today") return Date.now() - 86400000;
    if (period === "week") return Date.now() - 7 * 86400000;
    if (period === "month") return new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    if (period === "year") return new Date(now.getFullYear(), 0, 1).getTime();
    return 0;
  }

  function renderLeaderboardModal() {
    const box = document.getElementById("leaderboardList");
    if (!box) return;
    const metaMap = getUserMetaMap();
    const startMs = state.lbPeriod === "custom" ? state.lbCustomStart || 0 : getPeriodStartMs(state.lbPeriod);
    const endMs = state.lbPeriod === "custom" ? state.lbCustomEnd || Infinity : Infinity;

    const doneOrders = state.orders.filter((o) => {
      if (String(o.status || "").toUpperCase() !== "SELESAI") return false;
      const t = Number(o.createdAt || 0);
      if (state.lbPeriod === "all") return true;
      return t >= startMs && t <= endMs;
    });

    const map = new Map();
    doneOrders.forEach((o) => {
      const key = (o.email || o.roblox || "guest").toLowerCase();
      const meta = metaMap[key] || {};
      const showPub = meta.publicName !== false;
      const rawLabel = o.userName || o.roblox || (o.email ? o.email.split("@")[0] : "Pembeli");
      const label = showPub ? maskName(rawLabel) : "Pembeli Anonim";
      const cur = map.get(key) || {
        key,
        name: label,
        total: 0,
        count: 0,
        photo: meta.photo || "logo.jpg",
      };
      cur.total += Number(o.total) || 0;
      cur.count += 1;
      map.set(key, cur);
    });

    const rows = Array.from(map.values()).sort((a, b) => b.total - a.total);
    if (!rows.length) {
      box.innerHTML = `<div class="merged-order-item" style="text-align:center">Belum ada transaksi selesai pada periode ini.</div>`;
      return;
    }

    const top3 = rows.slice(0, 3);
    const rest = rows.slice(3, 25);

    const myKey = state.session?.email ? state.session.email.toLowerCase() : "";
    const myIdx = myKey ? rows.findIndex((r) => r.key === myKey) : -1;
    const myEntry = myIdx >= 0 ? rows[myIdx] : null;

    const podiumOrder = [1, 0, 2]; // #2 kiri, #1 tengah, #3 kanan
    const podiumHtml = `
      <div class="lb-podium-stage">
        <div class="lb-podium-grid">
          ${podiumOrder
            .map((idx) => {
              const p = top3[idx];
              if (!p) return "";
              const rankNum = idx + 1;
              const rankInfo = getRankInfo(p.total);
              return `
                <div class="lb-podium-card rank-${rankNum}">
                  ${rankNum === 1 ? `<div class="lb-crown-top"><i class="fa-solid fa-crown"></i></div>` : ""}
                  <img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}" class="lb-podium-avatar" onerror="this.src='logo.jpg'" />
                  <strong>${escapeHtml(p.name)}</strong>
                  <span class="lb-rank-chip">${rankInfo.current.name}</span>
                  <div class="lb-podium-amount">${formatRp(p.total)}</div>
                  <span style="font-size:11.5px;color:var(--text-muted)">${p.count} pesanan</span>
                  <div class="lb-podium-pedestal">${rankNum}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="lb-my-rank-box">
        <div class="lb-my-rank-label">Peringkat kamu</div>
        <div class="lb-my-rank-card">
          <div style="display:flex;align-items:center;gap:12px">
            <strong style="font-size:16px;width:24px;text-align:center">${myIdx >= 0 ? `#${myIdx + 1}` : "-"}</strong>
            <span class="account-avatar-dot" style="width:36px;height:36px;font-size:14px">${escapeHtml((state.session?.name || "F").charAt(0).toUpperCase())}</span>
            <div>
              <strong>${escapeHtml(state.session?.name || "Fawzy Store")}</strong>
              <div style="font-size:12px;color:var(--text-muted)">${myEntry ? `${myEntry.count} pesanan` : "0 pesanan"}</div>
            </div>
          </div>
          <strong style="font-size:16px">${formatRp(myEntry ? myEntry.total : 0)}</strong>
        </div>
      </div>

      <div class="lb-cta-bar">
        <div>
          <strong>Mau masuk leaderboard?</strong>
          <div style="font-size:12.5px;color:var(--text-muted)">Belanja sekarang, nama kamu bisa muncul di sini</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="cta-btn-primary" id="lbGoRobuxBtn"><i class="fa-solid fa-coins"></i> Top Up Robux</button>
          <button type="button" class="cta-btn-secondary" id="lbGoGiftBtn"><i class="fa-solid fa-gift"></i> Gift In Game</button>
        </div>
      </div>
    `;

    const rightHtml = `
      <div>
        <div class="lb-right-head">
          <strong>Peringkat lainnya</strong>
          <span style="font-size:12px;color:var(--text-muted)">Top ${Math.min(25, rows.length)} dari ${rows.length} pembeli</span>
        </div>
        ${
          rest.length
            ? rest
                .map(
                  (r, i) => `
                    <div class="lb-row">
                      <span class="lb-rank">${i + 4}</span>
                      <img src="${escapeHtml(r.photo)}" alt="${escapeHtml(r.name)}" class="lb-avatar" onerror="this.src='logo.jpg'" />
                      <div class="lb-info">
                        <div class="lb-name">${escapeHtml(r.name)}</div>
                        <div class="lb-meta">${r.count} pesanan</div>
                      </div>
                      <div class="lb-score">${formatRp(r.total)}</div>
                    </div>
                  `
                )
                .join("")
            : `<div class="merged-order-item" style="font-size:12.5px;color:var(--text-muted)">Belum ada peringkat di bawah Top 3.</div>`
        }
      </div>
    `;

    box.innerHTML = `<div class="lb-full-grid"><div>${podiumHtml}</div>${rightHtml}</div>`;

    document.getElementById("lbGoRobuxBtn")?.addEventListener("click", () => {
      closeMergedModal();
      state.activeCategory = "robux";
      state.activeGameId = null;
      renderCatalog();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("lbGoGiftBtn")?.addEventListener("click", () => {
      closeMergedModal();
      state.activeCategory = "gift";
      state.activeGameId = null;
      renderCatalog();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* STATS & LIVE FEED */
  function renderStatsAndFeed() {
    const doneOrders = state.orders.filter((o) => String(o.status || "").toUpperCase() === "SELESAI");
    let rbxTotal = 0;
    doneOrders.forEach((o) => {
      (o.items || []).forEach((it) => {
        const m = String(it.name || "").match(/(\d+)\s*robux/i);
        if (m) rbxTotal += Number(m[1]) * (Number(it.qty) || 1);
      });
    });

    const avgRating = state.reviews.length
      ? (state.reviews.reduce((s, r) => s + (Number(r.rating) || 5), 0) / state.reviews.length).toFixed(1)
      : "5.0";

    document.getElementById("statRbxValue").textContent = rbxTotal.toLocaleString("id-ID");
    document.getElementById("statOrdersValue").textContent = doneOrders.length.toLocaleString("id-ID");
    document.getElementById("statRatingValue").textContent = avgRating;
    document.getElementById("statReviewsSub").textContent = `Dari ${state.reviews.length} ulasan pembeli`;

    const txGrid = document.getElementById("txGrid");
    if (!txGrid) return;
    const recent = doneOrders.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 6);
    if (!recent.length) {
      txGrid.innerHTML = `<div class="tx-empty-state"><i class="fa-solid fa-receipt"></i><span>Belum ada transaksi selesai terbaru.</span></div>`;
      return;
    }
    txGrid.innerHTML = recent
      .map((o) => {
        const first = (o.items && o.items[0]) || { name: "Order", img: "logo.jpg" };
        const buyer = o.roblox || o.userName || "Buyer";
        return `
          <div class="tx-card">
            <div class="tx-media">
              <img src="${escapeHtml(first.img || "logo.jpg")}" alt="${escapeHtml(first.name)}" class="tx-item-img" />
              <span class="tx-buyer-avatar">${escapeHtml(buyer.charAt(0).toUpperCase())}</span>
            </div>
            <div class="tx-details">
              <div class="tx-item-title">${escapeHtml(first.name)}</div>
              <div class="tx-meta">${escapeHtml(buyer)} • ${escapeHtml(o.orderNo || "")}</div>
              <div class="tx-price">${formatRp(o.total)}</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* CATALOG & DETAIL */
  function getFilteredGames() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = GAME_CATALOG.filter((g) => {
      if (state.activeCategory !== "all" && g.category !== state.activeCategory) return false;
      if (!q) return true;
      return g.name.toLowerCase().includes(q) || g.items.some((it) => it.name.toLowerCase().includes(q));
    });
    if (state.sortBy === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    if (state.sortBy === "low") list.sort((a, b) => Math.min(...a.items.map((i) => i.price)) - Math.min(...b.items.map((i) => i.price)));
    if (state.sortBy === "high") list.sort((a, b) => Math.max(...a.items.map((i) => i.price)) - Math.max(...b.items.map((i) => i.price)));
    return list;
  }

  function renderCatalog() {
    document.getElementById("allCount").textContent = String(GAME_CATALOG.length);
    const listView = document.getElementById("gameListView");
    const detailView = document.getElementById("gameDetailView");

    if (state.activeGameId) {
      const game = GAME_CATALOG.find((g) => g.id === state.activeGameId);
      if (game) {
        listView.style.display = "none";
        detailView.style.display = "block";
        document.getElementById("detailGameImg").src = game.cover;
        document.getElementById("detailGameBadge").textContent = game.badge;
        document.getElementById("detailGameTitle").textContent = game.name;
        document.getElementById("detailGameDesc").textContent = game.desc;
        document.getElementById("detailGameStats").textContent = game.stats;
        const minPrice = Math.min(...game.items.map((i) => i.price));
        document.getElementById("detailGamePrice").textContent = `Mulai ${formatRp(minPrice)}`;

        const q = state.itemSearch.trim().toLowerCase();
        const items = game.items.filter((it) => !q || it.name.toLowerCase().includes(q));
        document.getElementById("gameItemsContainer").innerHTML = `
          <h4 class="game-section-title">Pilihan Item (${items.length})</h4>
          <div class="game-items-grid">
            ${items
              .map(
                (it) => `
                  <div class="merged-product-card">
                    <img src="${escapeHtml(it.img || game.cover)}" alt="${escapeHtml(it.name)}" class="merged-product-img" />
                    <strong>${escapeHtml(it.name)}</strong>
                    <div style="font-size:11.5px;color:var(--text-muted)">${escapeHtml(it.desc || "")}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
                      <strong style="color:var(--accent-red)">${formatRp(it.price)}</strong>
                      <button type="button" class="lang-toggle active" data-add-item="${escapeHtml(it.id)}">+ Keranjang</button>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        `;
        renderSidebarCart();
        return;
      }
    }

    listView.style.display = "block";
    detailView.style.display = "none";
    const games = getFilteredGames();
    document.getElementById("gameGrid").innerHTML = games
      .map((g) => {
        const minPrice = Math.min(...g.items.map((i) => i.price));
        return `
          <div class="game-card" data-open-game="${escapeHtml(g.id)}">
            <div class="game-card-cover">
              <img src="${escapeHtml(g.cover)}" alt="${escapeHtml(g.name)}" />
              <span class="game-card-pill">${escapeHtml(g.badge)}</span>
            </div>
            <div class="game-card-body">
              <div class="game-card-title">${escapeHtml(g.name)}</div>
              <div class="game-card-sub">${g.items.length} item tersedia</div>
              <div class="game-card-price">Mulai ${formatRp(minPrice)}</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* CART & CHECKOUT */
  function addItemToCart(itemId) {
    let found = null;
    for (const g of GAME_CATALOG) {
      const it = g.items.find((x) => x.id === itemId);
      if (it) {
        found = { ...it, gameName: g.name };
        break;
      }
    }
    if (!found) return;
    const existing = state.cart.find((c) => c.id === found.id);
    if (existing) existing.qty += 1;
    else state.cart.push({ ...found, qty: 1 });
    writeJson(STORAGE_KEYS.CART, state.cart);
    updateCartBadge();
    renderSidebarCart();
    showToast(`${found.name} ditambahkan ke keranjang`);
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((s, c) => s + (Number(c.qty) || 1), 0);
    const el = document.getElementById("cartCount");
    if (el) el.textContent = String(totalQty);
  }

  function getCartTotal() {
    return state.cart.reduce((s, c) => s + (Number(c.price) || 0) * (Number(c.qty) || 1), 0);
  }

  function renderSidebarCart() {
    const list = document.getElementById("sidebarCartList");
    const totalEl = document.getElementById("sidebarCartTotal");
    if (!list || !totalEl) return;
    if (!state.cart.length) {
      list.innerHTML = `<div style="font-size:12px;color:var(--text-muted)">Belum ada item dipilih.</div>`;
      totalEl.textContent = formatRp(0);
      return;
    }
    list.innerHTML = state.cart
      .map(
        (c) => `
          <div class="merged-cart-row" style="margin-bottom:8px">
            <div style="font-size:12px"><strong>${escapeHtml(c.name)}</strong><div style="color:var(--text-muted)">${formatRp(c.price)}</div></div>
            <div class="merged-cart-controls">
              <button type="button" class="merged-qty-btn" data-qty="${escapeHtml(c.id)}" data-d="-1">-</button>
              <span style="font-size:12px;min-width:18px;text-align:center">${c.qty}</span>
              <button type="button" class="merged-qty-btn" data-qty="${escapeHtml(c.id)}" data-d="1">+</button>
            </div>
          </div>
        `
      )
      .join("");
    totalEl.textContent = formatRp(getCartTotal());
  }

  function renderCartModal() {
    const box = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    if (!box || !totalEl) return;
    if (!state.cart.length) {
      box.innerHTML = `<div class="merged-order-item">Keranjang masih kosong.</div>`;
      totalEl.textContent = formatRp(0);
      return;
    }
    box.innerHTML = state.cart
      .map(
        (c) => `
          <div class="merged-order-item merged-cart-row">
            <div><strong>${escapeHtml(c.name)}</strong><div style="font-size:12px;color:var(--text-muted)">${formatRp(c.price)}</div></div>
            <div class="merged-cart-controls">
              <button type="button" class="merged-qty-btn" data-qty="${escapeHtml(c.id)}" data-d="-1">-</button>
              <span>${c.qty}</span>
              <button type="button" class="merged-qty-btn" data-qty="${escapeHtml(c.id)}" data-d="1">+</button>
            </div>
          </div>
        `
      )
      .join("");
    totalEl.textContent = formatRp(getCartTotal());
  }

  function verifyRobloxUsername(username, target = "modal") {
    const clean = String(username || "").trim();
    const isSidebar = target === "sidebar";
    const nameEl = document.getElementById(isSidebar ? "sidebarRobloxName" : "robloxPreviewName");
    const handleEl = document.getElementById(isSidebar ? "sidebarRobloxHandle" : "robloxPreviewHandle");
    const statusEl = document.getElementById(isSidebar ? "sidebarRobloxStatus" : "robloxPreviewStatus");
    const badgeEl = document.getElementById(isSidebar ? "sidebarRobloxBadge" : "robloxPreviewBadge");
    const avatarEl = document.getElementById(isSidebar ? "sidebarRobloxAvatar" : "robloxPreviewAvatar");

    if (!clean) {
      if (nameEl) nameEl.textContent = "Ketik username";
      if (handleEl) handleEl.textContent = "@username";
      if (statusEl) {
        statusEl.textContent = "Cek akun otomatis";
        statusEl.className = "roblox-sheet-status";
      }
      if (badgeEl) badgeEl.style.display = "none";
      return;
    }

    if (handleEl) handleEl.textContent = `@${clean}`;
    if (statusEl) {
      statusEl.textContent = "Memeriksa akun Roblox...";
      statusEl.className = "roblox-sheet-status";
    }

    clearTimeout(verifyRobloxUsername._t);
    verifyRobloxUsername._t = setTimeout(async () => {
      try {
        const res = await fetch("https://users.roblox.com/v1/usernames/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usernames: [clean], excludeBannedUsers: false }),
        });
        const data = await res.json();
        const user = data?.data?.[0];
        if (!user) throw new Error("not found");
        state.verifiedRoblox = { username: user.name, displayName: user.displayName, id: user.id, ok: true };
        if (nameEl) nameEl.textContent = user.displayName;
        if (handleEl) handleEl.textContent = `@${user.name}`;
        if (statusEl) {
          statusEl.textContent = `Terverifikasi • ID ${user.id}`;
          statusEl.className = "roblox-sheet-status ok";
        }
        if (badgeEl) badgeEl.style.display = "inline-flex";
        const thumbRes = await fetch(
          `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=true`
        );
        const thumbData = await thumbRes.json();
        const imgUrl = thumbData?.data?.[0]?.imageUrl;
        if (imgUrl && avatarEl) {
          avatarEl.src = imgUrl;
          state.verifiedRoblox.avatar = imgUrl;
        }
      } catch (_) {
        state.verifiedRoblox = { username: clean, displayName: clean, id: null, avatar: "", ok: false };
        if (nameEl) nameEl.textContent = clean;
        if (statusEl) {
          statusEl.textContent = "Akun tidak ditemukan / offline (tetap bisa lanjut)";
          statusEl.className = "roblox-sheet-status err";
        }
        if (badgeEl) badgeEl.style.display = "none";
      }
    }, 450);
  }

  async function createOrderFromCart(robloxUsername) {
    if (!state.cart.length) return showToast("Keranjang masih kosong.");
    const cleanRoblox = String(robloxUsername || "").trim();
    if (!cleanRoblox) return showToast("Masukkan username Roblox dulu.");

    const orderNo = `FS${Date.now().toString().slice(-8)}`;
    const order = {
      orderNo,
      email: state.session?.email || "",
      userName: state.session?.name || cleanRoblox,
      roblox: cleanRoblox,
      items: state.cart.map((c) => ({ id: c.id, name: c.name, price: c.price, qty: c.qty, img: c.img || "logo.jpg" })),
      total: getCartTotal(),
      status: "MENUNGGU_KONFIRMASI",
      paymentMethod: "qris",
      createdAt: Date.now(),
    };

    state.pendingCheckoutOrder = order;
    state.orders.unshift(order);
    writeJson(STORAGE_KEYS.ORDERS_CACHE, state.orders);

    if (window.db && window.firebaseCollections) {
      try {
        const { collection, addDoc } = window.firebaseCollections;
        const ref = await addDoc(collection(window.db, "orders"), order);
        order.id = ref.id;
      } catch (_) {}
    }

    state.cart = [];
    writeJson(STORAGE_KEYS.CART, state.cart);
    updateCartBadge();
    renderSidebarCart();
    openPaymentModal(order);
  }

  function openPaymentModal(order) {
    state.pendingCheckoutOrder = order;
    document.getElementById("modalOrderNo").textContent = order.orderNo;
    document.getElementById("modalTotalPay").textContent = `Total: ${formatRp(order.total)}`;
    updatePaymentInfoBox();
    openMergedModal("paymentModal");
  }

  function updatePaymentInfoBox() {
    const method = document.getElementById("paymentMethodSelect")?.value || "qris";
    const box = document.getElementById("paymentInfoBox");
    if (!box) return;
    if (method === "qris") {
      box.innerHTML = `<strong>QRIS All Payment</strong><div style="font-size:12px;color:var(--text-muted)">Scan QRIS resmi fawzyystore atau konfirmasi ke admin.</div><img src="qris.jpg" alt="QRIS" class="merged-qris-img" onerror="this.style.display='none'" />`;
    } else {
      box.innerHTML = `<strong>${method.toUpperCase()}</strong><div style="font-size:12px;margin-top:4px">${PAYMENT_ACCOUNTS[method] || "082120455523"}</div>`;
    }
  }

  /* REVIEWS */
  function renderReviews() {
    const box = document.getElementById("reviewsList");
    if (!box) return;
    if (!state.reviews.length) {
      box.innerHTML = `<div class="merged-order-item" style="font-size:12.5px;color:var(--text-muted)">Belum ada review pembeli.</div>`;
      return;
    }
    box.innerHTML = state.reviews
      .slice()
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      .slice(0, 12)
      .map(
        (r) => `
          <div class="merged-order-item">
            <div style="display:flex;justify-content:space-between"><strong>${escapeHtml(r.name || "Pembeli")}</strong><span>${"⭐".repeat(Number(r.rating) || 5)}</span></div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px">${escapeHtml(r.text || "")}</div>
          </div>
        `
      )
      .join("");
  }

  /* ADMIN PANEL + STATUS BREAKDOWN */
  function renderAdminPanel() {
    if (!isAdmin()) return;
    const summary = document.getElementById("adminSummary");
    const breakdown = document.getElementById("adminStatusBreakdown");
    const filterSelect = document.getElementById("adminFilter");
    const activeFilter = filterSelect?.value || "ALL";

    const totalRev = state.orders
      .filter((o) => String(o.status || "").toUpperCase() === "SELESAI")
      .reduce((s, o) => s + (Number(o.total) || 0), 0);

    summary.innerHTML = `
      <div class="merged-order-item"><div style="font-size:11px;color:var(--text-muted)">Total Order</div><strong>${state.orders.length}</strong></div>
      <div class="merged-order-item"><div style="font-size:11px;color:var(--text-muted)">Omzet Selesai</div><strong>${formatRp(totalRev)}</strong></div>
    `;

    if (breakdown) {
      const counts = Object.fromEntries(ORDER_STATUSES.map((st) => [st, 0]));
      state.orders.forEach((o) => {
        const st = String(o.status || "").toUpperCase();
        if (st in counts) counts[st] += 1;
      });
      breakdown.innerHTML = ORDER_STATUSES.map(
        (st) => `
          <button type="button" class="admin-status-card ${activeFilter === st ? "active" : ""}" data-admin-status="${st}">
            <span>${st.replace("_", " ")}</span>
            <strong>${counts[st]}</strong>
          </button>
        `
      ).join("");
    }

    const q = (document.getElementById("adminSearchInput")?.value || "").trim().toLowerCase();
    const list = state.orders.filter((o) => {
      if (activeFilter !== "ALL" && String(o.status || "").toUpperCase() !== activeFilter) return false;
      if (!q) return true;
      return `${o.orderNo} ${o.email} ${o.roblox}`.toLowerCase().includes(q);
    });

    document.getElementById("adminOrderList").innerHTML = list.length
      ? list
          .map(
            (o) => `
              <div class="merged-order-item" data-order-id="${escapeHtml(o.id || o.orderNo)}">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <strong>${escapeHtml(o.orderNo)}</strong>
                  <span style="color:var(--accent-red);font-weight:700">${escapeHtml(o.status)}</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(o.roblox || "-")} • ${formatRp(o.total)}</div>
                <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
                  <select class="lang-toggle admin-status-select">
                    ${ORDER_STATUSES.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                  </select>
                  <button type="button" class="admin-delete-btn">Hapus</button>
                </div>
              </div>
            `
          )
          .join("")
      : `<div class="merged-order-item" style="text-align:center;color:var(--text-muted)">Tidak ada pesanan pada status ini.</div>`;
  }

  /* FIREBASE SYNC */
  function initFirebaseSync() {
    if (!window.db || !window.firebaseCollections) return;
    const { collection, onSnapshot } = window.firebaseCollections;
    onSnapshot(collection(window.db, "orders"), (snap) => {
      state.orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      writeJson(STORAGE_KEYS.ORDERS_CACHE, state.orders);
      renderStatsAndFeed();
      renderLeaderboardModal();
      if (isAdmin()) renderAdminPanel();
    });
    onSnapshot(collection(window.db, "reviews"), (snap) => {
      state.reviews = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      writeJson(STORAGE_KEYS.REVIEWS_CACHE, state.reviews);
      renderStatsAndFeed();
      renderReviews();
    });
  }

  /* EVENTS */
  function bindEvents() {
    document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark", true));
    document.getElementById("langToggle")?.addEventListener("click", () => applyLang(state.lang === "id" ? "en" : "id"));

    const moreWrap = document.getElementById("moreDropdownWrap");
    document.getElementById("moreDropdownBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      moreWrap?.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#moreDropdownWrap")) moreWrap?.classList.remove("open");
      if (!e.target.closest("#accountMenuWrap")) document.getElementById("accountDropdownPanel")?.classList.remove("open");
    });

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("mobileDrawer")?.classList.toggle("open");
    });

    document.getElementById("navLoginBtn")?.addEventListener("click", () => openAuth("login"));
    document.getElementById("navRegisterBtn")?.addEventListener("click", () => openAuth("register"));
    document.getElementById("authCloseBtn")?.addEventListener("click", closeAuth);
    document.getElementById("tabLoginBtn")?.addEventListener("click", () => switchAuthTab("login"));
    document.getElementById("tabRegisterBtn")?.addEventListener("click", () => switchAuthTab("register"));

    document.getElementById("formLogin")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      if (!email) return;
      setSession({ email, name: email.split("@")[0] });
      closeAuth();
      showToast("Berhasil masuk!");
    });

    document.getElementById("formRegister")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      if (!email) return;
      setSession({ email, name: name || email.split("@")[0] });
      closeAuth();
      showToast("Akun terdaftar & masuk!");
    });

    document.getElementById("openLeaderboardBtn")?.addEventListener("click", () => {
      moreWrap?.classList.remove("open");
      openMergedModal("leaderboardModal", renderLeaderboardModal);
    });
    document.getElementById("drawerLeaderboardBtn")?.addEventListener("click", () => openMergedModal("leaderboardModal", renderLeaderboardModal));
    document.getElementById("openMembershipBtn")?.addEventListener("click", () => {
      moreWrap?.classList.remove("open");
      document.getElementById("membershipTierList").innerHTML = RANKS.map(
        (r) => `<div class="merged-order-item"><strong>${r.name}</strong> <span style="color:var(--accent-red)">(-${Math.round(r.discount * 100)}%)</span><div style="font-size:12px;color:var(--text-muted)">Min. belanja selesai ${formatRp(r.min)}</div></div>`
      ).join("");
      openMergedModal("membershipModal");
    });
    document.getElementById("openGiveawayBtn")?.addEventListener("click", () => {
      moreWrap?.classList.remove("open");
      openMergedModal("giveawayModal");
    });
    document.getElementById("openContactBtn")?.addEventListener("click", () => {
      moreWrap?.classList.remove("open");
      openMergedModal("contactModal");
    });
    document.getElementById("openCartBtn")?.addEventListener("click", () => {
      renderCartModal();
      openMergedModal("cartModal");
    });
    document.getElementById("openCheckOrderBtn")?.addEventListener("click", () => openMergedModal("checkOrderModal"));

    document.getElementById("lbPeriodTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lb-period]");
      if (!btn) return;
      state.lbPeriod = btn.getAttribute("data-lb-period");
      document.querySelectorAll("#lbPeriodTabs .lb-pill").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("lbCustomRange").style.display = state.lbPeriod === "custom" ? "flex" : "none";
      renderLeaderboardModal();
    });
    document.getElementById("lbApplyCustom")?.addEventListener("click", () => {
      const s = document.getElementById("lbStartDate")?.value;
      const e = document.getElementById("lbEndDate")?.value;
      state.lbCustomStart = s ? new Date(`${s}T00:00:00`).getTime() : null;
      state.lbCustomEnd = e ? new Date(`${e}T23:59:59`).getTime() : null;
      renderLeaderboardModal();
    });

    document.getElementById("accountTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-acc-tab]");
      if (btn) switchAccountTab(btn.getAttribute("data-acc-tab"));
    });
    document.getElementById("saveAccountSettingsBtn")?.addEventListener("click", () => {
      if (!state.session) return;
      const name = document.getElementById("accEditName").value.trim() || state.session.name;
      const wa = document.getElementById("accEditWa").value.trim();
      const publicName = document.getElementById("accPublicNameToggle").checked;
      state.session.name = name;
      writeJson(STORAGE_KEYS.SESSION, state.session);
      saveCurrentUserMeta({ wa, publicName });
      renderNavbarAuth();
      showToast("Pengaturan disimpan!");
    });
    document.getElementById("logoutAllDevicesBtn")?.addEventListener("click", () => {
      saveCurrentUserMeta({ devices: [] });
      closeMergedModal();
      logout();
    });

    document.getElementById("mergedModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "mergedModalBackdrop" || e.target.closest("[data-close-merged]")) closeMergedModal();
    });

    document.getElementById("categoryTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.getAttribute("data-category");
      state.activeGameId = null;
      document.querySelectorAll("#categoryTabs [data-category]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCatalog();
    });
    document.getElementById("sortSelect")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
    document.getElementById("gameGrid")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-open-game]");
      if (!card) return;
      state.activeGameId = card.getAttribute("data-open-game");
      renderCatalog();
    });
    document.getElementById("backToGamesBtn")?.addEventListener("click", () => {
      state.activeGameId = null;
      renderCatalog();
    });
    document.getElementById("itemSearchInput")?.addEventListener("input", (e) => {
      state.itemSearch = e.target.value;
      renderCatalog();
    });
    document.getElementById("gameItemsContainer")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-item]");
      if (btn) addItemToCart(btn.getAttribute("data-add-item"));
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty]");
      if (!btn) return;
      const id = btn.getAttribute("data-qty");
      const delta = Number(btn.getAttribute("data-d") || 0);
      const item = state.cart.find((c) => c.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
      writeJson(STORAGE_KEYS.CART, state.cart);
      updateCartBadge();
      renderSidebarCart();
      renderCartModal();
    });

    document.getElementById("clearGameCartBtn")?.addEventListener("click", () => {
      state.cart = [];
      writeJson(STORAGE_KEYS.CART, state.cart);
      updateCartBadge();
      renderSidebarCart();
    });

    document.getElementById("sidebarRobloxInput")?.addEventListener("input", (e) => verifyRobloxUsername(e.target.value, "sidebar"));
    document.getElementById("robloxUsername")?.addEventListener("input", (e) => verifyRobloxUsername(e.target.value, "modal"));

    document.getElementById("sidebarCheckoutBtn")?.addEventListener("click", () => {
      createOrderFromCart(document.getElementById("sidebarRobloxInput")?.value);
    });
    document.getElementById("startCheckoutBtn")?.addEventListener("click", () => {
      createOrderFromCart(document.getElementById("robloxUsername")?.value);
    });

    document.getElementById("paymentMethodSelect")?.addEventListener("change", updatePaymentInfoBox);
    document.getElementById("submitProofBtn")?.addEventListener("click", async () => {
      const ord = state.pendingCheckoutOrder;
      if (!ord) return;
      ord.status = "DIPROSES";
      ord.paymentMethod = document.getElementById("paymentMethodSelect")?.value || "qris";
      writeJson(STORAGE_KEYS.ORDERS_CACHE, state.orders);
      if (ord.id && window.db && window.firebaseCollections) {
        try {
          await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", ord.id), {
            status: ord.status,
            paymentMethod: ord.paymentMethod,
          });
        } catch (_) {}
      }
      closeMergedModal();
      showToast(`Konfirmasi ${ord.orderNo} terkirim!`);
    });

    document.getElementById("searchInvoiceBtn")?.addEventListener("click", () => {
      const q = (document.getElementById("searchInvoiceInput")?.value || "").trim().toUpperCase();
      const found = state.orders.find((o) => String(o.orderNo || "").toUpperCase() === q);
      const res = document.getElementById("searchInvoiceResult");
      if (!found) {
        res.innerHTML = `<div class="merged-order-item">Pesanan tidak ditemukan.</div>`;
        return;
      }
      res.innerHTML = `<div class="merged-order-item"><strong>${escapeHtml(found.orderNo)}</strong> • <span style="color:var(--accent-red)">${escapeHtml(found.status)}</span><div style="font-size:12px;color:var(--text-muted)">Roblox: ${escapeHtml(found.roblox)} • ${formatRp(found.total)}</div></div>`;
    });

    document.getElementById("submitReviewBtn")?.addEventListener("click", async () => {
      const text = (document.getElementById("reviewText")?.value || "").trim();
      if (!text) return showToast("Tulis ulasan dulu.");
      const rating = Number(document.getElementById("reviewRating")?.value || 5);
      const name = state.session?.name || "Pembeli";
      const rev = { name, email: state.session?.email || "", rating, text, createdAt: Date.now() };
      state.reviews.unshift(rev);
      writeJson(STORAGE_KEYS.REVIEWS_CACHE, state.reviews);
      document.getElementById("reviewText").value = "";
      renderReviews();
      renderStatsAndFeed();
      if (window.db && window.firebaseCollections) {
        try {
          await window.firebaseCollections.addDoc(window.firebaseCollections.collection(window.db, "reviews"), rev);
        } catch (_) {}
      }
      showToast("Review terkirim!");
    });

    const syncSearch = (val) => {
      state.searchQuery = val;
      const a = document.getElementById("searchInput");
      const b = document.getElementById("mobileSearchInput");
      if (a && a.value !== val) a.value = val;
      if (b && b.value !== val) b.value = val;
      renderCatalog();
    };
    document.getElementById("searchInput")?.addEventListener("input", (e) => syncSearch(e.target.value));
    document.getElementById("mobileSearchInput")?.addEventListener("input", (e) => syncSearch(e.target.value));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("searchInput")?.focus();
      }
      if (e.key === "Escape") {
        closeAuth();
        closeMergedModal();
      }
    });

    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => btn.closest(".faq-card")?.classList.toggle("open"));
    });

    const slides = Array.from(document.querySelectorAll(".slide"));
    const dots = Array.from(document.querySelectorAll(".dot"));
    let slideIdx = 0;
    const goSlide = (idx) => {
      if (!slides.length) return;
      slideIdx = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === slideIdx));
      dots.forEach((d, i) => d.classList.toggle("active", i === slideIdx));
    };
    document.getElementById("prevBtn")?.addEventListener("click", () => goSlide(slideIdx - 1));
    document.getElementById("nextBtn")?.addEventListener("click", () => goSlide(slideIdx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => goSlide(i)));
    setInterval(() => goSlide(slideIdx + 1), 6000);

    document.getElementById("adminSearchInput")?.addEventListener("input", renderAdminPanel);
    document.getElementById("adminFilter")?.addEventListener("change", renderAdminPanel);
    document.getElementById("adminStatusBreakdown")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-admin-status]");
      if (!card) return;
      const st = card.getAttribute("data-admin-status");
      const filterEl = document.getElementById("adminFilter");
      if (filterEl) filterEl.value = filterEl.value === st ? "ALL" : st;
      renderAdminPanel();
    });
    document.getElementById("adminOrderList")?.addEventListener("change", async (e) => {
      const sel = e.target.closest(".admin-status-select");
      if (!sel) return;
      const card = sel.closest("[data-order-id]");
      const id = card?.getAttribute("data-order-id");
      const ord = state.orders.find((o) => (o.id || o.orderNo) === id);
      if (!ord) return;
      ord.status = sel.value;
      writeJson(STORAGE_KEYS.ORDERS_CACHE, state.orders);
      if (ord.id && window.db && window.firebaseCollections) {
        try {
          await window.firebaseCollections.updateDoc(window.firebaseCollections.doc(window.db, "orders", ord.id), { status: ord.status });
        } catch (_) {}
      }
      renderAdminPanel();
      renderStatsAndFeed();
    });
    document.getElementById("adminOrderList")?.addEventListener("click", async (e) => {
      const btn = e.target.closest(".admin-delete-btn");
      if (!btn) return;
      const card = btn.closest("[data-order-id]");
      const id = card?.getAttribute("data-order-id");
      const ord = state.orders.find((o) => (o.id || o.orderNo) === id);
      state.orders = state.orders.filter((o) => (o.id || o.orderNo) !== id);
      writeJson(STORAGE_KEYS.ORDERS_CACHE, state.orders);
      if (ord?.id && window.db && window.firebaseCollections) {
        try {
          await window.firebaseCollections.deleteDoc(window.firebaseCollections.doc(window.db, "orders", ord.id));
        } catch (_) {}
      }
      renderAdminPanel();
      renderStatsAndFeed();
    });

    document.getElementById("googleLoginBtn")?.addEventListener("click", () => {
      if (window.google?.accounts?.id && GOOGLE_CLIENT_ID) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (resp) => {
            try {
              const payload = JSON.parse(atob(resp.credential.split(".")[1]));
              setSession({ email: payload.email, name: payload.name });
              closeAuth();
              showToast("Login Google berhasil!");
            } catch (_) {}
          },
        });
        window.google.accounts.id.prompt();
      } else {
        showToast("Google Sign-In belum dikonfigurasi.");
      }
    });
    document.getElementById("discordLoginBtn")?.addEventListener("click", () => {
      const url = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(DISCORD_CLIENT_ID)}&response_type=token&redirect_uri=${encodeURIComponent(DISCORD_REDIRECT_URI)}&scope=identify%20email`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /* INIT */
  applyTheme(state.theme, false);
  applyLang(state.lang);
  renderNavbarAuth();
  syncReviewNameInput();
  updateCartBadge();
  renderCatalog();
  renderStatsAndFeed();
  renderReviews();
  bindEvents();

  if (window.db) initFirebaseSync();
  window.addEventListener("firebase-ready", initFirebaseSync);
})();
