// ----- Configuración -----
const WHATSAPP_NUMBER = '56900000000';
const WHATSAPP_MESSAGE = 'Hola, estoy interesado en un Vehículo';

function buildWaLink(message) {
  const num = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const msg = encodeURIComponent(message ?? WHATSAPP_MESSAGE);
  return `https://wa.me/${num}?text=${msg}`;
}

document.querySelectorAll('.wa-link').forEach(el => {
  el.href = buildWaLink();
});

// ----- Videos de fondo del hero (en bucle, alternando) -----
const heroVideos = [
  document.getElementById('hero-video-1'),
  document.getElementById('hero-video-2')
];

if (heroVideos[0] && heroVideos[1]) {
  let heroVideoIndex = 0;

  function playHeroVideo(index) {
    heroVideos.forEach((v, i) => v.classList.toggle('active', i === index));
    const current = heroVideos[index];
    current.currentTime = 0;
    current.play().catch(() => {});
  }

  heroVideos.forEach((video, i) => {
    video.addEventListener('ended', () => {
      heroVideoIndex = (heroVideoIndex + 1) % heroVideos.length;
      playHeroVideo(heroVideoIndex);
    });
  });

  playHeroVideo(0);
}

// ----- Datos -----
const CARS = [
  { name: 'Toyota Yaris', type: 'Hatchback', year: 2019, km: '62.000', trans: 'Mecánico', priceNum: 8990000, tag: 'Recomendado', img: 'assets/catalogo/toyota-yaris.jpg' },
  { name: 'Hyundai Tucson', type: 'SUV', year: 2020, km: '48.500', trans: 'Automático', priceNum: 14500000, tag: 'Full equipo', img: 'assets/catalogo/hyundai-tucson.jpg' },
  { name: 'Chevrolet Sail', type: 'Sedán', year: 2018, km: '78.000', trans: 'Mecánico', priceNum: 6490000, tag: 'Económico', img: 'assets/catalogo/chevrolet-sail.jpg' },
  { name: 'Kia Sportage', type: 'SUV', year: 2021, km: '35.000', trans: 'Automático', priceNum: 16900000, tag: 'Como nuevo', img: 'assets/catalogo/kia-sportage.jpg' },
  { name: 'Nissan Versa', type: 'Sedán', year: 2019, km: '54.000', trans: 'Mecánico', priceNum: 8290000, tag: 'Bajo km', img: 'assets/catalogo/nissan-versa.jpg' },
  { name: 'Mazda CX-5', type: 'SUV', year: 2020, km: '41.200', trans: 'Automático', priceNum: 17500000, tag: 'Premium', img: 'assets/catalogo/mazda-cx5.jpg' },
  {
    name: 'Honda Ridgeline 3.5 V6 AWD 4x4',
    type: 'Camioneta',
    year: 2021,
    km: '161.757',
    trans: 'Automático',
    priceNum: 20990000,
    tag: 'AWD 4x4',
    img: 'assets/ridgeline/ridgeline-2.png',
    images: [
      'assets/ridgeline/ridgeline-2.png',
      'assets/ridgeline/ridgeline-1.png',
      'assets/ridgeline/ridgeline-3.png',
      'assets/ridgeline/ridgeline-4.png',
      'assets/ridgeline/ridgeline-5.png'
    ],
    detailPage: 'honda-ridgeline.html'
  }
];

const ICON_SHIELD = '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M12 2 4 5v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10V5l-8-3Zm-1 13.4-3.2-3.2 1.4-1.4 1.8 1.8 4.6-4.6 1.4 1.4-6 6Z"/></svg>';
const ICON_SMILE = '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.5 9.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm7 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 17.5c-2.3 0-4.3-1.3-5.3-3.3h10.6c-1 2-3 3.3-5.3 3.3Z"/></svg>';
const ICON_WRENCH = '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M22 5.2 18.8 8.4l-2-2L20 3.2a5 5 0 0 0-6.6 6l-8 8a2 2 0 1 0 2.8 2.8l8-8a5 5 0 0 0 6-6.4 1 1 0 0 0-1.6-.4Z"/></svg>';
const ICON_DOC = '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-6Zm-1 7V3.5L18.5 9H13ZM8 13h8v1.5H8V13Zm0 3.5h8V19H8v-1.5ZM8 10h3v1.5H8V10Z"/></svg>';

