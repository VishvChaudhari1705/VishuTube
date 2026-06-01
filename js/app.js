// VishuTube - Single Page Application Router & Render Core

class VishuTubeApp {
  constructor() {
    this.currentRoute = "home";
    this.currentParams = {};
    this.sidebarCollapsed = false;
    this.theme = "dark"; // default
    
    this.init();
  }

  init() {
    // 1. Initialize Celestial Theme Phase
    this.initTheme();

    // 2. Generate star background
    this.generateStarfield();
    
    // 3. Bind routing events
    window.addEventListener("hashchange", () => this.handleRouting());
    window.addEventListener("DOMContentLoaded", () => {
      this.handleRouting();
      this.renderSidebarSubscriptions();
      this.setupHeaderActions();
      this.setupHistoryAndWatchLater();
      this.initAuthManager();
    });
    
    // Toggle sidebar
    const toggleBtn = document.getElementById("sidebar-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const layout = document.getElementById("app-layout");
        layout.classList.toggle("collapsed-sidebar");
        this.sidebarCollapsed = layout.classList.contains("collapsed-sidebar");
      });
    }

    // Set search listener
    const searchForm = document.getElementById("header-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = document.getElementById("search-input-field").value.trim();
        if (query) {
          window.location.hash = `#home?search=${encodeURIComponent(query)}`;
        } else {
          window.location.hash = "#home";
        }
      });
    }

    // Modal helpers
    this.setupModalDismissals();

    // Setup Telepathic Voice Search simulated click
    const micBtn = document.querySelector(".voice-search-btn");
    if (micBtn) {
      micBtn.addEventListener("click", () => {
        alert("🎤 Connecting Telepathic Comm-Link... Say 'Exploring Planet Venus' or 'Lofi Beats'!");
        const terms = ["Venus", "Nebula", "Lofi Beats", "Black Hole"];
        const chosen = terms[Math.floor(Math.random() * terms.length)];
        setTimeout(() => {
          document.getElementById("search-input-field").value = chosen;
          window.location.hash = `#home?search=${encodeURIComponent(chosen)}`;
        }, 1500);
      });
    }

    // Notification bell alerts
    const bellBtn = document.getElementById("notif-bell-btn");
    if (bellBtn) {
      bellBtn.addEventListener("click", () => {
        alert("🔔 Interstellar Communication logs updated: \n- Creator Orion Studios launched Orbiting Earth video \n- 2 crew members joined your ship deck!");
        const badge = bellBtn.querySelector(".notif-badge");
        if (badge) badge.style.display = "none";
      });
    }
  }

  // 1. Theme Switcher Operations
  initTheme() {
    const savedTheme = localStorage.getItem("gt_theme") || "dark";
    this.theme = savedTheme;
    
    const themeToggleBtn = document.getElementById("header-theme-toggle");
    
    if (savedTheme === "light") {
      document.body.classList.add("light-theme");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "🌙";
        themeToggleBtn.title = "Toggle Dark Mode Phase";
      }
    } else {
      document.body.classList.remove("light-theme");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "☀️";
        themeToggleBtn.title = "Toggle Light Mode Phase";
      }
    }

    // Bind header switcher button
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => this.toggleTheme());
    }
  }

  toggleTheme() {
    this.theme = this.theme === "dark" ? "light" : "dark";
    localStorage.setItem("gt_theme", this.theme);
    
    const themeToggleBtn = document.getElementById("header-theme-toggle");
    
    if (this.theme === "light") {
      document.body.classList.add("light-theme");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "🌙";
        themeToggleBtn.title = "Toggle Dark Mode Phase";
      }
    } else {
      document.body.classList.remove("light-theme");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "☀️";
        themeToggleBtn.title = "Toggle Light Mode Phase";
      }
    }
  }

  // 2. Authentication and Account operations
  initAuthManager() {
    // Check local storage signed-in state
    if (!localStorage.getItem("gt_user_signed_in")) {
      localStorage.setItem("gt_user_signed_in", "false");
    }

    this.refreshAuthUI();
    this.bindAuthModalActions();
  }

  refreshAuthUI() {
    const signedIn = localStorage.getItem("gt_user_signed_in") === "true";
    const profileBlock = document.getElementById("header-profile-block");
    const avatarBtn = document.getElementById("header-profile-btn");
    const profileDropdown = document.getElementById("header-profile-dropdown");
    
    if (!profileBlock) return;

    // Remove existing sign-in actions if they exist
    const oldSignInBtn = document.getElementById("header-signin-action-btn");
    if (oldSignInBtn) oldSignInBtn.remove();

    if (signedIn) {
      // User is signed in: show avatar shortcut
      if (avatarBtn) avatarBtn.classList.remove("d-none");
      
      // Populate Dropdown details
      const user = window.db.getUserProfile();
      document.getElementById("dropdown-username").textContent = user.username;
      document.getElementById("dropdown-handle").textContent = `@${user.username.toLowerCase().replace(/\s+/g, '_')}`;
      document.getElementById("dropdown-user-avatar").textContent = user.avatar;
      if (avatarBtn) avatarBtn.textContent = user.avatar;

      // Enable profile deck view item in sidebar
      document.querySelectorAll("[data-route='profile?id=user-channel']").forEach(el => {
        el.style.display = "block";
      });
    } else {
      // User is signed out: hide avatar, show "🔐 Sign In" glowing button
      if (avatarBtn) avatarBtn.classList.add("d-none");
      if (profileDropdown) profileDropdown.classList.remove("active");
      
      const signInBtn = document.createElement("button");
      signInBtn.className = "header-signin-btn glow-active";
      signInBtn.id = "header-signin-action-btn";
      signInBtn.innerHTML = `<span>🔐</span> <span>Sign In</span>`;
      
      // Insert before theme switcher or as first item
      profileBlock.insertBefore(signInBtn, profileBlock.firstChild);

      // Open auth modal on click
      signInBtn.addEventListener("click", () => {
        const authModal = document.getElementById("auth-modal");
        if (authModal) authModal.classList.add("active");
      });

      // Disable profile deck view in sidebar
      document.querySelectorAll("[data-route='profile?id=user-channel']").forEach(el => {
        el.style.display = "none";
      });
    }
  }

  bindAuthModalActions() {
    const authModal = document.getElementById("auth-modal");
    const tabSignIn = document.getElementById("auth-tab-signin-btn");
    const tabSignUp = document.getElementById("auth-tab-signup-btn");
    const panelSignIn = document.getElementById("auth-signin-tab-panel");
    const panelSignUp = document.getElementById("auth-signup-tab-panel");
    
    if (!authModal) return;

    // A. Tab selectors switching
    tabSignIn.addEventListener("click", () => {
      tabSignIn.classList.add("active");
      tabSignUp.classList.remove("active");
      panelSignIn.classList.remove("d-none");
      panelSignUp.classList.add("d-none");
    });

    tabSignUp.addEventListener("click", () => {
      tabSignUp.classList.add("active");
      tabSignIn.classList.remove("active");
      panelSignUp.classList.remove("d-none");
      panelSignIn.classList.add("d-none");
    });

    // B. Google Login Simulation
    document.getElementById("auth-google-signin-btn").addEventListener("click", () => {
      alert("🚀 Contacting Google Interstellar Auth servers...");
      setTimeout(() => {
        // Seed Google User
        const googleProfile = {
          username: "Commander Google",
          bio: "Stardust explorer connected via Google Secure Link.",
          avatar: "🤖",
          banner: "linear-gradient(135deg, #ea4335 0%, #00f0ff 100%)"
        };
        window.db.saveUserProfile(googleProfile);
        localStorage.setItem("gt_user_signed_in", "true");
        
        authModal.classList.remove("active");
        this.refreshAuthUI();
        this.updateHeaderAvatar();
        alert("🛰️ Connection established! Welcome, Commander Google.");
        window.location.hash = "#home";
      }, 1000);
    });

    // C. Facebook Login Simulation
    document.getElementById("auth-facebook-signin-btn").addEventListener("click", () => {
      alert("🚀 Connecting to Facebook secure satellite nodes...");
      setTimeout(() => {
        // Seed Facebook User
        const fbProfile = {
          username: "Navigator Facebook",
          bio: "Mission planner logged in via Facebook Connect.",
          avatar: "👾",
          banner: "linear-gradient(135deg, #1877f2 0%, #bd00ff 100%)"
        };
        window.db.saveUserProfile(fbProfile);
        localStorage.setItem("gt_user_signed_in", "true");
        
        authModal.classList.remove("active");
        this.refreshAuthUI();
        this.updateHeaderAvatar();
        alert("🛰️ Signal secured! Welcome, Navigator Facebook.");
        window.location.hash = "#home";
      }, 1000);
    });

    // D. Phone Number OTP Flow
    const sendOtpBtn = document.getElementById("auth-send-otp-btn");
    const otpContainer = document.getElementById("auth-otp-field-container");
    const verifyOtpBtn = document.getElementById("auth-verify-otp-btn");
    const phoneInput = document.getElementById("auth-phone-input");
    const otpInput = document.getElementById("auth-otp-input");
    const otpTimerSpan = document.getElementById("auth-otp-timer");
    
    let countdown = 60;
    let timerInterval = null;

    sendOtpBtn.addEventListener("click", () => {
      const phone = phoneInput.value.trim();
      if (!phone) {
        alert("Please enter a valid phone vector coordinates!");
        return;
      }

      sendOtpBtn.disabled = true;
      otpContainer.classList.remove("d-none");
      phoneInput.disabled = true;
      
      countdown = 60;
      otpTimerSpan.textContent = `Resend in ${countdown}s`;
      
      timerInterval = setInterval(() => {
        countdown--;
        otpTimerSpan.textContent = `Resend in ${countdown}s`;
        if (countdown <= 0) {
          clearInterval(timerInterval);
          sendOtpBtn.disabled = false;
          phoneInput.disabled = false;
          otpTimerSpan.textContent = "Resend OTP available";
        }
      }, 1000);
    });

    verifyOtpBtn.addEventListener("click", () => {
      const code = otpInput.value.trim();
      if (code.length < 4) {
        alert("Please enter the 6-digit telemetry authentication key!");
        return;
      }

      clearInterval(timerInterval);
      
      // Simulate phone login
      const phoneProfile = {
        username: `Crew Member ${phoneInput.value.slice(-4)}`,
        bio: `Secure mobile telemetry connection logged via phone signal.`,
        avatar: "👨‍🚀",
        banner: "linear-gradient(135deg, #090914 0%, #3e0c70 100%)"
      };
      
      window.db.saveUserProfile(phoneProfile);
      localStorage.setItem("gt_user_signed_in", "true");
      
      authModal.classList.remove("active");
      otpContainer.classList.add("d-none");
      phoneInput.disabled = false;
      sendOtpBtn.disabled = false;
      otpInput.value = "";
      phoneInput.value = "";

      this.refreshAuthUI();
      this.updateHeaderAvatar();
      alert("🔓 Interstellar passcode verified! Welcome to the bridge.");
      window.location.hash = "#home";
    });

    // E. Standard Sign In form credentials submit
    const signinForm = document.getElementById("gt-signin-form");
    signinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("signin-username-input").value.trim();
      
      const customProfile = {
        username: username,
        bio: "Explorer of deep space sectors.",
        avatar: "👩‍🚀",
        banner: "linear-gradient(135deg, #05050a 0%, #1e0066 50%, #00f0ff 100%)"
      };

      window.db.saveUserProfile(customProfile);
      localStorage.setItem("gt_user_signed_in", "true");
      
      authModal.classList.remove("active");
      signinForm.reset();
      
      this.refreshAuthUI();
      this.updateHeaderAvatar();
      alert(`🛰️ Welcoming back Commander ${username}!`);
      window.location.hash = "#home";
    });

    // F. Standard Sign Up form registration submit
    const signupForm = document.getElementById("gt-signup-form");
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("signup-username-input").value.trim();
      const avatar = document.getElementById("signup-avatar-select").value;

      const registeredProfile = {
        username: username,
        bio: "Newly commissioned interstellar pilot. Ready for space telemetry.",
        avatar: avatar,
        banner: "linear-gradient(135deg, #120c1f 0%, #bd00ff 100%)"
      };

      window.db.saveUserProfile(registeredProfile);
      localStorage.setItem("gt_user_signed_in", "true");
      
      authModal.classList.remove("active");
      signupForm.reset();
      
      this.refreshAuthUI();
      this.updateHeaderAvatar();
      alert(`🌌 Vessel Deck coordinates mapped! Welcome aboard, Commander ${username}.`);
      window.location.hash = "#home";
    });
  }

  // 3. User Avatar dropdown panel bindings
  setupHeaderActions() {
    const avatarBtn = document.getElementById("header-profile-btn");
    const profileDropdown = document.getElementById("header-profile-dropdown");
    
    if (avatarBtn && profileDropdown) {
      // Toggle dropdown menu
      avatarBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle("active");
      });

      // Prevent dropdown close on clicking inside menu
      profileDropdown.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      document.addEventListener("click", () => {
        profileDropdown.classList.remove("active");
      });
    }

    // Bind dropdown shortcut buttons
    const optCustomize = document.getElementById("dropdown-opt-customize");
    const optTheme = document.getElementById("dropdown-opt-theme");
    const optSignout = document.getElementById("dropdown-opt-signout");

    if (optCustomize) {
      optCustomize.addEventListener("click", () => {
        profileDropdown.classList.remove("active");
        // Open deck customizer modal
        const modal = document.getElementById("profile-modal");
        const profile = window.db.getUserProfile();
        
        document.getElementById("profile-username-input").value = profile.username;
        document.getElementById("profile-bio-input").value = profile.bio;
        document.getElementById("profile-avatar-select").value = profile.avatar;
        document.getElementById("profile-banner-select").value = profile.banner;
        
        if (modal) modal.classList.add("active");
      });
    }

    if (optTheme) {
      optTheme.addEventListener("click", () => {
        this.toggleTheme();
      });
    }

    if (optSignout) {
      optSignout.addEventListener("click", () => {
        if (confirm("Disconnect deck credentials and return to stasis sleep?")) {
          profileDropdown.classList.remove("active");
          localStorage.setItem("gt_user_signed_in", "false");
          
          this.refreshAuthUI();
          alert("🚪 Connected signals dissolved. Returning to stasis sleep.");
          window.location.hash = "#home";
        }
      });
    }

    const uploadBtn = document.getElementById("header-upload-btn");
    if (uploadBtn) {
      uploadBtn.addEventListener("click", () => {
        const uploadModal = document.getElementById("upload-modal");
        if (uploadModal) uploadModal.classList.add("active");
      });
    }
    
    // Set Header user avatar
    this.updateHeaderAvatar();
  }

  setupHistoryAndWatchLater() {
    if (!localStorage.getItem("gt_history")) {
      localStorage.setItem("gt_history", JSON.stringify([]));
    }
    if (!localStorage.getItem("gt_watch_later")) {
      localStorage.setItem("gt_watch_later", JSON.stringify([]));
    }
  }

  addToHistory(videoId) {
    const history = JSON.parse(localStorage.getItem("gt_history")) || [];
    const index = history.indexOf(videoId);
    if (index !== -1) {
      history.splice(index, 1); // remove existing
    }
    history.unshift(videoId); // add to top
    localStorage.setItem("gt_history", JSON.stringify(history));
  }

  addToWatchLater(videoId) {
    const watchLater = JSON.parse(localStorage.getItem("gt_watch_later")) || [];
    if (!watchLater.includes(videoId)) {
      watchLater.push(videoId);
      localStorage.setItem("gt_watch_later", JSON.stringify(watchLater));
      return true;
    }
    return false;
  }

  // Generate gorgeous space particles
  generateStarfield() {
    const starfield = document.getElementById("space-stars");
    if (!starfield) return;
    
    // Clear old stars
    starfield.innerHTML = "";
    
    const count = 50;
    const colors = ["cyan-particle", "purple-particle", ""];
    
    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.className = `star-particle ${colors[Math.floor(Math.random() * colors.length)]}`;
      
      const size = Math.random() * 3 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.bottom = `-${Math.random() * 10}px`;
      
      star.style.animationDuration = `${Math.random() * 10 + 6}s`;
      star.style.animationDelay = `${Math.random() * 8}s`;
      
      starfield.appendChild(star);
    }
  }

  // Set active sidebar item state
  updateActiveSidebarItem(route) {
    document.querySelectorAll(".sidebar-item").forEach(item => {
      item.classList.remove("active");
      const targetHash = item.getAttribute("data-route");
      if (targetHash && (route === targetHash || route.startsWith(targetHash + "?") || route.startsWith(targetHash + "&"))) {
        item.classList.add("active");
      }
    });
  }

  // Parse hash and load specific views
  handleRouting() {
    const hash = window.location.hash || "#home";
    const parts = hash.split("?");
    const path = parts[0].substring(1); // strip '#'
    const queryString = parts[1] || "";
    
    // Parse query params
    const params = {};
    if (queryString) {
      queryString.split("&").forEach(pair => {
        const [k, v] = pair.split("=");
        params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }

    this.currentRoute = path;
    this.currentParams = params;
    
    // Update Sidebar state
    this.updateActiveSidebarItem(path);

    // Switch panels
    const mainView = document.getElementById("view-portal");
    mainView.innerHTML = "";
    mainView.className = "main-portal stargate-fade-in";
    
    // Scroll to top
    mainView.scrollTop = 0;

    switch (path) {
      case "video":
        this.renderVideoView(params.id);
        break;
      case "profile":
        this.renderProfileView(params.id || "user-channel");
        break;
      case "trending":
        this.renderHomeGrid({ filter: "trending" });
        break;
      case "shorts":
        this.renderShortsGrid();
        break;
      case "subscriptions":
        this.renderHomeGrid({ filter: "subscriptions" });
        break;
      case "history":
        this.renderHomeGrid({ filter: "history" });
        break;
      case "watch-later":
        this.renderHomeGrid({ filter: "watch-later" });
        break;
      case "liked":
        this.renderHomeGrid({ filter: "liked" });
        break;
      case "home":
      default:
        this.renderHomeGrid({ 
          category: params.category, 
          search: params.search 
        });
        break;
    }
  }

  // Setup Modals UI closing logic
  setupModalDismissals() {
    document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove("active");
        }
      });
      const closeBtn = backdrop.querySelector(".modal-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          backdrop.classList.remove("active");
        });
      }
    });
  }

  updateHeaderAvatar() {
    const user = window.db.getUserProfile();
    const avatarBtn = document.getElementById("header-profile-btn");
    if (avatarBtn) {
      avatarBtn.textContent = user.avatar;
    }
  }

  // Render subscribed channels in sidebar
  renderSidebarSubscriptions() {
    const subContainer = document.getElementById("sidebar-subscriptions-list");
    if (!subContainer) return;
    
    subContainer.innerHTML = "";
    const channels = window.db.getChannels();
    
    Object.keys(channels).forEach(id => {
      const ch = channels[id];
      if (ch.subscribed && id !== "user-channel") {
        const item = document.createElement("a");
        item.href = `#profile?id=${ch.id}`;
        item.className = "channel-sub-item hover-glow-flow";
        item.innerHTML = `
          <span class="channel-sub-avatar">${ch.avatar}</span>
          <span>${ch.name}</span>
        `;
        subContainer.appendChild(item);
      }
    });

    if (subContainer.children.length === 0) {
      const emptyMsg = document.createElement("div");
      emptyMsg.style.padding = "6px 16px";
      emptyMsg.style.fontSize = "11.5px";
      emptyMsg.style.color = "var(--text-muted)";
      emptyMsg.textContent = "Voyage is empty.";
      subContainer.appendChild(emptyMsg);
    }
  }

  // Renders the Homepage/Feed grids
  renderHomeGrid(options = {}) {
    const container = document.getElementById("view-portal");
    
    // 1. Build Category capsules at the top (unless it's liked or search)
    let feedTitle = "Deep Space Feed";
    let showCapsules = true;
    
    let videos = window.db.getVideos();
    // Filter out Shorts from home feeds (Shorts have their own grid!)
    videos = videos.filter(v => !v.isShort);
    
    if (options.search) {
      feedTitle = `Results for "${options.search}"`;
      showCapsules = false;
      const query = options.search.toLowerCase();
      videos = videos.filter(v => 
        v.title.toLowerCase().includes(query) || 
        v.description.toLowerCase().includes(query) ||
        v.category.toLowerCase().includes(query)
      );
    } else if (options.filter === "trending") {
      feedTitle = "Trending Celestial Bodies";
      showCapsules = false;
      videos = [...videos].sort((a, b) => b.views - a.views);
    } else if (options.filter === "subscriptions") {
      feedTitle = "Subscriptions Transmissions";
      showCapsules = false;
      const channels = window.db.getChannels();
      videos = videos.filter(v => channels[v.channelId] && channels[v.channelId].subscribed);
    } else if (options.filter === "liked") {
      feedTitle = "Saved Logs (Liked)";
      showCapsules = false;
      videos = videos.filter(v => v.likedByUser);
    } else if (options.filter === "history") {
      feedTitle = "Flight History Logs";
      showCapsules = false;
      const historyIds = JSON.parse(localStorage.getItem("gt_history")) || [];
      videos = historyIds.map(id => videos.find(v => v.id === id)).filter(v => !!v);
    } else if (options.filter === "watch-later") {
      feedTitle = "Watch Later Transmission Buffer";
      showCapsules = false;
      const laterIds = JSON.parse(localStorage.getItem("gt_watch_later")) || [];
      videos = laterIds.map(id => videos.find(v => v.id === id)).filter(v => !!v);
    } else if (options.category) {
      videos = videos.filter(v => v.category === options.category);
    }

    let html = "";
    
    // Assemble layout
    if (showCapsules) {
      const categories = ["All", "Nebulas", "Planets", "Astronauts", "Sci-Fi", "Lofi Beats"];
      const activeCat = options.category || "All";
      
      html += `<div class="category-capsules">`;
      categories.forEach(cat => {
        const isActive = cat === activeCat ? "active" : "";
        const href = cat === "All" ? "#home" : `#home?category=${encodeURIComponent(cat)}`;
        html += `<a href="${href}" class="capsule ${isActive}">${cat}</a>`;
      });
      html += `</div>`;
    }
    
    html += `<h2 class="orbitron" style="margin: 10px 0 20px; font-size: 18px; text-shadow: 0 0 10px rgba(0, 240, 255, 0.2);">${feedTitle}</h2>`;
    
    if (videos.length === 0) {
      html += `
        <div style="text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--glass-border);">
          <div style="font-size: 48px; margin-bottom: 16px;">🛸</div>
          <h3 class="orbitron" style="margin-bottom: 8px;">Signals Lost</h3>
          <p style="color: var(--text-muted); font-size: 13.5px;">No cosmic videos found matching this coordinate vector.</p>
        </div>
      `;
      container.innerHTML = html;
      return;
    }

    html += `<div class="video-grid">`;
    videos.forEach(v => {
      html += `
        <div class="video-card hover-glow-flow" data-id="${v.id}">
          <a href="#video?id=${v.id}">
            <div class="video-thumbnail-container">
              <img src="${v.thumbnail}" alt="${v.title}" loading="lazy">
              
              <!-- Hover silent video preview component (fast google GTV URL) -->
              <video class="hover-preview-video" src="${v.url}" loop muted></video>
              
              <span class="video-duration">${v.duration}</span>
            </div>
          </a>
          <div class="video-info-grid">
            <a href="#profile?id=${v.channelId}" class="channel-avatar-link" title="${v.channelName}">
              ${v.channelAvatar}
            </a>
            <div class="video-metadata">
              <a href="#video?id=${v.id}">
                <h3 title="${v.title}">${v.title}</h3>
              </a>
              <a href="#profile?id=${v.channelId}" class="video-channel-name">${v.channelName}</a>
              <div class="video-stats">
                <span>${v.views.toLocaleString()} views</span> &bull; 
                <span>${v.uploadedAt}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });
    html += `</div>`;
    
    container.innerHTML = html;
    
    // Bind 3D card tilts & hover play previews
    this.bind3DCardTilts();
    this.bindHoverPreviews();
  }

  // Renders the dedicated Shorts Section
  renderShortsGrid() {
    const container = document.getElementById("view-portal");
    const videos = window.db.getVideos().filter(v => v.isShort);

    let html = `
      <div class="shorts-container-section">
        <h2 class="orbitron" style="margin-bottom: 8px; font-size: 18px; text-shadow: 0 0 10px rgba(189, 0, 255, 0.25);">📱 Space Shorts Feed</h2>
        <p style="color: var(--text-muted); font-size:13px; margin-bottom: 20px;">Hover over any vertical pod card to trigger telemetry video playback instantly.</p>
        
        <div class="shorts-grid">
    `;

    videos.forEach(v => {
      html += `
        <div class="shorts-card hover-glow-flow" data-id="${v.id}">
          <a href="#video?id=${v.id}">
            <div class="shorts-thumb-container">
              <img src="${v.thumbnail}" alt="${v.title}">
              <video class="hover-preview-video" src="${v.url}" loop muted></video>
            </div>
          </a>
          <div class="shorts-info">
            <a href="#video?id=${v.id}">
              <h4>${v.title}</h4>
            </a>
            <div class="shorts-views">${v.views.toLocaleString()} views</div>
          </div>
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
    this.bindHoverPreviews();
  }

  // Hover-to-Play dynamic telemetry previews
  bindHoverPreviews() {
    document.querySelectorAll(".video-card, .shorts-card").forEach(card => {
      const video = card.querySelector(".hover-preview-video");
      if (!video) return;

      let playPromise = null;

      card.addEventListener("mouseenter", () => {
        video.currentTime = 0;
        video.muted = true;
        playPromise = video.play();
      });

      card.addEventListener("mouseleave", () => {
        if (playPromise !== null) {
          playPromise.then(() => {
            video.pause();
            video.currentTime = 0;
          }).catch(err => {
            video.pause();
          });
        } else {
          video.pause();
          video.currentTime = 0;
        }
      });
    });
  }

  // Elegant 3D Card Hover Physics
  bind3DCardTilts() {
    document.querySelectorAll(".video-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position inside element
        const y = e.clientY - rect.top;  // y position inside element
        
        const width = rect.width;
        const height = rect.height;
        
        const rotateX = ((y / height) - 0.5) * -12; // Max tilt X degrees
        const rotateY = ((x / width) - 0.5) * 12;   // Max tilt Y degrees
        
        card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Load Video View Details delegate
  renderVideoView(videoId) {
    this.addToHistory(videoId);
    
    if (window.playerEngine) {
      window.playerEngine.render(videoId);
    }
  }

  // Load Profile View delegate
  renderProfileView(channelId) {
    if (window.profileEngine) {
      window.profileEngine.render(channelId);
    }
  }
}

window.appEngine = new VishuTubeApp();
