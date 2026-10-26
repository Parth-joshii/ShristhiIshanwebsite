/* ==========================================================================
   SCRIPT.JS — PIYUSH & SAKSHI ROYAL WEDDING INVITATION
   Dynamic Animations, GSAP ScrollTrigger, and Romantic Petal Physics Engine
   Mechanics adapted from piyushwedssakshii.vercel.app
   ========================================================================== */

const AUDIO_START_SECONDS = 0; // Audio file is cued to start directly at the 20s vocals ("Tum Ho Toh...")
const VIDEO_START_SECONDS = 0; // Video opening door animation starts from 0s

document.addEventListener('DOMContentLoaded', () => {
  initVideoOpeningGate();
  initScrollProgress();
  initScratchCard();
  initCountdown();
  initGalleryLightbox();
  initShagunToggle();
  initRsvpAndShare();
  initAudioPlayer();
  initScrollAnimations();
  initPushpaVrishti();
  document.documentElement.removeAttribute('data-theme');
  try { localStorage.removeItem('wedding-palace-theme'); } catch (e) { }
});

/* ==========================================================================
   1. OPENING SCREEN & VIDEO CONTROLS
   ========================================================================== */
function initVideoOpeningGate() {
  const gateScreen = document.getElementById('video-gate-screen');
  const video = document.getElementById('gate-video');
  const promptOverlay = document.getElementById('gate-prompt-overlay');
  const openBtn = document.getElementById('gate-open-btn');
  const skipBtn = document.getElementById('gate-skip-btn');
  const progressFill = document.getElementById('gate-progress-fill');
  const audio = document.getElementById('wedding-audio');
  const musicToggle = document.getElementById('music-toggle');

  if (!video || !gateScreen) return;

  // Ensure paused at start
  video.pause();
  video.currentTime = VIDEO_START_SECONDS;

  // Ensure audio is ready at start
  if (audio) {
    audio.pause();
    audio.currentTime = AUDIO_START_SECONDS;
  }

  function playWeddingAudio() {
    if (!audio) return;
    audio.currentTime = AUDIO_START_SECONDS;
    audio.play().then(() => {
      if (musicToggle) {
        musicToggle.classList.remove('paused');
        musicToggle.classList.add('playing');
      }
    }).catch(e => console.log('Audio autoplay prevented:', e));
  }

  function handleOpen(e) {
    if (e) e.stopPropagation();
    promptOverlay.classList.add('fade-out');
    if (skipBtn) skipBtn.classList.add('visible');

    video.currentTime = VIDEO_START_SECONDS;

    // Play video
    video.play().catch(e => console.log('Video play:', e));

    // Play traditional audio starting at 20s
    playWeddingAudio();
  }

  if (openBtn) openBtn.addEventListener('click', handleOpen);

  // Track video progress
  video.addEventListener('timeupdate', () => {
    if (video.duration && progressFill) {
      const pct = (video.currentTime / video.duration) * 100;
      progressFill.style.width = `${pct}%`;
    }
  });

  // When video finishes, automatically enter the site
  video.addEventListener('ended', enterSite);
  if (skipBtn) skipBtn.addEventListener('click', () => {
    if (audio && audio.paused) {
      playWeddingAudio();
    }
    enterSite();
  });

  // Global one-time interaction fallback so any tap/click on the page starts music if paused
  const startAudioOnFirstInteraction = () => {
    if (audio && audio.paused) {
      playWeddingAudio();
    }
  };
  document.addEventListener('click', startAudioOnFirstInteraction, { once: true });
  document.addEventListener('touchstart', startAudioOnFirstInteraction, { once: true });

  function enterSite() {
    try { video.pause(); } catch(e) {}
    if (audio && audio.paused) {
      playWeddingAudio();
    }

    gateScreen.classList.add('hidden');
    document.body.style.overflow = 'auto';

    setTimeout(() => {
      gateScreen.style.display = 'none';
      initScratchCard(); // Recalculate scratch canvas dimensions now that stage is visible
      animateHeroEntrance(); // Royal entrance sequence
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 400);
  }
}

/* ==========================================================================
   2. HERO SECTION ENTRANCE ANIMATION (FOCUSED ON PHOTO & TYPOGRAPHY)
   ========================================================================== */
function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;

  const tl = gsap.timeline();

  // Desktop flank cards fade in gracefully from sides
  if (window.innerWidth >= 992) {
    tl.fromTo('.hero-flank-left',
      { opacity: 0, x: -35 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power2.out' },
      0
    )
    .fromTo('.hero-flank-right',
      { opacity: 0, x: 35 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power2.out' },
      0
    );
  }

  // 1. PHOTO ANIMATION: Smooth, luxurious scaling & fade
  tl.fromTo('.hero-illustration-wrapper',
    { opacity: 0, scale: 0.95, y: 16 },
    { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'power2.out' },
    0.1
  )
  // 2. TEXT ANIMATIONS: Refined, elegant typography entrance
  .fromTo('.tagline-top',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
    '-=0.8'
  )
  .fromTo('.name-groom',
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.95, ease: 'power2.out' },
    '-=0.5'
  )
  .fromTo('.name-and',
    { opacity: 0 },
    { opacity: 1, duration: 0.55, ease: 'power2.out' },
    '-=0.4'
  )
  .fromTo('.name-bride',
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.95, ease: 'power2.out' },
    '-=0.5'
  )
  .fromTo('.hero-details-badges',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
    '-=0.4'
  );
}

