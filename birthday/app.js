// ===================================================
// BIRTHDAY WEBSITE - app.js
// ===================================================

// =============================================
// PARTICLES (Floating Hearts & Stars)
// =============================================
const pCanvas = document.getElementById('particles-canvas');
const pCtx = pCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const EMOJIS = ['💖','🌸','✨','💕','⭐','🦋','💗','🌺','💫'];

function createParticle() {
  return {
    x: Math.random() * pCanvas.width,
    y: pCanvas.height + 30,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    size: 12 + Math.random() * 18,
    speedY: 0.4 + Math.random() * 0.8,
    speedX: (Math.random() - 0.5) * 0.5,
    opacity: 0.15 + Math.random() * 0.3,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.02,
  };
}

function animateParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  if (particles.length < 18 && Math.random() < 0.06) particles.push(createParticle());
  particles = particles.filter(p => p.y > -50 && p.opacity > 0);
  particles.forEach(p => {
    p.y -= p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    pCtx.save();
    pCtx.globalAlpha = p.opacity;
    pCtx.translate(p.x, p.y);
    pCtx.rotate(p.rotation);
    pCtx.font = `${p.size}px serif`;
    pCtx.textAlign = 'center';
    pCtx.textBaseline = 'middle';
    pCtx.fillText(p.emoji, 0, 0);
    pCtx.restore();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// =============================================
// CONFETTI
// =============================================
const cCanvas = document.getElementById('confetti-canvas');
const cCtx = cCanvas.getContext('2d');
cCanvas.width = window.innerWidth;
cCanvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  cCanvas.width = window.innerWidth;
  cCanvas.height = window.innerHeight;
});

let confettiPieces = [];
let confettiActive = false;

const CONFETTI_EMOJIS = ['💖','💕','🌸','⭐','✨','🎉','💗','🌺','🎊','💝'];
const CONFETTI_COLORS = ['#FFB6C1','#FFD6E0','#FFDAB9','#FFD700','#E8D5F5','#D4F1E0','#FF85A1'];

function launchConfetti() {
  confettiPieces = [];
  confettiActive = true;
  for (let i = 0; i < 90; i++) {
    confettiPieces.push({
      x: Math.random() * cCanvas.width,
      y: -20 - Math.random() * 200,
      emoji: Math.random() > 0.4 ? CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)] : null,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: 10 + Math.random() * 16,
      speedX: (Math.random() - 0.5) * 4,
      speedY: 2 + Math.random() * 4,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.15,
      opacity: 1,
      type: ['rect','circle'][Math.floor(Math.random()*2)]
    });
  }
  animateConfetti();
}

function animateConfetti() {
  if (!confettiActive) return;
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  let alive = false;
  confettiPieces.forEach(p => {
    if (p.opacity <= 0) return;
    alive = true;
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    if (p.y > cCanvas.height * 0.7) p.opacity -= 0.02;
    cCtx.save();
    cCtx.globalAlpha = Math.max(0, p.opacity);
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rotation);
    if (p.emoji) {
      cCtx.font = `${p.size}px serif`;
      cCtx.textAlign = 'center';
      cCtx.textBaseline = 'middle';
      cCtx.fillText(p.emoji, 0, 0);
    } else {
      cCtx.fillStyle = p.color;
      if (p.type === 'rect') {
        cCtx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      } else {
        cCtx.beginPath();
        cCtx.arc(0, 0, p.size/2, 0, Math.PI * 2);
        cCtx.fill();
      }
    }
    cCtx.restore();
  });
  if (alive) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiActive = false;
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  }
}

// =============================================
// HERO / ENVELOPE
// =============================================
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const wrap = document.getElementById('envelope-wrap');
  wrap.classList.add('opened');

  setTimeout(() => launchConfetti(), 400);

  setTimeout(() => {
    const hero = document.getElementById('hero');
    hero.style.opacity = '0';
    hero.style.transition = 'opacity 0.8s ease';
  }, 1200);

  setTimeout(() => {
    document.getElementById('hero').style.display = 'none';
    const main = document.getElementById('main-content');
    main.style.display = 'block';
    setTimeout(() => {
      main.classList.add('visible');
      setupScrollAnimations();
      setupGallery();
    }, 50);
  }, 2000);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !envelopeOpened) openEnvelope();
});

// =============================================
// MUSIC PLAYER
// =============================================
let isPlaying = false;
const audio = document.getElementById('bg-music');
const vinyl = document.getElementById('vinyl');
const playBtn = document.getElementById('play-btn');

