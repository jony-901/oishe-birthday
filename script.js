(() => {
  const cfg = window.GIFT_CONFIG;

  const pages = {
    home: document.getElementById("page-home"),
    no: document.getElementById("page-no"),
    lock: document.getElementById("page-lock"),
    cake: document.getElementById("page-cake"),
    sb1: document.getElementById("page-scrapbook-1"),
    sb2: document.getElementById("page-scrapbook-2")
  };

  function showPage(key) {
    Object.values(pages).forEach((el) => el.classList.remove("active"));
    pages[key].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPhotoInto(container, src, alt, fallbackIcon, fallbackText) {
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      container.innerHTML = "";
      container.appendChild(img);
    } else if (fallbackText) {
      container.innerHTML = `
        <div class="photo-placeholder">
          <span class="ph-icon">${fallbackIcon}</span>
          <span class="ph-text">${fallbackText}</span>
        </div>
      `;
    }
  }

  function buildPolaroids(container, items) {
    container.innerHTML = "";
    items.forEach((item, idx) => {
      const card = document.createElement("figure");
      card.className = "polaroid";
      card.style.transform = `rotate(${item.rotation || "0deg"})`;

      const imgWrap = document.createElement("div");
      imgWrap.className = "polaroid-img";
      renderPhotoInto(
        imgWrap,
        item.src,
        item.caption || `Photo ${idx + 1}`,
        "📷",
        `Photo ${idx + 1}`
      );

      const cap = document.createElement("figcaption");
      cap.className = "polaroid-caption";
      cap.textContent = item.caption || "";

      card.appendChild(imgWrap);
      card.appendChild(cap);
      container.appendChild(card);
    });
  }

  // Hydrate content from config.js
  document.getElementById("home-badge").textContent = cfg.home.badge;
  document.getElementById("home-quote").textContent = cfg.home.heroQuote;
  document.getElementById("home-question").textContent = cfg.home.question;
  document.getElementById("btn-yes").textContent = cfg.home.yesLabel;
  document.getElementById("btn-no").textContent = cfg.home.noLabel;
  if (cfg.home.heroPhoto) {
    renderPhotoInto(
      document.getElementById("home-photo-slot"),
      cfg.home.heroPhoto,
      cfg.home.badge
    );
  }

  document.getElementById("no-message").textContent = cfg.noPage.message;
  document.getElementById("btn-no-back").textContent = cfg.noPage.backLabel;

  document.getElementById("lock-title").textContent = cfg.lockPage.title;
  document.getElementById("pin-hint").textContent = cfg.pinHint;
  if (cfg.lockPage.couplePhoto) {
    renderPhotoInto(
      document.getElementById("lock-photo-slot"),
      cfg.lockPage.couplePhoto,
      "Couple photo"
    );
  }

  document.getElementById("sb1-heading").textContent = cfg.scrapbook1.heading;
  const quoteMineEl = document.getElementById("quote-mine");
  const quoteYoursEl = document.getElementById("quote-yours");
  quoteMineEl.textContent = cfg.scrapbook1.quotes[0].top;
  if (cfg.scrapbook1.quotes[0].bottom) {
    quoteYoursEl.textContent = cfg.scrapbook1.quotes[0].bottom;
    quoteYoursEl.style.display = "";
  } else {
    quoteYoursEl.textContent = "";
    quoteYoursEl.style.display = "none";
    quoteMineEl.classList.add("princess-title");
  }
  const note1El = document.getElementById("sb1-note-1");
  const note2El = document.getElementById("sb1-note-2");
  note1El.textContent = cfg.scrapbook1.quotes[2] || "";
  if (cfg.scrapbook1.quotes[3]) {
    note2El.textContent = cfg.scrapbook1.quotes[3];
    note2El.hidden = false;
    note2El.style.display = "";
  } else {
    note2El.textContent = "";
    note2El.hidden = true;
    note2El.style.display = "none";
    note1El.classList.add("full-span");
  }
  document.getElementById("btn-sb1-next").textContent = cfg.scrapbook1.nextLabel;
  buildPolaroids(document.getElementById("sb1-polaroids"), cfg.scrapbook1.polaroids);

  document.getElementById("sb2-banner").textContent = cfg.scrapbook2.banner;
  document.getElementById("sb2-subtitle").textContent = cfg.scrapbook2.subtitle;
  buildPolaroids(document.getElementById("sb2-polaroids"), cfg.scrapbook2.polaroids);

  document.getElementById("modal-letter-title").textContent = cfg.scrapbook2.loveLetter.title;
  document.getElementById("modal-letter-body").textContent = cfg.scrapbook2.loveLetter.body;

  // Navigation
  document.getElementById("btn-yes").addEventListener("click", () => {
    resetPin();
    showPage("lock");
  });
  document.getElementById("btn-no").addEventListener("click", () => showPage("no"));
  document.getElementById("btn-no-back").addEventListener("click", () => showPage("home"));
  document.getElementById("btn-sb1-back").addEventListener("click", () => {
    resetPin();
    showPage("lock");
  });
  document.getElementById("btn-sb1-next").addEventListener("click", () => showPage("sb2"));
  document.getElementById("btn-sb2-back").addEventListener("click", () => showPage("sb1"));
  document.getElementById("btn-replay").addEventListener("click", () => showPage("home"));

  // Happy Birthday Song Player (Web Audio music-box + optional custom MP3)
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = musicBtn.querySelector(".music-label");
  const musicCfg = cfg.music || { enabled: true, customAudioSrc: "", loop: true };

  let audioCtx = null;
  let customAudio = null;
  let isPlaying = false;
  let noteTimer = null;
  let noteIndex = 0;

  // Preload real audio file if configured so playback starts immediately on unlock
  if (musicCfg.enabled && musicCfg.customAudioSrc) {
    customAudio = new Audio(musicCfg.customAudioSrc);
    customAudio.loop = Boolean(musicCfg.loop);
    customAudio.preload = "auto";
  }

  // Classic "Happy Birthday to You" melody in C major (freq in Hz, duration in beats)
  const BIRTHDAY_MELODY = [
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
    [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 2],
    [466.16, 0.75], [466.16, 0.25], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.5]
  ];
  const BEAT_MS = 380;

  function updateMusicUI() {
    musicBtn.classList.toggle("playing", isPlaying);
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
    musicLabel.textContent = isPlaying ? "Song: On" : "Play Song";
  }

  function playMusicBoxNote(freq, durationMs) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.02);
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    if (noteIndex >= BIRTHDAY_MELODY.length) {
      if (musicCfg.loop) {
        noteIndex = 0;
      } else {
        stopMusic();
        return;
      }
    }
    const [freq, beats] = BIRTHDAY_MELODY[noteIndex++];
    const dur = beats * BEAT_MS;
    playMusicBoxNote(freq, dur * 0.92);
    noteTimer = setTimeout(scheduleNextNote, dur);
  }

  function startMusic() {
    if (!musicCfg.enabled || isPlaying) return;
    if (customAudio) {
      customAudio.volume = 0;
      customAudio
        .play()
        .then(() => {
          isPlaying = true;
          updateMusicUI();
          // Smooth fade-in
          let vol = 0;
          const fade = setInterval(() => {
            if (!isPlaying || !customAudio) {
              clearInterval(fade);
              return;
            }
            vol = Math.min(0.85, vol + 0.08);
            customAudio.volume = vol;
            if (vol >= 0.85) clearInterval(fade);
          }, 80);
        })
        .catch(() => {
          isPlaying = false;
          updateMusicUI();
        });
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    isPlaying = true;
    updateMusicUI();
    scheduleNextNote();
  }

  function stopMusic() {
    isPlaying = false;
    clearTimeout(noteTimer);
    if (customAudio) {
      customAudio.pause();
    }
    updateMusicUI();
  }

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  // Letter Modal
  const modal = document.getElementById("letter-modal");
  document.getElementById("btn-open-letter").addEventListener("click", () => {
    modal.hidden = false;
  });
  document.getElementById("btn-close-letter").addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  // PIN Keypad
  let enteredPin = "";
  const targetPin = String(cfg.pin);
  const dotsWrap = document.getElementById("pin-dots");
  const errorEl = document.getElementById("pin-error");
  const keypadPanel = document.querySelector(".keypad-panel");

  function syncDots() {
    dotsWrap.innerHTML = "";
    for (let i = 0; i < targetPin.length; i++) {
      const dot = document.createElement("span");
      dot.className = "pin-dot" + (i < enteredPin.length ? " filled" : "");
      dotsWrap.appendChild(dot);
    }
  }

  function resetPin() {
    enteredPin = "";
    errorEl.textContent = "";
    syncDots();
  }

  // Cake cutting interaction
  const cakeStage = document.getElementById("cake-stage");
  const btnCutCake = document.getElementById("btn-cut-cake");
  const btnCakeNext = document.getElementById("btn-cake-next");
  const cakeWishMsg = document.getElementById("cake-wish-msg");
  let isCakeCut = false;

  function resetCake() {
    isCakeCut = false;
    cakeStage.classList.remove("cut");
    cakeWishMsg.hidden = true;
    btnCutCake.hidden = false;
    btnCakeNext.hidden = true;
  }

  function cutTheCake() {
    if (isCakeCut) return;
    isCakeCut = true;
    cakeStage.classList.add("cut");
    launchConfetti();
    setTimeout(() => {
      cakeWishMsg.hidden = false;
      btnCutCake.hidden = true;
      btnCakeNext.hidden = false;
    }, 420);
  }

  btnCutCake.addEventListener("click", cutTheCake);
  cakeStage.addEventListener("click", cutTheCake);
  cakeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      cutTheCake();
    }
  });
  btnCakeNext.addEventListener("click", () => showPage("sb1"));

  function handlePinDigit(digit) {
    if (enteredPin.length >= targetPin.length) return;
    enteredPin += digit;
    errorEl.textContent = "";
    syncDots();

    if (enteredPin.length === targetPin.length) {
      if (enteredPin === targetPin) {
        launchConfetti();
        startMusic();
        resetCake();
        setTimeout(() => showPage("cake"), 220);
      } else {
        errorEl.textContent = "Oops! Wrong password, try again 🩷";
        keypadPanel.classList.remove("shake");
        void keypadPanel.offsetWidth;
        keypadPanel.classList.add("shake");
        setTimeout(resetPin, 550);
      }
    }
  }

  document.getElementById("keypad-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const key = btn.dataset.key;
    const action = btn.dataset.action;
    if (key !== undefined) {
      handlePinDigit(key);
    } else if (action === "clear") {
      resetPin();
    } else if (action === "back") {
      enteredPin = enteredPin.slice(0, -1);
      syncDots();
    }
  });

  // Confetti burst on unlock
  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#e62e45", "#ff6b7c", "#ffd6dc", "#ffb703", "#ffffff"];
    const pieces = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 7 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      vy: 2.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 2.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    tick();
  }

  syncDots();
})();
