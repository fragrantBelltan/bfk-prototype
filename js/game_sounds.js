window.BFK_SOUNDS = {
  volume: 0.75,

  files: {
    menu_select: "assets/se/menu_select.mp3",
    menu_open: "assets/se/menu_open.mp3",
    menu_close: "assets/se/menu_close.mp3",
    menu_cancel: "assets/se/menu_cancel.mp3",

    battle_start: "assets/se/battle_start.mp3",

    attack_start: "assets/se/attack_start.mp3",
    hit_success: "assets/se/hit_success.mp3",
    hit_draw: "assets/se/hit_draw.mp3",
    guard: "assets/se/guard.mp3",
    buff: "assets/se/buff.mp3",
    heal: "assets/se/heal.mp3",
    bb_start: "assets/se/bb_start.mp3",
    victory: "assets/se/victory.mp3",
    defeat: "assets/se/defeat.mp3",
    beast_transform: "assets/se/beast_transform.mp3",
    break: "assets/se/break.mp3"
  },

  cache: {},

  load() {
    Object.keys(this.files).forEach(key => {
      const audio = new Audio(this.files[key]);
      audio.volume = this.volume;
      audio.preload = "auto";
      this.cache[key] = audio;
    });
  },

  play(key) {
    const src = this.files[key];
    if (!src) {
      console.warn("SE not found:", key);
      return;
    }

    const audio = new Audio(src);
    audio.volume = this.volume;
    audio.currentTime = 0;

    audio.play().catch(err => {
      console.warn("SE play failed:", key, err);
    });
  },

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));

    Object.values(this.cache).forEach(audio => {
      audio.volume = this.volume;
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.BFK_SOUNDS.load();
});