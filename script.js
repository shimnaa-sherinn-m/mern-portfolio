'use strict';

/* ============================================================
   CONFIGURATION
   ============================================================ */
const RESUME_PDF_URL = '';
const CONTACT_EMAIL = 'shimnahamzam@gmail.com';
const WHATSAPP_NUMBER = '919947957523';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

/* ============================================================
   THEME TOGGLE (DARK / LIGHT)
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function syncThemeAria(theme) {
  if (!themeToggle) return;
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

syncThemeAria(root.getAttribute('data-theme') || 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    syncThemeAria(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (e) {}
  });
}

/* ============================================================
   MOBILE OVERLAY MENU
   ============================================================ */
const menuToggle = document.getElementById('menuToggle');
const mobileOverlay = document.getElementById('mobileOverlay');

function setMobileMenu(open) {
  if (!menuToggle || !mobileOverlay) return;
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileOverlay.classList.toggle('open', open);
  mobileOverlay.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

if (menuToggle && mobileOverlay) {
  menuToggle.addEventListener('click', () => {
    setMobileMenu(!mobileOverlay.classList.contains('open'));
  });
  mobileOverlay.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setMobileMenu(false));
  });
}

/* ============================================================
   CURSOR AURA & MAGNETIC BUTTONS (FINE POINTER ONLY)
   ============================================================ */
const cursorAura = document.getElementById('cursorAura');
const heroSculpture = document.getElementById('heroSculpture');

if (!REDUCED_MOTION && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener(
    'mousemove',
    (e) => {
      if (cursorAura) {
        cursorAura.style.opacity = '1';
        cursorAura.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      if (heroSculpture) {
        const rect = heroSculpture.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
          const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
          heroSculpture.style.transform = `translate3d(${nx * 10}px, ${ny * 10}px, 0)`;
        }
      }
    },
    { passive: true }
  );

  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.22;
      const dy = (e.clientY - r.top - r.height / 2) * 0.22;
      el.style.setProperty('--mx', `${dx.toFixed(1)}px`);
      el.style.setProperty('--my', `${dy.toFixed(1)}px`);
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });
}

/* ============================================================
   KINETIC ORBITAL CANVAS (HERO SCULPTURE)
   ============================================================ */
