// Friendship Day Experience Application Logic

// Multilingual i18n Dictionary
const translations = {
  en: {
    heroBadge: "Virtual Friendship Day Experience",
    heroSubtitle: "Welcome to your exclusive Friendship Day interactive memory hub! Scroll down to unfold your surprise journey...",
    unfoldLabel: "Unfold Surprise Journey",
    ch1Title: "🏛️ The Museum of Us",
    ch1Sub: "Curated core memories, ridiculous moments, and certified milestones of our friendship archive!",
    ch2Title: "🚨 DO NOT PRESS THIS BUTTON!",
    ch2Sub: "Seriously... It triggers an immediate high-priority Best-Friend Emergency Siren!",
    ch3Title: "🎴 Keep or Delete Memory Deck",
    ch3Sub: "Swipe Right to save in Core Memories, or Swipe Left to attempt deleting (spoiler: deleting is impossible!).",
    ch4Title: "💌 A Private Letter For You",
    ch4Sub: "Tap to tear open the wax seal and read your handwritten Friendship Day letter...",
    ch5Title: "📜 Friendship Renewal Agreement 2026",
    ch5Sub: "Sign below to officially renew our friendship contract for another 365 days of glory!",
    stampLabel: "STAMP & RENEW AGREEMENT",
    dlCertLabel: "Download Official Certificate PNG",
    waShareLabel: "Send Proof to Bestie",
    demand1: "Demand #1: You are legally required to treat me to lunch this week! ☕",
    demand2: "Demand #2: Texts must be replied to within 180 seconds or face double gossip penalty! 💬",
    demand3: "Demand #3: We must plan our next trip immediately! 🚗"
  },
  hi: {
    heroBadge: "वर्चुअल फ्रेंडशिप डे सरप्राइज",
    heroSubtitle: "आपकी दोस्ती का एक्सक्लूसिव डिजिटल संग्रहालय! नीचे स्क्रॉल करें और अपना सरप्राइज देखें...",
    unfoldLabel: "सरप्राइज खोलें ✨",
    ch1Title: "🏛️ हमारी यादों का म्यूजियम",
    ch1Sub: "हमारी दोस्ती के सबसे खास पल, पागलपन और अमर यादें!",
    ch2Title: "🚨 यह बटन गलती से भी न दबाएं!",
    ch2Sub: "गंभीर चेतावनी! इसे दबाने से बेस्ट फ्रेंड इमरजेंसी अलार्म बज जाएगा!",
    ch3Title: "🎴 यादों का स्वाइप कार्ड",
    ch3Sub: "राइट स्वाइप करें हमेशा याद रखने के लिए, लेफ्ट स्वाइप करें डिलीट करने की कोशिश करने के लिए!",
    ch4Title: "💌 आपके नाम एक खास खत",
    ch4Sub: "सील खोलें और दिल से लिखा हुआ फ्रेंडशिप डे लेटर पढ़ें...",
    ch5Title: "📜 फ्रेंडशिप रिन्यूअल एग्रीमेंट 2026",
    ch5Sub: "अगले 1 साल की पक्की दोस्ती के लिए नीचे दस्तखत करें!",
    stampLabel: "स्टैम्प लगाएं और दोस्ती रिन्यू करें",
    dlCertLabel: "सर्टिफिकेट डाउनलोड करें (PNG)",
    waShareLabel: "बेस्टी को वॉट्सऐप पर प्रूफ भेजें",
    demand1: "डिमांड #1: इस हफ्ते आपको मुझे चाय/कॉफी पिलानी पड़ेगी! ☕",
    demand2: "डिमांड #2: मैसेज का जवाब 3 मिनट के अंदर देना होगा! 💬",
    demand3: "डिमांड #3: अगली रोड ट्रिप का प्लान तुरंत बनना चाहिए! 🚗"
  },
  es: {
    heroBadge: "Experiencia Virtual del Día de la Amistad",
    heroSubtitle: "¡Bienvenido a tu centro interactivo exclusivo! Desplázate hacia abajo para desplegar tu sorpresa...",
    unfoldLabel: "Desplegar Sorpresa",
    ch1Title: "🏛️ El Museo de Nosotros",
    ch1Sub: "¡Recuerdos inolvidables y momentos épicos de nuestra amistad!",
    ch2Title: "🚨 ¡NO PRESIONES ESTE BOTÓN!",
    ch2Sub: "En serio... ¡Activará una sirena de emergencia de mejores amigos!",
    ch3Title: "🎴 Mazo de Recuerdos",
    ch3Sub: "Desliza a la derecha para guardar en recuerdos centrales.",
    ch4Title: "💌 Una Carta Privada Para Ti",
    ch4Sub: "Toca para romper el sello de cera y leer tu carta manuscrita...",
    ch5Title: "📜 Acuerdo de Renovación de Amistad 2026",
    ch5Sub: "¡Firma abajo para renovar oficialmente nuestro contrato de amistad por otro año!",
    stampLabel: "SELLAR Y RENOVAR ACUERDO",
    dlCertLabel: "Descargar Certificado PNG",
    waShareLabel: "Enviar Prueba por WhatsApp",
    demand1: "Demanda #1: ¡Estás legalmente obligado a invitarme un café esta semana! ☕",
    demand2: "Demanda #2: ¡Debes responder a mis mensajes en menos de 3 minutos! 💬",
    demand3: "Demanda #3: ¡Debemos planear nuestro próximo viaje de inmediato! 🚗"
  }
};

