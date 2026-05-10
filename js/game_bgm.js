window.BFK_BGM = {
  volume: 0.45,
  current: null,
  currentKey: null,
  pendingKey: null,
  pendingOptions: null,

  files: {
    battle_1: "assets/bgm/battle_1.mp3",
    battle_2: "assets/bgm/battle_2.mp3",
    battle_3: "assets/bgm/battle_3.mp3"
  },

  play(key, options = {}) {
    const src = this.files[key];

    if (!src) {
      console.warn("BGM not found:", key);
      return;
    }

    if (this.currentKey === key && this.current) return;

    this.stop();

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = options.fadeIn ? 0 : this.volume;

    this.current = audio;
    this.currentKey = key;

    audio.play()
      .then(() => {
        if (options.fadeIn) {
          this.fadeTo(this.volume, options.fadeTime || 1200);
        }
      })
      .catch(err => {
        console.warn("BGM autoplay blocked:", key, err);

        this.pendingKey = key;
        this.pendingOptions = options;
        this.prepareUnlock();
      });
  },

  prepareUnlock() {
    const unlock = () => {
      if (!this.current) return;

      this.current.play()
        .then(() => {
          if (this.pendingOptions && this.pendingOptions.fadeIn) {
            this.current.volume = 0;
            this.fadeTo(this.volume, this.pendingOptions.fadeTime || 1200);
          } else {
            this.current.volume = this.volume;
          }

          this.pendingKey = null;
          this.pendingOptions = null;
        })
        .catch(err => {
          console.warn("BGM unlock failed:", err);
        });

      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    };

    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
  },

  stop() {
    if (!this.current) return;

    this.current.pause();
    this.current.currentTime = 0;
    this.current = null;
    this.currentKey = null;
  },

  fadeTo(targetVolume, duration = 800) {
    if (!this.current) return;

    const audio = this.current;
    const startVolume = audio.volume;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      audio.volume = startVolume + (targetVolume - startVolume) * p;

      if (p < 1 && this.current === audio) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  },

  fadeOut(duration = 800, stopAfter = true) {
    if (!this.current) return;

    const audio = this.current;
    const startVolume = audio.volume;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      audio.volume = startVolume * (1 - p);

      if (p < 1 && this.current === audio) {
        requestAnimationFrame(step);
      } else if (stopAfter && this.current === audio) {
        this.stop();
      }
    };

    requestAnimationFrame(step);
  },

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));

    if (this.current) {
      this.current.volume = this.volume;
    }
  }
};