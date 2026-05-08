/* ==========================================
   BIRTHDAY PROJECT — script.js
   Screen 0 (Heart) → Countdown → Greeting → Gallery → Letter → Photo Stream
   ========================================== */

const CONFIG = {
  name: 'Em',
  targetDate: new Date(Date.now() + 5000), // 5 giây sau khi bấm tim
  photos: [
    './img/p1.png',
    './img/p2.png',
    './img/p3.png',
    './img/p4.png',
    './img/p5.png',
    './img/p6.png',
    './img/p7.png',
    './img/p8.png',
    './img/p9.png',
    './img/p10.png',
    './img/p11.png',
    './img/p12.png',
    './img/p13.png',
    './img/p14.png',
    './img/p15.png',
    './img/p16.png',
    './img/p17.png',
     './img/p18.png'
  ],
letterLines: [
  'Ê Tuyết,',
  '',
  'Chúc mừng sinh nhật nha 🎂',
  '',
  'Lại thêm một tuổi mới rồi,',
  'mong mày vẫn luôn giữ được sự vui vẻ,',
  'dễ thương và tích cực như bây giờ.',
  '',
  'Mày là một đứa rất tốt bụng,',
  'biết quan tâm người khác,',
  'và cũng xứng đáng được yêu thương thật nhiều.',
  '',
  'Tuổi mới chúc Tuyết',
  'bớt lo nghĩ hơn một chút,',
  'cười nhiều hơn một chút,',
  'gặp nhiều điều may mắn hơn thật nhiều.',
  '',
  'Đặc biệt là kiếm được nhiều tiền hơn,',
  'muốn gì mua nấy, thích gì làm nấy :))',
  '',
  'Cứ sống thật thoải mái,',
  'đừng tự tạo áp lực cho bản thân quá nha.',
  '',
  'Chúc mày có một tuổi mới',
  'thật xinh đẹp, thật vui vẻ',
  'và thật đáng nhớ.',
  '',
  'Happy Birthday Tuyết !!',
],
  heartCount:     35,
  sparkleCount:   18,
  streamDuration: 120000,
};

/* ===================================================
   PLACEHOLDER DATA
   =================================================== */
const PLACEHOLDER_GRADIENTS = [
  ['#ffb3cc','#ff6fa8'], ['#ffd6e8','#ffb3cc'], ['#ff8fc0','#e6005c'],
  ['#ffe0ec','#ff6fa8'], ['#ffb3cc','#e6005c'], ['#ffc2d4','#ff6fa8'],
  ['#ff6fa8','#c2004c'], ['#ffd6e8','#ff8fc0'], ['#ffe0ec','#ffb3cc'],
  ['#ff8fc0','#ffd6e8'], ['#ffb3cc','#ff8fc0'], ['#ffc2d4','#e6005c'],
  ['#ffcce0','#ff3d85'], ['#ffe6f0','#ff6fa8'], ['#ff9ec4','#d4004a'],
  ['#ffd0e5','#ff85b3'], ['#ffb8d4','#ff4d90'], ['#ffeaf3','#ff6fa8'],
];
const PLACEHOLDER_EMOJIS = ['🌸','💖','🌺','💕','🌹','💗','🌷','🥰','💓','🌸','💝','🌺','✨','🎀','🫶','💞','🌟','💘'];

/* ===================================================
   DOM
   =================================================== */
const screens = {
  heart:     document.getElementById('screen-heart'),
  countdown: document.getElementById('screen-countdown'),
  greeting:  document.getElementById('screen-greeting'),
  gallery:   document.getElementById('screen-gallery'),
  letter:    document.getElementById('screen-letter'),
  stream:    document.getElementById('screen-stream'),
};

const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

/* ===================================================
   NHẠC
   =================================================== */
const music    = document.getElementById('bg-music');
const btnMusic = document.getElementById('btn-music');
let   musicPlaying = false;

function playMusic() {
  music.volume = 0;
  music.play().then(() => {
    musicPlaying = true;
    let vol = 0;
    const fade = setInterval(() => {
      vol = Math.min(vol + 0.05, 1);
      music.volume = vol;
      if (vol >= 1) clearInterval(fade);
    }, 100);
    btnMusic.textContent = '🎵';
    btnMusic.classList.add('playing');
  }).catch(() => {
    btnMusic.textContent = '🔇';
  });
}

btnMusic.addEventListener('click', () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    btnMusic.textContent = '🔇';
    btnMusic.classList.remove('playing');
  } else {
    playMusic();
  }
});

/* ===================================================
   HEARTS BACKGROUND
   =================================================== */