// Default State Data
let appData = {
  sender: "Sai Krishna",
  recipient: "Vasavi",
  years: 5,
  vibe: "✨ A Bond That Never Breaks.",
  letter: "Having you in my life has been one of the greatest blessings ever! From our endless random talks to our chaotic plans, every single memory with you holds a special place in my heart. Thank you for always sticking by me, supporting me, and keeping up with my craziness. Happy Friendship Day!",
  cards: [
    { emoji: "🚗", question: "Remember our first late night drive in car together?" },
    { emoji: "🚄", question: "Remember our first longest train journey together?" },
    { emoji: "🍕", question: "Remember our first lunch and dancing in blue box club?" },
    { emoji: "✈️️", question: "Remember our first flight together?" }
  ]
};

// DOM Content Loaded Handler
document.addEventListener("DOMContentLoaded", () => {
  parseUrlData();
  initSparkles();
  initCountdown();
  renderUi();
  initSignaturePad();
  initSwipeDeck();
  attachEventListeners();
});

// Helper to get clean base URL without existing query params or hashes (handles file:// as well)
function getCurrentBaseUrl() {
  if (window.location.origin && window.location.origin !== "null") {
    return window.location.origin + window.location.pathname;
  }
  return window.location.href.split('?')[0].split('#')[0];
}

// Parse custom link parameter (Base64 JSON encoded data in URL ?data=... or #data=...)
function parseUrlData() {
  const urlParams = new URLSearchParams(window.location.search);
  let dataParam = urlParams.get("data");

  if (!dataParam && window.location.hash) {
    const hashMatch = window.location.hash.match(/data=([^&]+)/);
    if (hashMatch) {
      dataParam = hashMatch[1];
    }
  }

  if (dataParam) {
    try {
      let cleaned = decodeURIComponent(dataParam);
      // Replace spaces back to '+' in case URLSearchParams parsed '+' as space
      cleaned = cleaned.replace(/ /g, "+");
      const decodedStr = decodeURIComponent(escape(atob(cleaned)));
      const decoded = JSON.parse(decodedStr);
      if (decoded && typeof decoded === "object") {
        appData = { ...appData, ...decoded };
      }
    } catch (e) {
      console.warn("Could not parse URL data parameter, falling back to default:", e);
    }
  }
}

