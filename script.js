(() => {
  const photos = [
    { src: "images/noah-01.jpg", caption: "Golden Hour Drive ✨" },
    { src: "images/noah-02.jpg", caption: "Pure Elegance 🎀" },
    { src: "images/noah-03.jpg", caption: "Parisian Nights 💕" },
    { src: "images/noah-04.jpg", caption: "Cozy & Radiant 🌸" },
    { src: "images/noah-05.jpg", caption: "Brightest Smile 💗" },
    { src: "images/noah-06.jpg", caption: "Dreamy Gaze ✨" },
    { src: "images/noah-07.jpg", caption: "Sweetest Laugh 🌷" },
    { src: "images/noah-08.jpg", caption: "Starlight Glow 🌟" },
    { src: "images/noah-09.jpg", caption: "Neon Magic 💜" },
    { src: "images/noah-10.jpg", caption: "Sun-Kissed Afternoon ☀️" },
    { src: "images/noah-11.jpg", caption: "Mirror Chic 🪞" },
    { src: "images/noah-12.jpg", caption: "Effortless Style 🎀" },
    { src: "images/noah-13.jpg", caption: "Always Iconic 💕" }
  ];

  const wishes = [
    "“May every morning greet you with sunshine and every evening bring you peace.”",
    "“Wishing you a year of spontaneous laughter, soft moments, and dreams coming true.”",
    "“May you always feel as loved, cherished, and special as you make everyone else feel.”",
    "“Here’s to endless adventures, cozy nights, and memories that make your heart full.”",
    "“Keep shining your brightest light—the world is so much prettier with you in it.”",
    "“May every single wish you whisper today bloom into something magical this year.”"
  ];

  // 1. Populate Gallery with all 13 photos
  const galleryGrid = document.getElementById("gallery-grid");
  const tilts = [-2.2, 1.8, -1.4, 2.4, -1.9, 1.5, -2.5, 2.1, -1.2, 1.7, -2.0, 1.3, -1.6];

  photos.forEach((photo, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card";
    card.style.setProperty("--tilt", `${tilts[index % tilts.length]}deg`);
    card.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);
    card.innerHTML = `
      <img src="${photo.src}" alt="Noah - ${photo.caption}" loading="lazy" />
      <div class="photo-card-caption">
        <span>${photo.caption}</span>
        <span>#${String(index + 1).padStart(2, "0")}</span>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(card);
  });

  // 2. Lightbox & Slideshow
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const slideshowBtn = document.getElementById("start-slideshow-btn");

  let currentIndex = 0;
  let slideshowTimer = null;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    const item = photos[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = `Noah - ${item.caption}`;
    lightboxCaption.textContent = `${item.caption} (${currentIndex + 1} / ${photos.length})`;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    stopSlideshow();
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
  }

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => {
    stopSlideshow();
    showPhoto(currentIndex - 1);
  });
  nextBtn.addEventListener("click", () => {
    stopSlideshow();
    showPhoto(currentIndex + 1);
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Touch swipe support for mobile lightbox navigation
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        stopSlideshow();
        showPhoto(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      stopSlideshow();
      showPhoto(currentIndex - 1);
    }
    if (e.key === "ArrowRight") {
      stopSlideshow();
      showPhoto(currentIndex + 1);
    }
  });

  slideshowBtn.addEventListener("click", () => {
    openLightbox(0);
    stopSlideshow();
    slideshowTimer = setInterval(() => {
      showPhoto(currentIndex + 1);
    }, 3000);
  });

  // 3. Confetti Engine
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const confettiColors = ["#F48FB1", "#EC407A", "#FCE4EC", "#D4AF37", "#FF80AB", "#FFFFFF"];

  function launchConfetti(count = 110) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        w: 7 + Math.random() * 6,
        h: 5 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        life: 1
      });
    }
    if (!animId) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.y < canvas.height + 30 && p.life > 0);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rot += p.vRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (particles.length > 0) {
      animId = requestAnimationFrame(animateConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // 4. Intro Overlay
  const introOverlay = document.getElementById("intro-overlay");
  const openGiftBtn = document.getElementById("open-gift-btn");

  openGiftBtn.addEventListener("click", () => {
    introOverlay.classList.add("is-hidden");
    launchConfetti(140);
  });

  document.getElementById("confetti-btn").addEventListener("click", () => {
    launchConfetti(110);
  });

  // 5. Floating Background Decor
  const decorContainer = document.getElementById("floating-decor");
  const decorSymbols = ["💗", "🎀", "✨", "💕", "🌸"];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement("span");
    el.className = "float-item";
    el.textContent = decorSymbols[i % decorSymbols.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.animationDuration = `${12 + Math.random() * 14}s`;
    el.style.animationDelay = `${-Math.random() * 20}s`;
    decorContainer.appendChild(el);
  }

  // 6. Heart Counter
  const sendLoveBtn = document.getElementById("send-love-btn");
  const heartCountEl = document.getElementById("heart-count");
  let heartCount = 0;

  sendLoveBtn.addEventListener("click", () => {
    heartCount += 1;
    heartCountEl.textContent = heartCount;
    launchConfetti(28);
  });

  // 7. Cake Candle Blow-out
  const blowBtn = document.getElementById("blow-candles-btn");
  const cakeStage = document.getElementById("cake-stage");
  const cakeInstruction = document.getElementById("cake-instruction");
  let candlesBlown = false;

  blowBtn.addEventListener("click", () => {
    candlesBlown = !candlesBlown;
    if (candlesBlown) {
      cakeStage.classList.add("candles-blown");
      cakeInstruction.textContent = "Yay! Your wish has been sent to the stars! 🌟💗";
      blowBtn.textContent = "Relight Candles 🕯️";
      launchConfetti(130);
    } else {
      cakeStage.classList.remove("candles-blown");
      cakeInstruction.textContent = "Close your eyes, make a wish, and tap the button below to blow out your candles!";
      blowBtn.textContent = "Blow Out Candles ✨";
    }
  });

  // 8. Wishes Jar
  const wishQuote = document.getElementById("wish-quote");
  const nextWishBtn = document.getElementById("next-wish-btn");
  let wishIdx = 0;

  nextWishBtn.addEventListener("click", () => {
    wishIdx = (wishIdx + 1) % wishes.length;
    wishQuote.textContent = wishes[wishIdx];
  });

  // 9. Gentle Birthday Music Box Chime (Web Audio API)
  const musicToggle = document.getElementById("music-toggle");
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimer = null;

  const melody = [
    [261.63, 0.35], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
    [261.63, 0.35], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [392.00, 0.5], [349.23, 0.9],
    [261.63, 0.35], [261.63, 0.25], [523.25, 0.5], [440.00, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.8],
    [466.16, 0.35], [466.16, 0.25], [440.00, 0.5], [349.23, 0.5], [392.00, 0.5], [349.23, 1.0]
  ];

  function playMelody() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    let step = 0;
    function nextNote() {
      if (!isPlaying) return;
      const [freq, dur] = melody[step];
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;

      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);

      step = (step + 1) % melody.length;
      melodyTimer = setTimeout(nextNote, dur * 1000);
    }
    nextNote();
  }

  musicToggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    if (isPlaying) {
      musicToggle.textContent = "⏸ Pause Chime";
      playMelody();
    } else {
      musicToggle.textContent = "🎵 Chime";
      if (melodyTimer) clearTimeout(melodyTimer);
    }
  });
})();
