// ----- Configuración -----
const WHATSAPP_NUMBER = '56900000000';
const WHATSAPP_MESSAGE = 'Hola, me interesa la Honda Ridgeline 3.5 V6 AWD 4x4';

function buildWaLink(message) {
  const num = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const msg = encodeURIComponent(message ?? WHATSAPP_MESSAGE);
  return `https://wa.me/${num}?text=${msg}`;
}

document.querySelectorAll('.wa-link').forEach(el => {
  el.href = buildWaLink();
});

// ----- Galería de fotos -----
const galleryMainImg = document.getElementById('gallery-main-img');
const galleryThumbs = document.querySelectorAll('.gallery-thumb');

galleryThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    galleryMainImg.style.opacity = '0';
    setTimeout(() => {
      galleryMainImg.src = thumb.dataset.src;
      galleryMainImg.style.opacity = '1';
    }, 200);
    galleryThumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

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

// ----- Animaciones al hacer scroll -----
const revealEls = document.querySelectorAll('.spec-card, .check-item, .ridgeline-features, .ridgeline-cta, .gallery');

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

const pageTitle = document.querySelector('.ridgeline-title');
if (pageTitle) setTimeout(() => raceInTitle(pageTitle), 120);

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
  '¿Quieres más fotos, video o agendar una prueba de manejo para esta Ridgeline? Escríbenos 🚙'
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