/* ==========================================================================
   3. GILDED READING PROGRESS BAR
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const scrolled = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${scrolled}%`;
    }
  }, { passive: true });
}

/* ==========================================================================
   4. GSAP SCROLLTRIGGER ANIMATIONS (FOCUSED ON TEXT & PHOTOS)
   ========================================================================== */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // 1. Section Title Texts (Smooth subtle text glide & fade)
  gsap.utils.toArray('.section-title-wrapper').forEach((wrapper) => {
    gsap.from(wrapper, {
      scrollTrigger: {
        trigger: wrapper,
        start: 'top 90%',
        toggleActions: 'play none none none',
        once: true
      },
      y: 16,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'all'
    });
  });

  // 2. Manglik Shloka Sacred Verses (Text Fade & Gentle Rise)
  const shlokaCard = document.querySelector('.shloka-card');
  if (shlokaCard) {
    gsap.from('.shloka-sanskrit, .shloka-meaning', {
      scrollTrigger: {
        trigger: shlokaCard,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      },
      y: 14,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      clearProps: 'all'
    });
  }

  // 3. Photo Gallery Images (Gentle reveal on scroll)
  const galleryImgs = document.querySelectorAll('.gallery-card img');
  if (galleryImgs.length > 0) {
    gsap.from(galleryImgs, {
      scrollTrigger: {
        trigger: '#gallery-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
        once: true
      },
      y: 18,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'all'
    });
  }

  // Recalculate ScrollTrigger on window resize
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  }, { passive: true });
}

/* ==========================================================================
   6. INTERACTIVE SCRATCH CARD WITH CELEBRATION
   ========================================================================== */
let scratchCanvasInitialized = false;