function toggleMusic() {
  if (isPlaying) {
    audio.pause();
    vinyl.classList.remove('spinning');
    playBtn.textContent = '▶';
  } else {
    audio.play().catch(() => {});
    vinyl.classList.add('spinning');
    playBtn.textContent = '⏸';
  }
  isPlaying = !isPlaying;
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function setupScrollAnimations() {
  const els = document.querySelectorAll('.fade-in-up');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('animated'), i * 100);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

// =============================================
// REASONS GENERATOR
// =============================================
const reasons = [
  { emoji: '😊', text: 'Gara-gara senyum kamu manis banget, aku susah berhenti liatin kamu terus~' },
  { emoji: '😤', text: 'Cara kamu ngambek itu lucu banget! Malah bikin aku makin sayang 10x lipat 🥺' },
  { emoji: '🤗', text: 'Kamu selalu ada buat aku di saat senang maupun susah. Itu berarti segalanya~' },
  { emoji: '😂', text: 'Kamu bisa bikin aku ketawa bahkan di hari paling melelahkan sekalipun 💕' },
  { emoji: '🌙', text: 'Suara kamu itu kayak lullaby — bisa bikin hati aku tenang seketika 🎵' },
  { emoji: '✨', text: 'Kamu punya cara sendiri untuk bikin hal-hal biasa jadi istimewa banget!' },
  { emoji: '💪', text: 'Semangat kamu dalam menjalani hidup selalu menginspirasi aku setiap hari' },
  { emoji: '🥰', text: 'Kamu itu persis seperti kopi hangat di pagi hari — bikin hari aku jadi sempurna~' },
];

let reasonIndex = 0;
let clickCount = 0;

function showReason() {
  const card = document.getElementById('reason-card');
  const emoji = document.getElementById('reason-emoji');
  const num = document.getElementById('reason-num');
  const text = document.getElementById('reason-text');
  const counter = document.getElementById('reasons-counter');
  const countSpan = document.getElementById('click-count');

  const reason = reasons[reasonIndex % reasons.length];
  emoji.textContent = reason.emoji;
  num.textContent = `Alasan #${reasonIndex + 1}`;
  text.textContent = reason.text;

  card.classList.remove('show');
  void card.offsetWidth;
  card.classList.add('show');

  reasonIndex++;
  clickCount++;
  countSpan.textContent = clickCount;
  counter.style.display = 'block';

  if (clickCount % 4 === 0) launchConfetti();
}

// =============================================
// QUIZ — FLEEING BUTTON
// =============================================
let fleeCount = 0;

function fleeButton(e) {
  const btn = document.getElementById('btn-no');
  const container = document.getElementById('quiz-buttons');
  const rect = container.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();

  const maxX = rect.width - btnRect.width;
  const maxY = rect.height - 20;

  let newX, newY, tries = 0;
  do {
    newX = Math.random() * maxX;
    newY = Math.random() * maxY - 10;
    tries++;
  } while (tries < 20 && Math.abs(newX - parseFloat(btn.style.left || 0)) < 30);

  btn.style.position = 'absolute';
  btn.style.left = Math.max(0, Math.min(newX, maxX)) + 'px';
  btn.style.top = Math.max(0, Math.min(newY, maxY)) + 'px';
  fleeCount++;

  if (fleeCount >= 5) btn.title = 'Kabur terus nih! 😂';
}

function quizYes() {
  document.getElementById('quiz-result').classList.add('show');
  document.getElementById('btn-yes').style.transform = 'scale(1.2)';
  document.getElementById('btn-yes').textContent = 'I KNOW!! 🥺💖';
  launchConfetti();
}

// =============================================
// GALLERY SLIDER
// =============================================
let galleryPos = 0;
let galleryTotal = 0;

function setupGallery() {
  const track = document.getElementById('gallery-track');
  const dots = document.getElementById('gallery-dots');
  galleryTotal = track.children.length;
  dots.innerHTML = '';

  for (let i = 0; i < galleryTotal; i++) {
    const dot = document.createElement('div');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  }

  const slider = document.querySelector('.gallery-slider');
  let startX = 0;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? galleryNext() : galleryPrev();
  });

  updateGallery();
}

function updateGallery() {
  const track = document.getElementById('gallery-track');
  if (!track.children[0]) return;
  const itemWidth = track.children[0].offsetWidth + 24;
  track.style.transform = `translateX(${-galleryPos * itemWidth}px)`;
  document.querySelectorAll('.gallery-dot').forEach((d, i) => d.classList.toggle('active', i === galleryPos));
}

function galleryNext() {
  galleryPos = (galleryPos + 1) % galleryTotal;
  updateGallery();
}

function galleryPrev() {
  galleryPos = (galleryPos - 1 + galleryTotal) % galleryTotal;
  updateGallery();
}

function goToSlide(i) {
  galleryPos = i;
  updateGallery();
}

// =============================================
// LOVE COUPONS
// =============================================
function claimCoupon(couponId, btn) {
  const coupon = document.getElementById(couponId);
  if (coupon.classList.contains('claimed')) return;
  coupon.classList.add('claimed');
  btn.textContent = '✅ Sudah Diklaim!';
  btn.classList.add('claimed');
  btn.disabled = true;
  launchConfetti();
}
