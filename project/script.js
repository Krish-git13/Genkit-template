/* ═══════════════════════════════════════════
   BUILDMASTER CONSTRUCTIONS — script.js
═══════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   DATA
────────────────────────────────────────── */

const SERVICES = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
             <path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>
           </svg>`,
    title: 'Residential',
    text:  'Custom homes and villa compounds, framed and finished with architect-grade detailing and energy-conscious systems.',
    page:  'contact'
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
             <rect x="4" y="3" width="16" height="18"/>
             <line x1="8" y1="8" x2="8" y2="8.01"/>
             <line x1="12" y1="8" x2="12" y2="8.01"/>
             <line x1="16" y1="8" x2="16" y2="8.01"/>
             <line x1="8" y1="13" x2="16" y2="13"/>
           </svg>`,
    title: 'Commercial',
    text:  'Office towers, retail hubs, and corporate campuses engineered for occupancy density and long-term flexibility.',
    page:  'contact'
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
             <path d="M3 21V9l6-4v16"/><path d="M9 21V11l6-3v13"/><path d="M15 21V9l6-4v16"/>
           </svg>`,
    title: 'Industrial',
    text:  'Warehouses, distribution centers, and plant facilities built to strict load, fire, and code requirements.',
    page:  'contact'
  }
];

const PROJECTS = [
  {
    tag:   'Residential',
    title: 'Horizon Villa',
    place: 'Miami, FL',
    year:  '2024',
    art:   'villa'
  },
  {
    tag:   'Commercial',
    title: 'Aero Plaza Tower',
    place: 'New York, NY',
    year:  '2025',
    art:   'tower'
  },
  {
    tag:   'Industrial',
    title: 'Apex Logistics Hub',
    place: 'Houston, TX',
    year:  '2023',
    art:   'hub'
  }
];

const TESTIMONIALS = [
  {
    init: 'MV',
    name: 'Marcus Vance',
    role: 'CEO, Aero Capital Group',
    quote: 'Buildmaster ran our headquarters build with total transparency — every change order was flagged before it happened, and we closed out two weeks ahead of schedule.'
  },
  {
    init: 'SL',
    name: 'Sophia Lauren',
    role: 'Residential Homeowner',
    quote: 'Their design-build process cut out months of back-and-forth between architect and builder. The finished villa matched the renderings down to the millimeter.'
  },
  {
    init: 'DK',
    name: 'David Kross',
    role: 'Facilities Director, Apex Logistics',
    quote: 'From framing to final inspection, the crew was sharp and methodical. The steel structure they delivered for our distribution center is rock solid.'
  }
];

const FAQS = [
  {
    q: "What's a typical design-build timeline?",
    a: "For a 4,000–6,000 sq ft custom home, expect 10–14 months total: 2–3 months for design and permitting, then 8–11 months of active construction, fit-out, and landscaping."
  },
  {
    q: "Do you offer project financing?",
    a: "We don't issue loans directly, but we work with lending partners and prepare the full documentation package — estimates, drawings, and schedules — to speed up your mortgage or commercial loan approval."
  },
  {
    q: "Are your crews licensed and insured?",
    a: "Yes — full licensing, liability coverage, and worker's compensation across every site. Every lead and engineer holds current structural and safety certification, and we run a zero-incident safety policy."
  },
  {
    q: "Can I make changes once construction starts?",
    a: "Yes, through a documented change-order process. We price and schedule-impact every change before it's approved, so there are never silent cost overruns."
  }
];

/* SVG artwork for project / gallery tiles */
const ART = {
  villa: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;transition:transform 0.4s ease;">
      <rect width="400" height="300" fill="#d8d3c4"/>
      <rect x="0" y="190" width="400" height="110" fill="#aba48d"/>
      <polygon points="60,190 200,100 340,190" fill="#5c5747"/>
      <rect x="100" y="190" width="200" height="100" fill="#736c57"/>
      <rect x="180" y="220" width="40" height="70" fill="#3c382c"/>
      <rect x="120" y="210" width="36" height="36" fill="#e7a02e"/>
      <rect x="244" y="210" width="36" height="36" fill="#e7a02e"/>
    </svg>`,
  tower: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;transition:transform 0.4s ease;">
      <rect width="400" height="300" fill="#cfd6d8"/>
      <rect x="130" y="20" width="140" height="280" fill="#3c4750"/>
      <g fill="#e7a02e">
        <rect x="145" y="40"  width="18" height="18"/>
        <rect x="180" y="40"  width="18" height="18"/>
        <rect x="215" y="40"  width="18" height="18"/>
        <rect x="250" y="40"  width="18" height="18"/>
        <rect x="145" y="80"  width="18" height="18"/>
        <rect x="180" y="80"  width="18" height="18"/>
        <rect x="215" y="80"  width="18" height="18"/>
        <rect x="250" y="80"  width="18" height="18"/>
        <rect x="145" y="120" width="18" height="18"/>
        <rect x="180" y="120" width="18" height="18"/>
        <rect x="215" y="120" width="18" height="18"/>
        <rect x="250" y="120" width="18" height="18"/>
      </g>
    </svg>`,
  hub: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;transition:transform 0.4s ease;">
      <rect width="400" height="300" fill="#dad6c9"/>
      <rect x="20" y="160" width="360" height="130" fill="#8d8470"/>
      <polygon points="20,160 100,110 180,160" fill="#5c5747"/>
      <polygon points="180,160 260,110 340,160" fill="#5c5747"/>
      <rect x="40"  y="190" width="50" height="60" fill="#3c382c"/>
      <rect x="120" y="190" width="50" height="60" fill="#3c382c"/>
      <rect x="230" y="190" width="50" height="60" fill="#3c382c"/>
      <rect x="310" y="190" width="50" height="60" fill="#3c382c"/>
    </svg>`
};