// Render UI Elements based on appData
function renderUi() {
  document.getElementById("heroNamesHeading").innerText = `${appData.sender} & ${appData.recipient}`;
  document.getElementById("heroVibePill").innerText = appData.vibe;
  document.getElementById("statYears").innerText = `${appData.years}+`;

  const letterBody = document.getElementById("letterBody");
  letterBody.innerHTML = `"Dear ${appData.recipient},<br><br>${appData.letter.replace(/\n/g, '<br>')}<br><br>Happy Friendship Day!"`;
  document.getElementById("letterSig").innerText = `— Yours Forever, ${appData.sender} 💖`;

  document.getElementById("certHeaderTitle").innerText = `CERTIFICATE OF ETERNAL FRIENDSHIP`;
  document.getElementById("certSubText").innerText = `${appData.sender.toUpperCase()} & ${appData.recipient.toUpperCase()} • RENEWAL 2026-2027`;
}

// Background Sparkle Animation Loop
function initSparkles() {
  const canvas = document.getElementById("sparkleCanvas");
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const colors = ["#ff4b91", "#ffc048", "#9b51e0", "#ffffff"];

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 0.4 + 0.1,
      alpha: Math.random(),
      pulse: Math.random() * 0.02 + 0.005
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.y -= p.speedY;
      if (p.y < 0) p.y = height;
      p.alpha += p.pulse;
      if (p.alpha > 1 || p.alpha < 0.2) p.pulse = -p.pulse;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// Countdown Timer to August 2, 2026 (Friendship Day)
function initCountdown() {
  const targetDate = new Date("2026-08-02T00:00:00").getTime();

  function update() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      document.getElementById("cdDays").innerText = "00";
      document.getElementById("cdHours").innerText = "00";
      document.getElementById("cdMins").innerText = "00";
      document.getElementById("cdSecs").innerText = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("cdDays").innerText = String(days).padStart(2, '0');
    document.getElementById("cdHours").innerText = String(hours).padStart(2, '0');
    document.getElementById("cdMins").innerText = String(mins).padStart(2, '0');
    document.getElementById("cdSecs").innerText = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// Tinder-style Swipe Deck Logic with Touch & Pointer Drag Physics
let currentCardIndex = 0;
function initSwipeDeck() {
  const deck = document.getElementById("swipeDeck");
  deck.innerHTML = "";

  appData.cards.forEach((card, idx) => {
    const cardEl = document.createElement("div");
    cardEl.className = "swipe-card";
    cardEl.style.zIndex = appData.cards.length - idx;
    cardEl.style.transform = `scale(${1 - idx * 0.04}) translateY(${idx * 10}px)`;

    cardEl.innerHTML = `
      <div class="swipe-header">
        <span>MEMORY #${idx + 1}</span>
        <i class="fa-solid fa-sparkles"></i>
      </div>
      <div class="swipe-content">
        <div class="swipe-emoji">${card.emoji}</div>
        <div class="swipe-question">${card.question}</div>
      </div>
      <div class="swipe-footer">
        <span>👈 Attempt Delete</span>
        <span>Keep Forever 👉</span>
      </div>
    `;

    // Only attach drag handler to top card
    if (idx === 0) attachDragHandler(cardEl);

    deck.appendChild(cardEl);
  });
}

function attachDragHandler(cardEl) {
  let isDragging = false;
  let startX = 0;
  let currentX = 0;

  function onStart(e) {
    isDragging = true;
    startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    cardEl.style.transition = "none";
  }

  function onMove(e) {
    if (!isDragging) return;
    currentX = (e.clientX || (e.touches && e.touches[0].clientX) || 0) - startX;
    const rotate = currentX * 0.08;
    cardEl.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
    cardEl.style.transition = "transform 0.3s ease, opacity 0.3s ease";
    if (currentX > 80) {
      handleSwipe('right');
    } else if (currentX < -80) {
      handleSwipe('left');
    } else {
      cardEl.style.transform = "translateX(0) rotate(0deg)";
    }
  }

  cardEl.addEventListener("mousedown", onStart);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onEnd);

  cardEl.addEventListener("touchstart", onStart, { passive: true });
  window.addEventListener("touchmove", onMove, { passive: true });
  window.addEventListener("touchend", onEnd);
}

function handleSwipe(direction) {
  const deck = document.getElementById("swipeDeck");
  const cards = deck.getElementsByClassName("swipe-card");
  if (cards.length === 0) return;

  const topCard = cards[0];
  if (window.soundEngine) window.soundEngine.playClick();

  if (direction === 'right') {
    topCard.style.transform = "translateX(500px) rotate(30deg)";
    topCard.style.opacity = "0";
    if (window.soundEngine) window.soundEngine.playConfetti();
    showToast("CORE MEMORY SAVED! 💖");
  } else {
    // Left swipe attempt
    topCard.style.transform = "translateX(-150px) rotate(-15deg)";
    setTimeout(() => {
      topCard.style.transform = "translateX(0) rotate(0deg)";
      showToast("ERROR: Cannot delete best friend memories! 😂");
    }, 200);
    return;
  }

  setTimeout(() => {
    topCard.remove();
    // Rescale remaining cards & attach drag to new top card
    const remaining = deck.getElementsByClassName("swipe-card");
    Array.from(remaining).forEach((c, idx) => {
      c.style.transform = `scale(${1 - idx * 0.04}) translateY(${idx * 10}px)`;
      if (idx === 0) attachDragHandler(c);
    });
    if (remaining.length === 0) {
      deck.innerHTML = `
        <div style="text-align: center; color: var(--accent-gold); padding-top: 100px;">
          <i class="fa-solid fa-circle-check" style="font-size: 3.2rem; margin-bottom: 12px;"></i>
          <h3>All Memories Archived Forever! 💖</h3>
        </div>
      `;
    }
  }, 300);
}

// Canvas Signature Pad Logic with High-DPI Retina Support
let sigCanvas, sigCtx, isDrawing = false;
function initSignaturePad() {
  sigCanvas = document.getElementById("signatureCanvas");
  sigCtx = sigCanvas.getContext("2d");

  // Handle High-DPI Crisp Rendering on iPhone / Android / Retina
  const dpr = window.devicePixelRatio || 1;
  const rect = sigCanvas.getBoundingClientRect();
  sigCanvas.width = (rect.width || 300) * dpr;
  sigCanvas.height = (rect.height || 110) * dpr;
  sigCtx.scale(dpr, dpr);

  sigCtx.strokeStyle = "#8b0000";
  sigCtx.lineWidth = 3;
  sigCtx.lineCap = "round";

  function getPos(e) {
    const r = sigCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - r.left,
      y: clientY - r.top
    };
  }

  sigCanvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    const pos = getPos(e);
    sigCtx.beginPath();
    sigCtx.moveTo(pos.x, pos.y);
  });

  sigCanvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;
    const pos = getPos(e);
    sigCtx.lineTo(pos.x, pos.y);
    sigCtx.stroke();
  });

  sigCanvas.addEventListener("mouseup", () => isDrawing = false);
  sigCanvas.addEventListener("mouseleave", () => isDrawing = false);

  // Touch Events for iOS & Android
  sigCanvas.addEventListener("touchstart", (e) => {
    isDrawing = true;
    const pos = getPos(e);
    sigCtx.beginPath();
    sigCtx.moveTo(pos.x, pos.y);
  }, { passive: true });

  sigCanvas.addEventListener("touchmove", (e) => {
    if (!isDrawing) return;
    const pos = getPos(e);
    sigCtx.lineTo(pos.x, pos.y);
    sigCtx.stroke();
  }, { passive: true });

  sigCanvas.addEventListener("touchend", () => isDrawing = false);
}

