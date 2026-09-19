/* ==========================================================================
   CELEBRATION EFFECTS: PETALS & CONFETTI
   ========================================================================== */

(function () {
  const container = document.getElementById('petals-container');
  if (!container) return;

  // Subtle continuous gentle rose petal fall
  function createGentlePetal() {
    if (document.hidden) return;
    const petal = document.createElement('div');
    petal.className = 'petal';
    
    // Randomize
    const isGold = Math.random() < 0.25;
    if (isGold) petal.classList.add('gold-confetti');

    const size = Math.random() * 14 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.3}px`;
    petal.style.left = `${Math.random() * 100}vw`;
    
    const duration = Math.random() * 6 + 7;
    petal.style.animationDuration = `${duration}s`;
    petal.style.opacity = (Math.random() * 0.4 + 0.4).toFixed(2);

    container.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }

  // Create ambient gentle petals periodically
  setInterval(createGentlePetal, 1400);

  // Big Burst Celebration Function (e.g., on door opening or RSVP submit)
  window.burstCelebration = function (count = 60) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        if (Math.random() < 0.4) petal.classList.add('gold-confetti');

        const size = Math.random() * 16 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size * 1.4}px`;
        petal.style.left = `${Math.random() * 100}vw`;

        const duration = Math.random() * 4 + 4;
        petal.style.animationDuration = `${duration}s`;
        container.appendChild(petal);

        setTimeout(() => petal.remove(), duration * 1000);
      }, i * 35);
    }
  };
})();
