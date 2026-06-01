// VishuTube - Interstellar Channel Profiles & Customizer

class VishuTubeProfile {
  constructor() {
    this.activeChannelId = null;
    this.init();
  }

  init() {
    window.addEventListener("DOMContentLoaded", () => {
      this.bindProfileCustomizeForm();
    });
  }

  render(channelId) {
    this.activeChannelId = channelId;
    const container = document.getElementById("view-portal");
    const channel = window.db.getChannel(channelId);
    const userProfile = window.db.getUserProfile();
    const isOwnChannel = channelId === "user-channel";

    // Load videos uploaded by this channel
    const allVideos = window.db.getVideos();
    const channelVideos = allVideos.filter(v => v.channelId === channelId);

    // Get total views across all channel videos
    const totalViews = channelVideos.reduce((acc, v) => acc + v.views, 0);

    let profileActionsHtml = "";
    if (isOwnChannel) {
      profileActionsHtml = `
        <button class="btn-space-outline hover-glow-flow" id="customize-channel-btn" style="margin-right:8px;">Customize Space Deck</button>
        <button class="btn-space-outline hover-glow-flow" id="profile-signout-btn" style="border-color: var(--neon-purple); color: var(--neon-purple);">Sign Out</button>
      `;
    } else {
      profileActionsHtml = `
        <button class="subscribe-btn ${channel.subscribed ? 'subscribed' : ''}" id="profile-sub-action-btn">
          ${channel.subscribed ? 'Subscribed ✓' : 'Join Crew'}
        </button>
      `;
    }

    let videosGridHtml = "";
    if (channelVideos.length === 0) {
      videosGridHtml = `
        <div style="text-align: center; padding: 40px; background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px solid var(--glass-border);">
          <div style="font-size:36px; margin-bottom:12px;">🛰️</div>
          <h4 class="orbitron">Deck Transmissions Offline</h4>
          <p style="color:var(--text-muted); font-size:12.5px;">No logs have been filed by this space crew yet.</p>
        </div>
      `;
    } else {
      videosGridHtml += `<div class="video-grid">`;
      channelVideos.forEach(v => {
        videosGridHtml += `
          <div class="video-card hover-glow-flow" data-id="${v.id}">
            <a href="#video?id=${v.id}">
              <div class="video-thumbnail-container">
                <img src="${v.thumbnail}" alt="${v.title}">
                
                <!-- Hover silent preview video -->
                <video class="hover-preview-video" src="${v.url}" loop muted></video>
                
                <span class="video-duration">${v.duration}</span>
              </div>
            </a>
            <div class="video-info-grid">
              <div class="channel-avatar-link">
                ${v.channelAvatar}
              </div>
              <div class="video-metadata">
                <a href="#video?id=${v.id}">
                  <h3 title="${v.title}">${v.title}</h3>
                </a>
                <div class="video-stats">
                  <span>${v.views.toLocaleString()} views</span> &bull; 
                  <span>${v.uploadedAt}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      });
      videosGridHtml += `</div>`;
    }

    // Main architecture assembling
    container.innerHTML = `
      <div class="profile-dashboard">
        
        <!-- Large Channel Banner -->
        <div class="channel-banner" style="background: ${channel.banner};" id="profile-banner-display">
          <div class="profile-avatar-banner-overlay" id="profile-avatar-display">
            ${channel.avatar}
          </div>
        </div>
        
        <!-- Creator Description Metadata -->
        <div class="profile-meta-section">
          <div class="profile-meta-details">
            <h2 id="profile-name-display">${channel.name}</h2>
            <p id="profile-stats-display">
              <span id="profile-sub-count-text">${channel.subscribers.toLocaleString()} crew members</span> &bull; 
              <span>${channelVideos.length} transmissions</span> &bull; 
              <span>${totalViews.toLocaleString()} total viewcounts</span>
            </p>
            <p class="bio" id="profile-bio-display">${channel.description}</p>
          </div>
          
          <div class="profile-actions">
            ${profileActionsHtml}
          </div>
        </div>
        
        <!-- Creator Uploads grid list -->
        <h3 class="orbitron" style="margin-bottom: 20px; font-size:16px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom:10px;">
          Transmissions Feed
        </h3>
        
        ${videosGridHtml}
        
      </div>
    `;

    this.bindProfileActions();
    
    // Bind 3D card tilt transformations to grid elements
    if (window.appEngine) {
      if (channelVideos.length > 0) {
        window.appEngine.bind3DCardTilts();
        window.appEngine.bindHoverPreviews();
      }
    }
  }

  bindProfileActions() {
    const isOwnChannel = this.activeChannelId === "user-channel";
    const subBtn = document.getElementById("profile-sub-action-btn");
    const customizeBtn = document.getElementById("customize-channel-btn");
    const signoutBtn = document.getElementById("profile-signout-btn");

    if (subBtn && !isOwnChannel) {
      subBtn.addEventListener("click", () => {
        // Guard check
        const signedIn = localStorage.getItem("gt_user_signed_in") === "true";
        if (!signedIn) {
          alert("🔒 Credentials required! Please sign in to join voyager crews.");
          const modal = document.getElementById("auth-modal");
          if (modal) modal.classList.add("active");
          return;
        }

        const ch = window.db.toggleSubscribe(this.activeChannelId);
        if (ch) {
          subBtn.classList.toggle("subscribed", ch.subscribed);
          subBtn.textContent = ch.subscribed ? 'Subscribed ✓' : 'Join Crew';
          document.getElementById("profile-sub-count-text").textContent = `${ch.subscribers.toLocaleString()} crew members`;
          
          if (window.appEngine) {
            window.appEngine.renderSidebarSubscriptions();
          }
        }
      });
    }

    if (customizeBtn && isOwnChannel) {
      customizeBtn.addEventListener("click", () => {
        const modal = document.getElementById("profile-modal");
        const profile = window.db.getUserProfile();
        
        // Populate inputs
        document.getElementById("profile-username-input").value = profile.username;
        document.getElementById("profile-bio-input").value = profile.bio;
        document.getElementById("profile-avatar-select").value = profile.avatar;
        document.getElementById("profile-banner-select").value = profile.banner;
        
        if (modal) modal.classList.add("active");
      });
    }

    if (signoutBtn && isOwnChannel) {
      signoutBtn.addEventListener("click", () => {
        if (confirm("Disconnect deck credentials and return to stasis sleep?")) {
          localStorage.setItem("gt_user_signed_in", "false");
          if (window.appEngine) {
            window.appEngine.refreshAuthUI();
          }
          alert("🚪 Connected signals dissolved. Returning to stasis sleep.");
          window.location.hash = "#home";
        }
      });
    }
  }

  bindProfileCustomizeForm() {
    const form = document.getElementById("gt-profile-form");
    if (!form) return;
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const username = document.getElementById("profile-username-input").value.trim();
      const bio = document.getElementById("profile-bio-input").value.trim();
      const avatar = document.getElementById("profile-avatar-select").value;
      const banner = document.getElementById("profile-banner-select").value;
      
      if (!username) {
        alert("Please supply a commander identity handles name!");
        return;
      }

      const updatedProfile = {
        username: username,
        bio: bio || "Interstellar space traveler.",
        avatar: avatar,
        banner: banner
      };

      // Write to storage
      window.db.saveUserProfile(updatedProfile);

      // Close modal
      const modal = document.getElementById("profile-modal");
      if (modal) modal.classList.remove("active");

      // Sync active view details if looking at own profile
      if (this.activeChannelId === "user-channel") {
        this.render("user-channel");
      }

      // Sync general shell avatars
      if (window.appEngine) {
        window.appEngine.updateHeaderAvatar();
        window.appEngine.refreshAuthUI();
      }
    });
  }
}

window.profileEngine = new VishuTubeProfile();