function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const stage = document.getElementById('scratch-stage');
  const stageRect = stage ? stage.getBoundingClientRect() : canvas.getBoundingClientRect();
  const width = canvas.width = stageRect.width > 50 ? stageRect.width : 280;
  const height = canvas.height = stageRect.height > 30 ? stageRect.height : 183;

  let isRevealed = false;
  let isScratching = false;

  const img = new Image();
  img.onload = () => {
    if (!isRevealed) {
      ctx.drawImage(img, 0, 0, width, height);
    }
  };
  img.src = 'assets/images/scratch to reveal.webp';
  if (img.complete && !isRevealed) {
    ctx.drawImage(img, 0, 0, width, height);
  }
  img.onerror = () => {
    if (!isRevealed) {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#F3E4B8');
      grad.addColorStop(0.28, '#DAB162');
      grad.addColorStop(0.52, '#B8863B');
      grad.addColorStop(0.75, '#8B6328');
      grad.addColorStop(1, '#F0D6A0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(89, 29, 28, 0.9)';
      ctx.font = '700 17px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText('WITH LOVE', width / 2, height / 2 - 12);

      ctx.font = '600 12px Cormorant Garamond, serif';
      ctx.fillText('PIYUSH & SAKSHI', width / 2, height / 2 + 12);
      ctx.fillText('INVITE YOU', width / 2, height / 2 + 30);

      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, width - 20, height - 20);
    }
  };

  if (scratchCanvasInitialized) return;
  scratchCanvasInitialized = true;

  function checkScratchPercentage() {
    if (isRevealed) return;
    try {
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      let clearPixels = 0;
      const totalSampled = Math.floor(data.length / 16);
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] === 0) clearPixels++;
      }
      const ratio = clearPixels / totalSampled;
      if (ratio > 0.40) {
        revealFullDate();
      }
    } catch(e) {}
  }

  function revealFullDate() {
    if (isRevealed) return;
    isRevealed = true;

    if (typeof gsap !== 'undefined') {
      gsap.to(canvas, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: () => {
          canvas.style.display = 'none';
        }
      });
      gsap.fromTo('.scratch-revealed-date',
        { scale: 0.88, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.75, ease: 'back.out(1.8)' }
      );
    } else {
      canvas.style.opacity = '0';
      setTimeout(() => canvas.style.display = 'none', 500);
    }

    triggerCelebrationConfetti();
  }

  function triggerCelebrationConfetti() {
    const card = document.getElementById('scratch-card');
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const container = document.createElement('div');
    container.className = 'celebration-container';
    document.body.appendChild(container);

    const colors = ['#B73527', '#D99A16', '#C85A3A', '#B88A32', '#ECCB85', '#E05343', '#FFC857'];
    const particleCount = 65;

    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement('div');
      const isStreamer = i % 4 === 0;
      const isPetal = i % 2 === 0;

      if (isStreamer) {
        p.className = 'celebration-particle streamer';
      } else if (isPetal) {
        p.className = 'celebration-particle petal';
      } else {
        p.className = 'celebration-particle confetti';
      }

      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = `${originX}px`;
      p.style.top = `${originY}px`;
      container.appendChild(p);

      const angle = Math.random() * Math.PI * 2;
      const velocity = 80 + Math.random() * 200;
      const targetX = Math.cos(angle) * velocity;
      const targetY = Math.sin(angle) * velocity * 0.75 - 60;
      const fallDistance = 200 + Math.random() * 320;
      const duration = 2.2 + Math.random() * 1.2;

      if (typeof gsap !== 'undefined') {
        gsap.timeline({ onComplete: () => p.remove() })
          .to(p, {
            x: targetX,
            y: targetY,
            rotation: Math.random() * 360,
            duration: duration * 0.35,
            ease: 'power2.out'
          })
          .to(p, {
            y: targetY + fallDistance,
            x: targetX + (Math.random() - 0.5) * 100,
            rotation: `+=${Math.random() * 360}`,
            opacity: 0,
            duration: duration * 0.65,
            ease: 'power1.in'
          });
      } else {
        setTimeout(() => p.remove(), 2500);
      }
    }

    setTimeout(() => container.remove(), 4000);
  }

  function scratch(e) {
    if (!isScratching || isRevealed) return;
    const box = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    if (clientX === undefined || clientY === undefined) return;

    const x = (clientX - box.left) * (width / box.width);
    const y = (clientY - box.top) * (height / box.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2, false);
    ctx.fill();

    checkScratchPercentage();
  }

  canvas.addEventListener('mousedown', () => isScratching = true);
  window.addEventListener('mouseup', () => isScratching = false);
  canvas.addEventListener('mousemove', scratch);

  canvas.addEventListener('touchstart', (e) => {
    isScratching = true;
    scratch(e);
  }, { passive: true });
  window.addEventListener('touchend', () => isScratching = false);
  canvas.addEventListener('touchmove', scratch, { passive: true });

  window.addEventListener('resize', () => {
    const newBox = stage ? stage.getBoundingClientRect() : null;
    if (newBox && newBox.width > 50 && Math.abs(newBox.width - width) > 10) {
      scratchCanvasInitialized = false;
      initScratchCard();
    }
  });
}

/* ==========================================================================
   7. REAL-TIME WEDDING COUNTDOWN (Friday, January 29, 2027, 7:00 PM IST)
   ========================================================================== */
function initCountdown() {
  const targetDate = new Date('2027-01-29T19:00:00+05:30').getTime();

  const daysEl = document.getElementById('countdown-days');
  const hoursEl = document.getElementById('countdown-hours');
  const minsEl = document.getElementById('countdown-minutes');
  const secsEl = document.getElementById('countdown-seconds');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function update() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   8. PHOTO GALLERY LIGHTBOX (SMOOTH ZOOM)
   ========================================================================== */
function initGalleryLightbox() {
  const cards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.gallery-img');
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Piyush & Sakshi Wedding Memory';
      if (lightboxCaption) {
        lightboxCaption.textContent = card.dataset.caption || img.alt || '';
      }

      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';

      if (typeof gsap !== 'undefined') {
        gsap.fromTo(lightboxImg, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' });
      }
    });
  });

  function close() {
    if (typeof gsap !== 'undefined') {
      gsap.to(lightboxImg, {
        scale: 0.88,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          lightbox.classList.remove('active');
          document.body.style.overflow = 'auto';
        }
      });
    } else {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
}

/* ==========================================================================
   9. BLESSINGS & SHAGUN TOGGLE
   ========================================================================== */
