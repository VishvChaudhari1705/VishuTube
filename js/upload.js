// VishuTube - Interstellar Video Upload Manager

class VishuTubeUpload {
  constructor() {
    this.uploadedVideoUrl = "";
    this.uploadedThumbnailUrl = "";
    this.selectedVideoFile = null;
    
    this.init();
  }

  init() {
    window.addEventListener("DOMContentLoaded", () => {
      this.bindUploadEvents();
    });
  }

  bindUploadEvents() {
    const dropzone = document.getElementById("modal-upload-zone");
    const videoInput = document.getElementById("video-file-input");
    const uploadForm = document.getElementById("gt-upload-form");
    const loadDemoBtn = document.getElementById("load-demo-media-btn");
    
    if (!dropzone) return;

    // Open file dialog on dropzone click
    dropzone.addEventListener("click", () => {
      videoInput.click();
    });

    // Drag events
    ["dragenter", "dragover"].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      }, false);
    });

    ["dragleave", "drop"].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
      }, false);
    });

    // Dropped file
    dropzone.addEventListener("drop", (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0) {
        this.handleVideoFile(files[0]);
      }
    });

    // Input changed file
    videoInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        this.handleVideoFile(e.target.files[0]);
      }
    });

    // Seeding demo space media logic
    if (loadDemoBtn) {
      loadDemoBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent file picker
        this.loadDemoSpaceVideo();
      });
    }

    // Submit upload form
    uploadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const title = document.getElementById("upload-title-field").value.trim();
      const desc = document.getElementById("upload-desc-field").value.trim();
      const cat = document.getElementById("upload-category-field").value;
      
      if (!title) {
        alert("Please supply a mission title for this cosmic transmission!");
        return;
      }
      
      if (!this.uploadedVideoUrl) {
        alert("Please drag and drop a space video file or load a demo file!");
        return;
      }

      // Add to database
      window.db.addUploadedVideo(
        title,
        desc || "A cosmic transmission sent from the workspace deep space deck.",
        cat,
        this.uploadedVideoUrl,
        this.uploadedThumbnailUrl || "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format&fit=crop"
      );

      // Close modal
      const uploadModal = document.getElementById("upload-modal");
      if (uploadModal) uploadModal.classList.remove("active");

      // Reset form fields
      uploadForm.reset();
      this.resetUploadState();

      // Go home & refresh
      window.location.hash = "#home";
      if (window.appEngine) {
        window.appEngine.handleRouting();
      }
    });
  }

  // Handle uploaded video file
  handleVideoFile(file) {
    if (!file.type.startsWith("video/")) {
      alert("Interstellar shields blocked this upload! Please select a valid video format (MP4, WebM, etc.)");
      return;
    }

    this.selectedVideoFile = file;
    // Create an object blob URL
    this.uploadedVideoUrl = URL.createObjectURL(file);
    
    // Choose a gorgeous default cosmic background for thumbnail preview
    const sampleThumbs = [
      "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format&fit=crop"
    ];
    this.uploadedThumbnailUrl = sampleThumbs[Math.floor(Math.random() * sampleThumbs.length)];

    this.showFilePreview(file.name, `${(file.size / (1024 * 1024)).toFixed(2)} MB`);
  }

  // Seeding demo space mock clip (Google-hosted sample to guarantee localhost streaming)
  loadDemoSpaceVideo() {
    this.uploadedVideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4";
    this.uploadedThumbnailUrl = "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format&fit=crop";
    
    document.getElementById("upload-title-field").value = "Sub-Quantum Warp Bubble Expansion";
    document.getElementById("upload-desc-field").value = "Testing the theoretical mechanics of our newly designed gravity stabilizers inside a pocket dimensional stellar environment.";
    document.getElementById("upload-category-field").value = "Sci-Fi";
    
    this.showFilePreview("tears_of_steel_cyber_vfx.mp4", "84.3 MB (Space-seeding Loaded!)");
  }

  showFilePreview(fileName, fileSize) {
    const dropzone = document.getElementById("modal-upload-zone");
    const previewContainer = document.getElementById("upload-file-preview");
    
    dropzone.classList.add("d-none");
    previewContainer.classList.remove("d-none");
    
    previewContainer.innerHTML = `
      <div class="file-preview-card hover-glow-flow">
        <div class="preview-media-square">🚀</div>
        <div class="preview-details">
          <h6 title="${fileName}">${fileName}</h6>
          <p>${fileSize}</p>
        </div>
        <button type="button" class="player-ctrl-btn" id="cancel-file-upload-action" style="font-size:16px;">❌</button>
      </div>
    `;

    document.getElementById("cancel-file-upload-action").addEventListener("click", () => {
      this.resetUploadState();
    });
  }

  resetUploadState() {
    this.uploadedVideoUrl = "";
    this.uploadedThumbnailUrl = "";
    this.selectedVideoFile = null;
    
    const dropzone = document.getElementById("modal-upload-zone");
    const previewContainer = document.getElementById("upload-file-preview");
    const fileInput = document.getElementById("video-file-input");
    
    if (fileInput) fileInput.value = "";
    if (dropzone) dropzone.classList.remove("d-none");
    if (previewContainer) {
      previewContainer.innerHTML = "";
      previewContainer.classList.add("d-none");
    }
  }
}

window.uploadEngine = new VishuTubeUpload();
