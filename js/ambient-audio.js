(() => {
  const SONG_SOURCES = [
    "assets/audio/Alaina Cross, Maestro Chives, Egzod - No Rival [NCS Release].mp3",
    "assets/audio/gaming-song.mp3",
    "assets/audio/gaming-song.ogg",
    "assets/audio/gaming-song.wav"
  ];
  const BALANCED_VOLUME = 0.32;

  const song = document.createElement("audio");
  song.loop = true;
  song.preload = "auto";
  song.volume = BALANCED_VOLUME;

  let started = false;
  let starting = false;

  async function tryPlaySong() {
    for (const source of SONG_SOURCES) {
      try {
        song.src = encodeURI(source);
        await song.play();
        started = true;
        return true;
      } catch (_) {
        // Try next source.
      }
    }
    return false;
  }

  async function startSong() {
    if (started || starting) return;
    starting = true;
    await tryPlaySong();
    starting = false;
  }

  // Autoplay attempt (may be blocked until first user interaction).
  startSong();

  // Browser autoplay policy fallback: start on first interaction automatically.
  ["pointerdown", "click", "keydown", "touchstart"].forEach((eventName) => {
    window.addEventListener(eventName, startSong, { once: true, passive: true });
  });

  // If browser pauses after tab switch, resume when visible.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && started && song.paused) {
      song.play().catch(() => {});
    }
  });
})();