/* ──────────────────────────────────────────
   HTML GENERATORS
────────────────────────────────────────── */

/** Render a row of service cards */
function buildServicesHTML(linkLabel = 'Learn more →') {
  return SERVICES.map(s => `
    <div class="service-card">
      <div class="svc-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <a class="svc-link" data-page="${s.page}">${linkLabel}</a>
    </div>`).join('');
}

/** Render a 3-column project grid */
function buildProjectsHTML() {
  return PROJECTS.map(p => `
    <div class="project-card-wrap">
      <div class="project-photo">
        <span class="project-tag">${p.tag}</span>
        ${ART[p.art]}
      </div>
      <div class="project-meta">
        <h3>${p.title}</h3>
        <span>${p.place} — ${p.year}</span>
      </div>
    </div>`).join('');
}

/** Render testimonial grid */
function buildTestimonialsHTML() {
  const cards = TESTIMONIALS.map(t => `
    <div class="test-card">
      <div class="quote-mark">"</div>
      <p class="quote">${t.quote}</p>
      <div class="test-person">
        <div class="avatar">${t.init}</div>
        <div>
          <h5>${t.name}</h5>
          <span>${t.role}</span>
        </div>
      </div>
    </div>`).join('');
  return `<div class="test-grid">${cards}</div>`;
}

/** Render FAQ accordion list */
function buildFAQHTML(openFirst = true) {
  return FAQS.map((f, i) => `
    <div class="faq-item">
      <button class="faq-btn" data-idx="${i}">
        ${f.q}
        <span class="faq-plus${i === 0 && openFirst ? ' rotated' : ''}">+</span>
      </button>
      <div class="faq-answer${i === 0 && openFirst ? ' open' : ''}">
        <p>${f.a}</p>
      </div>
    </div>`).join('');
}

/** Render the red CTA strip */
function buildCTAHTML() {
  return `
    <section class="cta-strip">
      <div class="wrap">
        <h2>Ready to break ground on your next site?</h2>
        <a class="btn btn-cta" data-page="contact">Request a Consultation →</a>
      </div>
    </section>`;
}

/** Render gallery grid */
function buildGalleryHTML() {
  const tiles = ['villa', 'tower', 'hub', 'villa', 'tower', 'hub'];
  return tiles.map(key => `
    <div class="gallery-item">${ART[key]}</div>`).join('');
}

/* ──────────────────────────────────────────
   INJECT DYNAMIC CONTENT
────────────────────────────────────────── */

