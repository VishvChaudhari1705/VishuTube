// VishuTube - Database & Persistence System

const MOCK_VIDEOS = [
  {
    id: "1",
    title: "Exploring the Deep Nebula in 8K Ultra HDR",
    description: "Prepare to be mesmerized by this deep-space cinematic sequence captured by the Hubble and James Webb Space Telescopes. This high-fidelity simulation showcases the ionized gas clouds, stellar nurseries, and protostars within the Orion arm of the Milky Way galaxy. Experience cosmic dust lanes illuminated by violent stellar winds.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnail: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format&fit=crop",
    duration: "12:14",
    views: 124032,
    likes: 8520,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "3 days ago",
    category: "Nebulas",
    channelId: "event-horizon",
    channelName: "Event Horizon",
    channelAvatar: "🌌",
    isShort: false,
    comments: [
      { id: "c1", user: "GalaxySurfer", avatar: "👨‍🚀", text: "This is absolutely breathtaking! The glassmorphic overlay makes me feel like I am in the cockpit of a spaceship.", timestamp: "2 hours ago" },
      { id: "c2", user: "QuantumPhreak", avatar: "👽", text: "Are these colors true or mapped infrared frequencies? Stellar job on the rendering regardless!", timestamp: "4 hours ago" },
      { id: "c3", user: "LunarEclipse", avatar: "🌙", text: "Perfect studying music in the background. The visual resolution is insane.", timestamp: "1 day ago" }
    ]
  },
  {
    id: "2",
    title: "Astronaut Solo EVA: Orbiting Earth in Zero Gravity",
    description: "Experience the pure silence of outer space from the perspective of an astronaut on a solo Extravehicular Activity (EVA) high above the Earth's atmosphere. Watch the gorgeous blue curve of our planet glide silently underneath the solar panels of the International Space Station.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnail: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&auto=format&fit=crop",
    duration: "8:48",
    views: 89432,
    likes: 6241,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "1 week ago",
    category: "Astronauts",
    channelId: "orion-studios",
    channelName: "Orion Studios",
    channelAvatar: "🛰️",
    isShort: false,
    comments: [
      { id: "c4", user: "AstroNerd", avatar: "🚀", text: "The scale of the planet from this height is humbling. Amazing stream quality!", timestamp: "3 days ago" },
      { id: "c5", user: "Cyberpunk2077", avatar: "👾", text: "Wait, is this simulated or actual ISS footage? Insanely beautiful.", timestamp: "5 days ago" }
    ]
  },
  {
    id: "3",
    title: "Mesmerizing Spin of the Planet Venus in HQR",
    description: "Take a closer look at our solar neighbor, Venus. Hidden beneath a dense layer of toxic sulfuric acid clouds, this render shows the high-temperature volcanic plains, cracked tectonic chasms, and sulfur-rich mountains glowing under infrared atmospheric filters.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format&fit=crop",
    duration: "10:53",
    views: 45201,
    likes: 3108,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "5 days ago",
    category: "Planets",
    channelId: "cosmic-voyager",
    channelName: "Cosmic Voyager",
    channelAvatar: "🪐",
    isShort: false,
    comments: [
      { id: "c6", user: "VenusRising", avatar: "🔥", text: "The pressure on the surface would crush a submarine! Incredible animation.", timestamp: "1 day ago" }
    ]
  },
  {
    id: "4",
    title: "10 Hours Deep Cosmic Travel - Space Synthwave Chill Beats",
    description: "Relax, study, or sleep with this infinite cosmic travel sequence synced perfectly to neon synthwave and chill lo-fi space beats. Watch stars whiz past your spacecraft while floating in hyperdrive through vibrant neon nebulas.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop",
    duration: "9:56",
    views: 312040,
    likes: 24500,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "2 weeks ago",
    category: "Lofi Beats",
    channelId: "nebula-chill",
    channelName: "Nebula Chill",
    channelAvatar: "🎵",
    isShort: false,
    comments: [
      { id: "c7", user: "StarCoder", avatar: "💻", text: "Coding my cyberpunk project to this playlist! The 3D UI floating here makes it even cooler.", timestamp: "12 hours ago" },
      { id: "c8", user: "SleepyAstro", avatar: "💤", text: "I fell asleep and woke up in another dimension. 10/10.", timestamp: "1 day ago" }
    ]
  },
  {
    id: "5",
    title: "Earth's Orbital Rotation: Cinematic Space Time-lapse",
    description: "Watch a gorgeous high-definition time-lapse of planet Earth rotating on its axis, showing the slow transitions between day and night. Witness the glowing city grids, thunderstorm activity, and auroras dancing across polar latitudes.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 63102,
    likes: 4100,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "4 days ago",
    category: "Planets",
    channelId: "orion-studios",
    channelName: "Orion Studios",
    channelAvatar: "🛰️",
    isShort: false,
    comments: []
  },
  {
    id: "6",
    title: "Supermassive Black Hole Singularity: Interactive 3D Render",
    description: "An detailed numerical relativity visualization of a rotating Kerr supermassive black hole. Observe the severe gravitational lensing warping the background stellar field, forming a distinct Einstein Ring, and the hyper-velocity accretion disk spinning at nearly relativistic speeds.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 198204,
    likes: 18902,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "10 days ago",
    category: "Sci-Fi",
    channelId: "event-horizon",
    channelName: "Event Horizon",
    channelAvatar: "🌌",
    isShort: false,
    comments: [
      { id: "c9", user: "HawkingRadiation", avatar: "💥", text: "This accretion disk rendering matches General Relativity formulas perfectly. Spectacular!", timestamp: "4 days ago" }
    ]
  },
  {
    id: "7",
    title: "Lunar Horizon Orbit: Flying Over Moon Craters",
    description: "Fly along the lunar terminator line. Get a spectacular view of the ancient impact craters, massive lava basalt basins, and high mountain peaks standing out against the deep ink of outer space.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnail: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 23412,
    likes: 1205,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "6 days ago",
    category: "Planets",
    channelId: "apollo-chronicles",
    channelName: "Apollo Chronicles",
    channelAvatar: "👨‍🚀",
    isShort: false,
    comments: []
  },
  {
    id: "8",
    title: "Futuristic Neon Energy Pathways: Quantum Space Drive",
    description: "A trip into the heart of a relativistic anti-gravity quantum space warp drive engine. Watch cybernetic blue and purple energy beams channel force vectors to warp space-time.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnail: "https://images.unsplash.com/photo-1515462277126-270d878326e5?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 154231,
    likes: 12430,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "3 weeks ago",
    category: "Sci-Fi",
    channelId: "nebula-chill",
    channelName: "Nebula Chill",
    channelAvatar: "🎵",
    isShort: false,
    comments: []
  },
  {
    id: "9",
    title: "Entering the Relativistic Speed Neon Tunnel - Warp Drive Active",
    description: "Theoretical visualization of a spacecraft reaching hyper-velocity speeds. Watch the relativistic Doppler shifts bend light rays, creating a neon energy tube outline around the observer.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    thumbnail: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 92430,
    likes: 7120,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "2 days ago",
    category: "Sci-Fi",
    channelId: "event-horizon",
    channelName: "Event Horizon",
    channelAvatar: "🌌",
    isShort: false,
    comments: [
      { id: "c10", user: "WarpPilot", avatar: "🚀", text: "This is what hyper-speed jumps should look like in sci-fi films!", timestamp: "1 hour ago" }
    ]
  },
  {
    id: "10",
    title: "Astronaut EVA Maintenance: Repairs Outside ISS Deck",
    description: "Stunning close-up view of space mechanics. An astronaut working on external solar arrays and microwave communication relays, surrounded by the infinite cosmic blackness and floating above white storm clouds.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    thumbnail: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&auto=format&fit=crop",
    duration: "0:19",
    views: 41203,
    likes: 3840,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "4 days ago",
    category: "Astronauts",
    channelId: "orion-studios",
    channelName: "Orion Studios",
    channelAvatar: "🛰️",
    isShort: false,
    comments: []
  },
  
  // SHORTS (VERTICAL HIGH ENGAGEMENT VIDEOS)
  {
    id: "s1",
    title: "Floating inside Orion Nebula 🪐 #shorts #nebula",
    description: "Quick hyper-lapse cruising past star cradles.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 945203,
    likes: 85203,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "1 day ago",
    category: "Sci-Fi",
    channelId: "event-horizon",
    channelName: "Event Horizon",
    channelAvatar: "🌌",
    isShort: true,
    comments: []
  },
  {
    id: "s2",
    title: "Unbelievable view of Earth from ISS window 🌍 #shorts #iss",
    description: "The curve of the earth sliding silently by.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 1205392,
    likes: 198420,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "4 days ago",
    category: "Planets",
    channelId: "orion-studios",
    channelName: "Orion Studios",
    channelAvatar: "🛰️",
    isShort: true,
    comments: []
  },
  {
    id: "s3",
    title: "Hyperspace Warp Drive Tunnel test ⚡ #shorts #speed",
    description: "Speed run into quantum vacuum tunnels.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnail: "https://images.unsplash.com/photo-1515462277126-270d878326e5?w=800&auto=format&fit=crop",
    duration: "0:15",
    views: 521094,
    likes: 41203,
    likedByUser: false,
    dislikedByUser: false,
    uploadedAt: "5 days ago",
    category: "Sci-Fi",
    channelId: "nebula-chill",
    channelName: "Nebula Chill",
    channelAvatar: "🎵",
    isShort: true,
    comments: []
  }
];

