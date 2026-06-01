// VishuTube - Custom Media Player & Interactive Comment Feed

class VishuTubePlayer {
  constructor() {
    this.activeVideo = null;
    this.videoEl = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.isTheater = false;
    this.captionsActive = false;
    
    // Bind keys
    this.boundHandleKeys = this.handleKeyboardControls.bind(this);
  }

  // Primary rendering method
  render(videoId) {
    const container = document.getElementById("view-portal");
    const video = window.db.getVideo(videoId);
    if (!video) {
      container.innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
          <h2>Signal Lost</h2>
          <p>Coordinates of this transmission cannot be resolved.</p>
          <a href="#home" class="btn-space-neon" style="display:inline-block; margin-top:20px;">Return to Hub</a>
        </div>
      `;
      return;
    }

    this.activeVideo = video;
    const channel = window.db.getChannel(video.channelId);
    
    // Add views count
    video.views += 1;
    window.db.saveVideos(window.db.getVideos());

    // Generate recommended sidebar videos
    const recHtml = this.generateRecommendations(videoId);

    // Generate Comments list html
    const commentsHtml = this.generateCommentsList(video.comments);

    // Build the visual architecture - YouTube split view
    container.innerHTML = `
      <div class="detailed-player-view ${this.isTheater ? 'theater-active' : ''}" id="player-view-container">
        
        <!-- Left Main Column: Player, Metadata, Comments -->
        <div class="player-main-col">
          
          <!-- Custom-Styled Neon Player -->
          <div class="custom-video-player" id="gt-player-wrapper" tabindex="0">
            <!-- Autoplay & Playsinline tags added to guarantee modern browser stream initiation -->
            <video id="main-video-element" src="${video.url}" poster="${video.thumbnail}" autoplay playsinline></video>
            
            <!-- Real-time dynamic subtitles overlay -->
            <div id="player-captions-overlay" style="display:none; position:absolute; bottom:60px; left:50%; transform:translateX(-50%); background:rgba(3,3,8,0.85); border:1px solid var(--neon-cyan); box-shadow:0 0 10px var(--neon-cyan-glow); color:#fff; padding:6px 16px; border-radius:6px; font-size:12.5px; z-index:8; text-align:center; pointer-events:none; font-family:'Orbitron', sans-serif;">
              [Telemetry signals active... accreting mass index stable]
            </div>

            <!-- Playback speed settings popup overlay -->
            <div id="player-settings-popup" style="display:none; position:absolute; bottom:55px; right:60px; background:rgba(12,12,22,0.95); border:1px solid var(--glass-border); box-shadow:var(--shadow-neon); padding:10px; border-radius:8px; z-index:9; width:150px;">
              <div style="font-size:10.5px; font-weight:700; color:var(--text-muted); margin-bottom:6px; text-transform:uppercase; letter-spacing:0.5px;">Warp Velocity</div>
              <div style="display:flex; flex-direction:column; gap:4px;">
                <button class="settings-opt-btn" data-speed="0.5" style="text-align:left; font-size:12px; padding:6px 8px; border-radius:4px; background:transparent; border:none; width:100%;">0.5x Warp</button>
                <button class="settings-opt-btn active" data-speed="1" style="text-align:left; font-size:12px; padding:6px 8px; border-radius:4px; background:transparent; border:none; width:100%; color:var(--neon-cyan);">1.0x Normal</button>
                <button class="settings-opt-btn" data-speed="1.5" style="text-align:left; font-size:12px; padding:6px 8px; border-radius:4px; background:transparent; border:none; width:100%;">1.5x Cruise</button>
                <button class="settings-opt-btn" data-speed="2" style="text-align:left; font-size:12px; padding:6px 8px; border-radius:4px; background:transparent; border:none; width:100%;">2.0x Hyperdrive</button>
              </div>
            </div>
            
            <!-- Controls Overlay -->
            <div class="player-controls-overlay">
              
              <!-- Custom scrub bar -->
              <div class="player-scrub-container" id="player-scrub-bar">
                <div class="player-scrub-progress" id="player-progress-bar">
                  <div class="player-scrub-handle"></div>
                </div>
              </div>
              
              <div class="player-buttons-row">
                <div class="player-btns-left">
                  <button class="player-ctrl-btn" id="play-pause-btn" title="Play/Pause (Space)">⏸</button>
                  <button class="player-ctrl-btn" id="next-video-btn" title="Next Video">⏭</button>
                  
                  <div class="volume-slider-container">
                    <button class="player-ctrl-btn" id="mute-unmute-btn" title="Mute/Unmute (M)">🔊</button>
                    <input type="range" class="volume-slider" id="volume-range-slider" min="0" max="1" step="0.05" value="0.8">
                  </div>
                  
                  <div class="player-time-indicator" id="player-time-text">0:00 / 0:00</div>
                </div>
                
                <div class="player-btns-right">
                  <button class="player-ctrl-btn" id="captions-toggle-btn" title="Toggle Captions (CC)" style="font-weight:700; border:1px solid var(--text-muted); border-radius:3px; padding:2px 4px; font-size:11px; height:20px;">CC</button>
                  <button class="player-ctrl-btn" id="settings-gear-btn" title="Settings (Playback Rate)">⚙️</button>
                  <button class="player-ctrl-btn" id="theater-mode-btn" title="Theater Mode (T)">🔳</button>
                  <button class="player-ctrl-btn" id="fullscreen-mode-btn" title="Full Screen (F)">⛶</button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Video Information Card - Refined YouTube Actions -->
          <div class="video-details-card">
            <h1>${video.title}</h1>
            
            <div class="video-action-row">
              <div class="creator-block">
                <a href="#profile?id=${channel.id}" class="creator-avatar">
                  ${channel.avatar}
                </a>
                <div class="creator-meta">
                  <a href="#profile?id=${channel.id}">
                    <h4>${channel.name}</h4>
                  </a>
                  <p id="channel-sub-count">${channel.subscribers.toLocaleString()} crew members</p>
                </div>
                <button class="subscribe-btn ${channel.subscribed ? 'subscribed' : ''}" id="subscribe-action-btn">
                  ${channel.subscribed ? 'Subscribed ✓' : 'Join Crew'}
                </button>
              </div>
              
              <div class="interactive-buttons">
                <!-- Double pill likes button -->
                <div style="display:flex; align-items:center;">
                  <button class="btn-cyber-pill btn-like-pill-left ${video.likedByUser ? 'active' : ''}" id="like-action-btn">
                    <span>👍</span> <span id="like-count-text">${video.likes.toLocaleString()}</span>
                  </button>
                  <button class="btn-cyber-pill btn-like-pill-right ${video.dislikedByUser ? 'active' : ''}" id="dislike-action-btn">
                    <span>👎</span>
                  </button>
                </div>
                
                <button class="btn-cyber-pill" id="share-action-btn" title="Share telemetry coordinates">
                  <span>🔗</span> Share
                </button>
                
                <button class="btn-cyber-pill" id="watchlater-action-btn" title="Save to Watch Later Buffer">
                  <span>⏳</span> Save
                </button>
                
                <button class="btn-cyber-pill" id="download-action-btn" title="Simulated packet download">
                  <span>⬇️</span> Download
                </button>
              </div>
            </div>
            
            <!-- Video Description -->
            <div class="video-description-box">
              <div class="video-description-stats">
                <span>${video.views.toLocaleString()} views</span>
                <span>${video.uploadedAt}</span>
                <span>Category: ${video.category}</span>
              </div>
              <p>${video.description}</p>
            </div>
          </div>
          
          <!-- Interactive Comments Feed -->
          <div class="video-details-card comments-section">
            <h3>Cosmic Transmissions (<span id="comments-count-text">${video.comments ? video.comments.length : 0}</span>)</h3>
            
            <div class="comment-input-block">
              <div class="comment-avatar" id="current-user-avatar-indicator">👩‍🚀</div>
              <textarea class="comment-textarea" id="new-comment-textarea" placeholder="Add a public interstellar log..."></textarea>
              <button class="comment-submit-btn" id="submit-comment-action">Transmit</button>
            </div>
            
            <div class="comment-list" id="comments-list-wrapper">
              ${commentsHtml}
            </div>
          </div>
        </div>
        
        <!-- Right Column: Sidebar Recommendations -->
        <div class="recommended-videos-col">
          <h3 class="orbitron recommended-title">Recommended Sectors</h3>
          ${recHtml}
        </div>
        
      </div>
    `;

    // Bind custom player interactions
    this.bindPlayerEvents();
    // Bind interaction events with auth guards
    this.bindInteractionEvents();

    // Attach keyboard event listeners
    document.removeEventListener("keydown", this.boundHandleKeys);
    document.addEventListener("keydown", this.boundHandleKeys);

    // Auto-initiate video playback block (highly robust autoplay solution)
    setTimeout(() => {
      this.videoEl = document.getElementById("main-video-element");
      if (this.videoEl) {
        this.videoEl.play().then(() => {
          this.isPlaying = true;
          document.getElementById("play-pause-btn").textContent = "⏸";
        }).catch(err => {
          console.log("Autoplay intercepted by browser, awaiting user activation:", err);
          this.isPlaying = false;
          document.getElementById("play-pause-btn").textContent = "▶";
          
          // Fallback: trigger playback on first body click if needed
          const forcePlayOnce = () => {
            if (this.videoEl && this.videoEl.paused) {
              this.videoEl.play().then(() => {
                this.isPlaying = true;
                document.getElementById("play-pause-btn").textContent = "⏸";
              });
            }
            document.removeEventListener("click", forcePlayOnce);
          };
          document.addEventListener("click", forcePlayOnce);
        });
      }
    }, 100);
  }

  // Generate recommended space video list
  generateRecommendations(currentId) {
    const videos = window.db.getVideos();
    const pool = videos.filter(v => v.id !== currentId && !v.isShort);
    
    let html = "";
    pool.forEach(v => {
      html += `
        <a href="#video?id=${v.id}" class="recommended-card hover-glow-flow">
          <div class="rec-thumb">
            <img src="${v.thumbnail}" alt="${v.title}">
            <video class="hover-preview-video" src="${v.url}" loop muted></video>
          </div>
          <div class="rec-info">
            <h4 title="${v.title}">${v.title}</h4>
            <div class="rec-channel">${v.channelName}</div>
            <div class="rec-stats">${v.views.toLocaleString()} views</div>
          </div>
        </a>
      `;
    });
    return html;
  }

  // Generate HTML block for video comments
  generateCommentsList(comments = []) {
    if (comments.length === 0) {
      return `<p id="no-comments-msg" style="text-align: center; color: var(--text-muted); font-size: 13px; padding: 20px 0;">No transmission signals recorded here yet. Be the first!</p>`;
    }
    
    let html = "";
    comments.forEach(c => {
      html += `
        <div class="comment-item">
          <div class="comment-avatar">${c.avatar}</div>
          <div class="comment-content">
            <h5>${c.user} <span class="comment-time">${c.timestamp}</span></h5>
            <p class="comment-text">${c.text}</p>
          </div>
        </div>
      `;
    });
    return html;
  }

  // Custom player event bindings
  bindPlayerEvents() {
    this.videoEl = document.getElementById("main-video-element");
    const playBtn = document.getElementById("play-pause-btn");
    const nextBtn = document.getElementById("next-video-btn");
    const muteBtn = document.getElementById("mute-unmute-btn");
    const volumeSlider = document.getElementById("volume-range-slider");
    const scrubBar = document.getElementById("player-scrub-bar");
    const progressBar = document.getElementById("player-progress-bar");
    const timeText = document.getElementById("player-time-text");
    const theaterBtn = document.getElementById("theater-mode-btn");
    const fullscreenBtn = document.getElementById("fullscreen-mode-btn");
    
    const captionsBtn = document.getElementById("captions-toggle-btn");
    const settingsBtn = document.getElementById("settings-gear-btn");
    const settingsPopup = document.getElementById("player-settings-popup");
    const captionsOverlay = document.getElementById("player-captions-overlay");
    
    if (!this.videoEl) return;
    
    // Play/Pause button trigger
    const togglePlay = () => {
      if (this.videoEl.paused) {
        this.videoEl.play();
        playBtn.textContent = "⏸";
        this.isPlaying = true;
      } else {
        this.videoEl.pause();
        playBtn.textContent = "▶";
        this.isPlaying = false;
      }
    };
    
    playBtn.addEventListener("click", togglePlay);
    this.videoEl.addEventListener("click", togglePlay);
    
    // Next Video trigger
    nextBtn.addEventListener("click", () => {
      const videos = window.db.getVideos().filter(v => v.id !== this.activeVideo.id && !v.isShort);
      if (videos.length > 0) {
        const nextVid = videos[Math.floor(Math.random() * videos.length)];
        window.location.hash = `#video?id=${nextVid.id}`;
      }
    });

    // Mute/Unmute trigger
    const toggleMute = () => {
      this.isMuted = !this.isMuted;
      this.videoEl.muted = this.isMuted;
      muteBtn.textContent = this.isMuted ? "🔇" : "🔊";
      volumeSlider.value = this.isMuted ? 0 : this.videoEl.volume;
    };
    muteBtn.addEventListener("click", toggleMute);
    
    // Volume slider input
    volumeSlider.addEventListener("input", (e) => {
      const vol = parseFloat(e.target.value);
      this.videoEl.volume = vol;
      this.isMuted = vol === 0;
      this.videoEl.muted = this.isMuted;
      muteBtn.textContent = this.isMuted ? "🔇" : "🔊";
    });

    // Telemetry subtitles database seed list
    const subtitleTracks = [
      { t: 0, text: "[Initiating space streaming telemetries...]" },
      { t: 4, text: "[Accretion disk spins detected at 0.94c]" },
      { t: 8, text: "[Shield telemetry indicators stabilized at 98%]" },
      { t: 12, text: "[Cosmic background particles reading steady HSL flux]" },
      { t: 18, text: "[Quantum anti-gravity engines firing vector forces]" },
      { t: 24, text: "[Gravitational wave lensing bending solar paths]" },
      { t: 30, text: "[Entering hyperdrive sector corridor boundaries...]" }
    ];

    // Sync progress bar
    this.videoEl.addEventListener("timeupdate", () => {
      if (!this.videoEl.duration) return;
      const progress = (this.videoEl.currentTime / this.videoEl.duration) * 100;
      progressBar.style.width = `${progress}%`;
      
      // Update duration text
      const currentFormatted = this.formatTime(this.videoEl.currentTime);
      const totalFormatted = this.formatTime(this.videoEl.duration);
      timeText.textContent = `${currentFormatted} / ${totalFormatted}`;

      // Update captions text dynamically if active
      if (this.captionsActive) {
        const time = this.videoEl.currentTime;
        const track = [...subtitleTracks].reverse().find(track => time >= track.t);
        if (track) {
          captionsOverlay.textContent = track.text;
        }
      }
    });
    
    // Load metadata duration text init
    this.videoEl.addEventListener("loadedmetadata", () => {
      const totalFormatted = this.formatTime(this.videoEl.duration);
      timeText.textContent = `0:00 / ${totalFormatted}`;
    });

    // Custom seek scrub clicks
    scrubBar.addEventListener("click", (e) => {
      const rect = scrubBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const progress = clickX / rect.width;
      this.videoEl.currentTime = progress * this.videoEl.duration;
    });

    // Subtitles/CC toggle trigger
    captionsBtn.addEventListener("click", () => {
      this.captionsActive = !this.captionsActive;
      captionsBtn.style.color = this.captionsActive ? "var(--neon-cyan)" : "";
      captionsBtn.style.borderColor = this.captionsActive ? "var(--neon-cyan)" : "";
      captionsOverlay.style.display = this.captionsActive ? "block" : "none";
    });

    // Settings Rate gear popups
    settingsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const visible = settingsPopup.style.display === "block";
      settingsPopup.style.display = visible ? "none" : "block";
    });

    document.addEventListener("click", () => {
      if (settingsPopup) settingsPopup.style.display = "none";
    });

    // Handle speed select in popup
    settingsPopup.querySelectorAll(".settings-opt-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const rate = parseFloat(e.target.getAttribute("data-speed"));
        this.videoEl.playbackRate = rate;
        
        settingsPopup.querySelectorAll(".settings-opt-btn").forEach(b => {
          b.classList.remove("active");
          b.style.color = "";
        });
        
        e.target.classList.add("active");
        e.target.style.color = "var(--neon-cyan)";
      });
    });

    // Widescreen theater mode
    const toggleTheater = () => {
      this.isTheater = !this.isTheater;
      const playerView = document.getElementById("player-view-container");
      playerView.classList.toggle("theater-active");
      
      const gridArea = document.getElementById("app-layout");
      if (this.isTheater) {
        playerView.style.gridTemplateColumns = "1fr";
      } else {
        playerView.style.gridTemplateColumns = "";
      }
    };
    theaterBtn.addEventListener("click", toggleTheater);

    // Full screen toggle
    const toggleFullscreen = () => {
      const wrapper = document.getElementById("gt-player-wrapper");
      if (!document.fullscreenElement) {
        wrapper.requestFullscreen().catch(err => {
          console.error("Fullscreen error: ", err);
        });
      } else {
        document.exitFullscreen();
      }
    };
    fullscreenBtn.addEventListener("click", toggleFullscreen);
    
    // Auto-loop stock videos for aesthetic pleasure & autoplay next on end
    this.videoEl.loop = false;
    this.videoEl.addEventListener("ended", () => {
      nextBtn.click();
    });

    // Trigger hover preview binds inside player recommendations sidebar
    if (window.appEngine) {
      window.appEngine.bindHoverPreviews();
    }
  }

  // Handle YouTube Native Keyboard Shortcuts
  handleKeyboardControls(e) {
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") {
      return;
    }

    if (!this.videoEl) return;

    switch (e.code) {
      case "Space":
      case "KeyK":
        e.preventDefault();
        document.getElementById("play-pause-btn").click();
        break;
      case "KeyM":
        e.preventDefault();
        document.getElementById("mute-unmute-btn").click();
        break;
      case "KeyF":
        e.preventDefault();
        document.getElementById("fullscreen-mode-btn").click();
        break;
      case "KeyT":
        e.preventDefault();
        document.getElementById("theater-mode-btn").click();
        break;
      case "KeyC":
        e.preventDefault();
        document.getElementById("captions-toggle-btn").click();
        break;
      case "ArrowRight":
        e.preventDefault();
        this.videoEl.currentTime = Math.min(this.videoEl.currentTime + 5, this.videoEl.duration);
        break;
      case "ArrowLeft":
        e.preventDefault();
        this.videoEl.currentTime = Math.max(this.videoEl.currentTime - 5, 0);
        break;
    }
  }

  // Simple duration formatter (H:M:S)
  formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    let result = "";
    if (hrs > 0) {
      result += `${hrs}:${mins < 10 ? "0" : ""}`;
    }
    result += `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    return result;
  }

  // Interactive UI buttons logic with Auth Guards
  bindInteractionEvents() {
    const likeBtn = document.getElementById("like-action-btn");
    const dislikeBtn = document.getElementById("dislike-action-btn");
    const subBtn = document.getElementById("subscribe-action-btn");
    const commentInput = document.getElementById("new-comment-textarea");
    const submitCommentBtn = document.getElementById("submit-comment-action");
    
    const shareBtn = document.getElementById("share-action-btn");
    const watchLaterBtn = document.getElementById("watchlater-action-btn");
    const downloadBtn = document.getElementById("download-action-btn");
    
    // Auth Check helper
    const checkAuth = (message) => {
      const signedIn = localStorage.getItem("gt_user_signed_in") === "true";
      if (!signedIn) {
        alert(`🔒 Credentials required! Please sign in to ${message}.`);
        const modal = document.getElementById("auth-modal");
        if (modal) modal.classList.add("active");
        return false;
      }
      return true;
    };

    // Likes action
    likeBtn.addEventListener("click", () => {
      if (!checkAuth("rate interstellar logs")) return;
      const v = window.db.toggleLike(this.activeVideo.id);
      if (v) {
        this.activeVideo = v;
        document.getElementById("like-count-text").textContent = v.likes.toLocaleString();
        likeBtn.classList.toggle("active", v.likedByUser);
        dislikeBtn.classList.remove("active");
      }
    });

    // Dislikes action
    dislikeBtn.addEventListener("click", () => {
      if (!checkAuth("rate interstellar logs")) return;
      const v = window.db.toggleDislike(this.activeVideo.id);
      if (v) {
        this.activeVideo = v;
        dislikeBtn.classList.toggle("active", v.dislikedByUser);
        likeBtn.classList.remove("active");
        document.getElementById("like-count-text").textContent = v.likes.toLocaleString();
      }
    });

    // Subscribes action
    subBtn.addEventListener("click", () => {
      if (!checkAuth("join channel voyager crews")) return;
      const ch = window.db.toggleSubscribe(this.activeVideo.channelId);
      if (ch) {
        subBtn.classList.toggle("subscribed", ch.subscribed);
        subBtn.textContent = ch.subscribed ? 'Subscribed ✓' : 'Join Crew';
        document.getElementById("channel-sub-count").textContent = `${ch.subscribers.toLocaleString()} crew members`;
        
        // Refresh sidebar lists
        if (window.appEngine) {
          window.appEngine.renderSidebarSubscriptions();
        }
      }
    });

    // Share link trigger
    shareBtn.addEventListener("click", () => {
      const cleanUrl = `${window.location.origin}${window.location.pathname}#video?id=${this.activeVideo.id}`;
      navigator.clipboard.writeText(cleanUrl).then(() => {
        this.showPopupNotification("📡 Interstellar coordinates copied to clipboard dashboard!");
      }).catch(err => {
        alert(`Copy Coordinates: ${cleanUrl}`);
      });
    });

    // Watch Later trigger
    watchLaterBtn.addEventListener("click", () => {
      if (!checkAuth("buffer watch later logs")) return;
      const added = window.appEngine.addToWatchLater(this.activeVideo.id);
      if (added) {
        this.showPopupNotification("⏳ Saved to Watch Later Transmission Buffer!");
      } else {
        this.showPopupNotification("📁 Transmission already buffered in Watch Later!");
      }
    });

    // Simulated packet download trigger
    downloadBtn.addEventListener("click", () => {
      if (!checkAuth("download telemetry packets")) return;
      this.showPopupNotification("⬇️ Initializing heavy data telemetry package download...");
      setTimeout(() => {
        alert("💾 Download complete! Coordinates Research Log saved to solar system filesystem.");
      }, 2000);
    });

    // Set interactive comments inputs avatar
    const userProfile = window.db.getUserProfile();
    document.getElementById("current-user-avatar-indicator").textContent = userProfile.avatar;

    // Transmit custom comment
    submitCommentBtn.addEventListener("click", () => {
      if (!checkAuth("transmit interstellar log comments")) return;
      const commentText = commentInput.value.trim();
      if (!commentText) return;
      
      const newComment = window.db.addComment(this.activeVideo.id, commentText);
      if (newComment) {
        commentInput.value = "";
        
        // Remove no comments placeholder
        const noComments = document.getElementById("no-comments-msg");
        if (noComments) noComments.remove();
        
        // Append dynamically
        const listWrapper = document.getElementById("comments-list-wrapper");
        const node = document.createElement("div");
        node.className = "comment-item stargate-fade-in";
        node.innerHTML = `
          <div class="comment-avatar">${newComment.avatar}</div>
          <div class="comment-content">
            <h5>${newComment.user} <span class="comment-time">${newComment.timestamp}</span></h5>
            <p class="comment-text">${newComment.text}</p>
          </div>
        `;
        listWrapper.insertBefore(node, listWrapper.firstChild);
        
        // Update counts
        const videos = window.db.getVideos();
        const activeVid = videos.find(v => v.id === this.activeVideo.id);
        document.getElementById("comments-count-text").textContent = activeVid.comments.length;
      }
    });
  }

  // Display sliding popup bubbles
  showPopupNotification(msg) {
    const bubble = document.createElement("div");
    bubble.className = "share-notification-bubble";
    bubble.innerHTML = `
      <span>${msg}</span>
      <button onclick="this.parentElement.remove()">Dismiss</button>
    `;
    document.body.appendChild(bubble);

    setTimeout(() => {
      bubble.remove();
    }, 4500);
  }
}

window.playerEngine = new VishuTubePlayer();
