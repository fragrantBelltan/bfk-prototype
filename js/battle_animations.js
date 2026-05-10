window.BFK_ANIMATIONS = {
  initialized: false,

  init() {
    if (this.initialized) return;
    this.initialized = true;

    const style = document.createElement("style");
    style.textContent = `
      .bfkEffectLayer{
        position:absolute;
        inset:0;
        pointer-events:none;
        z-index:68;
      }

      .bfkAttrEffect{
        position:absolute;
        width:96px;
        height:96px;
        left:0;
        top:0;
        transform:translate(-50%,-50%);
        pointer-events:none;
        z-index:69;
      }

      .bfkAttrEffect::before,
      .bfkAttrEffect::after{
        content:"";
        position:absolute;
        inset:0;
        border-radius:50%;
        pointer-events:none;
      }

      .bfkAttrCore{
        position:absolute;
        left:50%;
        top:50%;
        width:28px;
        height:28px;
        transform:translate(-50%,-50%);
        border-radius:50%;
        z-index:2;
      }

      .bfkAttrSlash{
        position:absolute;
        left:50%;
        top:50%;
        width:98px;
        height:18px;
        transform:translate(-50%,-50%) rotate(-28deg);
        border-radius:999px;
        z-index:3;
      }

      .bfkAttrParticle{
        position:absolute;
        width:6px;
        height:6px;
        border-radius:50%;
        z-index:4;
        opacity:0;
      }

      .bfkAttrEffect.fire::before{
        background:radial-gradient(circle,rgba(255,210,120,.95),rgba(239,68,68,.55) 38%,rgba(127,29,29,.15) 68%,transparent 76%);
        animation:bfkBurst .58s ease-out forwards;
      }
      .bfkAttrEffect.fire .bfkAttrCore{
        background:#facc15;
        box-shadow:0 0 12px #fff,0 0 24px #f97316,0 0 36px #ef4444;
        animation:bfkCorePop .48s ease-out forwards;
      }
      .bfkAttrEffect.fire .bfkAttrSlash{
        background:linear-gradient(90deg,transparent,#fff7ad,#fb923c,#ef4444,transparent);
        box-shadow:0 0 14px #f97316;
        animation:bfkSlash .42s ease-out forwards;
      }

      .bfkAttrEffect.water::before{
        border:3px solid rgba(125,211,252,.85);
        box-shadow:0 0 12px rgba(56,189,248,.75), inset 0 0 18px rgba(14,165,233,.35);
        animation:bfkRipple .62s ease-out forwards;
      }
      .bfkAttrEffect.water::after{
        inset:17px;
        border:2px solid rgba(224,242,254,.75);
        animation:bfkRipple .52s ease-out forwards;
      }
      .bfkAttrEffect.water .bfkAttrCore{
        background:#38bdf8;
        box-shadow:0 0 14px #e0f2fe,0 0 26px #0284c7;
        animation:bfkCorePop .48s ease-out forwards;
      }

      .bfkAttrEffect.tree::before{
        background:conic-gradient(from 0deg,transparent,rgba(34,197,94,.85),transparent,rgba(187,247,208,.8),transparent);
        filter:blur(.2px);
        animation:bfkSpinBurst .72s ease-out forwards;
      }
      .bfkAttrEffect.tree .bfkAttrCore{
        background:#86efac;
        box-shadow:0 0 12px #dcfce7,0 0 26px #22c55e;
        animation:bfkCorePop .48s ease-out forwards;
      }
      .bfkAttrEffect.tree .bfkAttrSlash{
        background:linear-gradient(90deg,transparent,#dcfce7,#4ade80,#16a34a,transparent);
        box-shadow:0 0 12px #22c55e;
        animation:bfkWindSlash .52s ease-out forwards;
      }

      .bfkAttrEffect.thunder::before{
        background:
          linear-gradient(125deg,transparent 0 38%,#fff 39% 43%,#facc15 44% 50%,transparent 51%),
          linear-gradient(62deg,transparent 0 44%,#fde047 45% 51%,transparent 52%);
        filter:drop-shadow(0 0 8px #facc15) drop-shadow(0 0 16px #f59e0b);
        animation:bfkThunder .48s steps(2,end) forwards;
      }
      .bfkAttrEffect.thunder .bfkAttrCore{
        background:#fef08a;
        box-shadow:0 0 12px #fff,0 0 28px #eab308;
        animation:bfkCorePop .42s ease-out forwards;
      }

      .bfkAttrEffect.light::before{
        background:radial-gradient(circle,rgba(255,255,255,.98),rgba(250,204,21,.65) 34%,rgba(125,211,252,.22) 64%,transparent 76%);
        animation:bfkLightBurst .64s ease-out forwards;
      }
      .bfkAttrEffect.light::after{
        inset:8px;
        background:
          linear-gradient(90deg,transparent 0 43%,rgba(255,255,255,.95) 44% 56%,transparent 57%),
          linear-gradient(0deg,transparent 0 43%,rgba(255,255,255,.95) 44% 56%,transparent 57%);
        filter:drop-shadow(0 0 10px #fff);
        animation:bfkLightCross .58s ease-out forwards;
      }
      .bfkAttrEffect.light .bfkAttrCore{
        background:#fff;
        box-shadow:0 0 16px #fff,0 0 32px #facc15;
        animation:bfkCorePop .46s ease-out forwards;
      }

      .bfkAttrEffect.dark::before{
        background:radial-gradient(circle,rgba(168,85,247,.78),rgba(88,28,135,.62) 38%,rgba(2,6,23,.22) 68%,transparent 78%);
        filter:blur(.2px);
        animation:bfkDarkPulse .7s ease-out forwards;
      }
      .bfkAttrEffect.dark::after{
        inset:16px;
        border:2px solid rgba(216,180,254,.72);
        box-shadow:0 0 15px rgba(168,85,247,.82), inset 0 0 12px rgba(88,28,135,.65);
        animation:bfkDarkRing .62s ease-out forwards;
      }
      .bfkAttrEffect.dark .bfkAttrCore{
        background:#a855f7;
        box-shadow:0 0 12px #e9d5ff,0 0 28px #7e22ce;
        animation:bfkCorePop .48s ease-out forwards;
      }
      .bfkAttrEffect.dark .bfkAttrSlash{
        background:linear-gradient(90deg,transparent,#f5d0fe,#a855f7,#2e1065,transparent);
        box-shadow:0 0 16px #a855f7;
        animation:bfkDarkSlash .5s ease-out forwards;
      }

      .bfkAttrEffect.bb{
        transform:translate(-50%,-50%) scale(1.22);
      }

      @keyframes bfkBurst{
        0%{opacity:0;transform:scale(.22)}
        25%{opacity:1;transform:scale(.72)}
        100%{opacity:0;transform:scale(1.45)}
      }

      @keyframes bfkCorePop{
        0%{opacity:0;transform:translate(-50%,-50%) scale(.25)}
        35%{opacity:1;transform:translate(-50%,-50%) scale(1.35)}
        100%{opacity:0;transform:translate(-50%,-50%) scale(.55)}
      }

      @keyframes bfkSlash{
        0%{opacity:0;transform:translate(-70%,-50%) rotate(-28deg) scaleX(.2)}
        35%{opacity:1;transform:translate(-50%,-50%) rotate(-28deg) scaleX(1.08)}
        100%{opacity:0;transform:translate(-28%,-50%) rotate(-28deg) scaleX(.2)}
      }

      @keyframes bfkWindSlash{
        0%{opacity:0;transform:translate(-72%,-50%) rotate(-12deg) scaleX(.2)}
        40%{opacity:1;transform:translate(-50%,-50%) rotate(-12deg) scaleX(1.2)}
        100%{opacity:0;transform:translate(-24%,-50%) rotate(-12deg) scaleX(.2)}
      }

      @keyframes bfkDarkSlash{
        0%{opacity:0;transform:translate(-70%,-50%) rotate(22deg) scaleX(.2)}
        40%{opacity:1;transform:translate(-50%,-50%) rotate(22deg) scaleX(1.16)}
        100%{opacity:0;transform:translate(-28%,-50%) rotate(22deg) scaleX(.2)}
      }

      @keyframes bfkRipple{
        0%{opacity:0;transform:scale(.28)}
        30%{opacity:1;transform:scale(.72)}
        100%{opacity:0;transform:scale(1.45)}
      }

      @keyframes bfkSpinBurst{
        0%{opacity:0;transform:scale(.28) rotate(0deg)}
        35%{opacity:1;transform:scale(.88) rotate(100deg)}
        100%{opacity:0;transform:scale(1.42) rotate(230deg)}
      }

      @keyframes bfkThunder{
        0%{opacity:0;transform:scale(.75) rotate(-6deg)}
        20%{opacity:1;transform:scale(1.12) rotate(4deg)}
        45%{opacity:.55;transform:scale(.92) rotate(-2deg)}
        70%{opacity:1;transform:scale(1.18) rotate(3deg)}
        100%{opacity:0;transform:scale(.72) rotate(0deg)}
      }

      @keyframes bfkLightBurst{
        0%{opacity:0;transform:scale(.2)}
        25%{opacity:1;transform:scale(.9)}
        100%{opacity:0;transform:scale(1.6)}
      }

      @keyframes bfkLightCross{
        0%{opacity:0;transform:scale(.25) rotate(0deg)}
        30%{opacity:1;transform:scale(1.05) rotate(45deg)}
        100%{opacity:0;transform:scale(1.45) rotate(90deg)}
      }

      @keyframes bfkDarkPulse{
        0%{opacity:0;transform:scale(.32) rotate(0deg)}
        35%{opacity:1;transform:scale(.92) rotate(-12deg)}
        100%{opacity:0;transform:scale(1.38) rotate(-35deg)}
      }

      @keyframes bfkDarkRing{
        0%{opacity:0;transform:scale(.32)}
        30%{opacity:1;transform:scale(.86)}
        100%{opacity:0;transform:scale(1.36)}
      }

      @keyframes bfkParticleFly{
        0%{opacity:0;transform:translate(0,0) scale(.5)}
        22%{opacity:1}
        100%{opacity:0;transform:translate(var(--px),var(--py)) scale(.25)}
      }
    `;
    document.head.appendChild(style);
  },

  getLayer(stageEl) {
    let layer = stageEl.querySelector(".bfkEffectLayer");

    if (!layer) {
      layer = document.createElement("div");
      layer.className = "bfkEffectLayer";
      stageEl.appendChild(layer);
    }

    return layer;
  },

  normalizeAttribute(attribute) {
    if (attribute === "fire") return "fire";
    if (attribute === "water") return "water";
    if (attribute === "tree") return "tree";
    if (attribute === "thunder") return "thunder";
    if (attribute === "light") return "light";
    if (attribute === "dark") return "dark";
    return "light";
  },

  playAttributeEffect({ stageEl, attribute, targets, getPos, isBB = false }) {
    this.init();

    if (!stageEl || !targets || !getPos) return;

    const targetList = Array.isArray(targets) ? targets : [targets];
    const layer = this.getLayer(stageEl);
    const attr = this.normalizeAttribute(attribute);

    targetList.forEach((target, index) => {
      if (!target) return;

      const pos = getPos(target);
      const effect = document.createElement("div");

      effect.className = `bfkAttrEffect ${attr}${isBB ? " bb" : ""}`;
      effect.style.left = (pos.x + 34) + "px";
      effect.style.top = (pos.y + 30) + "px";
      effect.style.animationDelay = (index * 35) + "ms";

      effect.innerHTML = `
        <div class="bfkAttrCore"></div>
        <div class="bfkAttrSlash"></div>
      `;

      this.addParticles(effect, attr);
      layer.appendChild(effect);

      setTimeout(() => {
        effect.remove();
      }, isBB ? 1050 : 850);
    });
  },

  addParticles(effect, attr) {
    const colors = {
      fire: ["#fff7ad", "#fb923c", "#ef4444"],
      water: ["#e0f2fe", "#38bdf8", "#0284c7"],
      tree: ["#dcfce7", "#4ade80", "#16a34a"],
      thunder: ["#fef9c3", "#facc15", "#eab308"],
      light: ["#ffffff", "#fef3c7", "#bae6fd"],
      dark: ["#f5d0fe", "#a855f7", "#2e1065"]
    };

    const list = colors[attr] || colors.light;

    for (let i = 0; i < 7; i++) {
      const p = document.createElement("div");
      p.className = "bfkAttrParticle";

      const angle = (Math.PI * 2 / 7) * i;
      const dist = 34 + Math.random() * 26;
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;

      p.style.left = "50%";
      p.style.top = "50%";
      p.style.background = list[i % list.length];
      p.style.boxShadow = `0 0 8px ${list[i % list.length]}`;
      p.style.setProperty("--px", px + "px");
      p.style.setProperty("--py", py + "px");
      p.style.animation = `bfkParticleFly ${520 + Math.random() * 220}ms ease-out forwards`;
      p.style.animationDelay = (Math.random() * 80) + "ms";

      effect.appendChild(p);
    }
  }
};