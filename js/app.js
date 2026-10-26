/* ==========================================================================
   APP.JS - NATURAL MOBILE WEDDING INVITATION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initVideoExperience();
  initAudioControls();
  initCalendar();
  initRsvpForm();
  initBlessingsList();
});

/* ==========================================================================
   1. MOBILE VIDEO INVITATION CONTROLS (TAP TO OPEN FLOW)
   ========================================================================== */
function initVideoExperience() {
  const video = document.getElementById('main-wedding-video');
  const overlay = document.getElementById('video-start-overlay');
  const playToggleBtn = document.getElementById('mini-play-toggle');
  const progressBar = document.getElementById('video-progress-bar');
  const scrollHint = document.getElementById('scroll-down-btn');
  const weddingCardSection = document.getElementById('invitation-card-section');
  const audio = document.getElementById('wedding-audio');
  const musicBtn = document.getElementById('floating-music-btn');

  if (!video || !overlay) return;

  // Make sure video is paused on first frame
  video.pause();
  video.currentTime = 0;

  // Function: Start invitation video and music on tap
  function startInvitation() {
    overlay.classList.add('playing');
    
    // Play video
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => console.log('Video play interrupted:', err));
    }

    // Play wedding Shehnai music
    if (audio) {
      audio.currentTime = 0;
      audio.play().then(() => {
        if (musicBtn) {
          musicBtn.classList.add('playing');
          musicBtn.innerHTML = '🔊';
        }
      }).catch(err => {
        console.log('Audio autoplay prevented:', err);
      });
    }

    // Soft celebration burst if available
    if (window.burstCelebration) {
      window.burstCelebration(35);
    }
  }

  // Tap overlay to play
  overlay.addEventListener('click', startInvitation);

  // Mini Play/Pause button inside the active bar
  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (video.paused) {
        video.play();
        playToggleBtn.innerHTML = '❚❚';
        if (audio && audio.paused) audio.play();
      } else {
        video.pause();
        playToggleBtn.innerHTML = '▶';
      }
    });
  }

  // Update progress bar
  video.addEventListener('timeupdate', () => {
    if (video.duration && progressBar) {
      const pct = (video.currentTime / video.duration) * 100;
      progressBar.style.width = `${pct}%`;
    }
  });

  // When video completes (13s)
  video.addEventListener('ended', () => {
    if (playToggleBtn) playToggleBtn.innerHTML = '▶';
    // Gently scroll down to reveal the wedding details
    if (weddingCardSection && window.scrollY < 100) {
      weddingCardSection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Click scroll down hint
  if (scrollHint && weddingCardSection) {
    scrollHint.addEventListener('click', () => {
      weddingCardSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   2. TRADITIONAL AMBIENT AUDIO CONTROLS
   ========================================================================== */
function initAudioControls() {
  const audio = document.getElementById('wedding-audio');
  const musicBtn = document.getElementById('floating-music-btn');

  if (!audio || !musicBtn) return;

  musicBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      musicBtn.classList.add('playing');
      musicBtn.innerHTML = '🔊';
      musicBtn.setAttribute('title', 'Mute Music');
    } else {
      audio.pause();
      musicBtn.classList.remove('playing');
      musicBtn.innerHTML = '🎵';
      musicBtn.setAttribute('title', 'Play Shehnai Music');
    }
  });
}

/* ==========================================================================
   3. CALENDAR SAVE-THE-DATE
   ========================================================================== */
function initCalendar() {
  const gcalBtn = document.getElementById('gcal-add-btn');
  if (!gcalBtn) return;

  const title = encodeURIComponent("Wedding of Piyush & Sakshi");
  const details = encodeURIComponent("We invite you to join our traditional wedding celebration (Vivah Sanskar) at Maa Reva Nyas, Khargone, Madhya Pradesh.");
  const location = encodeURIComponent("Maa Reva Nyas, Sanawad Road, Khargone, Madhya Pradesh, India");
  // Friday, January 29, 2027 7:00 PM IST (UTC 13:30)
  const dates = "20270129T133000Z/20270129T183000Z";

  gcalBtn.addEventListener('click', () => {
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(url, '_blank');
  });
}

/* ==========================================================================
   4. CLEAN & NATURAL RSVP FORM
   ========================================================================== */
function initRsvpForm() {
  const form = document.getElementById('natural-rsvp-form');
  const successBox = document.getElementById('natural-rsvp-success');

  if (!form || !successBox) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="guest_name"]').value.trim();
    const attendance = form.querySelector('[name="attendance"]:checked')?.value || 'Joyfully Attending';
    const guestCount = form.querySelector('[name="guest_count"]').value;
    const diet = form.querySelector('[name="diet_preference"]').value;
    const message = form.querySelector('[name="guest_wishes"]').value.trim();

    // Store in localStorage
    const saved = JSON.parse(localStorage.getItem('piyush_sakshi_rsvps') || '[]');
    saved.push({
      id: Date.now(),
      name,
      attendance,
      guestCount,
      diet,
      message,
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem('piyush_sakshi_rsvps', JSON.stringify(saved));

    // If a blessing was written, add to the blessings list
    if (message) {
      appendBlessing(name, 'Warm Well-Wisher', message);
    }

    // Celebration burst
    if (window.burstCelebration) {
      window.burstCelebration(45);
    }

    // Swap view
    form.style.display = 'none';
    successBox.style.display = 'block';

    const nameSpan = document.getElementById('saved-guest-name');
    if (nameSpan) nameSpan.textContent = name;
  });

  const resetBtn = document.getElementById('reset-rsvp-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'flex';
      successBox.style.display = 'none';
    });
  }
}