const MOCK_CHANNELS = {
  "event-horizon": {
    id: "event-horizon",
    name: "Event Horizon",
    avatar: "🌌",
    banner: "linear-gradient(135deg, #120c1f 0%, #bd00ff 100%)",
    subscribers: 840000,
    subscribed: false,
    description: "Deciphering astrophysics, black holes, nebulas, and space-time singularities using detailed interactive graphics and high-fidelity physics simulations."
  },
  "orion-studios": {
    id: "orion-studios",
    name: "Orion Studios",
    avatar: "🛰️",
    banner: "linear-gradient(135deg, #02111d 0%, #00f0ff 100%)",
    subscribers: 1200000,
    subscribed: false,
    description: "Direct feeds from the International Space Station, planetary satellites, orbital telescopes, and manned space operations."
  },
  "cosmic-voyager": {
    id: "cosmic-voyager",
    name: "Cosmic Voyager",
    avatar: "🪐",
    banner: "linear-gradient(135deg, #090914 0%, #3e0c70 100%)",
    subscribers: 450000,
    subscribed: false,
    description: "Your passport to the solar system. Dedicated to close-up views and immersive histories of nearby moons, asteroids, and outer planets."
  },
  "nebula-chill": {
    id: "nebula-chill",
    name: "Nebula Chill",
    avatar: "🎵",
    banner: "linear-gradient(135deg, #2b0b30 0%, #820b9e 100%)",
    subscribers: 310000,
    subscribed: false,
    description: "Curators of neon aesthetics, space synthwave, cosmic lofi, and smooth ambient soundtracks to orbit your mind."
  },
  "apollo-chronicles": {
    id: "apollo-chronicles",
    name: "Apollo Chronicles",
    avatar: "👨‍🚀",
    banner: "linear-gradient(135deg, #111 0%, #555 100%)",
    subscribers: 2400000,
    subscribed: false,
    description: "Tracking the past, present, and future of lunar colonizations, Artemis voyages, and astronauts stepping foot onto pristine planetary soils."
  },
  "user-channel": {
    id: "user-channel",
    name: "Commander Stardust",
    avatar: "👩‍🚀",
    banner: "linear-gradient(135deg, #05050a 0%, #1e0066 50%, #00f0ff 100%)",
    subscribers: 42,
    subscribed: false,
    description: "My personal spacecraft logs and deep space excursions. Built using VishuTube technology."
  }
};