// Attach Event Listeners
function attachEventListeners() {
  // Sound FX Toggle
  document.getElementById("soundToggleBtn").addEventListener("click", () => {
    if (window.soundEngine) {
      const isMuted = window.soundEngine.toggleMute();
      document.getElementById("soundLabel").innerText = isMuted ? "Sound OFF" : "Sound ON";
      const icon = document.querySelector("#soundToggleBtn i");
      icon.className = isMuted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high";
    }
  });

  // Language Change Selector
  document.getElementById("langSelect").addEventListener("change", (e) => {
    const lang = e.target.value;
    const dict = translations[lang] || translations.en;
    Object.keys(dict).forEach(key => {
      const el = document.getElementById(key);
      if (el) el.innerText = dict[key];
    });
    showToast(`Language updated! 🌐`);
  });

  // Start Experience Button
  document.getElementById("startExperienceBtn").addEventListener("click", () => {
    if (window.soundEngine) {
      window.soundEngine.playConfetti();
      window.soundEngine.startBgm();
    }
    if (window.confetti) {
      window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
    document.getElementById("museumSection").scrollIntoView({ behavior: "smooth" });
  });

  // Emergency Siren Button
  document.getElementById("emergencyBtn").addEventListener("click", () => {
    if (window.soundEngine) window.soundEngine.playSiren();
    if (window.confetti) {
      window.confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    }

    const overlay = document.getElementById("sirenOverlay");
    overlay.classList.add("active");
    setTimeout(() => overlay.classList.remove("active"), 2400);

    document.getElementById("demandsList").style.display = "flex";
    showToast("BEST FRIEND EMERGENCY ACTIVATED! 🚨");
  });

  // Swipe Deck Buttons
  document.getElementById("swipeLeftBtn").addEventListener("click", () => handleSwipe('left'));
  document.getElementById("swipeRightBtn").addEventListener("click", () => handleSwipe('right'));

  // Envelope Wax Seal Click
  document.getElementById("envelope").addEventListener("click", () => {
    if (window.soundEngine) {
      window.soundEngine.playTear();
      window.soundEngine.startBgm();
    }
    document.getElementById("envelope").style.display = "none";
    document.getElementById("letterPaper").classList.add("open");
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    }
  });

  // Clear Signature Button
  document.getElementById("clearSigBtn").addEventListener("click", () => {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  });

  // Stamp Certificate Button
  document.getElementById("stampCertBtn").addEventListener("click", () => {
    if (window.soundEngine) {
      window.soundEngine.playStamp();
      window.soundEngine.playConfetti();
    }
    if (window.confetti) {
      window.confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    }

    document.getElementById("signedActions").style.display = "block";
    showToast("CERTIFICATE SIGNED & SEALED! 📜💖");
  });

  // Download Certificate Image Canvas
  document.getElementById("downloadCertBtn").addEventListener("click", generateCertificateImage);

  // WhatsApp Share Button
  document.getElementById("shareWhatsappBtn").addEventListener("click", () => {
    const text = encodeURIComponent(`Hey ${appData.sender}! I just signed our Friendship Renewal Agreement 2026 on our surprise link! 📜💖 Happy Friendship Day!`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  });

  // Creator Studio Modal Controls
  const creatorModal = document.getElementById("creatorModal");
  const openCreatorBtn = document.getElementById("openCreatorBtn");
  const closeCreatorBtn = document.getElementById("closeCreatorBtn");

  if (openCreatorBtn) {
    openCreatorBtn.addEventListener("click", (e) => {
      e.preventDefault();
      creatorModal.classList.add("active");
      if (window.soundEngine) window.soundEngine.playClick();
    });
  }

  if (closeCreatorBtn) {
    closeCreatorBtn.addEventListener("click", () => {
      creatorModal.classList.remove("active");
    });
  }

  // Close modal when clicking dark backdrop overlay
  creatorModal.addEventListener("click", (e) => {
    if (e.target === creatorModal) {
      creatorModal.classList.remove("active");
    }
  });

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && creatorModal.classList.contains("active")) {
      creatorModal.classList.remove("active");
    }
  });

  // Generate Link Button in Creator Studio
  document.getElementById("generateLinkBtn").addEventListener("click", () => {
    const sender = document.getElementById("inputSender").value.trim() || "Alex";
    const recipient = document.getElementById("inputRecipient").value.trim() || "Sam";
    const years = document.getElementById("inputYears").value || 5;
    const vibe = document.getElementById("inputVibe").value;
    const letter = document.getElementById("inputLetter").value.trim() || "Thank you for being the most amazing best friend ever! Happy Friendship Day!";

    appData.sender = sender;
    appData.recipient = recipient;
    appData.years = parseInt(years, 10);
    appData.vibe = vibe;
    appData.letter = letter;

    renderUi(); // Update live cards immediately

    const customData = { sender, recipient, years: appData.years, vibe, letter, cards: appData.cards };
    
    // Safely encode Base64 and URL encode so '+' and '/' characters are preserved in URL query string
    const rawBase64 = btoa(unescape(encodeURIComponent(JSON.stringify(customData))));
    const encoded = encodeURIComponent(rawBase64);

    const baseUrl = getCurrentBaseUrl();
    const fullUrl = `${baseUrl}?data=${encoded}`;

    document.getElementById("generatedUrlInput").value = fullUrl;
    
    const testLinkBtn = document.getElementById("testLinkBtn");
    if (testLinkBtn) {
      testLinkBtn.href = fullUrl;
    }

    document.getElementById("shareResultBox").style.display = "flex";

    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
    if (window.soundEngine) window.soundEngine.playConfetti();
    showToast("Surprise Link Generated & Copied! 🚀");
  });

  document.getElementById("copyUrlBtn").addEventListener("click", () => {
    const urlInput = document.getElementById("generatedUrlInput");
    urlInput.select();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(urlInput.value).catch(() => {});
    }
    showToast("Copied to Clipboard! 📋");
  });

  const creatorWaBtn = document.getElementById("creatorWaBtn");
  if (creatorWaBtn) {
    creatorWaBtn.addEventListener("click", () => {
      const urlInput = document.getElementById("generatedUrlInput").value;
      const text = encodeURIComponent(`Hey ${appData.recipient}! I made a tiny place on the internet just for you for Friendship Day 💖 Tap here to open your surprise: ${urlInput}`);
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    });
  }
}