const orbitalCanvas = document.getElementById('orbitalCanvas');
if (orbitalCanvas && !REDUCED_MOTION) {
  const ctx = orbitalCanvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = orbitalCanvas.parentElement ? orbitalCanvas.parentElement.clientWidth : 400;
    orbitalCanvas.width = size * dpr;
    orbitalCanvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from({ length: 26 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 26,
      radius: 96 + (i % 4) * 24,
      speed: (i % 2 === 0 ? 1 : -1) * (0.002 + (i % 5) * 0.0007),
      size: 1.3 + (i % 3) * 0.7,
      hue: i % 3 === 0 ? '232, 184, 109' : i % 3 === 1 ? '167, 139, 250' : '125, 211, 252'
    }));
  }

  function renderOrbit() {
    const w = orbitalCanvas.clientWidth;
    const h = orbitalCanvas.clientHeight;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    for (const p of particles) {
      p.angle += p.speed;
      const x = cx + Math.cos(p.angle) * (p.radius * (w / 420));
      const y = cy + Math.sin(p.angle) * (p.radius * (w / 420)) * 0.78;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.65)`;
      ctx.fill();
    }
    animId = requestAnimationFrame(renderOrbit);
  }

  resizeCanvas();
  renderOrbit();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animId) {
      cancelAnimationFrame(animId);
      animId = null;
    } else if (!document.hidden && !animId) {
      renderOrbit();
    }
  });
}

/* ============================================================
   SCROLL PROGRESS, HEADER GLASS & NAV SCROLLSPY
   ============================================================ */
const siteHeader = document.getElementById('siteHeader');
const progressEl = document.getElementById('scrollProgress');
const navItems = Array.from(document.querySelectorAll('.nav-pill a[data-nav]'));
const sections = ['home', 'about', 'experience', 'projects', 'internship-projects', 'skills', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

let ticking = false;

function onScrollFrame() {
  ticking = false;
  const y = window.scrollY || document.documentElement.scrollTop;
  const max = document.documentElement.scrollHeight - window.innerHeight;

  if (siteHeader) siteHeader.classList.toggle('scrolled', y > 24);
  if (progressEl && max > 0) {
    progressEl.style.width = `${Math.min(100, Math.max(0, (y / max) * 100)).toFixed(2)}%`;
  }

  const line = y + window.innerHeight * 0.35;
  let current = 'home';
  for (const sec of sections) {
    const top = sec.getBoundingClientRect().top + y;
    if (line >= top) current = sec.id;
    else break;
  }

  navItems.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScrollFrame);
    }
  },
  { passive: true }
);
onScrollFrame();

/* ============================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ============================================================ */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

/* ============================================================
   PROJECT CASE STUDY MODAL
   ============================================================ */
const PROJECT_CASES = {
  inventory: {
    cat: 'Personal Project · Live MERN Build',
    title: 'Sales & Inventory System',
    summary:
      'End-to-end retail stock and daily sales console designed to replace manual spreadsheets with real-time stock visibility and sales tracking.',
    contributionsHeading: 'Key Features & Implementation',
    contributions: [
      'Built product catalog, category organization, and stock level tracking in React and Node.js/Express',
      'Designed MongoDB/Mongoose schemas for inventory records, stock updates, and daily sales tracking',
      'Implemented RESTful CRUD endpoints and responsive dashboard views'
    ],
    scopeHeading: 'Project Scope',
    scope: [
      'Solo full-stack personal MERN project deployed live on Vercel'
    ],
    links: [
      { label: 'Live Demo', url: 'https://sales-inventory-five.vercel.app/', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/shimnaa-sherinn-m/sales-inventory.git', primary: false }
    ]
  },
  appointment: {
    cat: 'Personal Project · Live MERN Build',
    title: 'Appointment Booking System',
    summary:
      'Full-stack appointment scheduling platform with conflict-free slot validation, provider availability management, and calendar booking flows.',
    contributionsHeading: 'Key Features & Implementation',
    contributions: [
      'Implemented slot availability logic and booking workflows to prevent double-booking conflicts',
      'Built user/provider scheduling views and administrative management screens',
      'Connected React frontend interfaces with Express REST APIs and MongoDB persistence'
    ],
    scopeHeading: 'Project Scope',
    scope: [
      'Solo full-stack personal MERN project deployed live on Vercel'
    ],
    links: [
      { label: 'Live Demo', url: 'https://appointment-booking-system-jade-six.vercel.app/', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/shimnaa-sherinn-m/appointment-booking-system.git', primary: false }
    ]
  },
  course: {
    cat: 'Personal Project · Live MERN Build',
    title: 'Course Learning Tracker',
    summary:
      'Study planner and coursework dashboard built for organizing subjects, scheduling tasks, and tracking learning progress visually.',
    contributionsHeading: 'Key Features & Implementation',
    contributions: [
      'Built modular React components for subject goal planning and task progress tracking',
      'Designed RESTful Express APIs and MongoDB data models for persistent study milestones',
      'Added visual progress indicators to help students monitor coursework completion'
    ],
    scopeHeading: 'Project Scope',
    scope: [
      'Solo full-stack personal MERN project deployed live on Vercel'
    ],
    links: [
      { label: 'Live Demo', url: 'https://course-learning-tracker.vercel.app/', primary: true },
      { label: 'GitHub Repo', url: 'https://github.com/shimnaa-sherinn-m/course-learning-tracker.git', primary: false }
    ]
  },
  jobhub: {
    cat: 'Personal Project · Live MERN Build',
    title: 'TJ Job Hub',
    summary:
      'Recruitment and job-search portal keeping listings, search filters, and application tracking organized in one structured interface.',
    contributionsHeading: 'Key Features & Implementation',
    contributions: [
      'Implemented job search and filtering flows across active listings',
      'Built job seeker application tracking and employer listing management views',
      'Developed full-stack REST endpoints backed by Express and MongoDB'
    ],
    scopeHeading: 'Project Scope',
    scope: [
      'Solo full-stack personal MERN project deployed live on Vercel'
    ],
    links: [
      { label: 'Live Demo', url: 'https://tj-job-hub.vercel.app/', primary: true }
    ]
  },
  portfolio: {
    cat: 'Personal Project · Live React Build',
    title: 'Personal Developer Portfolio',
    summary:
      'Responsive React.js developer portfolio featuring animated sections, mobile-first layouts, and direct showcase links.',
    contributionsHeading: 'Key Features & Implementation',
    contributions: [
      'Designed and built responsive layouts with React.js, JavaScript (ES6+), and Tailwind CSS',
      'Structured interactive project showcase cards with direct live demo and repository links',
      'Configured continuous deployment on Vercel'
    ],
    scopeHeading: 'Project Scope',
    scope: [
      'Personal React.js portfolio site deployed live on Vercel'
    ],
    links: [
      { label: 'Live Demo', url: 'https://shimna-sherin-portfolio-wwuo.vercel.app', primary: true }
    ]
  },
  shiora: {
    cat: 'Thinq Technologies · Internship Project',
    title: 'Shiora – E-commerce Platform',
    summary:
      'Ongoing, team-developed e-commerce platform featuring a customer storefront and an administrative portal for catalog and order workflows.',
    contributionsHeading: 'My Contributions',
    contributions: [
      'Built and refined responsive storefront UI components and product display layouts',
      'Integrated REST APIs for cart, authentication, checkout, and admin views',
      'Assisted with admin dashboard workflows, debugging, and feature testing'
    ],
    scopeHeading: 'Internship Context',
    scope: [
      'Team-developed project worked on during my MERN Stack internship at Thinq Technologies',
      'Ongoing internal/team application (no public live demo linked)'
    ],
    isInternship: true,
    links: []
  },
  goldenaura: {
    cat: 'Thinq Technologies · Ongoing Project',
    title: 'Golden Aura – Business Management System',
    summary:
      'Ongoing, team-developed business management system supporting operational tracking and structured administrative workflows.',
    contributionsHeading: 'My Contributions',
    contributions: [
      'Implemented responsive frontend UI modules and interactive management screens',
      'Integrated backend REST APIs for data retrieval and operational updates',
      'Participated in UI debugging and feature verification with the team'
    ],
    scopeHeading: 'Internship Context',
    scope: [
      'Team-developed project worked on during my MERN Stack internship at Thinq Technologies',
      'Ongoing internal/team application (no public live demo linked)'
    ],
    isInternship: true,
    links: []
  },
  northern: {
    cat: 'Thinq Technologies · Ongoing Project',
    title: 'Northern Agencies – ERP/CRM',
    summary:
      'Ongoing, team-developed ERP and CRM web application structured for operational record management and internal workflows.',
    contributionsHeading: 'My Contributions',
    contributions: [
      'Built CRM table views, operational forms, and responsive UI components',
      'Connected frontend modules with REST APIs and tested workflow states',
      'Assisted with bug resolution and UI refinements'
    ],
    scopeHeading: 'Internship Context',
    scope: [
      'Team-developed project worked on during my MERN Stack internship at Thinq Technologies',
      'Ongoing internal/team application (no public live demo linked)'
    ],
    isInternship: true,
    links: []
  },
  therapiea: {
    cat: 'Thinq Technologies · Internship Project',
    title: 'Therapiea',
    summary:
      'Ongoing, team-developed web application built with responsive frontend components and API-integrated user flows.',
    contributionsHeading: 'My Contributions',
    contributions: [
      'Developed responsive frontend components and layout sections',
      'Integrated API-driven screen flows and assisted with workflow debugging'
    ],
    scopeHeading: 'Internship Context',
    scope: [
      'Team-developed project worked on during my MERN Stack internship at Thinq Technologies',
      'Ongoing internal/team application (no public live demo linked)'
    ],
    isInternship: true,
    links: []
  }
};

const projectModal = document.getElementById('projectModal');
const projectModalContent = document.getElementById('projectModalContent');
const closeProjectModalBtn = document.getElementById('closeProjectModal');

function openProjectCase(id) {
  const data = PROJECT_CASES[id];
  if (!data || !projectModal || !projectModalContent) return;

  projectModalContent.innerHTML = '';

  const cat = document.createElement('span');
  cat.className = 'mc-cat';
  cat.textContent = data.cat;
  projectModalContent.appendChild(cat);

  const title = document.createElement('h3');
  title.id = 'projectModalTitle';
  title.className = 'mc-title';
  title.textContent = data.title;
  projectModalContent.appendChild(title);

  const sum = document.createElement('p');
  sum.className = 'mc-sum';
  sum.textContent = data.summary;
  projectModalContent.appendChild(sum);

  const makeBox = (heading, items) => {
    const box = document.createElement('div');
    box.className = 'mc-box';
    const h4 = document.createElement('h4');
    h4.textContent = heading;
    const ul = document.createElement('ul');
    items.forEach((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
    box.append(h4, ul);
    return box;
  };

  projectModalContent.appendChild(makeBox(data.contributionsHeading || 'My Contributions', data.contributions));
  projectModalContent.appendChild(makeBox(data.scopeHeading || 'Project Scope', data.scope));

  const actions = document.createElement('div');
  actions.className = 'work-actions';
  if (data.links.length) {
    data.links.forEach((l) => {
      const a = document.createElement('a');
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = l.primary ? 'link-btn link-primary' : 'link-btn';
      a.textContent = `${l.label} ↗`;
      actions.appendChild(a);
    });
  } else if (data.isInternship) {
    const span = document.createElement('span');
    span.className = 'work-badge-internship';
    span.textContent = 'Ongoing Internship Project · Team Contribution';
    actions.appendChild(span);
  }
  projectModalContent.appendChild(actions);

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectCase() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectCase(btn.dataset.openProject));
});
if (closeProjectModalBtn) closeProjectModalBtn.addEventListener('click', closeProjectCase);
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectCase();
  });
}

/* ============================================================
   RESUME MODAL & PRINT / PDF
   ============================================================ */
const resumeModal = document.getElementById('resumeModal');
const closeResumeBtn = document.getElementById('closeResume');
const printResumeBtn = document.getElementById('printResume');

function openResume() {
  if (RESUME_PDF_URL) {
    window.open(RESUME_PDF_URL, '_blank', 'noopener,noreferrer');
    return;
  }
  if (!resumeModal) return;
  resumeModal.classList.add('open');
  resumeModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeResume() {
  if (!resumeModal) return;
  resumeModal.classList.remove('open');
  resumeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-resume]').forEach((el) => {
  el.addEventListener('click', openResume);
});
if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
if (resumeModal) {
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResume();
  });
}
if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (projectModal && projectModal.classList.contains('open')) closeProjectCase();
  if (resumeModal && resumeModal.classList.contains('open')) closeResume();
  if (mobileOverlay && mobileOverlay.classList.contains('open')) setMobileMenu(false);
});

/* ============================================================
   COPY EMAIL
   ============================================================ */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copy;
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      btn.textContent = 'Copied';
      showToast(`Copied ${val}`);
      setTimeout(() => (btn.textContent = 'Copy'), 2000);
    } catch (e) {
      showToast(val);
    }
  });
});

/* ============================================================
   CONTACT FORM VALIDATION
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const formFields = {
  name: {
    el: document.getElementById('contactName'),
    err: document.getElementById('errorName'),
    check: (v) => (v.trim().length >= 2 ? '' : 'Enter your name (min 2 characters).')
  },
  email: {
    el: document.getElementById('contactEmail'),
    err: document.getElementById('errorEmail'),
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.')
  },
  subject: {
    el: document.getElementById('contactSubject'),
    err: document.getElementById('errorSubject'),
    check: (v) => (v.trim().length >= 3 ? '' : 'Enter a subject or role.')
  },
  message: {
    el: document.getElementById('contactMessage'),
    err: document.getElementById('errorMessage'),
    check: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.')
  }
};

function checkField(key) {
  const f = formFields[key];
  if (!f || !f.el || !f.err) return true;
  const msg = f.check(f.el.value);
  f.err.textContent = msg;
  f.el.setAttribute('aria-invalid', String(Boolean(msg)));
  return !msg;
}

Object.keys(formFields).forEach((key) => {
  const f = formFields[key];
  if (!f.el) return;
  f.el.addEventListener('input', () => {
    if (f.el.getAttribute('aria-invalid') === 'true') checkField(key);
  });
});

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formStatus) {
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }

    const ok = Object.keys(formFields).map(checkField).every(Boolean);
    if (!ok) {
      if (formStatus) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please check the highlighted fields.';
      }
      return;
    }

    const name = formFields.name.el.value.trim();
    const email = formFields.email.el.value.trim();
    const subject = formFields.subject.el.value.trim();
    const message = formFields.message.el.value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formStatus) {
      formStatus.className = 'form-status';
      formStatus.innerHTML = '';
      const txt = document.createElement('span');
      txt.textContent = 'Email draft ready. Or ';
      const wa = document.createElement('a');
      wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Shimna, I'm ${name} (${email}). ${subject}: ${message}`)}`;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      wa.style.textDecoration = 'underline';
      wa.textContent = 'message on WhatsApp ↗';
      formStatus.append(txt, wa);
    }

    showToast('Email draft opened.');
    contactForm.reset();
    Object.values(formFields).forEach((f) => f.el && f.el.setAttribute('aria-invalid', 'false'));
  });
}