function initShagunToggle() {
  const btn = document.getElementById('shagun-toggle-btn');
  const wrapper = document.getElementById('shagun-qr-wrapper');

  if (!btn || !wrapper) return;

  btn.addEventListener('click', () => {
    const isHidden = wrapper.style.display === 'none' || !wrapper.style.display;
    if (isHidden) {
      wrapper.style.display = 'block';
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(wrapper, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      }
      btn.innerHTML = '<span>▲ HIDE DETAILS ▲</span>';
    } else {
      if (typeof gsap !== 'undefined') {
        gsap.to(wrapper, {
          opacity: 0,
          y: 10,
          duration: 0.35,
          ease: 'power2.in',
          onComplete: () => {
            wrapper.style.display = 'none';
          }
        });
      } else {
        wrapper.style.display = 'none';
      }
      btn.innerHTML = '<span>✦ BLESS THE COUPLE (SHAGUN) ✦</span>';
    }
  });
}

/* ==========================================================================
   10. RSVP & SHARING LOGIC (WITH WHATSAPP SYNC)
   ========================================================================== */
function initRsvpAndShare() {
  const form = document.getElementById('rsvp-form');
  const feedback = document.getElementById('rsvp-feedback');
  const waBtn = document.getElementById('rsvp-whatsapp-btn');
  const shareCopyBtn = document.getElementById('share-invite-btn');
  const shareGroomBtn = document.getElementById('share-groom-btn');
  const shareBrideBtn = document.getElementById('share-bride-btn');
  const shareCoupleBtn = document.getElementById('share-couple-btn');
  const shareFeedback = document.getElementById('share-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guest-name').value.trim();
      const count = document.getElementById('guest-count').value;
      const side = document.getElementById('guest-side')?.value || 'Guest';

      if (feedback) {
        feedback.innerHTML = `✨ Thank you, <strong>${name}</strong> (${side})! Your RSVP for ${count} guest(s) has been recorded with love.`;
        feedback.style.color = '#29482D';
      }

      form.reset();
    });
  }

  // RSVP Via WhatsApp Button
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const name = document.getElementById('guest-name')?.value.trim() || 'Guest';
      const side = document.getElementById('guest-side')?.value || 'Guest of Both';
      const count = document.getElementById('guest-count')?.value || '1';
      const msg = document.getElementById('guest-message')?.value.trim() || '';

      const text = encodeURIComponent(
        `Hello Piyush & Sakshi! 🌸\n` +
        `We are delighted to RSVP for your royal wedding!\n` +
        `• Name: ${name}\n` +
        `• Attending With: ${side}\n` +
        `• Attending Guests: ${count}\n` +
        (msg ? `• Message: "${msg}"\n` : '') +
        `Looking forward to celebrating with both families! ✨`
      );

      window.open(`https://wa.me/?text=${text}`, '_blank');
    });
  }

  // Copy Invitation Link
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        if (shareFeedback) {
          shareFeedback.textContent = '✓ Invitation link copied to clipboard!';
          setTimeout(() => shareFeedback.textContent = '', 3500);
        }
      }).catch(() => {
        if (shareFeedback) shareFeedback.textContent = 'Link: ' + window.location.href;
      });
    });
  }

  // 1. Share from Groom's Side (वर पक्ष / Joshi Family)
  if (shareGroomBtn) {
    shareGroomBtn.addEventListener('click', () => {
      const text = encodeURIComponent(
        `🌸 *|| श्री गणेशाय नमः ||* 🌸\n` +
        `*शुभ विवाह निमंत्रण — Piyush & Sakshi*\n\n` +
        `Dear Family & Friends,\n` +
        `With great joy, *The Joshi Family* warmly invites you to celebrate the royal wedding of our beloved:\n` +
        `🤵 *Piyush* with 👰 *Sakshi*\n\n` +
        `📅 Dates: January 26 – 29, 2027\n` +
        `📍 Venue: Maa Reva Nyas, Khargone (M.P.)\n\n` +
        `We look forward to celebrating all 9 auspicious ceremonies and seeking your blessings! ✨\n\n` +
        `Open our complete wedding invitation, itinerary & attire guide:\n` +
        `${window.location.href}`
      );
      window.open(`https://wa.me/?text=${text}`, '_blank');
    });
  }

  // 2. Share from Bride's Side (वधू पक्ष / The Tare Family)
  if (shareBrideBtn) {
    shareBrideBtn.addEventListener('click', () => {
      const text = encodeURIComponent(
        `🌸 *|| श्री गणेशाय नमः ||* 🌸\n` +
        `*शुभ विवाह निमंत्रण — Sakshi & Piyush*\n\n` +
        `Dear Family & Friends,\n` +
        `With boundless joy and warm hearts, *The Tare Family* cordially invites you to celebrate the auspicious wedding of our beloved daughter:\n` +
        `👰 *Sakshi* with 🤵 *Piyush*\n\n` +
        `📅 Dates: January 26 – 29, 2027\n` +
        `📍 Venue: Maa Reva Nyas, Khargone (M.P.)\n\n` +
        `Please join us to shower your love and blessings upon the couple! ✨\n\n` +
        `Open our complete wedding invitation, itinerary & attire guide:\n` +
        `${window.location.href}`
      );
      window.open(`https://wa.me/?text=${text}`, '_blank');
    });
  }

  // 3. Share as the Couple (Piyush & Sakshi)
  if (shareCoupleBtn) {
    shareCoupleBtn.addEventListener('click', () => {
      const text = encodeURIComponent(
        `🌸 *Piyush & Sakshi's Royal Wedding Invitation* 🌸\n` +
        `*Together with the Joshi & Tare Families*, we joyfully invite you to celebrate our holy union from January 26 to 29, 2027 at Maa Reva Nyas, Khargone!\n\n` +
        `We can't wait to celebrate every ritual with you. View our wedding card & itinerary:\n` +
        `${window.location.href}`
      );
      window.open(`https://wa.me/?text=${text}`, '_blank');
    });
  }
}