const TRUST = [
  { icon: ICON_SHIELD, title: 'Recomendaciones honestas', desc: 'No te vendemos algo malo. Si un auto no te conviene, te lo decimos de frente.' },
  { icon: ICON_SMILE, title: 'Clientes felices', desc: 'Cada cliente se lleva un auto y una sonrisa. Nuestra mejor publicidad es la gente que vuelve.' },
  { icon: ICON_WRENCH, title: 'Autos revisados', desc: 'Cada vehículo pasa por revisión antes de entrar al catálogo. Sin sorpresas.' },
  { icon: ICON_DOC, title: 'Seamos claros', desc: 'Papeles al día, transferencia clara y todo conversado. Nada escondido.' }
];

function formatPrice(n) {
  return '$' + n.toLocaleString('es-CL');
}

// ----- Render catálogo (con filtro y orden) -----
const carGrid = document.getElementById('car-grid');
const carEmpty = document.getElementById('car-empty');
const filterType = document.getElementById('filter-type');
const filterSort = document.getElementById('filter-sort');

const CAR_TYPES = [...new Set(CARS.map(c => c.type))].sort((a, b) => a.localeCompare(b, 'es'));
CAR_TYPES.forEach(type => {
  const opt = document.createElement('option');
  opt.value = type;
  opt.textContent = type;
  filterType.appendChild(opt);
});

let carCarouselIntervals = [];

function renderCars() {
  carCarouselIntervals.forEach(id => clearInterval(id));
  carCarouselIntervals = [];

  let list = [...CARS];

  const type = filterType.value;
  if (type !== 'todos') list = list.filter(c => c.type === type);

  const sort = filterSort.value;
  if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  else if (sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name, 'es'));
  else if (sort === 'price-asc') list.sort((a, b) => a.priceNum - b.priceNum);
  else if (sort === 'price-desc') list.sort((a, b) => b.priceNum - a.priceNum);

  carEmpty.hidden = list.length !== 0;
  carGrid.innerHTML = list.map((car, idx) => {
    const photoInner = car.img
      ? `<img class="photo-slot car-photo-img" src="${car.img}" alt="${car.name}">`
      : `<div class="image-slot">${car.name}</div>`;
    const photoBlock = car.detailPage
      ? `<a href="${car.detailPage}" class="car-photo car-link" data-car-index="${idx}">${photoInner}<span class="car-tag">${car.tag}</span></a>`
      : `<div class="car-photo">${photoInner}<span class="car-tag">${car.tag}</span></div>`;
    const nameBlock = car.detailPage
      ? `<a href="${car.detailPage}" class="car-name car-link">${car.name}</a>`
      : `<h3 class="car-name">${car.name}</h3>`;

    return `
    <div class="car-card">
      ${photoBlock}
      <div class="car-body">
        ${nameBlock}
        <div class="car-meta">
          <span>${car.type}</span>
          <span>${car.year}</span>
          <span>${car.km} km</span>
          <span>${car.trans}</span>
        </div>
        <div class="car-footer">
          <div class="car-price">${formatPrice(car.priceNum)}</div>
          <a href="#contacto" class="btn btn-accent">Consultar</a>
        </div>
      </div>
    </div>
  `;
  }).join('');

  // Animación de aparición fluida cada vez que se filtra/ordena
  const cards = carGrid.querySelectorAll('.car-card');
  cards.forEach((card, i) => {
    card.classList.add('reveal');
    card.style.transitionDelay = Math.min(i, 8) * 55 + 'ms';
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cards.forEach(card => card.classList.add('in-view'));
    });
  });

  // Carrusel de fotos para autos con varias imágenes
  list.forEach((car, idx) => {
    if (!car.images || car.images.length < 2) return;
    const imgEl = carGrid.querySelector(`[data-car-index="${idx}"] .car-photo-img`);
    if (!imgEl) return;
    let photoIndex = 0;
    const intervalId = setInterval(() => {
      photoIndex = (photoIndex + 1) % car.images.length;
      imgEl.style.opacity = '0';
      setTimeout(() => {
        imgEl.src = car.images[photoIndex];
        imgEl.style.opacity = '1';
      }, 350);
    }, 2800);
    carCarouselIntervals.push(intervalId);
  });
}