class VishuTubeDB {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem("gt_videos")) {
      localStorage.setItem("gt_videos", JSON.stringify(MOCK_VIDEOS));
    }
    if (!localStorage.getItem("gt_channels")) {
      localStorage.setItem("gt_channels", JSON.stringify(MOCK_CHANNELS));
    }
    if (!localStorage.getItem("gt_user_profile")) {
      localStorage.setItem("gt_user_profile", JSON.stringify({
        username: "Commander Stardust",
        handle: "@cmd_stardust",
        avatar: "👩‍🚀",
        bio: "Space Explorer. Galactic UI developer. Anti-gravity enthusiast.",
        banner: "linear-gradient(135deg, #05050a 0%, #1e0066 50%, #00f0ff 100%)"
      }));
    }
  }

  getVideos() {
    return JSON.parse(localStorage.getItem("gt_videos"));
  }

  getVideo(id) {
    const videos = this.getVideos();
    return videos.find(v => v.id === id);
  }

  saveVideos(videos) {
    localStorage.setItem("gt_videos", JSON.stringify(videos));
  }

  getChannels() {
    return JSON.parse(localStorage.getItem("gt_channels"));
  }

  getChannel(id) {
    const channels = this.getChannels();
    return channels[id] || {
      id: id,
      name: "Space Channel",
      avatar: "🪐",
      banner: "linear-gradient(135deg, #000 0%, #333 100%)",
      subscribers: 100,
      subscribed: false,
      description: "A mysterious space channel in the deep void."
    };
  }

  saveChannels(channels) {
    localStorage.setItem("gt_channels", JSON.stringify(channels));
  }

  getUserProfile() {
    return JSON.parse(localStorage.getItem("gt_user_profile"));
  }

  saveUserProfile(profile) {
    localStorage.setItem("gt_user_profile", JSON.stringify(profile));
    
    // Update local channel mock as well
    const channels = this.getChannels();
    if (channels["user-channel"]) {
      channels["user-channel"].name = profile.username;
      channels["user-channel"].avatar = profile.avatar;
      channels["user-channel"].banner = profile.banner;
      channels["user-channel"].description = profile.bio;
      this.saveChannels(channels);
    }
  }

  toggleLike(videoId) {
    const videos = this.getVideos();
    const index = videos.findIndex(v => v.id === videoId);
    if (index !== -1) {
      const v = videos[index];
      if (v.likedByUser) {
        v.likes -= 1;
        v.likedByUser = false;
      } else {
        v.likes += 1;
        v.likedByUser = true;
        if (v.dislikedByUser) {
          v.dislikedByUser = false;
        }
      }
      this.saveVideos(videos);
      return v;
    }
    return null;
  }

  toggleDislike(videoId) {
    const videos = this.getVideos();
    const index = videos.findIndex(v => v.id === videoId);
    if (index !== -1) {
      const v = videos[index];
      if (v.dislikedByUser) {
        v.dislikedByUser = false;
      } else {
        v.dislikedByUser = true;
        if (v.likedByUser) {
          v.likes -= 1;
          v.likedByUser = false;
        }
      }
      this.saveVideos(videos);
      return v;
    }
    return null;
  }

  toggleSubscribe(channelId) {
    const channels = this.getChannels();
    if (channels[channelId]) {
      const ch = channels[channelId];
      ch.subscribed = !ch.subscribed;
      if (ch.subscribed) {
        ch.subscribers += 1;
      } else {
        ch.subscribers -= 1;
      }
      this.saveChannels(channels);
      return ch;
    }
    return null;
  }

  addComment(videoId, text) {
    const userProfile = this.getUserProfile();
    const videos = this.getVideos();
    const index = videos.findIndex(v => v.id === videoId);
    if (index !== -1) {
      const v = videos[index];
      const newComment = {
        id: "c_" + Date.now(),
        user: userProfile.username,
        avatar: userProfile.avatar,
        text: text,
        timestamp: "Just now"
      };
      if (!v.comments) v.comments = [];
      v.comments.unshift(newComment); // Newest first
      this.saveVideos(videos);
      return newComment;
    }
    return null;
  }

  addUploadedVideo(title, description, category, videoUrl, thumbnailUrl, duration = "3:40") {
    const user = this.getUserProfile();
    const videos = this.getVideos();
    const newVideo = {
      id: "v_" + Date.now(),
      title: title,
      description: description,
      url: videoUrl,
      thumbnail: thumbnailUrl || "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format&fit=crop",
      duration: duration,
      views: 0,
      likes: 0,
      likedByUser: false,
      dislikedByUser: false,
      uploadedAt: "Just now",
      category: category || "General",
      channelId: "user-channel",
      channelName: user.username,
      channelAvatar: user.avatar,
      isShort: false,
      comments: []
    };
    videos.unshift(newVideo); // Add to top of feed
    this.saveVideos(videos);
    return newVideo;
  }
}

// Clear old database storage if structure changed to prevent key collision with mixkit
localStorage.removeItem("gt_videos");
localStorage.removeItem("gt_channels");

window.db = new VishuTubeDB();