// Generate High-Res PNG Certificate Download
function generateCertificateImage() {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");

  // Background Parchment
  ctx.fillStyle = "#fffef9";
  ctx.fillRect(0, 0, 800, 600);

  // Gold Double Border
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 12;
  ctx.strokeRect(20, 20, 760, 560);
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 728, 528);

  // Title Text
  ctx.fillStyle = "#8b0000";
  ctx.font = "bold 32px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("CERTIFICATE OF ETERNAL FRIENDSHIP", 400, 90);

  ctx.fillStyle = "#666666";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText(`${appData.sender.toUpperCase()} & ${appData.recipient.toUpperCase()} • RENEWAL 2026-2027`, 400, 125);

  // Clauses
  ctx.fillStyle = "#1e132b";
  ctx.font = "16px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("✓ Clause 1: All shared secrets remain strictly confidential under threat of blackmail.", 80, 200);
  ctx.fillText("✓ Clause 2: Food sharing is mandatory. What is yours is ours, what is mine is mine.", 80, 240);
  ctx.fillText("✓ Clause 3: Laughing together at inappropriate moments is required at all times.", 80, 280);

  // Signature Draw
  ctx.fillText("Recipient Signature:", 80, 420);
  ctx.drawImage(sigCanvas, 80, 430, 240, 90);

  // Golden Wax Stamp Seal
  ctx.fillStyle = "#d4af37";
  ctx.beginPath();
  ctx.arc(640, 460, 55, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 14px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("OFFICIAL", 640, 455);
  ctx.fillText("SEAL 2026", 640, 475);

  // Trigger Download
  const link = document.createElement("a");
  link.download = `Friendship_Certificate_${appData.recipient}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Certificate PNG Downloaded! 📜");
}

// Show Toast Message
function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}
