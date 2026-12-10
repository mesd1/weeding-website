/**
 * Royal Bengal Rajbari Wedding Invitation — Interactive Controller
 */

(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  function toBengaliDigits(value) {
    return String(value).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
  }

  function padBengali(num, size = 2) {
    return toBengaliDigits(String(Math.max(0, Math.floor(num))).padStart(size, "0"));
  }

  function $(id) {
    return document.getElementById(id);
  }

  /* ========================================================================
     1. HYDRATE CONTENT FROM CONFIG
     ======================================================================== */
  function hydrateFromConfig() {
    if (!CFG) return;
    document.title = CFG.pageTitle;

    $("curtainPrompt").textContent = CFG.curtain.prompt;
    $("curtainSubtitle").textContent = CFG.curtain.subtitle;
    $("gateWelcomeText").textContent = CFG.curtain.welcomeBadge;

    $("blessingText").textContent = CFG.blessing;
    $("inviteTopLine").textContent = CFG.inviteTopLine;
    $("groomName").textContent = CFG.groom.name;
    $("groomParents").textContent = CFG.groom.parents;
    $("brideName").textContent = CFG.bride.name;
    $("brideParents").textContent = CFG.bride.parents;
    $("inviteMessage").textContent = CFG.inviteMessage;
    $("weddingTitleBadge").textContent = CFG.weddingTitle;

    $("shubhoPairNames").textContent = `${CFG.groom.shortName} ও ${CFG.bride.shortName}`;

    $("scrollBlessing").textContent = CFG.blessing;
    $("scrollDay").textContent = CFG.weddingDate.dayBengali;
    $("scrollDateNum").textContent = CFG.weddingDate.dateNumBengali;
    $("scrollMonthYear").textContent = CFG.weddingDate.monthYearBengali;
    $("scrollLagna").textContent = CFG.weddingDate.lagnaBengali;
    $("scrollVenueShort").textContent = CFG.weddingDate.shortVenueBengali;

    $("recEyebrow").textContent = CFG.receptionHighlight.eyebrow;
    $("recTitle").textContent = CFG.receptionHighlight.title;
    $("recDate").textContent = CFG.receptionHighlight.date;
    $("recTime").textContent = CFG.receptionHighlight.time;
    $("recPlace").textContent = CFG.receptionHighlight.place;
    $("recDressCode").textContent = CFG.receptionHighlight.dressCode;

    $("venueName").textContent = CFG.venue.name;
    $("venueAddress").textContent = CFG.venue.address;
    $("googleMapsBtn").href = CFG.venue.googleMapsUrl;

    if (CFG.venue.landmarks) {
      $("mapStartLabel").textContent = CFG.venue.landmarks.start;
      $("mapMidLabel").textContent = CFG.venue.landmarks.mid;
      $("mapAreaLabel").textContent = CFG.venue.landmarks.area;
      $("mapExtraLabel").textContent = CFG.venue.landmarks.extra;
    }

    $("closingMessage").textContent = CFG.closing.blessingLine;
    $("closingWithLove").textContent = CFG.closing.withLove;
    $("closingFamilies").textContent = CFG.closing.families;
  }

  /* ========================================================================
     2. AMBIENT FALLING PETALS & GOLDEN SPARKLES CANVAS
     ======================================================================== */
  const petalCanvas = $("petal-canvas");
  const pCtx = petalCanvas ? petalCanvas.getContext("2d") : null;
  let petals = [];

  const PETAL_COLORS = [
    "rgba(255, 198, 212, 0.85)", // Soft Rose
    "rgba(255, 245, 232, 0.85)", // Jasmine White
    "rgba(255, 192, 66, 0.88)",  // Marigold Gold
    "rgba(246, 220, 141, 0.78)"  // Shimmer Gold
  ];

  function resizePetalCanvas() {
    if (!petalCanvas) return;
    petalCanvas.width = window.innerWidth;
    petalCanvas.height = window.innerHeight;
  }

  function createPetal(fromTop = true, burst = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    return {
      x: burst ? w * 0.5 + (Math.random() - 0.5) * 180 : Math.random() * w,
      y: burst ? h * 0.35 + (Math.random() - 0.5) * 120 : fromTop ? -15 - Math.random() * 60 : Math.random() * h,
      vx: burst ? (Math.random() - 0.5) * 4.5 : (Math.random() - 0.5) * 0.65,
      vy: burst ? 1.2 + Math.random() * 2.8 : 0.55 + Math.random() * 1.15,
      size: 4 + Math.random() * 6.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.045,
      swayOffset: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      isSparkle: Math.random() < 0.28
    };
  }

  function initPetals() {
    if (!pCtx) return;
    resizePetalCanvas();
    window.addEventListener("resize", resizePetalCanvas);

    petals = [];
    const baseCount = window.innerWidth < 500 ? 22 : 34;
    for (let i = 0; i < baseCount; i++) {
      petals.push(createPetal(false, false));
    }

    function animate() {
      pCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.swayOffset += 0.018;
        p.x += p.vx + Math.sin(p.swayOffset) * 0.42;
        p.y += p.vy;
        p.angle += p.spin;
        p.vx *= 0.992;

        pCtx.save();
        pCtx.translate(p.x, p.y);
        pCtx.rotate(p.angle);
        pCtx.fillStyle = p.color;

        if (p.isSparkle) {
          pCtx.beginPath();
          pCtx.arc(0, 0, p.size * 0.34, 0, Math.PI * 2);
          pCtx.fill();
        } else {
          // Soft curved flower petal silhouette
          pCtx.beginPath();
          pCtx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          pCtx.fill();
        }
        pCtx.restore();

        if (p.y > petalCanvas.height + 24) {
          if (petals.length > 38) {
            petals.splice(i, 1);
          } else {
            petals[i] = createPetal(true, false);
          }
        }
      }

      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function burstPetals(count = 24) {
    for (let i = 0; i < count; i++) {
      petals.push(createPetal(false, true));
    }
  }

  /* ========================================================================
     3. SOUND TOGGLE PILL
     ======================================================================== */
  const soundToggleBtn = $("soundToggleBtn");
  const soundToggleLabel = $("soundToggleLabel");

  function syncSoundUI(isPlaying) {
    soundToggleBtn.classList.toggle("playing", isPlaying);
    soundToggleLabel.textContent = isPlaying
      ? CFG?.music?.labelOn || "সাউন্ড অন"
      : CFG?.music?.labelOff || "সাউন্ড অফ";
  }

  soundToggleBtn.addEventListener("click", () => {
    const playing = window.WeddingAudio.toggle();
    syncSoundUI(playing);
  });

  /* ========================================================================
     4. OPENING VELVET CURTAINS -> RAJBARI GATE DOUBLE DOOR SEQUENCE
     ======================================================================== */
  const introOverlay = $("introOverlay");
  const curtainLayer = $("curtainLayer");
  const invitationWrapper = $("invitationWrapper");
  let introTriggered = false;

  function startOpeningSequence() {
    if (introTriggered) return;
    introTriggered = true;

    // Start Shehnai & festive chime on user gesture
    const playing = window.WeddingAudio.start();
    syncSoundUI(playing);
    window.WeddingAudio.playSparkleChime();

    // Step 1: Part the red velvet curtains
    introOverlay.classList.add("curtains-open");

    // Step 2: Swing open the Royal Rajbari double doors with warm golden light
    setTimeout(() => {
      introOverlay.classList.add("doors-open");
      burstPetals(32);
      window.WeddingAudio.playSoftBell(880, 0.08, 0.9);
    }, 820);

    // Step 3: Zoom smoothly into the palace & reveal the main card
    setTimeout(() => {
      introOverlay.classList.add("zoom-enter");
      invitationWrapper.classList.add("revealed");
      document.body.classList.remove("locked");
    }, 1880);

    // Step 4: Hide intro overlay cleanly
    setTimeout(() => {
      introOverlay.classList.add("finished");
      triggerInitialReveals();
    }, 2680);
  }

  curtainLayer.addEventListener("click", startOpeningSequence);
  curtainLayer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      startOpeningSequence();
    }
  });

  // Replay curtain animation button in footer
  $("replayCurtainBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    introTriggered = false;
    introOverlay.classList.remove("curtains-open", "doors-open", "zoom-enter", "finished");
    document.body.classList.add("locked");
  });

  /* ========================================================================
     5. INTERACTIVE SHUBHODRISHTI (শুভদৃষ্টি — TAP BRIDE TO TOGGLE PAAN LEAVES)
     ======================================================================== */
  const shubhoStage = $("shubhodrishtiStage");
  const heartsBurstLayer = $("heartsBurstLayer");
  const togglePaanBtn = $("togglePaanBtn");
  const paanBtnLabel = $("paanBtnLabel");

  function spawnHeartsBurst() {
    const symbols = ["❤️", "✨", "💛", "❀", "💖"];
    for (let i = 0; i < 10; i++) {
      const el = document.createElement("span");
      el.className = "floating-heart";
      el.textContent = symbols[i % symbols.length];
      const startX = 48 + (Math.random() - 0.5) * 32;
      const startY = 44 + (Math.random() - 0.5) * 14;
      const drift = (Math.random() - 0.5) * 70;
      el.style.left = `${startX}%`;
      el.style.top = `${startY}%`;
      el.style.setProperty("--drift", `${drift}px`);
      el.style.animationDelay = `${i * 55}ms`;
      heartsBurstLayer.appendChild(el);
      setTimeout(() => el.remove(), 1700);
    }
  }

  function toggleShubhodrishti() {
    shubhoStage.classList.add("interacted");
    const isCovered = shubhoStage.classList.toggle("paan-covered");
    paanBtnLabel.textContent = isCovered
      ? "পান পাতা সরিয়ে শুভদৃষ্টি দেখুন"
      : "কনেকে ছুঁয়ে পান পাতা ধরান";

    spawnHeartsBurst();
    window.WeddingAudio.playSparkleChime();
  }

  shubhoStage.addEventListener("click", toggleShubhodrishti);
  shubhoStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleShubhodrishti();
    }
  });
  togglePaanBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleShubhodrishti();
  });

  /* ========================================================================
     6. INTERACTIVE UNROLLING SCROLL (শুভ বিবাহের দিন) + COUNTDOWN + .ICS
     ======================================================================== */
  const weddingScroll = $("weddingScroll");

  function toggleWeddingScroll() {
    const isOpen = weddingScroll.classList.toggle("unrolled");
    weddingScroll.setAttribute("aria-expanded", String(isOpen));
    window.WeddingAudio.playSoftBell(isOpen ? 987.77 : 739.99, 0.07, 0.65);
  }

  weddingScroll.addEventListener("click", toggleWeddingScroll);
  weddingScroll.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleWeddingScroll();
    }
  });

  // Live Bengali Countdown
  function updateCountdown() {
    const target = new Date(CFG.weddingDate.iso).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    $("cdDays").textContent = padBengali(days, days >= 100 ? 3 : 2);
    $("cdHours").textContent = padBengali(hours, 2);
    $("cdMins").textContent = padBengali(mins, 2);
    $("cdSecs").textContent = padBengali(secs, 2);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Download Real .ICS Calendar File
  function formatIcsDate(isoStr) {
    return new Date(isoStr).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  $("saveCalendarBtn").addEventListener("click", () => {
    const summary = `${CFG.groom.shortName} ও ${CFG.bride.shortName} — ${CFG.weddingTitle}`;
    const location = `${CFG.venue.name}, ${CFG.venue.address}`;
    const description = `${CFG.weddingDate.lagnaBengali} | ${CFG.inviteMessage}`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Bengal Rajbari Wedding//BN",
      "BEGIN:VEVENT",
      `DTSTART:${formatIcsDate(CFG.weddingDate.iso)}`,
      `DTEND:${formatIcsDate(CFG.weddingDate.endIso)}`,
      `SUMMARY:${summary}`,
      `LOCATION:${location}`,
      `DESCRIPTION:${description}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shubho-bibaho-invite.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("ক্যালেন্ডার ফাইল ডাউনলোড হয়েছে!");
  });

  /* ========================================================================
     7. BESPOKE SVG ARTWORK FOR THE 5 BENGALI WEDDING EVENTS CAROUSEL
     ======================================================================== */
  function getEventBannerSvg(theme) {
    switch (theme) {
      case "holud":
        return `
          <svg class="event-art-svg" viewBox="0 0 288 152" aria-hidden="true">
            <path d="M12 18 Q74 52 144 22 Q214 52 276 18" fill="none" stroke="#ff7a00" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 11"/>
            <path d="M12 18 Q74 52 144 22 Q214 52 276 18" fill="none" stroke="#ffe156" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="1 11"/>
            <!-- Warm Morning Sun Halo -->
            <circle cx="144" cy="86" r="46" fill="rgba(255,244,184,0.38)"/>
            <!-- Banana Leaf Platter -->
            <ellipse cx="144" cy="126" rx="76" ry="18" fill="#2d7a2d" stroke="#85d66b" stroke-width="1.4"/>
            <!-- Brass Haldi Bowl (হলুদের বাটি) -->
            <path d="M108 102 L180 102 C176 126, 112 126, 108 102 Z" fill="#d99324" stroke="#fff0b3" stroke-width="1.5"/>
            <ellipse cx="144" cy="102" rx="36" ry="9" fill="#ffbe0b"/>
            <path d="M120 101 Q144 82 168 101 Z" fill="#ffca28"/>
            <!-- Marigold Blossoms Around Bowl -->
            <circle cx="92" cy="122" r="8" fill="#ff8c00"/>
            <circle cx="196" cy="122" r="8" fill="#ff8c00"/>
            <circle cx="105" cy="128" r="6" fill="#ffd43b"/>
            <circle cx="183" cy="128" r="6" fill="#ffd43b"/>
          </svg>`;

      case "mehendi":
        return `
          <svg class="event-art-svg" viewBox="0 0 288 152" aria-hidden="true">
            <!-- Ornate Henna Mandala Background -->
            <g fill="none" stroke="rgba(246,220,141,0.32)" stroke-width="1.4">
              <circle cx="144" cy="78" r="56" stroke-dasharray="4 4"/>
              <circle cx="144" cy="78" r="40"/>
              <circle cx="144" cy="78" r="24" stroke-dasharray="3 3"/>
            </g>
            <!-- Stylized Lotus & Paisley Mehndi Motif -->
            <path d="M144 36 C164 58, 166 94, 144 114 C122 94, 124 58, 144 36 Z" fill="rgba(246,220,141,0.22)" stroke="#f6dc8d" stroke-width="1.8"/>
            <path d="M144 114 C112 104, 98 78, 110 56 C126 64, 138 86, 144 114 Z" fill="rgba(72,199,116,0.28)" stroke="#f6dc8d" stroke-width="1.4"/>
            <path d="M144 114 C176 104, 190 78, 178 56 C162 64, 150 86, 144 114 Z" fill="rgba(72,199,116,0.28)" stroke="#f6dc8d" stroke-width="1.4"/>
            <circle cx="144" cy="76" r="6" fill="#f6dc8d"/>
            <!-- Hanging Fairy Dots -->
            <g fill="#fff2c2" opacity="0.85">
              <circle cx="48" cy="36" r="2.2"/><circle cx="72" cy="52" r="1.8"/>
              <circle cx="240" cy="36" r="2.2"/><circle cx="216" cy="52" r="1.8"/>
            </g>
          </svg>`;

      case "sangeet":
        return `
          <svg class="event-art-svg" viewBox="0 0 288 152" aria-hidden="true">
            <!-- Starry Twilight Sky -->
            <g fill="#fff2c2">
              <circle cx="38" cy="26" r="1.8"/><circle cx="84" cy="18" r="2.2"/>
              <circle cx="144" cy="14" r="1.6"/><circle cx="206" cy="22" r="2"/>
              <circle cx="252" cy="30" r="1.8"/><circle cx="60" cy="52" r="1.3"/>
              <circle cx="232" cy="54" r="1.5"/>
            </g>
            <!-- Stage Spotlights -->
            <polygon points="88,152 128,44 152,152" fill="rgba(255, 206, 112, 0.2)"/>
            <polygon points="200,152 160,44 136,152" fill="rgba(235, 110, 210, 0.22)"/>
            <!-- Glowing Festive Lanterns / Couple Dance Silhouette Vibe -->
            <circle cx="118" cy="74" r="11" fill="#ffbe55" opacity="0.9"/>
            <path d="M100 132 L118 86 L136 132 Z" fill="#f582ae" opacity="0.82"/>
            <circle cx="170" cy="74" r="11" fill="#ffbe55" opacity="0.9"/>
            <path d="M152 132 L170 86 L188 132 Z" fill="#7ec8e3" opacity="0.82"/>
            <!-- Floating Music Notes -->
            <text x="54" y="96" fill="#ffe699" font-size="22">♪</text>
            <text x="220" y="92" fill="#ffe699" font-size="24">♫</text>
          </svg>`;

      case "biye":
        return `
          <svg class="event-art-svg" viewBox="0 0 288 152" aria-hidden="true">
            <!-- Royal Arch & Golden Aura -->
            <circle cx="144" cy="82" r="52" fill="rgba(255,214,120,0.22)"/>
            <path d="M44 148 L44 58 Q144 8 244 58 L244 148" fill="none" stroke="#f6dc8d" stroke-width="2"/>
            <!-- Topor & Mukut Emblem -->
            <path d="M98 118 L130 118 L114 68 Z" fill="#fffdf7" stroke="#e0b24c" stroke-width="1.4"/>
            <path d="M154 118 Q174 88 194 118 Z" fill="#fffdf7" stroke="#e0b24c" stroke-width="1.4"/>
            <circle cx="174" cy="96" r="4" fill="#d91b34"/>
            <!-- Connecting Garland -->
            <path d="M114 118 Q144 138 174 118" fill="none" stroke="#ff9d1c" stroke-width="6" stroke-dasharray="1 8" stroke-linecap="round"/>
          </svg>`;

      default: // boubhat
        return `
          <svg class="event-art-svg" viewBox="0 0 288 152" aria-hidden="true">
            <ellipse cx="144" cy="76" rx="88" ry="44" fill="rgba(255,220,126,0.2)"/>
            <!-- Grand Chandelier -->
            <line x1="144" y1="0" x2="144" y2="32" stroke="#f6dc8d" stroke-width="2.2"/>
            <path d="M112 42 Q144 24 176 42 Z" fill="#e0b24c"/>
            <path d="M72 68 Q144 46 216 68 Q144 84 72 68 Z" fill="none" stroke="#f6dc8d" stroke-width="2"/>
            <g fill="#fff7cc">
              <circle cx="88" cy="61" r="3.5"/><circle cx="116" cy="57" r="4"/>
              <circle cx="144" cy="56" r="4.5"/><circle cx="172" cy="57" r="4"/>
              <circle cx="200" cy="61" r="3.5"/>
            </g>
            <path d="M96 74 L96 96 M120 78 L120 102 M144 80 L144 108 M168 78 L168 102 M192 74 L192 96" stroke="#f6dc8d" stroke-width="1.2" stroke-dasharray="2 2"/>
            <circle cx="144" cy="112" r="4" fill="#fff2c2"/>
          </svg>`;
    }
  }

  function getEventIcon(theme) {
    const icons = {
      holud: "🌼",
      mehendi: "🌿",
      sangeet: "🎵",
      biye: "👑",
      boubhat: "✨"
    };
    return icons[theme] || "✦";
  }

  function initEventsCarousel() {
    const stage = $("eventsCarouselStage");
    const dotsWrap = $("eventsDots");
    const events = CFG.events || [];
    if (!stage || !events.length) return;

    let activeIdx = 0;

    stage.innerHTML = events
      .map(
        (ev, idx) => `
      <article class="event-card" data-idx="${idx}">
        <div class="event-art-banner theme-${ev.theme}">
          ${getEventBannerSvg(ev.theme)}
        </div>
        <div class="event-icon-medallion" aria-hidden="true">${getEventIcon(ev.theme)}</div>
        <div class="event-card-body">
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-subtitle">${ev.subtitle}</p>
          <ul class="event-meta-list">
            <li><span class="event-meta-key">তারিখ</span><span class="event-meta-val">${ev.date}</span></li>
            <li><span class="event-meta-key">সময়</span><span class="event-meta-val">${ev.time}</span></li>
            <li><span class="event-meta-key">স্থান</span><span class="event-meta-val">${ev.place}</span></li>
          </ul>
          <div class="dress-code-pill">
            <span class="dress-dot" style="background: ${ev.dressColor};"></span>
            <span>${ev.dressCode}</span>
          </div>
        </div>
      </article>`
      )
      .join("");

    dotsWrap.innerHTML = events
      .map(
        (_, idx) =>
          `<button class="carousel-dot" type="button" data-idx="${idx}" aria-label="অনুষ্ঠান ${toBengaliDigits(idx + 1)}"></button>`
      )
      .join("");

    const cards = Array.from(stage.querySelectorAll(".event-card"));
    const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));

    function render() {
      const n = events.length;
      cards.forEach((card, i) => {
        card.classList.remove("pos-center", "pos-left", "pos-right", "pos-hidden-left", "pos-hidden-right");
        let diff = (i - activeIdx + n) % n;
        if (diff > n / 2) diff -= n;

        if (diff === 0) card.classList.add("pos-center");
        else if (diff === -1) card.classList.add("pos-left");
        else if (diff === 1) card.classList.add("pos-right");
        else if (diff < -1) card.classList.add("pos-hidden-left");
        else card.classList.add("pos-hidden-right");
      });

      dots.forEach((dot, i) => dot.classList.toggle("active", i === activeIdx));
    }

    function go(delta) {
      activeIdx = (activeIdx + delta + events.length) % events.length;
      render();
    }

    $("eventsPrevBtn").addEventListener("click", () => go(-1));
    $("eventsNextBtn").addEventListener("click", () => go(1));

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        if (i !== activeIdx) {
          activeIdx = i;
          render();
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        activeIdx = i;
        render();
      });
    });

    attachSwipe(stage, () => go(1), () => go(-1));
    render();
  }

  /* ========================================================================
     8. OUR STORY ARCHED PHOTO GALLERY CAROUSEL (আমাদের গল্প)
     ======================================================================== */
  function initStoryCarousel() {
    const stage = $("storyCarouselStage");
    const dotsWrap = $("storyDots");
    const captionEl = $("storyCaption");
    const slidesData = CFG.story || [];
    if (!stage || !slidesData.length) return;

    let activeIdx = 0;

    stage.innerHTML = slidesData
      .map(
        (item, idx) => `
      <figure class="story-slide" data-idx="${idx}">
        <div class="royal-arch-frame">
          <div class="royal-arch-inner">
            <img src="${item.image}" alt="${item.alt}" loading="eager" />
            <div class="royal-arch-overlay" aria-hidden="true"></div>
          </div>
        </div>
      </figure>`
      )
      .join("");

    dotsWrap.innerHTML = slidesData
      .map(
        (_, idx) =>
          `<button class="carousel-dot" type="button" data-idx="${idx}" aria-label="ছবি ${toBengaliDigits(idx + 1)}"></button>`
      )
      .join("");

    const slides = Array.from(stage.querySelectorAll(".story-slide"));
    const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));

    function render() {
      const n = slidesData.length;
      slides.forEach((slide, i) => {
        slide.classList.remove("pos-center", "pos-left", "pos-right", "pos-hidden-left", "pos-hidden-right");
        let diff = (i - activeIdx + n) % n;
        if (diff > n / 2) diff -= n;

        if (diff === 0) slide.classList.add("pos-center");
        else if (diff === -1) slide.classList.add("pos-left");
        else if (diff === 1) slide.classList.add("pos-right");
        else if (diff < -1) slide.classList.add("pos-hidden-left");
        else slide.classList.add("pos-hidden-right");
      });

      dots.forEach((dot, i) => dot.classList.toggle("active", i === activeIdx));
      captionEl.textContent = slidesData[activeIdx].caption;
    }

    function go(delta) {
      activeIdx = (activeIdx + delta + slidesData.length) % slidesData.length;
      render();
    }

    $("storyPrevBtn").addEventListener("click", () => go(-1));
    $("storyNextBtn").addEventListener("click", () => go(1));

    slides.forEach((slide, i) => {
      slide.addEventListener("click", () => {
        if (i !== activeIdx) {
          activeIdx = i;
          render();
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        activeIdx = i;
        render();
      });
    });

    attachSwipe(stage, () => go(1), () => go(-1));
    render();
  }

  /* ========================================================================
     9. TOUCH SWIPE UTILITY
     ======================================================================== */
  function attachSwipe(el, onSwipeLeft, onSwipeRight) {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    el.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      },
      { passive: true }
    );

    el.addEventListener(
      "touchend",
      (e) => {
        if (!tracking || !e.changedTouches.length) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) onSwipeLeft();
          else onSwipeRight();
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     10. COPY VENUE ADDRESS + TOAST FEEDBACK
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  $("copyAddressBtn").addEventListener("click", async () => {
    const fullAddress = `${CFG.venue.name}, ${CFG.venue.address}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      showToast("ঠিকানা ক্লিপবোর্ডে কপি করা হয়েছে!");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = fullAddress;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("ঠিকানা ক্লিপবোর্ডে কপি করা হয়েছে!");
    }
  });

  /* ========================================================================
     11. SCROLL REVEAL OBSERVER
     ======================================================================== */
  function triggerInitialReveals() {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  hydrateFromConfig();
  initPetals();
  initEventsCarousel();
  initStoryCarousel();
})();
