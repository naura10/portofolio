/* ==========================================================================
   SPACE PORTFOLIO - MAIN APP LOGIC & INTERACTIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initProceduralBlackhole();
  initWorkFilters();
  initScrollObserver();
  initBiDirectionalScrollReveal();
  initMobileMenu();
});

/* Preloader Progress Bar */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');

  if (!preloader || !progressBar) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 400);
    }
    progressBar.style.width = `${progress}%`;
    if (progressText) progressText.innerText = `${progress}%`;
  }, 100);
}

/* Mobile Menu Toggle */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-pill-wrapper');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

/* Bi-directional Scroll Reveal */
function initBiDirectionalScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      } else {
        entry.target.classList.remove('revealed');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* Pure JS Procedural Relativistic Black Hole Engine (Top Arc Centered) */
function initProceduralBlackhole() {
  const canvas = document.getElementById('blackhole-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Starfield (Ultra Crisp & Bright Cosmic Stars)
  const stars = [];
  const starCount = width > 768 ? 400 : 200;
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      alpha: Math.random() * 0.7 + 0.3,
      twinkle: Math.random() * 0.02 + 0.008,
      color: Math.random() > 0.4 ? '#ffffff' : (Math.random() > 0.5 ? '#38bdf8' : '#e0aaff')
    });
  }

  // Accretion Disk Spiral Particles (Violet, Magenta & Cyan Palette)
  const particleCount = width > 768 ? 450 : 220;
  const particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      r: Math.random() * (width > 768 ? 450 : 260) + 60,
      theta: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.7 + 0.2,
      pullSpeed: Math.random() * 0.2 + 0.05,
      size: Math.random() * 2.5 + 0.5,
      hue: Math.random() > 0.3 ? (Math.random() * 40 + 270) : 190
    });
  }

  let rotationAngle = 0;

  function render() {
    ctx.fillStyle = '#030014';
    ctx.fillRect(0, 0, width, height);

    // Position blackhole at top-center of the screen
    const cx = width / 2;
    const cy = 0;
    const eventHorizonRadius = width > 768 ? 120 : 80;

    // 1. Draw Crisp Bright Starfield
    stars.forEach(s => {
      s.alpha += s.twinkle;
      if (s.alpha > 0.95 || s.alpha < 0.25) s.twinkle = -s.twinkle;

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 2. Giant Top Purple Halo Radiating Downwards
    const outerHalo = ctx.createRadialGradient(cx, cy, eventHorizonRadius * 0.5, cx, cy, eventHorizonRadius * 4.5);
    outerHalo.addColorStop(0, 'rgba(168, 85, 247, 0.65)');
    outerHalo.addColorStop(0.3, 'rgba(112, 66, 248, 0.4)');
    outerHalo.addColorStop(0.65, 'rgba(6, 182, 212, 0.2)');
    outerHalo.addColorStop(1, 'transparent');

    ctx.fillStyle = outerHalo;
    ctx.beginPath();
    ctx.arc(cx, cy, eventHorizonRadius * 4.5, 0, Math.PI * 2);
    ctx.fill();

    // 3. Glowing Photosphere Arc Ring (Top Center)
    ctx.save();
    ctx.lineWidth = 18;
    ctx.strokeStyle = 'rgba(217, 70, 239, 0.85)';
    ctx.shadowColor = '#d946ef';
    ctx.shadowBlur = 45;
    ctx.beginPath();
    ctx.ellipse(cx, cy, eventHorizonRadius * 2.2, eventHorizonRadius * 0.9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Secondary Cyan Ring
    ctx.save();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffffff';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 25;
    ctx.beginPath();
    ctx.ellipse(cx, cy, eventHorizonRadius * 2.0, eventHorizonRadius * 0.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4. Spiral Accretion Disk Swirl
    rotationAngle += 0.005;
    particles.forEach(p => {
      p.theta += (p.speed / (p.r * 0.15)) * 0.05;
      p.r -= p.pullSpeed;

      if (p.r < eventHorizonRadius * 0.8) {
        p.r = Math.random() * (width > 768 ? 450 : 260) + 100;
        p.theta = Math.random() * Math.PI * 2;
      }

      const px = cx + Math.cos(p.theta + rotationAngle) * (p.r * 1.4);
      const py = cy + Math.sin(p.theta + rotationAngle) * (p.r * 0.5);

      const alpha = Math.min(1, (p.r - eventHorizonRadius * 0.8) / 150);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${alpha})`;
      ctx.shadowColor = `hsl(${p.hue}, 100%, 50%)`;
      ctx.shadowBlur = p.size * 4;
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 5. Black Hole Event Horizon Void (Top Edge Arc)
    ctx.save();
    ctx.fillStyle = '#030014';
    ctx.shadowColor = '#000000';
    ctx.shadowBlur = 30;
    ctx.beginPath();
    ctx.ellipse(cx, cy, eventHorizonRadius * 1.5, eventHorizonRadius * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(render);
  }

  render();
}

/* Filter Projects by Tag */
function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* Active Nav Highlighting on Scroll */
function initScrollObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 250;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* Contact Form Submission Handler */
function handleContactSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('contact-name');
  const statusMsg = document.getElementById('form-status-msg');
  const name = nameInput ? nameInput.value : 'Teman';
  
  if (statusMsg) {
    statusMsg.style.display = 'block';
    statusMsg.innerText = `✨ Terima kasih ${name}! Pesan Anda telah berhasil terkirim.`;
    document.getElementById('contact-form').reset();
    setTimeout(() => {
      statusMsg.style.display = 'none';
    }, 5000);
  }
}