/* ==========================================================================
   5. NATURAL BLESSINGS WALL
   ========================================================================== */
const INITIAL_BLESSINGS = [
  {
    name: "Elder Family Members",
    relation: "Joshi Family Elders",
    text: "May Lord Ganesha bestow His choicest blessings on Piyush and Sakshi as they unite in holy matrimony. Wishing you both a lifetime of prosperity, health, and laughter."
  },
  {
    name: "Sunil & Neeta Joshi",
    relation: "Uncle & Aunt",
    text: "So thrilled for our dear Piyush and wonderful Sakshi! We are eagerly looking forward to celebrating the Vivah with the entire Joshi family."
  },
  {
    name: "Akash & Tanya",
    relation: "Cousins",
    text: "The most beautiful couple! Counting down the days for the Sangeet dance, Haldi, and grand Baraat. Lots of love always!"
  }
];

function initBlessingsList() {
  const container = document.getElementById('blessings-list');
  if (!container) return;

  const stored = JSON.parse(localStorage.getItem('wedding_blessings_list') || 'null');
  const list = stored || INITIAL_BLESSINGS;

  container.innerHTML = '';
  list.forEach(item => {
    renderBlessingCard(item, container);
  });
}

function appendBlessing(name, relation, text) {
  const container = document.getElementById('blessings-list');
  if (!container) return;

  const item = { name, relation, text };
  const stored = JSON.parse(localStorage.getItem('wedding_blessings_list') || '[]');
  stored.unshift(item);
  localStorage.setItem('wedding_blessings_list', JSON.stringify(stored));

  const card = createBlessingElement(item);
  container.insertBefore(card, container.firstChild);
}

function renderBlessingCard(item, container) {
  const card = createBlessingElement(item);
  container.appendChild(card);
}

function createBlessingElement(item) {
  const el = document.createElement('div');
  el.className = 'single-blessing-card';
  el.innerHTML = `
    <div class="single-blessing-text">“${escapeText(item.text)}”</div>
    <div class="single-blessing-author">
      <span class="blessing-name">${escapeText(item.name)}</span>
      <span class="blessing-relation-tag">${escapeText(item.relation)}</span>
    </div>
  `;
  return el;
}

function escapeText(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[m]));
}