function injectContent() {
  const fill = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  /* Home */
  fill('home-services',      buildServicesHTML());
  fill('home-projects',      buildProjectsHTML());
  fill('home-testimonials',  buildTestimonialsHTML());
  fill('home-cta',           buildCTAHTML());

  /* About */
  fill('about-testimonials', buildTestimonialsHTML());
  fill('about-cta',          buildCTAHTML());

  /* Services */
  fill('services-grid',      buildServicesHTML('Get a Quote →'));
  fill('services-faq',       buildFAQHTML(true));
  fill('services-cta',       buildCTAHTML());

  /* Projects */
  fill('projects-grid',      buildProjectsHTML());
  fill('projects-cta',       buildCTAHTML());

  /* Gallery */
  fill('gallery-grid',       buildGalleryHTML());
  fill('gallery-cta',        buildCTAHTML());

  /* Contact */
  fill('contact-faq',        buildFAQHTML(false));
}

/* ──────────────────────────────────────────
   ROUTING  (hash-based)
────────────────────────────────────────── */

const PAGES = ['home', 'about', 'services', 'projects', 'gallery', 'contact'];

function navigate(page) {
  if (!PAGES.includes(page)) page = 'home';

  /* Hide all pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  /* Show target page */
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  /* Update nav active state */
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  /* Scroll to top */
  window.scrollTo({ top: 0, behavior: 'instant' });

  /* Update hash */
  history.pushState({ page }, '', '#' + page);

  /* Close mobile nav */
  closeMobileNav();
}

/* Delegate all [data-page] clicks */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-page]');
  if (el) {
    e.preventDefault();
    navigate(el.dataset.page);
  }
});

/* Browser back / forward */
window.addEventListener('popstate', e => {
  const page = (e.state && e.state.page)
    || location.hash.replace('#', '')
    || 'home';
  navigate(page);
});

/* ──────────────────────────────────────────
   MOBILE NAV (burger)
────────────────────────────────────────── */

const burger    = document.getElementById('burger');
const mobileNav = document.getElementById('mobile-nav');
const b1        = document.getElementById('b1');
const b2        = document.getElementById('b2');
const b3        = document.getElementById('b3');
let   menuOpen  = false;

function openMobileNav() {
  menuOpen = true;
  mobileNav.classList.remove('hidden');
  burger.setAttribute('aria-expanded', 'true');
  /* Animate to ✕ */
  b1.style.transform = 'translateY(7px) rotate(45deg)';
  b3.style.transform = 'translateY(-7px) rotate(-45deg)';
  b2.style.opacity   = '0';
}

function closeMobileNav() {
  menuOpen = false;
  mobileNav.classList.add('hidden');
  burger.setAttribute('aria-expanded', 'false');
  /* Reset bars */
  b1.style.transform = '';
  b3.style.transform = '';
  b2.style.opacity   = '1';
}

burger.addEventListener('click', () => {
  menuOpen ? closeMobileNav() : openMobileNav();
});

/* ──────────────────────────────────────────
   FAQ ACCORDION  (event delegation)
────────────────────────────────────────── */

document.addEventListener('click', e => {
  const btn = e.target.closest('.faq-btn');
  if (!btn) return;

  const item   = btn.parentElement;
  const answer = item.querySelector('.faq-answer');
  const plus   = btn.querySelector('.faq-plus');
  const isOpen = answer.classList.contains('open');

  /* Close all siblings in the same container */
  const container = item.parentElement;
  container.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
  container.querySelectorAll('.faq-plus').forEach(p => p.classList.remove('rotated'));

  /* Open clicked item if it was closed */
  if (!isOpen) {
    answer.classList.add('open');
    plus.classList.add('rotated');
  }
});

/* ──────────────────────────────────────────
   CONTACT FORM
────────────────────────────────────────── */

document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('contact-form').classList.add('hidden');
  const success = document.getElementById('contact-success');
  success.classList.remove('hidden');
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* ──────────────────────────────────────────
   FOOTER SUBSCRIBE
────────────────────────────────────────── */

document.getElementById('footer-sub-form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('footer-sub-area').innerHTML =
    '<p class="sub-success">Subscribed ✓</p>';
});

/* ──────────────────────────────────────────
   INIT
────────────────────────────────────────── */

/* 1. Inject all dynamic HTML */
injectContent();

/* 2. Navigate to the hash on load (or home) */
const initPage = location.hash.replace('#', '') || 'home';
navigate(initPage);