filterType.addEventListener('change', renderCars);
filterSort.addEventListener('change', renderCars);
renderCars();

// ----- Render confianza -----
const trustGrid = document.getElementById('trust-grid');
trustGrid.innerHTML = TRUST.map(t => `
  <div class="trust-card">
    <div class="trust-icon">${t.icon}</div>
    <h3 class="trust-title">${t.title}</h3>
    <p class="trust-desc">${t.desc}</p>
  </div>
`).join('');

// ----- Menú lateral (móvil) -----
const burger = document.getElementById('burger');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileBackdrop = document.getElementById('mobile-backdrop');
const mobileDrawerClose = document.getElementById('mobile-drawer-close');

function openDrawer() {
  burger.classList.add('open');
  mobileDrawer.classList.add('open');
  mobileBackdrop.classList.add('open');
  document.body.classList.add('drawer-open');
}

function closeDrawer() {
  burger.classList.remove('open');
  mobileDrawer.classList.remove('open');
  mobileBackdrop.classList.remove('open');
  document.body.classList.remove('drawer-open');
}

burger.addEventListener('click', () => {
  if (mobileDrawer.classList.contains('open')) closeDrawer();
  else openDrawer();
});

mobileBackdrop.addEventListener('click', closeDrawer);
mobileDrawerClose.addEventListener('click', closeDrawer);

document.querySelectorAll('#mobile-nav a, .mobile-drawer-cta').forEach(el => {
  el.addEventListener('click', closeDrawer);
});

// ----- Animaciones al hacer scroll (tarjetas, fotos, etc.) -----
const revealEls = document.querySelectorAll(
  '.trust-card, .check-item, .step-card, .quote-box, .location-card, .map-frame, .form-card, .photo-frame, .nosotros-stats'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = Math.min(i % 6, 5) * 70 + 'ms';
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}

// ----- Contador numérico para las estadísticas -----
function animateCount(el) {
  const raw = el.textContent.trim();
  const match = raw.match(/^(\D*)(\d[\d.,]*)(\D*)$/);
  if (!match) { el.classList.add('in-view'); return; }

  const prefix = match[1];
  const numStr = match[2];
  const suffix = match[3];
  const target = parseInt(numStr.replace(/[.,]/g, ''), 10);
  const duration = 1100;
  const start = performance.now();

  el.classList.add('in-view');

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = raw;
  }
  requestAnimationFrame(step);
}

const heroStatNums = document.querySelectorAll('.hero-stats .stat-num');
heroStatNums.forEach(el => {
  el.classList.add('reveal');
  setTimeout(() => animateCount(el), 480);
});

const nosotrosStatNums = document.querySelectorAll('.nosotros-stats .stat-num');
nosotrosStatNums.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window && nosotrosStatNums.length) {
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  nosotrosStatNums.forEach(el => statObserver.observe(el));
}

// ----- Títulos: entrada "acelerando" con rastro y humo -----
function spawnTrail(el) {
  const rect = el.getBoundingClientRect();
  const trail = document.createElement('div');
  trail.className = 'title-trail';
  trail.style.left = (rect.left + window.scrollX) + 'px';
  trail.style.top = (rect.top + window.scrollY) + 'px';
  trail.style.height = rect.height + 'px';
  document.body.appendChild(trail);
  trail.addEventListener('animationend', () => trail.remove());
}

