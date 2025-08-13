// -------------------- Menu toggle (header) --------------------
const menu = document.querySelector('#menu-btn');
const navbar = document.querySelector('.navbar');

if (menu && navbar) {
  menu.addEventListener('click', () => {
    menu.classList.toggle('fa-times');   // bars ↔ times
    navbar.classList.toggle('active');   // show/hide menu
  });

  // Auto-close on scroll
  window.addEventListener('scroll', () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
  }, { passive: true });
}

// -------------------- Thumbnail → Hero image (home) --------------------
const hero = document.querySelector('.main-home-image');
const thumbs = document.querySelectorAll('.image-slider img');

if (hero && thumbs.length) {
  thumbs.forEach((img) => {
    img.addEventListener('click', () => {
      const src = img.getAttribute('src');
      if (src) hero.src = src;
    });
  });
}

// -------------------- Swiper (reviews) --------------------
if (document.querySelector('.review-slider') && window.Swiper) {
  const swiper = new Swiper('.review-slider', {
    spaceBetween: 20,
    pagination: { el: '.swiper-pagination', clickable: true },
    loop: true,
    grabCursor: true,
    autoplay: { delay: 7500, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 } },
  });
}

// -------------------- Cookie helpers --------------------
function setCookie(name, value, days, options = {}) {
  const { path = '/', SameSite = 'Lax', secure = (location.protocol === 'https:') } = options;
  const maxAge = days ? `; Max-Age=${days * 24 * 60 * 60}` : '';
  const secureAttr = secure ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}${maxAge}; Path=${path}; SameSite=${SameSite}${secureAttr}`;
}

function getCookie(name) {
  const target = encodeURIComponent(name) + '=';
  const found = document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith(target));
  return found ? decodeURIComponent(found.slice(target.length)) : null;
}

function eraseCookie(name, path = '/') {
  document.cookie = `${encodeURIComponent(name)}=; Path=${path}; Max-Age=0`;
}

// Banner show/hide
function showCookieBannerIfNeeded() {
  const banner = document.getElementById('cookie-banner');
  if (banner) {
    banner.classList.add('show'); // সবসময় দেখাও
  }
}


function bindCookieBannerEvents() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      // setCookie('cookie_consent', 'accepted', 180);
      banner.classList.remove('show');
    });
  }
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      // setCookie('cookie_consent', 'declined', 180);
      banner.classList.remove('show');
    });
  }
}

// Optional API
window.CookieConsent = {
  reset() {
    eraseCookie('cookie_consent');
    const banner = document.getElementById('cookie-banner');
    if (banner) banner.classList.add('show');
  },
  status() {
    return getCookie('cookie_consent');
  }
};
// -------------------- Init after DOM ready --------------------
function initCookieBanner() {
  bindCookieBannerEvents();
  showCookieBannerIfNeeded();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCookieBanner);
} else {
  initCookieBanner();
}

// -------------------- Booking form (validation + save) --------------------
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Fields
    const name      = document.getElementById('name')?.value.trim()      || '';
    const email     = document.getElementById('email')?.value.trim()     || '';
    const number    = document.getElementById('number')?.value.trim()    || '';
    const startDate = document.getElementById('startDate')?.value.trim() || '';
    const endDate   = document.getElementById('endDate')?.value.trim()   || '';
    const message   = document.getElementById('message')?.value.trim()   || '';

    const formMessage = document.getElementById('formMessage');
    if (formMessage) { formMessage.textContent = ''; formMessage.style.color = 'red'; }

    // Validate: Name
    if (name.length < 2) {
      if (formMessage) formMessage.textContent = 'Please enter a valid name (at least 2 characters).';
      return;
    }

    // Validate: Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      if (formMessage) formMessage.textContent = 'Please enter a valid email address.';
      return;
    }

    // Validate: Number (7–15 digits)
    const numberPattern = /^\d{7,15}$/;
    if (!numberPattern.test(number)) {
      if (formMessage) formMessage.textContent = 'Please enter a valid phone number (7–15 digits).';
      return;
    }

    // Optional: Message length
    if (message.length > 500) {
      if (formMessage) formMessage.textContent = 'Message is too long (max 500 characters).';
      return;
    }

    // If all validations pass → save to localStorage
    const newData = { name, email, number, startDate, endDate, message };
    const existing = JSON.parse(localStorage.getItem('bookingFormData') || '[]');
    existing.push(newData);
    localStorage.setItem('bookingFormData', JSON.stringify(existing));

    if (formMessage) { formMessage.style.color = 'green'; formMessage.textContent = 'Thank you! Your booking request has been received.'; }
    bookingForm.reset();
  });
}

// -------------------- Init after DOM ready --------------------
function initCookieBanner() {
  bindCookieBannerEvents();
  showCookieBannerIfNeeded();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCookieBanner);
} else {
  initCookieBanner();
}
