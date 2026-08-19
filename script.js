/* ============================================================
   Footer year
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   Mobile menu toggle
   ============================================================ */
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function closeMobileMenu() {
  mobileNav.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Close mobile menu if logo is clicked while open
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', closeMobileMenu);
}

/* ============================================================
   Scroll reveal (IntersectionObserver)
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   Scrollspy — system rail
   ============================================================ */
const railLinks = document.querySelectorAll('.rail-list a');
const sections = ['hero', 'work', 'stack', 'about', 'contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);

const scrollspy = () => {
  const scrollPos = window.scrollY || document.documentElement.scrollTop;
  const viewportHeight = window.innerHeight;
  const triggerLine = scrollPos + viewportHeight * 0.35;

  let activeId = 'hero';

  for (const sec of sections) {
    const secTop = sec.getBoundingClientRect().top + scrollPos;
    if (triggerLine >= secTop) {
      activeId = sec.id;
    } else {
      break;
    }
  }

  railLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.rail === activeId);
  });
};

let scrollSpyTimeout;
window.addEventListener('scroll', () => {
  if (scrollSpyTimeout) {
    cancelAnimationFrame(scrollSpyTimeout);
  }
  scrollSpyTimeout = requestAnimationFrame(scrollspy);
});

scrollspy();

/* ============================================================
   Project accordion
   ============================================================ */
const projectButtons = document.querySelectorAll('.project-summary');

projectButtons.forEach(btn => {
  const panel = btn.nextElementSibling;
  const article = btn.closest('.project');

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // close all others
    projectButtons.forEach(otherBtn => {
      if (otherBtn !== btn) {
        otherBtn.setAttribute('aria-expanded', 'false');
        otherBtn.nextElementSibling.style.maxHeight = null;
        otherBtn.closest('.project').classList.remove('is-open');
      }
    });

    if (isOpen) {
      btn.setAttribute('aria-expanded', 'false');
      panel.style.maxHeight = null;
      article.classList.remove('is-open');
    } else {
      btn.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
      article.classList.add('is-open');
    }
  });
});

// keep open panel height correct on resize
window.addEventListener('resize', () => {
  document.querySelectorAll('.project-summary[aria-expanded="true"]').forEach(btn => {
    btn.nextElementSibling.style.maxHeight = btn.nextElementSibling.scrollHeight + 'px';
  });
});

/* ============================================================
   Magnetic buttons
   ============================================================ */
const magneticEls = document.querySelectorAll('.magnetic');

magneticEls.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    el.style.setProperty('--mx', (relX * 0.25) + 'px');
    el.style.setProperty('--my', (relY * 0.25) + 'px');
  });
  el.addEventListener('mouseleave', () => {
    el.style.setProperty('--mx', '0px');
    el.style.setProperty('--my', '0px');
  });
});

/* ============================================================
   Resume modal & print handling
   ============================================================ */
const RESUME_URL = ''; // e.g. 'resume.pdf'
const resumeModal = document.getElementById('resumeModal');
const closeResumeBtn = document.getElementById('closeResume');
const printResumeBtn = document.getElementById('printResume');

function openResumeModal() {
  if (resumeModal) {
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeResumeModal() {
  if (resumeModal) {
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

[document.getElementById('resumeLink'), document.getElementById('mobileResumeLink')]
  .filter(Boolean)
  .forEach(link => {
    if (RESUME_URL) {
      link.href = RESUME_URL;
      link.target = '_blank';
      link.rel = 'noopener';
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openResumeModal();
      });
    }
  });

if (closeResumeBtn) {
  closeResumeBtn.addEventListener('click', closeResumeModal);
}

if (resumeModal) {
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      closeResumeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('open')) {
    closeResumeModal();
  }
});

if (printResumeBtn) {
  printResumeBtn.addEventListener('click', () => {
    window.print();
  });
}

/* ============================================================
   Pause ticker on hover (nice-to-have)
   ============================================================ */
const ticker = document.getElementById('ticker');
const tickerTrack = ticker?.querySelector('.ticker-track');
if (ticker && tickerTrack) {
  ticker.addEventListener('mouseenter', () => tickerTrack.style.animationPlayState = 'paused');
  ticker.addEventListener('mouseleave', () => tickerTrack.style.animationPlayState = 'running');
}