/* ==========================================================================
   11. BACKGROUND MUSIC PLAYER
   ========================================================================== */
function initAudioPlayer() {
  const audio = document.getElementById('wedding-audio');
  const toggleBtn = document.getElementById('music-toggle');

  if (!audio || !toggleBtn) return;

  // Seamless loop restart
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    audio.play().catch(err => console.log('Audio loop replay:', err));
  });

  toggleBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => {
        toggleBtn.classList.remove('paused');
        toggleBtn.classList.add('playing');
        toggleBtn.setAttribute('title', 'Pause Music');
      }).catch(err => console.log('Audio error:', err));
    } else {
      audio.pause();
      toggleBtn.classList.remove('playing');
      toggleBtn.classList.add('paused');
      toggleBtn.setAttribute('title', 'Play Music');
    }
  });
}

/* ==========================================================================
   12. AUSPICIOUS PUSHPA VRISHTI (ON-TAP / ON-CLICK PETAL BLOSSOMS)
   ========================================================================== */
function initPushpaVrishti() {
  const petalTypes = ['rose-red', 'rose-pink', 'marigold-orange', 'marigold-gold', 'jasmine-white'];
  let overlay = document.querySelector('.pushpa-vrishti-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'pushpa-vrishti-overlay';
    document.body.appendChild(overlay);
  }

  // Handle both click and touch interactions gracefully
  function triggerBurst(x, y) {
    const count = 7 + Math.floor(Math.random() * 4); // 7 to 10 petals
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      const type = petalTypes[Math.floor(Math.random() * petalTypes.length)];
      petal.className = `pushpa-petal ${type}`;

      const size = 11 + Math.random() * 11; // 11px to 22px
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.32}px`;
      petal.style.left = `${x}px`;
      petal.style.top = `${y}px`;

      // Angle of burst
      const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.6;
      const distance = 35 + Math.random() * 65;
      const burstX = Math.cos(angle) * distance;
      const burstY = Math.sin(angle) * distance - 22; // slight upward pop
      const driftX = (Math.random() - 0.5) * 45;
      const burstRot = -180 + Math.random() * 360;

      petal.style.setProperty('--burst-x', `${burstX}px`);
      petal.style.setProperty('--burst-y', `${burstY}px`);
      petal.style.setProperty('--drift-x', `${driftX}px`);
      petal.style.setProperty('--burst-rot', `${burstRot}deg`);

      const duration = 1.3 + Math.random() * 0.6;
      petal.style.animation = `pushpaBurstAnim ${duration}s cubic-bezier(0.2, 0.7, 0.3, 1) forwards`;

      overlay.appendChild(petal);

      setTimeout(() => {
        if (petal && petal.parentNode) {
          petal.parentNode.removeChild(petal);
        }
      }, duration * 1000 + 100);
    }
  }

  document.addEventListener('click', (e) => {
    // Avoid triggering on inputs, textareas, buttons, or scratch card
    if (e.target.closest('input, textarea, select, button, a, canvas, #scratch-card')) return;
    triggerBurst(e.clientX, e.clientY);
  });
}