function spawnSmoke(el) {
  const rect = el.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const puff = document.createElement('div');
    puff.className = 'smoke-puff';
    const x = rect.left + window.scrollX + Math.random() * 16;
    const y = rect.top + window.scrollY + rect.height / 2 + (Math.random() * 14 - 7);
    puff.style.left = x + 'px';
    puff.style.top = y + 'px';
    puff.style.animationDelay = (i * 60) + 'ms';
    document.body.appendChild(puff);
    puff.addEventListener('animationend', () => puff.remove());
  }
}

function raceInTitle(el) {
  spawnTrail(el);
  el.classList.add('race-in');
  el.addEventListener('animationend', function handler(e) {
    if (e.animationName !== 'raceIn') return;
    el.removeEventListener('animationend', handler);
    spawnSmoke(el);
  });
}

const allTitles = document.querySelectorAll('h1, h2');
allTitles.forEach(el => el.classList.add('title-race'));

const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
  setTimeout(() => raceInTitle(heroTitle), 120);
}

const otherTitles = document.querySelectorAll('h2.title-race');
if ('IntersectionObserver' in window) {
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        raceInTitle(entry.target);
        titleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  otherTitles.forEach(el => titleObserver.observe(el));
} else {
  otherTitles.forEach(el => el.classList.add('race-in'));
}

// ----- Widget flotante de WhatsApp -----
const WA_BOT_MESSAGES = [
  '¡Hola! 👋 Bienvenido a SAE Motors.',
  '¿Buscas comprar, vender o dejar tu auto en parte de pago? Cuéntanos y te ayudamos al tiro 🚗'
];

const waFab = document.getElementById('wa-fab');
const waChat = document.getElementById('wa-chat');
const waChatClose = document.getElementById('wa-chat-close');
const waChatBody = document.getElementById('wa-chat-body');
const waQuickReply = document.getElementById('wa-quick-reply');
let waConversationStarted = false;

function waAddBubble(text) {
  const bubble = document.createElement('div');
  bubble.className = 'wa-bubble';
  bubble.textContent = text;
  waChatBody.appendChild(bubble);
  waChatBody.scrollTop = waChatBody.scrollHeight;
}

function waShowTyping() {
  const typing = document.createElement('div');
  typing.className = 'wa-bubble wa-typing-dots';
  typing.innerHTML = '<span class="wa-dot"></span><span class="wa-dot"></span><span class="wa-dot"></span>';
  waChatBody.appendChild(typing);
  waChatBody.scrollTop = waChatBody.scrollHeight;
  return typing;
}

function waPlayConversation() {
  if (waConversationStarted) return;
  waConversationStarted = true;
  waChatBody.innerHTML = '';

  let delay = 400;
  WA_BOT_MESSAGES.forEach((msg) => {
    setTimeout(() => {
      const typing = waShowTyping();
      setTimeout(() => {
        typing.remove();
        waAddBubble(msg);
      }, 650);
    }, delay);
    delay += 1200;
  });
}

function waOpenChat() {
  waChat.hidden = false;
  waPlayConversation();
}

function waCloseChat() {
  waChat.hidden = true;
}

waFab.addEventListener('click', () => {
  if (waChat.hidden) waOpenChat();
  else waCloseChat();
});

waChatClose.addEventListener('click', (e) => {
  e.stopPropagation();
  waCloseChat();
});

waQuickReply.addEventListener('click', () => {
  window.open(buildWaLink(WHATSAPP_MESSAGE), '_blank');
});

// ----- Formulario de contacto (simulado) -----
const contactForm = document.getElementById('contact-form');
const formSent = document.getElementById('form-sent');
const formNotSent = document.getElementById('form-not-sent');
const sentName = document.getElementById('sent-name');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('field-name').value || 'amig@';
  sentName.textContent = name;
  formNotSent.hidden = true;
  formSent.hidden = false;
});
