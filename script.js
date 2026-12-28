document.addEventListener("DOMContentLoaded", () => {
  // ================= KONFIGURASI PROJEK & CREDENTIALS API =================
  const WHATSAPP_NUMBER = "6282120455523";
  const ADMIN_EMAIL = "fawzybangkit@gmail.com";
  const GOOGLE_CLIENT_ID =
    "571088132754-78seinpkcbv05l1ndtgml26e9u4657la.apps.googleusercontent.com";
  const DISCORD_CLIENT_ID = "1572462788977369108";
  const X_CLIENT_ID = "UTd0N216ZGlzNU1RRVJGb0hYMDg6MTpjaQ";
  const ASSET_BASE = ""; // ubah ke "./" atau "public/" jika gambar tidak sejajar dengan index.html

  // Ikon muka kosong (tanpa foto rbx) saat username belum ada / gagal dicek
  const DEFAULT_FACE_AVATAR =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="999" fill="#23242b"/><circle cx="32" cy="24" r="11" fill="#71717a"/><path d="M12 56c2-11 10-17 20-17s18 6 20 17" fill="#71717a"/></svg>`,
    );

  // ================= KAMUS MULTI-BAHASA (ID & EN) =================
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
      tx_empty:
        "Belum ada transaksi selesai. Data akan muncul otomatis setelah pesanan terverifikasi.",
      tx_just_now: "Baru saja",
      faq_kicker: "BANTUAN & INFO",
      faq_title: "Pertanyaan yang Sering Ditanyakan",
      faq_subtitle:
        "Info singkat seputar order, pengiriman, dan cara belanja di fawzyystore",
      faq_q1: "fawzyystore itu jualan apa aja?",
      faq_a1:
        "Di fawzyystore kamu bisa top up Robux, ambil gamepass, dan item dalam game dengan harga ramah di kantong.",
      faq_q2: "Perlu bikin akun dulu nggak sebelum order?",
      faq_a2:
        "Bisa login cepat pakai akun yang kamu punya biar riwayat transaksi, status pesanan, dan promo di fawzyystore gampang dicek kapan aja.",
      faq_q3: "Belanja di fawzyystore aman nggak?",
      faq_a3:
        "Aman. Tiap pesanan dicatat sistem, pembayaran lewat jalur resmi, dan kalau ada kendala di tengah jalan tinggal kabarin admin fawzyystore.",
      faq_q4: "Proses kirimnya berapa lama?",
      faq_a4:
        "Tergantung jenis paketnya. Paket instan/gamepass diproses cepat setelah pembayaran masuk, sedangkan sistem pending/pre-order ngikutin estimasi di kartu produk fawzyystore.",
      faq_q5: "Minimal beli Robux di fawzyystore berapa?",
      faq_a5:
        "Fleksibel kok, mulai dari nominal kecil buat ngepasin kebutuhan sampai paket besar sesuai stok yang lagi ready di fawzyystore.",
      faq_q6: "Bayarnya bisa pakai metode apa aja?",
      faq_a6:
        "Support QRIS, e-wallet populer, transfer bank, sampai metode bayar praktis lain yang aktif di checkout fawzyystore.",
      faq_q7: "Kalau pesanan nyangkut atau salah input gimana?",
      faq_a7:
        "Langsung hubungi admin fawzyystore bawa bukti bayarnya, nanti dibantu cek dan arahin solusinya sampai beres.",
      cta_pill: "SIAP TOP UP",
      cta_title:
        'Gas Isi <span class="cta-highlight">Robux &amp; Gamepass</span> Sekarang',
      cta_desc:
        "Pilih paket favoritmu di fawzyystore atau tanya admin dulu kalau butuh bantuan.",
      cta_btn_primary:
        '<i class="fa-solid fa-bolt"></i><span>Mulai Top Up</span>',
      cta_btn_secondary:
        '<i class="fa-regular fa-comment-dots"></i><span>Tanya admin dulu</span>',
      footer_about:
        "Lapak top up Robux, gamepass, dan item game dengan proses praktis serta pencatatan transaksi transparan.",
      footer_status: "Layanan Online • Siap Proses",
      footer_nav_title: "Navigasi",
      footer_faq_link: "FAQ",
      footer_help_title: "Kontak Admin fawzyystore",
      footer_wa_admin: "WA Admin",
      footer_help_center: "Pusat Pertanyaan (FAQ)",
      footer_note:
        "Simpan bukti bayar saat order biar pengecekan sama admin fawzyystore lebih cepat.",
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
      tx_empty:
        "No completed transactions yet. Data will appear automatically once orders are verified.",
      tx_just_now: "Just now",
      faq_kicker: "HELP & INFO",
      faq_title: "Frequently Asked Questions",
      faq_subtitle:
        "Quick info about orders, delivery, and shopping at fawzyystore",
      faq_q1: "What does fawzyystore sell?",
      faq_a1:
        "At fawzyystore you can top up Robux, grab gamepasses, and get in-game items at wallet-friendly prices.",
      faq_q2: "Do I need an account before ordering?",
      faq_a2:
        "You can log in quickly using your account so your transaction history, order status, and promos at fawzyystore are easy to check anytime.",
      faq_q3: "Is shopping at fawzyystore safe?",
      faq_a3:
        "Safe. Every order is logged by the system, payments go through official channels, and if any issue comes up just reach out to fawzyystore admin.",
      faq_q4: "How long does delivery take?",
      faq_a4:
        "Depends on the package type. Instant/gamepass packages are processed right after payment, while pending/pre-order follows the estimate on the fawzyystore product card.",
      faq_q5: "What is the minimum Robux purchase?",
      faq_a5:
        "Super flexible—from small amounts to top off your balance up to large bundles depending on ready stock at fawzyystore.",
      faq_q6: "What payment methods are supported?",
      faq_a6:
        "Supports QRIS, popular e-wallets, bank transfers, and other convenient payment methods active at fawzyystore checkout.",
      faq_q7: "What if my order gets stuck or I made a typo?",
      faq_a7:
        "Contact fawzyystore admin right away with your payment receipt, and we will help check and resolve it for you.",
      cta_pill: "READY TO TOP UP",
      cta_title:
        'Top Up <span class="cta-highlight">Robux &amp; Gamepass</span> Now',
      cta_desc:
        "Pick your favorite bundle at fawzyystore or ask admin first if you need help.",
      cta_btn_primary:
        '<i class="fa-solid fa-bolt"></i><span>Start Top Up</span>',
      cta_btn_secondary:
        '<i class="fa-regular fa-comment-dots"></i><span>Ask admin first</span>',
      footer_about:
        "Robux, gamepass, and in-game item top-up store with practical processing and transparent transaction records.",
      footer_status: "Service Online • Ready to Process",
      footer_nav_title: "Navigation",
      footer_faq_link: "FAQ",
      footer_help_title: "fawzyystore Admin Contact",
      footer_wa_admin: "Admin WA",
      footer_help_center: "Help Center (FAQ)",
      footer_note:
        "Keep your payment receipt when ordering so fawzyystore admin can verify it faster.",
      footer_copy: "© 2026 fawzyystore. All rights reserved.",
      theme_light_label: "Light Mode",
      theme_dark_label: "Dark Mode",
    },
  };

  const FLAG_SVG = {
    id: `<svg viewBox="0 0 2 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="2" height="1" y="0" fill="#dc2626"/><rect width="2" height="1" y="1" fill="#ffffff"/></svg>`,
    en: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="6"/><path d="M30,0 v30 M0,15 h60" stroke="#ffffff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`,
  };

  let currentLang = localStorage.getItem("fawzyy_lang") || "id";

  // ================= TOAST NOTIFICATION =================
  const themeToast = document.getElementById("themeToast");
  let toastTimer;

  function showThemeToast(text) {
    if (!themeToast) return;
    themeToast.textContent = text;
    themeToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => themeToast.classList.remove("show"), 2200);
  }

  // ================= APPLY LANGUAGE =================
  function applyLanguage(lang, notify = false) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("fawzyy_lang", currentLang);
    document.documentElement.setAttribute("lang", currentLang);

    const dict = i18nDict[currentLang];
    const langFlag = document.getElementById("langFlag");
    const langLabel = document.getElementById("langLabel");

    if (langFlag) langFlag.innerHTML = FLAG_SVG[currentLang];
    if (langLabel) langLabel.textContent = currentLang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    renderNavbarAuth();
    renderStatsAndTx(false);

    if (notify) {
      showThemeToast(
        currentLang === "id"
          ? "Bahasa diubah ke Indonesia (ID)"
          : "Language switched to English (EN)",
      );
    }
  }

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "id" ? "en" : "id", true);
    });
  }

  // ================= SESSION & USER MANAGEMENT =================
  const SESSION_DURATION_MS = 6 * 60 * 60 * 1000;

  function getRegisteredUsers() {
    try {
      return JSON.parse(localStorage.getItem("fawzyy_registered_users")) || [];
    } catch (e) {
      return [];
    }
  }

  function checkUserSession() {
    const sessionDataStr = localStorage.getItem("fawzyy_user_session");
    if (!sessionDataStr) return null;
    try {
      const session = JSON.parse(sessionDataStr);
      if (Date.now() - session.loginTime > SESSION_DURATION_MS) {
        localStorage.removeItem("fawzyy_user_session");
        return null;
      }
      return session;
    } catch (e) {
      return null;
    }
  }

  let currentUser = checkUserSession();

  // ================= AUTH PAGE CONTROLLER =================
  const authFullscreenPage = document.getElementById("authFullscreenPage");
  const authCloseBtn = document.getElementById("authCloseBtn");
  const tabLoginBtn = document.getElementById("tabLoginBtn");
  const tabRegisterBtn = document.getElementById("tabRegisterBtn");
  const loginPanel = document.getElementById("loginPanel");
  const registerPanel = document.getElementById("registerPanel");
  const authBannerTitle = document.getElementById("authBannerTitle");
  const authBannerDesc = document.getElementById("authBannerDesc");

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
    if (mode === "login") {
      tabLoginBtn.classList.add("active");
      tabRegisterBtn.classList.remove("active");
      loginPanel.classList.add("active");
      registerPanel.classList.remove("active");
      if (authBannerTitle)
        authBannerTitle.innerHTML =
          'Masuk dulu, terus <span class="auth-highlight">lanjut belanja.</span>';
      if (authBannerDesc)
        authBannerDesc.textContent =
          "Proses cepat, aman, dan transparan di fawzyystore.";
    } else {
      tabRegisterBtn.classList.add("active");
      tabLoginBtn.classList.remove("active");
      registerPanel.classList.add("active");
      loginPanel.classList.remove("active");
      if (authBannerTitle)
        authBannerTitle.innerHTML =
          'Gabung sekarang, nikmati <span class="auth-highlight">kemudahan belanja.</span>';
      if (authBannerDesc)
        authBannerDesc.textContent =
          "Daftar akun gratis dan mulai kelola transaksi game kamu.";
    }
  }

  if (tabLoginBtn)
    tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
  if (tabRegisterBtn)
    tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));
  if (authCloseBtn) authCloseBtn.addEventListener("click", closeAuthPage);

  document.querySelectorAll("#navLoginBtn, #drawerLoginBtn").forEach((b) => {
    b.addEventListener("click", () => openAuthPage("login"));
  });
  document
    .querySelectorAll("#navRegisterBtn, #drawerRegisterBtn")
    .forEach((b) => {
      b.addEventListener("click", () => openAuthPage("register"));
    });

  document.querySelectorAll(".toggle-pwd").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      const icon = btn.querySelector("i");
      if (input.type === "password") {
        input.type = "text";
        icon.className = "fa-regular fa-eye-slash";
      } else {
        input.type = "password";
        icon.className = "fa-regular fa-eye";
      }
    });
  });

  // ================= RENDER NAVBAR AUTH STATE =================
  function renderNavbarAuth() {
    const authNavActions = document.getElementById("authNavActions");
    const drawerAuthActions = document.getElementById("drawerAuthActions");
    const dict = i18nDict[currentLang];
    const reviewNameEl = document.getElementById("reviewName");

    if (!authNavActions) return;

    if (currentUser) {
      if (reviewNameEl) reviewNameEl.value = currentUser.name;
      let avatarHtml = "";
      if (currentUser.avatar && currentUser.avatar.startsWith("http")) {
        avatarHtml = `<img src="${currentUser.avatar}" alt="Avatar" referrerpolicy="no-referrer" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`;
      }
      const fallbackInitial = `<span style="display:${currentUser.avatar ? "none" : "flex"};width:100%;height:100%;align-items:center;justify-content:center;background:var(--accent-red-dark);color:#fff;border-radius:50%;font-size:11px;font-weight:700;">${currentUser.name.charAt(0).toUpperCase()}</span>`;
      const isAdminUser =
        (currentUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();

      const pillHtml = `
        <div class="user-profile-pill" title="${currentUser.name}">
          <div class="user-avatar-mini" style="position:relative;width:24px;height:24px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;">
            ${avatarHtml}
            ${fallbackInitial}
          </div>
          <span>${currentUser.name}</span>
          <button type="button" id="myOrdersBtn" style="background:transparent;border:none;color:var(--accent-red);font-weight:700;cursor:pointer;margin-left:4px;font-size:11.5px;">Riwayat</button>
          ${isAdminUser ? `<button type="button" id="adminPanelBtn" style="background:transparent;border:none;color:#22c55e;font-weight:700;cursor:pointer;font-size:11.5px;">Admin</button>` : ""}
          <button type="button" id="logoutBtn" style="background:transparent;border:none;color:var(--text-muted);cursor:pointer;margin-left:4px;" title="Keluar"><i class="fa-solid fa-right-from-bracket"></i></button>
        </div>
      `;
      authNavActions.innerHTML = pillHtml;
      if (drawerAuthActions) drawerAuthActions.innerHTML = pillHtml;

      document.querySelectorAll("#myOrdersBtn").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          renderMyOrdersMerged();
          openMergedModal("myOrdersModal");
        });
      });

      document.querySelectorAll("#adminPanelBtn").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          renderAdminMerged();
          openMergedModal("adminModal");
        });
      });

      document.querySelectorAll("#logoutBtn").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          localStorage.removeItem("fawzyy_user_session");
          currentUser = null;
          if (reviewNameEl) reviewNameEl.value = "";
          renderNavbarAuth();
          showThemeToast(
            currentLang === "id"
              ? "Berhasil keluar akun"
              : "Logged out successfully",
          );
        });
      });
    } else {
      if (reviewNameEl) reviewNameEl.value = "";
      const defaultBtnsHtml = `
        <button type="button" class="btn-login" id="navLoginBtn">${dict.btn_login}</button>
        <button type="button" class="btn-register" id="navRegisterBtn">${dict.btn_register}</button>
      `;
      authNavActions.innerHTML = defaultBtnsHtml;
      if (drawerAuthActions) drawerAuthActions.innerHTML = defaultBtnsHtml;

      document
        .querySelectorAll("#navLoginBtn, #drawerLoginBtn")
        .forEach((b) => {
          b.addEventListener("click", () => openAuthPage("login"));
        });
      document
        .querySelectorAll("#navRegisterBtn, #drawerRegisterBtn")
        .forEach((b) => {
          b.addEventListener("click", () => openAuthPage("register"));
        });
    }
  }

  renderNavbarAuth();

  // ================= GOOGLE LOGIN =================
  const googleLoginBtn = document.getElementById("googleLoginBtn");
  if (googleLoginBtn) {
    googleLoginBtn.addEventListener("click", () => {
      if (
        typeof google !== "undefined" &&
        google.accounts &&
        google.accounts.oauth2
      ) {
        try {
          const client = google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope:
              "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
            prompt: "select_account",
            callback: (tokenResponse) => {
              if (tokenResponse && tokenResponse.access_token) {
                fetch(
                  `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenResponse.access_token}`,
                )
                  .then((r) => r.json())
                  .then((u) => {
                    if (u && u.name) {
                      currentUser = {
                        name: u.name.toUpperCase(),
                        email: (u.email || "").toLowerCase(),
                        avatar: u.picture || "",
                        provider: "google",
                        loginTime: Date.now(),
                      };
                      localStorage.setItem(
                        "fawzyy_user_session",
                        JSON.stringify(currentUser),
                      );
                      renderNavbarAuth();
                      renderMyOrdersMerged();
                      closeAuthPage();
                      showThemeToast(
                        `Berhasil masuk sebagai ${currentUser.name}`,
                      );
                    }
                  })
                  .catch(() =>
                    showThemeToast("Gagal mengambil data profil Google"),
                  );
              }
            },
          });
          client.requestAccessToken();
        } catch (e) {
          showThemeToast("Gagal menginisialisasi Google Auth");
        }
      } else {
        showThemeToast("SDK Google belum siap, coba refresh halaman.");
      }
    });
  }

  // ================= DISCORD LOGIN =================
  const discordLoginBtn = document.getElementById("discordLoginBtn");
  if (discordLoginBtn) {
    discordLoginBtn.addEventListener("click", () => {
      const redirectUri = encodeURIComponent(
        window.location.origin + window.location.pathname,
      );
      window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=token&scope=identify%20email`;
    });
  }

  // ================= X (TWITTER) LOGIN =================
  const xLoginBtn = document.getElementById("xLoginBtn");
  if (xLoginBtn) {
    xLoginBtn.addEventListener("click", () => {
      const redirectUri = encodeURIComponent(
        window.location.origin + window.location.pathname,
      );
      window.location.href = `https://twitter.com/i/oauth2/authorize?response_type=code&client_id=${X_CLIENT_ID}&redirect_uri=${redirectUri}&scope=tweet.read%20users.read&state=state&code_challenge=challenge&code_challenge_method=plain`;
    });
  }

  function handleOAuthRedirect() {
    const fragment = window.location.hash.substring(1);
    const params = new URLSearchParams(fragment);
    const accessToken = params.get("access_token");

    if (accessToken) {
      fetch("https://discord.com/api/users/@me", {
        headers: { authorization: `Bearer ${accessToken}` },
      })
        .then((res) => res.json())
        .then((user) => {
          if (user && user.username) {
            currentUser = {
              name: user.global_name || user.username,
              email: (
                user.email || `${user.username}@discord.user`
              ).toLowerCase(),
              avatar: user.avatar
                ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`
                : "",
              provider: "discord",
              loginTime: Date.now(),
            };
            localStorage.setItem(
              "fawzyy_user_session",
              JSON.stringify(currentUser),
            );
            window.location.hash = "";
            renderNavbarAuth();
            showThemeToast(`Berhasil masuk via Discord: ${currentUser.name}`);
          }
        })
        .catch(() => {});
    }
  }
  handleOAuthRedirect();

  // ================= MANUAL LOGIN =================
  const formLogin = document.getElementById("formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document
        .getElementById("loginEmail")
        .value.trim()
        .toLowerCase();
      const password = document.getElementById("loginPassword").value;

      const registeredUsers = getRegisteredUsers();
      const foundUser = registeredUsers.find(
        (u) => u.email.toLowerCase() === email && u.password === password,
      );

      if (!foundUser) {
        showThemeToast("Email belum terdaftar atau password salah!");
        return;
      }

      currentUser = {
        name: foundUser.name,
        email: foundUser.email.toLowerCase(),
        avatar: "",
        provider: "email",
        loginTime: Date.now(),
      };

      localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
      renderNavbarAuth();
      renderMyOrdersMerged();
      closeAuthPage();
      showThemeToast(`Selamat datang kembali, ${currentUser.name}!`);
    });
  }

  // ================= MANUAL REGISTER =================
  const formRegister = document.getElementById("formRegister");
  if (formRegister) {
    formRegister.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const username = document.getElementById("regUsername").value.trim();
      const email = document
        .getElementById("regEmail")
        .value.trim()
        .toLowerCase();
      const phone = document.getElementById("regPhone").value.trim();
      const password = document.getElementById("regPassword").value;
      const confirmPassword =
        document.getElementById("regConfirmPassword").value;
      const termsChecked = document.getElementById("regTerms").checked;

      if (!termsChecked) {
        showThemeToast(
          "Anda harus menyetujui Syarat & Ketentuan terlebih dahulu!",
        );
        return;
      }
      if (password !== confirmPassword) {
        showThemeToast("Konfirmasi sandi tidak cocok!");
        return;
      }

      const registeredUsers = getRegisteredUsers();
      if (registeredUsers.some((u) => u.email.toLowerCase() === email)) {
        showThemeToast("Email ini sudah terdaftar. Silakan langsung Masuk.");
        return;
      }

      const newUser = { name, username, email, phone, password };
      registeredUsers.push(newUser);
      localStorage.setItem(
        "fawzyy_registered_users",
        JSON.stringify(registeredUsers),
      );

      currentUser = {
        name: newUser.name,
        email: newUser.email,
        avatar: "",
        provider: "email",
        loginTime: Date.now(),
      };

      localStorage.setItem("fawzyy_user_session", JSON.stringify(currentUser));
      renderNavbarAuth();
      closeAuthPage();
      showThemeToast("Akun berhasil dibuat & langsung masuk!");
    });
  }

  // ================= LUPA PASSWORD =================
  const forgotLink = document.querySelector(".forgot-link");
  if (forgotLink) {
    forgotLink.addEventListener("click", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("loginEmail").value.trim();
      const msg = encodeURIComponent(
        `Halo Admin Fawzyy Store, saya lupa password akun dengan email: ${emailInput || "[Belum diisi]"}. Mohon bantu reset password saya ya.`,
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    });
  }

  // ================= MOBILE DRAWER & SHORTCUT CTRL+K =================
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () =>
      mobileDrawer.classList.toggle("open"),
    );
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const searchInput = document.getElementById("searchInput");
      if (searchInput) searchInput.focus();
    }
  });

  // ================= FAQ ACCORDION =================
  document.querySelectorAll(".faq-card").forEach((card) => {
    card.classList.remove("open");
    const trigger = card.querySelector(".faq-trigger");
    if (trigger) {
      trigger.addEventListener("click", () => {
        const isOpen = card.classList.contains("open");
        card.classList.toggle("open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    }
  });

  // ================= THEME SWITCHER =================
  const themeToggle = document.getElementById("themeToggle");
  const themeWipeOverlay = document.getElementById("themeWipeOverlay");
  const themeTextLabel = document.getElementById("themeTextLabel");

  function applyTheme(theme, withWipe = false) {
    const dict = i18nDict[currentLang];
    const nextBg =
      theme === "light"
        ? "rgba(244, 244, 246, 0.78)"
        : "rgba(18, 18, 21, 0.82)";
    if (withWipe && themeWipeOverlay) {
      themeWipeOverlay.style.backgroundColor = nextBg;
      themeWipeOverlay.classList.remove("active");
      void themeWipeOverlay.offsetWidth;
      themeWipeOverlay.classList.add("active");
      setTimeout(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("lawzyy_theme", theme);
        if (themeTextLabel)
          themeTextLabel.textContent =
            theme === "dark" ? dict.theme_light_label : dict.theme_dark_label;
        showThemeToast(
          theme === "light" ? dict.theme_light_label : dict.theme_dark_label,
        );
      }, 300);
      setTimeout(() => themeWipeOverlay.classList.remove("active"), 880);
    } else {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("lawzyy_theme", theme);
      if (themeTextLabel)
        themeTextLabel.textContent =
          theme === "dark" ? dict.theme_light_label : dict.theme_dark_label;
    }
  }

  const savedTheme = localStorage.getItem("lawzyy_theme") || "dark";
  applyTheme(savedTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  // ================= HERO SLIDER =================
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let currentIndex = 0;

  function showSlide(index) {
    if (!slides.length) return;
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  }

  if (nextBtn)
    nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));
  if (prevBtn)
    prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  dots.forEach((dot, idx) =>
    dot.addEventListener("click", () => showSlide(idx)),
  );
  setInterval(() => showSlide(currentIndex + 1), 6500);

  // ================= LIVE STATS & TRANSACTIONS ENGINE =================
  const STORAGE_KEY = "lawzyy_real_store_stats_v1";

  function getStoreData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      totalRbxSold: 0,
      totalOrders: 0,
      ratingSum: 0,
      ratingCount: 0,
      recentTransactions: [],
    };
  }

  function animateCounter(el, target, isDecimal = false, duration = 950) {
    if (!el) return;
    const startVal = parseFloat(el.dataset.currentVal || "0") || 0;
    if (startVal === target) {
      el.textContent = isDecimal
        ? target.toFixed(1)
        : Math.round(target).toLocaleString("id-ID");
      return;
    }
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * easeOut;

      el.textContent = isDecimal
        ? current.toFixed(1)
        : Math.round(current).toLocaleString("id-ID");

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.dataset.currentVal = String(target);
        el.textContent = isDecimal
          ? target.toFixed(1)
          : Math.round(target).toLocaleString("id-ID");
      }
    }
    requestAnimationFrame(step);
  }

  function renderStatsAndTx(animate = true) {
    const data = getStoreData();
    const dict = i18nDict[currentLang];
    const rbxEl = document.getElementById("statRbxValue");
    const ordersEl = document.getElementById("statOrdersValue");
    const ratingEl = document.getElementById("statRatingValue");
    const reviewsSubEl = document.getElementById("statReviewsSub");
    const txGrid = document.getElementById("txGrid");

    const avg = data.ratingCount > 0 ? data.ratingSum / data.ratingCount : 0.0;

    if (animate) {
      animateCounter(rbxEl, data.totalRbxSold, false);
      animateCounter(ordersEl, data.totalOrders, false);
      animateCounter(ratingEl, avg, true);
    } else {
      if (rbxEl) rbxEl.textContent = data.totalRbxSold.toLocaleString("id-ID");
      if (ordersEl)
        ordersEl.textContent = data.totalOrders.toLocaleString("id-ID");
      if (ratingEl) ratingEl.textContent = avg.toFixed(1);
    }

    if (reviewsSubEl) {
      reviewsSubEl.textContent = `${dict.stat_reviews_sub_prefix} ${data.ratingCount} ${dict.stat_reviews_sub_suffix}`;
    }

    if (txGrid) {
      if (!data.recentTransactions || data.recentTransactions.length === 0) {
        txGrid.innerHTML = `
          <div class="tx-empty-state">
            <i class="fa-solid fa-receipt" style="font-size:22px;color:var(--accent-red-dark);"></i>
            <span>${dict.tx_empty}</span>
          </div>
        `;
      } else {
        txGrid.innerHTML = data.recentTransactions
          .slice(0, 3)
          .map(
            (tx) => `
          <div class="tx-card">
            <div class="tx-media">
              <img src="${tx.itemImage || DEFAULT_FACE_AVATAR}" alt="${tx.itemName}" class="tx-item-img">
              <div class="tx-buyer-avatar"><span>${(tx.buyerName || "U").charAt(0).toUpperCase()}</span></div>
            </div>
            <div class="tx-details">
              <div class="tx-item-title">${tx.itemName}</div>
              <div class="tx-meta"><span>${tx.buyerName}</span> • <span>${dict.tx_just_now}</span></div>
              <div class="tx-price">${tx.priceFormatted}</div>
            </div>
          </div>
        `,
          )
          .join("");
      }
    }
  }

  applyLanguage(currentLang, false);

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      renderStatsAndTx(true);
    }
  });

  window.lawzyyAdmin = {
    completeOrder(order) {
      const data = getStoreData();
      data.totalRbxSold += Number(order.rbxAmount) || 0;
      data.totalOrders += 1;
      if (order.rating) {
        data.ratingSum += Number(order.rating);
        data.ratingCount += 1;
      }
      data.recentTransactions.unshift({ ...order, timestamp: Date.now() });
      data.recentTransactions = data.recentTransactions.slice(0, 3);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      renderStatsAndTx(true);
    },
  };

  // ================= [MERGED] KATALOG, KERANJANG, QRIS, ROBLOX AVATAR, RIWAYAT PER AKUN & ADMIN =================
  const STATUSES_MERGED = ["PENDING", "DIPROSES", "SIAP DIAMBIL", "SELESAI"];
  const PAYMENT_INFO_MERGED = {
    qris: "Scan QRIS (qriss2.jpg) dengan All E-Wallet / Bank.",
    dana: "DANA: 082120455523 a.n. Farrel A.F",
    gopay: "GoPay: 082120455523 a.n. Farrel A.F",
    shopeepay: "ShopeePay: 082120455523 a.n. Farrel A.F",
    seabank: "SeaBank: 901432823323 a.n. Farrel A.F",
    ovo: "OVO: 082120455523 a.n. Farrel A.F",
  };

  const PRODUCTS_MERGED = [
    // GAMEPASS
    {
      id: 1,
      name: "Dragspec Pass",
      category: "gamepass",
      price: 10900,
      desc: "Akses Drag Bikes",
      image: "Dragspec.jpg",
      popular: 1,
    },
    {
      id: 2,
      name: "Advance Paint Pass",
      category: "gamepass",
      price: 5900,
      desc: "Warna kendaraan lebih bebas",
      image: "cat.jpg",
      popular: 2,
    },
    {
      id: 3,
      name: "Luxury Pass",
      category: "gamepass",
      price: 11900,
      desc: "Akses Sport Bikes",
      image: "Luxury.jpg",
      popular: 3,
    },
    {
      id: 4,
      name: "2x Money Pass",
      category: "gamepass",
      price: 14900,
      desc: "Penghasilan cash 2x lipat",
      image: "2x.jpg",
      popular: 4,
    },
    {
      id: 5,
      name: "Boombox Pass",
      category: "gamepass",
      price: 6900,
      desc: "Putar musik di kendaraan",
      image: "boombox.jpg",
      popular: 5,
    },
    {
      id: 6,
      name: "Custom Plate Pass",
      category: "gamepass",
      price: 4900,
      desc: "Bebas atur plat nomor",
      image: "plat.jpg",
      popular: 6,
    },
    {
      id: 7,
      name: "Polisi Pass",
      category: "gamepass",
      price: 19900,
      desc: "Fitur & akses spesial",
      image: "polisi.jpg",
      popular: 7,
    },
    {
      id: 8,
      name: "Premium Pass",
      category: "gamepass",
      price: 29900,
      desc: "Paket premium DDS",
      image: "premium.jpg",
      popular: 8,
    },
    {
      id: 9,
      name: "Jam Pass",
      category: "gamepass",
      price: 3900,
      desc: "Item tambahan DDS",
      image: "jam.jpg",
      popular: 9,
    },
    {
      id: 10,
      name: "Kado Pass",
      category: "gamepass",
      price: 4500,
      desc: "Paket hadiah DDS",
      image: "kado.jpg",
      popular: 10,
    },
    {
      id: 11,
      name: "Kado 2 Pass",
      category: "gamepass",
      price: 7900,
      desc: "Paket hadiah DDS v2",
      image: "kado2.jpg",
      popular: 11,
    },
    {
      id: 12,
      name: "GG Pass",
      category: "gamepass",
      price: 5500,
      desc: "Akses ekstra DDS",
      image: "gg.jpg",
      popular: 12,
    },

    // CASH DDS
    {
      id: 13,
      name: "Cash DDS 1 Juta",
      category: "cash",
      price: 900,
      desc: "Uang dalam game",
      image: "kado.jpg",
      popular: 13,
    },
    {
      id: 14,
      name: "Cash DDS 5 Juta",
      category: "cash",
      price: 4500,
      desc: "Uang dalam game",
      image: "kado.jpg",
      popular: 14,
    },
    {
      id: 15,
      name: "Cash DDS 10 Juta",
      category: "cash",
      price: 8500,
      desc: "Uang dalam game",
      image: "kado2.jpg",
      popular: 15,
    },
    {
      id: 16,
      name: "Cash DDS 25 Juta",
      category: "cash",
      price: 20000,
      desc: "Uang dalam game",
      image: "kado2.jpg",
      popular: 16,
    },
    {
      id: 17,
      name: "Cash DDS 50 Juta",
      category: "cash",
      price: 38000,
      desc: "Uang dalam game",
      image: "premium.jpg",
      popular: 17,
    },
    {
      id: 18,
      name: "Cash DDS 100 Juta",
      category: "cash",
      price: 72000,
      desc: "Uang dalam game",
      image: "premium.jpg",
      popular: 18,
    },

    // ROBUX
    {
      id: 19,
      name: "100 Robux",
      category: "robux",
      price: 16000,
      desc: "Robux legal via Gamepass / T-Shirt",
      image: "robux.jpg",
      popular: 19,
    },
    {
      id: 20,
      name: "500 Robux",
      category: "robux",
      price: 77500,
      desc: "Robux legal via Username Roblox",
      image: "500.jpg",
      popular: 20,
    },
  ];

  let mergedOrders = [];
  let mergedCart = [];
  let mergedCategory = "all";
  let mergedCheckout = null;
  let verifiedRoblox = null;
  let robloxLookupTimer = null;
  let robloxLookupSeq = 0;
  const robloxCache = new Map();
  let reviewsData = JSON.parse(localStorage.getItem("fawzyy_reviews")) || [
    {
      name: "Prayoga",
      rating: 5,
      text: "Proses cepat poll, worth it beli di sini.",
    },
    {
      name: "RZKY_DDS",
      rating: 5,
      text: "Top up cash amanah 100%, recommended.",
    },
  ];

  const rp = (n) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(n);

  const escM = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const assetUrl = (file) =>
    `${ASSET_BASE}${String(file || "").replace(/^\/+/, "")}`;

  function fetchWithTimeout(url, init = {}, timeoutMs = 4500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    return fetch(url, { ...init, signal: controller.signal }).finally(() =>
      clearTimeout(timer),
    );
  }

  function openMergedModal(modalId) {
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (!backdrop) return;
    [
      "myOrdersModal",
      "cartModal",
      "paymentModal",
      "checkOrderModal",
      "adminModal",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = id === modalId ? "block" : "none";
    });
    backdrop.style.display = "flex";
  }

  function closeMergedModal() {
    const backdrop = document.getElementById("mergedModalBackdrop");
    if (backdrop) backdrop.style.display = "none";
  }

  // ================= TAMBAHAN KARTU VERIFIKASI ROBLOX =================
  function syncRobloxVerifyCard({
    displayName,
    username,
    userId,
    avatarUrl,
    statusText,
    statusClass = "",
    verified = false,
  }) {
    const img = document.getElementById("robloxPreviewAvatar");
    const nameEl = document.getElementById("robloxDisplayName");
    const badgeEl = document.getElementById("robloxVerifiedBadge");
    const handleEl = document.getElementById("robloxHandleText");
    const statusEl = document.getElementById("robloxPreviewStatus");
    const linkEl = document.getElementById("robloxProfileLink");

    if (img) {
      img.onerror = () => {
        img.onerror = null;
        img.src = DEFAULT_FACE_AVATAR;
      };
      img.src = avatarUrl || DEFAULT_FACE_AVATAR;
    }
    if (nameEl)
      nameEl.textContent = displayName || username || "Ketik username";
    if (badgeEl) badgeEl.style.display = verified ? "inline-flex" : "none";
    if (handleEl)
      handleEl.textContent = username ? `@${username}` : "@username";
    if (statusEl) {
      statusEl.textContent = statusText || "";
      statusEl.className = `roblox-sheet-status ${statusClass}`.trim();
    }
    if (linkEl) {
      linkEl.href = userId
        ? `https://www.roblox.com/users/${userId}/profile`
        : "https://www.roblox.com";
    }
  }

  function setRobloxPreview(
    state,
    title,
    detail = "",
    avatarUrl = DEFAULT_FACE_AVATAR,
  ) {
    const inputVal = (document.getElementById("robloxUsername")?.value || "")
      .trim()
      .replace(/^@+/, "");
    const statusEl = document.getElementById("robloxPreviewStatus");
    const detailEl = document.getElementById("robloxPreviewDetail");

    syncRobloxVerifyCard({
      displayName: verifiedRoblox?.displayName || inputVal || "Ketik username",
      username: verifiedRoblox?.username || inputVal,
      userId: verifiedRoblox?.id || null,
      avatarUrl: avatarUrl || DEFAULT_FACE_AVATAR,
      statusText: detail ? `${title} • ${detail}` : title,
      statusClass: state || "",
      verified: state === "ok" && Boolean(verifiedRoblox?.id),
    });

    if (statusEl && !document.getElementById("robloxDisplayName")) {
      statusEl.className = `roblox-preview-status ${state || ""}`.trim();
      statusEl.textContent = title;
    }
    if (detailEl) detailEl.textContent = detail;
  }

  async function fetchRobloxUserViaProxies(username) {
    const targetUrl = "https://users.roblox.com/v1/usernames/users";
    const payload = JSON.stringify({
      usernames: [username],
      excludeBannedUsers: false,
    });

    const endpoints = [
      {
        url: "https://users.roproxy.com/v1/usernames/users",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        },
        parse: async (r) => (await r.json())?.data?.[0] || null,
      },
      {
        url: `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        },
        parse: async (r) => (await r.json())?.data?.[0] || null,
      },
      {
        url: `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        },
        parse: async (r) => (await r.json())?.data?.[0] || null,
      },
    ];

    for (const ep of endpoints) {
      try {
        const res = await fetchWithTimeout(ep.url, ep.init, 4000);
        if (!res.ok) continue;
        const found = await ep.parse(res);
        if (found && found.id) return found;
      } catch (_) {}
    }
    return null;
  }

  async function fetchRobloxHeadshot(userId) {
    const thumbEndpoints = [
      `https://thumbnails.roproxy.com/v1/users/avatar-headshot?userIds=${userId}&size=150x150&format=Png&isCircular=false`,
      `https://corsproxy.io/?${encodeURIComponent(
        `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userId}&size=150x150&format=Png&isCircular=false`,
      )}`,
    ];

    for (const url of thumbEndpoints) {
      try {
        const res = await fetchWithTimeout(url, {}, 4000);
        if (!res.ok) continue;
        const json = await res.json();
        const imgUrl = json?.data?.[0]?.imageUrl;
        if (imgUrl && /^https?:\/\//i.test(imgUrl)) return imgUrl;
      } catch (_) {}
    }
    return null;
  }

  async function fetchRobloxUserViaProxies(username) {
    const targetUrl = "https://users.roblox.com/v1/usernames/users";
    const payload = JSON.stringify({
      usernames: [username],
      excludeBannedUsers: false,
    });

    const attempts = [
      async () => {
        const r = await fetchWithTimeout(
          "https://users.roproxy.com/v1/usernames/users",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
          },
          4500,
        );
        if (!r.ok) return null;
        return (await r.json())?.data?.[0] || null;
      },
      async () => {
        const r = await fetchWithTimeout(
          `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
          },
          4500,
        );
        if (!r.ok) return null;
        return (await r.json())?.data?.[0] || null;
      },
      async () => {
        const r = await fetchWithTimeout(
          `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
          },
          4500,
        );
        if (!r.ok) return null;
        const txt = await r.text();
        const j = JSON.parse(txt);
        return j?.data?.[0] || null;
      },
    ];

    for (const fn of attempts) {
      try {
        const found = await fn();
        if (found?.id) return found;
      } catch (_) {}
    }
    return null;
  }

  async function fetchRobloxHeadshot(userId) {
    const urls = [
      `https://thumbnails.roproxy.com/v1/users/avatar-headshot?userIds=${userId}&size=150x150&format=Png&isCircular=false`,
      `https://corsproxy.io/?${encodeURIComponent(
        `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userId}&size=150x150&format=Png&isCircular=false`,
      )}`,
    ];
    for (const u of urls) {
      try {
        const r = await fetchWithTimeout(u, {}, 4500);
        if (!r.ok) continue;
        const imgUrl = (await r.json())?.data?.[0]?.imageUrl;
        if (imgUrl && /^https?:\/\//i.test(imgUrl)) return imgUrl;
      } catch (_) {}
    }
    return null;
  }

  async function lookupRobloxAccount(rawUsername) {
    const username = String(rawUsername || "")
      .trim()
      .replace(/^@+/, "");
    const seq = ++robloxLookupSeq;
    verifiedRoblox = null;

    if (!username) {
      syncRobloxVerifyCard({
        displayName: "Ketik username",
        username: "",
        userId: null,
        avatarUrl: DEFAULT_FACE_AVATAR,
        statusText: "Cek akun otomatis",
        statusClass: "",
        verified: false,
      });
      return null;
    }

    const key = username.toLowerCase();
    if (robloxCache.has(key)) {
      const c = robloxCache.get(key);
      verifiedRoblox = c;
      syncRobloxVerifyCard({
        displayName: c.displayName || username,
        username: c.username || username,
        userId: c.id || null,
        avatarUrl: c.avatarUrl || DEFAULT_FACE_AVATAR,
        statusText: c.id ? `User ID: ${c.id}` : c.statusText,
        statusClass: c.id ? "ok" : "err",
        verified: Boolean(c.id),
      });
      return c;
    }

    syncRobloxVerifyCard({
      displayName: username,
      username,
      userId: null,
      avatarUrl: DEFAULT_FACE_AVATAR,
      statusText: `Mengecek akun @${username}...`,
      statusClass: "",
      verified: false,
    });

    let apiStatus = null;
    try {
      const r = await fetchWithTimeout(
        `/api/roblox?username=${encodeURIComponent(username)}`,
        {},
        5500,
      );
      apiStatus = r.status;
      if (
        (r.headers.get("content-type") || "").includes("application/json") &&
        r.ok
      ) {
        const data = await r.json();
        if (seq !== robloxLookupSeq) return null;
        if (data?.id) {
          const resObj = {
            id: data.id,
            username: data.username || username,
            displayName: data.displayName || username,
            avatarUrl: data.avatarUrl || DEFAULT_FACE_AVATAR,
          };
          verifiedRoblox = resObj;
          robloxCache.set(key, resObj);
          syncRobloxVerifyCard({
            displayName: resObj.displayName,
            username: resObj.username,
            userId: resObj.id,
            avatarUrl: resObj.avatarUrl,
            statusText: `User ID: ${resObj.id}`,
            statusClass: "ok",
            verified: true,
          });
          return resObj;
        }
      }
    } catch (_) {}

    const found = await fetchRobloxUserViaProxies(username);
    if (seq !== robloxLookupSeq) return null;
    if (found?.id) {
      const avatarUrl =
        (await fetchRobloxHeadshot(found.id)) || DEFAULT_FACE_AVATAR;
      const resObj = {
        id: found.id,
        username: found.name || username,
        displayName: found.displayName || found.name || username,
        avatarUrl,
      };
      verifiedRoblox = resObj;
      robloxCache.set(key, resObj);
      syncRobloxVerifyCard({
        displayName: resObj.displayName,
        username: resObj.username,
        userId: resObj.id,
        avatarUrl,
        statusText: `User ID: ${resObj.id}`,
        statusClass: "ok",
        verified: true,
      });
      return resObj;
    }

    const reason =
      apiStatus === 404
        ? "Akun tidak ditemukan di Roblox"
        : `API ${apiStatus || "timeout"} & proxy gagal`;

    const fallback = {
      id: null,
      username,
      displayName: username,
      avatarUrl: DEFAULT_FACE_AVATAR,
      statusText: `${reason} (tetap bisa lanjut)`,
    };
    verifiedRoblox = fallback;
    syncRobloxVerifyCard({
      displayName: username,
      username,
      userId: null,
      avatarUrl: DEFAULT_FACE_AVATAR,
      statusText: fallback.statusText,
      statusClass: "err",
      verified: false,
    });
    return fallback;
  }

  function renderPaymentInfoMerged(method) {
    const box = document.getElementById("paymentInfoBox");
    if (!box) return;
    const key = method || "qris";
    const text = PAYMENT_INFO_MERGED[key] || PAYMENT_INFO_MERGED.qris;

    if (key === "qris") {
      box.innerHTML = `
        <div>${escM(text)}</div>
        <img
          src="${escM(assetUrl("qriss2.jpg"))}"
          alt="QRIS fawzyystore"
          class="merged-qris-img"
          onerror="this.onerror=null;this.src='${escM(assetUrl("qriss.jpg"))}';"
        />
      `;
    } else {
      box.innerHTML = `<div>${escM(text)}</div>`;
    }
  }

  function renderMyOrdersMerged() {
    const box = document.getElementById("myOrdersList");
    if (!box) return;
    if (!currentUser || !currentUser.email) {
      box.innerHTML =
        "<p>Silakan login dulu untuk melihat riwayat pesanan akunmu.</p>";
      return;
    }
    const mine = mergedOrders.filter(
      (o) => (o.email || "").toLowerCase() === currentUser.email.toLowerCase(),
    );
    if (!mine.length) {
      box.innerHTML = "<p>Belum ada pesanan untuk akun ini.</p>";
      return;
    }
    box.innerHTML = mine
      .map(
        (o) => `
      <div class="merged-order-item" style="display:flex;gap:12px;align-items:center;">
        <img
          src="${escM(o.robloxAvatar || DEFAULT_FACE_AVATAR)}"
          alt="${escM(o.roblox)}"
          class="roblox-preview-avatar"
          onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';"
        />
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;">
            <strong>${escM(o.orderNo)}</strong>
            <span>${escM(o.status)}</span>
          </div>
          <div>Roblox: <code>${escM(o.roblox)}</code>${o.robloxId ? ` (ID: ${escM(o.robloxId)})` : ""}</div>
          <div>Total: <strong>${rp(o.total || 0)}</strong></div>
          ${o.adminNote ? `<div style="margin-top:6px;">Catatan Admin: ${escM(o.adminNote)}</div>` : ""}
        </div>
      </div>
    `,
      )
      .join("");
  }

  function renderAdminMerged() {
    const box = document.getElementById("adminOrderList");
    if (!box) return;
    box.innerHTML = mergedOrders
      .map(
        (o) => `
      <div class="merged-order-item">
        <strong>${escM(o.orderNo)}</strong> — ${escM(o.email || "-")} (${escM(o.status)})
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          ${STATUSES_MERGED.map((st) => `<button type="button" class="lang-toggle" data-adm-id="${escM(o.id)}" data-adm-st="${st}">${st}</button>`).join("")}
        </div>
      </div>
    `,
      )
      .join("");
  }

  function renderProductsMerged() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("allCount");
    const q = (
      document.getElementById("searchInput")?.value || ""
    ).toLowerCase();
    const sort = document.getElementById("sortSelect")?.value || "popular";
    if (!grid) return;

    let list = PRODUCTS_MERGED.filter(
      (p) =>
        (mergedCategory === "all" || p.category === mergedCategory) &&
        p.name.toLowerCase().includes(q),
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    else if (sort === "high") list.sort((a, b) => b.price - a.price);
    else if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => a.popular - b.popular);

    if (countEl) countEl.textContent = String(PRODUCTS_MERGED.length);
    grid.innerHTML = list
      .map(
        (p) => `
      <div class="merged-product-card">
        <img
          src="${escM(assetUrl(p.image))}"
          alt="${escM(p.name)}"
          class="merged-product-img"
          onerror="this.onerror=null;this.src='${DEFAULT_FACE_AVATAR}';"
        />
        <strong>${escM(p.name)}</strong>
        <small>${escM(p.desc)}</small>
        <strong>${rp(p.price)}</strong>
        <button type="button" class="auth-submit-btn" data-add-merged="${p.id}">+ Keranjang</button>
      </div>
    `,
      )
      .join("");
  }

  function renderCartMerged() {
    const box = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    const countEl = document.getElementById("cartCount");
    const totalQty = mergedCart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = mergedCart.reduce((s, i) => s + i.price * i.qty, 0);
    if (countEl) countEl.textContent = String(totalQty);
    if (totalEl) totalEl.textContent = rp(totalPrice);
    if (!box) return;

    box.innerHTML = mergedCart.length
      ? mergedCart
          .map(
            (i) => `
          <div class="merged-order-item merged-cart-row">
            <div>
              <strong>${escM(i.name)}</strong>
              <div>${rp(i.price * i.qty)}</div>
            </div>
            <div class="merged-cart-controls">
              <button type="button" class="merged-qty-btn" data-cart-dec="${i.id}">-</button>
              <span>${i.qty}</span>
              <button type="button" class="merged-qty-btn" data-cart-inc="${i.id}">+</button>
              <button type="button" class="merged-qty-btn" data-cart-del="${i.id}" title="Hapus">✕</button>
            </div>
          </div>
        `,
          )
          .join("")
      : "<p>Keranjang kosong.</p>";
  }

  function renderReviewsMerged() {
    const list = document.getElementById("reviewsList");
    if (!list) return;
    list.innerHTML = reviewsData
      .map(
        (rev) => `
      <div class="merged-order-item">
        <div style="display:flex;justify-content:space-between;">
          <strong>${escM(rev.name)}</strong>
          <span>${"⭐".repeat(Number(rev.rating) || 5)}</span>
        </div>
        <p style="margin-top:6px;">${escM(rev.text)}</p>
      </div>
    `,
      )
      .join("");
  }

  function initFirestoreOrdersMerged() {
    if (!window.db || !window.firebaseCollections) return;
    const { collection, onSnapshot } = window.firebaseCollections;
    onSnapshot(collection(window.db, "orders"), (snap) => {
      mergedOrders = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      renderMyOrdersMerged();
      renderAdminMerged();
    });
  }

  window.addEventListener("firebase-ready", initFirestoreOrdersMerged);
  initFirestoreOrdersMerged();

  renderProductsMerged();
  renderCartMerged();
  renderReviewsMerged();

  const robloxInputEl = document.getElementById("robloxUsername");
  if (robloxInputEl) {
    robloxInputEl.addEventListener("input", () => {
      verifiedRoblox = null;
      clearTimeout(robloxLookupTimer);
      robloxLookupTimer = setTimeout(() => {
        lookupRobloxAccount(robloxInputEl.value);
      }, 450);
    });
    robloxInputEl.addEventListener("blur", () => {
      clearTimeout(robloxLookupTimer);
      lookupRobloxAccount(robloxInputEl.value);
    });
  }

  document
    .querySelectorAll("[data-close-merged]")
    .forEach((b) => b.addEventListener("click", closeMergedModal));
  document
    .getElementById("openCartBtn")
    ?.addEventListener("click", () => openMergedModal("cartModal"));
  document
    .getElementById("openCheckOrderBtn")
    ?.addEventListener("click", () => openMergedModal("checkOrderModal"));

  document.getElementById("categoryTabs")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    mergedCategory = btn.dataset.category;
    renderProductsMerged();
  });

  document
    .getElementById("searchInput")
    ?.addEventListener("input", renderProductsMerged);
  document
    .getElementById("sortSelect")
    ?.addEventListener("change", renderProductsMerged);

  document.getElementById("productGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-merged]");
    if (!btn) return;
    const prod = PRODUCTS_MERGED.find(
      (p) => p.id === Number(btn.dataset.addMerged),
    );
    if (!prod) return;
    const existing = mergedCart.find((i) => i.id === prod.id);
    if (existing) existing.qty += 1;
    else mergedCart.push({ ...prod, qty: 1 });
    renderCartMerged();
    showThemeToast(`${prod.name} masuk keranjang`);
  });

  document.getElementById("cartItems")?.addEventListener("click", (e) => {
    const decBtn = e.target.closest("[data-cart-dec]");
    const incBtn = e.target.closest("[data-cart-inc]");
    const delBtn = e.target.closest("[data-cart-del]");

    if (decBtn) {
      const id = Number(decBtn.dataset.cartDec);
      const item = mergedCart.find((i) => i.id === id);
      if (!item) return;
      item.qty -= 1;
      if (item.qty <= 0) mergedCart = mergedCart.filter((i) => i.id !== id);
      renderCartMerged();
    } else if (incBtn) {
      const id = Number(incBtn.dataset.cartInc);
      const item = mergedCart.find((i) => i.id === id);
      if (!item) return;
      item.qty += 1;
      renderCartMerged();
    } else if (delBtn) {
      const id = Number(delBtn.dataset.cartDel);
      mergedCart = mergedCart.filter((i) => i.id !== id);
      renderCartMerged();
    }
  });

  document
    .getElementById("startCheckoutBtn")
    ?.addEventListener("click", async () => {
      if (!currentUser) {
        closeMergedModal();
        openAuthPage("login");
        return showThemeToast("Login dulu sebelum checkout.");
      }
      if (!mergedCart.length) return showThemeToast("Keranjang masih kosong.");
      const roblox = (document.getElementById("robloxUsername")?.value || "")
        .trim()
        .replace(/^@+/, "");
      if (!roblox) return showThemeToast("Isi username Roblox dulu.");

      let account = verifiedRoblox;
      if (!account || account.username.toLowerCase() !== roblox.toLowerCase()) {
        account = await lookupRobloxAccount(roblox);
      }
      if (!account) {
        account = {
          id: null,
          username: roblox,
          displayName: roblox,
          avatarUrl: DEFAULT_FACE_AVATAR,
        };
      }

      const now = new Date();
      const orderNo = `FS${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${Math.floor(1000 + Math.random() * 9000)}`;
      mergedCheckout = {
        orderNo,
        buyer: currentUser.name,
        email: currentUser.email,
        roblox: account.username,
        robloxId: account.id,
        robloxDisplayName: account.displayName,
        robloxAvatar: account.avatarUrl,
        items: mergedCart.map(({ name, qty, price }) => ({ name, qty, price })),
        total: mergedCart.reduce((s, i) => s + i.price * i.qty, 0),
        createdAt: Date.now(),
        status: "PENDING",
        adminNote: "",
      };
      document.getElementById("modalOrderNo").textContent = orderNo;
      document.getElementById("modalTotalPay").textContent =
        `Total: ${rp(mergedCheckout.total)}`;
      const sel = document.getElementById("paymentMethodSelect");
      renderPaymentInfoMerged(sel?.value || "qris");
      openMergedModal("paymentModal");
    });

  document
    .getElementById("paymentMethodSelect")
    ?.addEventListener("change", (e) => {
      renderPaymentInfoMerged(e.target.value);
    });

  document
    .getElementById("submitProofBtn")
    ?.addEventListener("click", async () => {
      if (!mergedCheckout || !window.db) return;
      const { collection, addDoc } = window.firebaseCollections;
      await addDoc(collection(window.db, "orders"), mergedCheckout);
      mergedCart = [];
      mergedCheckout = null;
      verifiedRoblox = null;
      renderCartMerged();
      closeMergedModal();
      renderMyOrdersMerged();
      openMergedModal("myOrdersModal");
      showThemeToast("Pesanan tercatat di riwayat akunmu!");
    });

  document.getElementById("searchInvoiceBtn")?.addEventListener("click", () => {
    const code = (document.getElementById("searchInvoiceInput")?.value || "")
      .trim()
      .toUpperCase();
    const found = mergedOrders.find(
      (o) => (o.orderNo || "").toUpperCase() === code,
    );
    const res = document.getElementById("searchInvoiceResult");
    if (!res) return;
    res.innerHTML = found
      ? `<div class="merged-order-item"><strong>${escM(found.orderNo)}</strong> — ${escM(found.status)}<br>Total: ${rp(found.total || 0)}</div>`
      : "<p>ID FS tidak ditemukan.</p>";
  });

  document
    .getElementById("adminOrderList")
    ?.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-adm-id]");
      if (!btn || !window.db) return;
      const { doc, updateDoc } = window.firebaseCollections;
      await updateDoc(doc(window.db, "orders", btn.dataset.admId), {
        status: btn.dataset.admSt,
      });
    });

  document.getElementById("submitReviewBtn")?.addEventListener("click", () => {
    if (!currentUser) {
      openAuthPage("login");
      return showThemeToast("Login dulu untuk menulis ulasan.");
    }
    const text = (document.getElementById("reviewText")?.value || "").trim();
    const rating = Number(document.getElementById("reviewRating")?.value || 5);
    if (!text) return showThemeToast("Tulis ulasan dulu ya.");
    reviewsData.unshift({ name: currentUser.name, rating, text });
    localStorage.setItem("fawzyy_reviews", JSON.stringify(reviewsData));
    document.getElementById("reviewText").value = "";
    renderReviewsMerged();
    showThemeToast("Ulasan tersimpan!");
  });
});