function createHearts() {
  const container = document.getElementById('hearts-container');
  for (let i = 0; i < CONFIG.heartCount; i++) {
    const heart  = document.createElement('div');
    heart.className = 'heart';
    const size   = Math.random() * 24 + 14;
    const colors = ['#ff6fa8','#ffb3cc','#ff8fc0','#e6005c','#ffc2d4','#ff3d85'];
    const color  = colors[Math.floor(Math.random() * colors.length)];
    heart.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
               2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
               C13.09 3.81 14.76 3 16.5 3
               19.58 3 22 5.42 22 8.5
               c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    heart.style.left              = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${Math.random() * 8 + 6}s`;
    heart.style.animationDelay    = `-${Math.random() * 12}s`;
    container.appendChild(heart);
  }
}

/* ===================================================
   SPARKLES
   =================================================== */
function createSparkles() {
  const container = document.getElementById('sparkles-container');
  for (let i = 0; i < CONFIG.sparkleCount; i++) {
    const s     = document.createElement('div');
    s.className = 'sparkle';
    const size  = Math.random() * 8 + 4;
    s.style.width  = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left   = `${Math.random() * 100}%`;
    s.style.top    = `${Math.random() * 100}%`;
    const colors   = ['#ff6fa8','#ffb3cc','#ffffff','#ff3d85','#ffd6e8'];
    s.style.background = colors[Math.floor(Math.random() * colors.length)];
    s.style.boxShadow  = `0 0 ${size * 2}px ${s.style.background}`;
    s.style.animationDuration = `${Math.random() * 3 + 1.5}s`;
    s.style.animationDelay    = `${Math.random() * 5}s`;
    container.appendChild(s);
  }
}

/* ===================================================
   SCREEN TRANSITION
   =================================================== */
function showScreen(name) {
  Object.values(screens).forEach(sc => sc.classList.remove('active'));
  setTimeout(() => screens[name].classList.add('active'), 150);
}

/* ===================================================
   SCREEN 0 — HEART INTRO
   Bấm vào trái tim → phát nhạc + đếm ngược
   =================================================== */
function initHeartScreen() {
  const bigHeart = document.getElementById('big-heart');

  bigHeart.addEventListener('click', onHeartClick);

  // Mobile tap
  bigHeart.addEventListener('touchend', (e) => {
    e.preventDefault();
    onHeartClick();
  }, { passive: false });
}

function onHeartClick() {
  const bigHeart = document.getElementById('big-heart');

  // Prevent double-click
  bigHeart.style.pointerEvents = 'none';

  // Burst particles
  spawnBurstParticles(bigHeart);

  // Scale pop then fade screen
  bigHeart.style.animation = 'none';
  bigHeart.style.transform = 'scale(1.25)';
  bigHeart.style.transition = 'transform 0.2s ease, opacity 0.5s ease 0.3s';

  setTimeout(() => {
    bigHeart.style.transform = 'scale(0)';
    bigHeart.style.opacity   = '0';
  }, 200);

  // Phát nhạc ngay lập tức
  playMusic();

  // Reset countdown timer từ lúc bấm
  CONFIG.targetDate = new Date(Date.now() + 5000);

  // Chuyển sang countdown sau 0.6 giây
  setTimeout(() => {
    showScreen('countdown');
    startCountdown();
  }, 600);
}

function spawnBurstParticles(heartEl) {
  const colors = ['#ff6fa8','#ffb3cc','#ff3d85','#e6005c','#fff','#ffd6e8'];
  const burst  = document.createElement('div');
  burst.className = 'heart-burst';
  heartEl.appendChild(burst);

  for (let i = 0; i < 14; i++) {
    const p     = document.createElement('div');
    p.className = 'burst-particle';
    const angle = (i / 14) * 360;
    const dist  = Math.random() * 80 + 40;
    const rad   = angle * Math.PI / 180;
    const bx    = Math.cos(rad) * dist + 'px';
    const by    = Math.sin(rad) * dist + 'px';
    p.style.setProperty('--bx', bx);
    p.style.setProperty('--by', by);
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width  = `${Math.random() * 8 + 5}px`;
    p.style.height = p.style.width;
    burst.appendChild(p);
  }

  setTimeout(() => burst.remove(), 700);
}

/* ===================================================
   COUNTDOWN
   =================================================== */
function startCountdown() {
  function pad(n) { return String(n).padStart(2,'0'); }
  function tick() {
    const diff = CONFIG.targetDate - new Date();
    if (diff <= 0) {
      hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = '00';
      onCountdownEnd(); return;
    }
    const t = Math.floor(diff / 1000);
    hoursEl.textContent   = pad(Math.floor(t / 3600));
    minutesEl.textContent = pad(Math.floor((t % 3600) / 60));
    secondsEl.textContent = pad(t % 60);
    setTimeout(tick, 1000);
  }
  tick();
}

function onCountdownEnd() {
  showScreen('greeting');
  setTimeout(showGallery, 3500);
}

/* ===================================================
   GALLERY
   =================================================== */
function showGallery() {
  showScreen('gallery');
  const collage = document.getElementById('gallery-collage');

  const count = CONFIG.photos.length;

  for (let i = 0; i < count; i++) {
    const item = document.createElement('div');
    item.className = 'photo-item';

    const top  = Math.random() * 80;
    const left = Math.random() * 80;
    const rot  = Math.random() * 20 - 10;
    const w    = Math.random() * 60 + 120;
    const h    = w * 1.3;

    item.style.top    = `${top}%`;
    item.style.left   = `${left}%`;
    item.style.width  = `${w}px`;
    item.style.height = `${h}px`;
    item.style.setProperty('--rot', `${rot}deg`);

    const img = document.createElement('img');
    img.src = CONFIG.photos[i];
    item.appendChild(img);
    collage.appendChild(item);

    setTimeout(() => {
      item.style.animation  = `slideIn 0.6s ease forwards`;
      item.style.transform  = `rotate(${rot}deg)`;
      item.style.opacity    = 1;
    }, i * 120);
  }

  setTimeout(showLetter, 4000);
}

/* ===================================================
   LETTER
   =================================================== */
function showLetter() {
  showScreen('letter');

  const letterBody = document.getElementById('letter-body');
  letterBody.innerHTML = '';
  letterBody.scrollTop = 0;

  const lineEls = CONFIG.letterLines.map((text) => {
    const span = document.createElement('span');
    span.className = 'letter-line';
    if (text === '') { span.innerHTML = '&nbsp;'; span.style.lineHeight = '0.6'; }
    else { span.textContent = text; }
    letterBody.appendChild(span);
    return span;
  });

  lineEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 400 + i * 320);
  });

  const lastDelay = 400 + CONFIG.letterLines.length * 320;
  setTimeout(() => {
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    letterBody.appendChild(cursor);
    setTimeout(() => cursor.remove(), 4000);
  }, lastDelay);

  const btn    = document.getElementById('btn-close-letter');
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', startPhotoStream);
}

/* ===================================================
   PHOTO STREAM
   =================================================== */
function startPhotoStream() {
  showScreen('stream');

  const container  = document.getElementById('stream-container');
  container.innerHTML = '';

  const hasPhotos  = CONFIG.photos.length > 0;
  const ROW_COUNT     = 5;
  const PHOTOS_PER_ROW = 10;
  const rowHeights = [175, 140, 160, 145, 170];
  const rowSpeeds = [60, 50, 55, 52, 58];

  const rowEls    = [];
  const rowWidths = [];

  for (let r = 0; r < ROW_COUNT; r++) {
    const row = document.createElement('div');
    row.className = 'stream-row';
    row.style.height = `${rowHeights[r]}px`;

    const wVariants = [150, 120, 170, 110, 160, 130, 180, 115, 155, 135];
    let totalW = 0;
    const photoEls = [];

    for (let p = 0; p < PHOTOS_PER_ROW; p++) {
      const globalIdx = (r * PHOTOS_PER_ROW + p) % PLACEHOLDER_GRADIENTS.length;
      const w = wVariants[p % wVariants.length];
      const h = rowHeights[r];

      const item = document.createElement('div');
      item.className = 'stream-photo';
      item.style.width  = `${w}px`;
      item.style.height = `${h}px`;

      if (hasPhotos) {
        const img = document.createElement('img');
        img.src   = CONFIG.photos[(r * PHOTOS_PER_ROW + p) % CONFIG.photos.length];
        img.alt   = '';
        item.appendChild(img);
      } else {
        const grad  = PLACEHOLDER_GRADIENTS[globalIdx];
        const emoji = PLACEHOLDER_EMOJIS[globalIdx % PLACEHOLDER_EMOJIS.length];
        const ph    = document.createElement('div');
        ph.className = 'stream-placeholder';
        ph.style.background = `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`;
        ph.style.width  = '100%';
        ph.style.height = '100%';
        ph.textContent  = emoji;
        item.appendChild(ph);
      }

      row.appendChild(item);
      photoEls.push({ el: item, w });
      totalW += w + 12;
    }

    for (let p = 0; p < PHOTOS_PER_ROW; p++) {
      const clone = photoEls[p].el.cloneNode(true);
      row.appendChild(clone);
    }

    container.appendChild(row);
    rowEls.push(row);
    rowWidths.push(totalW);
  }

  const positions = rowWidths.map((w, r) => -(w * (r * 0.15)));
  let startTime = null;
  let lastTs    = null;
  let running   = true;

  function animate(ts) {
    if (!running) return;
    if (!startTime) { startTime = ts; lastTs = ts; }

    const elapsed = ts - startTime;
    const delta   = ts - lastTs;
    lastTs = ts;

    for (let r = 0; r < ROW_COUNT; r++) {
      const speed = rowSpeeds[r];
      const w     = rowWidths[r];
      positions[r] += speed * (delta / 1000);
      if (positions[r] > 0) positions[r] -= w;
      rowEls[r].style.transform = `translateX(${positions[r]}px)`;
    }

    if (elapsed < CONFIG.streamDuration) {
      requestAnimationFrame(animate);
    } else {
      running = false;
      screens.stream.style.transition = 'opacity 1.2s ease';
      screens.stream.style.opacity    = '0';
    }
  }

  requestAnimationFrame(animate);
}

/* ===================================================
   INIT
   =================================================== */
function init() {
  createHearts();
  createSparkles();
  initHeartScreen();
  // Bắt đầu tại màn hình trái tim
  showScreen('heart');
}

document.addEventListener('DOMContentLoaded', init);