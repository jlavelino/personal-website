// theme toggle (light/dark) — defaults to dark, remembers choice
// (initial theme is already applied by theme.js in <head> to avoid a flash)
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  }
})();

// dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// portfolio view-toggle (visual only)
document.querySelectorAll('.view-toggle').forEach(group => {
  group.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

// mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      if (entry.target.classList.contains('term')) {
        entry.target.querySelectorAll('.skill-cell').forEach((c, i) => {
          setTimeout(() => c.classList.add('visible'), i * 80);
        });
        entry.target.querySelectorAll('.stagger-item').forEach((c, i) => {
          setTimeout(() => {
            c.classList.add('visible');
            if (c.id === 'miniTerm') {
              setTimeout(() => c.classList.add('played'), 350);
            }
          }, i * 70);
        });
      }
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// auto-sync skill percentage text with --pct variable
document.querySelectorAll('.skill-item').forEach(item => {
  const bar = item.querySelector('.skill-bar');
  const pctEl = item.querySelector('.skill-pct');
  if (bar && pctEl) {
    const stylePct = bar.style.getPropertyValue('--pct') || bar.getAttribute('style')?.match(/--pct:\s*(\d+%)/)?.[1];
    if (stylePct) {
      pctEl.textContent = stylePct.trim();
    }
  }
});

// active nav link tracking (scrollspy)
const sections = document.querySelectorAll('section[id], header.hero[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  const scrollPosition = window.scrollY + 140;

  let currentSectionId = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSectionId = section.id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
    const lastSection = sections[sections.length - 1];
    if (lastSection) currentSectionId = lastSection.id;
  }

  if (currentSectionId) {
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + currentSectionId);
    });
  }
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav, { passive: true });
updateActiveNav();

// prefers-reduced-motion check
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// hero typing effect
const typedEl = document.getElementById('typedText');
if (typedEl) {
  const fullText = 'READY TO EXECUTE_';
  if (prefersReduced) {
    typedEl.textContent = fullText;
  } else {
    let i = 0;
    (function type() {
      if (i <= fullText.length) {
        typedEl.textContent = fullText.slice(0, i);
        i++;
        setTimeout(type, 55);
      }
    })();
  }
}

// boot screen
const bootScreen = document.getElementById('bootScreen');
if (bootScreen) {
  if (prefersReduced) {
    bootScreen.classList.add('hidden');
  } else {
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      bootScreen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1700);
  }
}

// hero card tilt (desktop only, respects reduced motion)
const cardMain = document.querySelector('.card-main');
const cardStackEl = document.querySelector('.card-stack');
if (cardMain && cardStackEl && !prefersReduced && window.matchMedia('(hover: hover)').matches) {
  cardStackEl.addEventListener('mousemove', (e) => {
    const rect = cardStackEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardMain.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  cardStackEl.addEventListener('mouseleave', () => {
    cardMain.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// copy email to clipboard
const emailLink = document.getElementById('emailLink');
const copyToast = document.getElementById('copyToast');
if (emailLink) {
  emailLink.addEventListener('click', (e) => {
    if (navigator.clipboard) {
      e.preventDefault();
      navigator.clipboard.writeText('jhonleovil@gmail.com').then(() => {
        if (copyToast) {
          copyToast.classList.add('show');
          setTimeout(() => copyToast.classList.remove('show'), 1400);
        }
      });
    }
  });
}

// back to top
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > window.innerHeight * 0.8);
  });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
}

// Career Heatmap Snake Animation
(function initCareerHeatmap() {
  const map = document.getElementById('career-heatmap');
  if (!map) return;

  const pattern = [
    0,1,2,0,1,3,2,0,1,4,3,2,1,0,2,3,1,0,
    1,0,3,2,1,0,4,3,1,0,2,1,3,2,0,1,2,3,
    2,1,0,3,4,2,1,0,1,2,3,1,0,2,1,0,3,2,
    0,2,1,3,2,0,1,4,3,1,0,2,1,3,2,0,1,2,
    1,0,2,3,1,0,2,1,0,3,2,1,4,3,1,0,2,1,
    0,1,3,2,0,4,3,1,0,2,1,3,2,0,1,2,3,1,
    1,0,2,1,3,2,0,1,2,3,0,1,2,1,0,3,2,1
  ];
  const cols = 18, rows = 7;

  const grid = [];
  for (let c = 0; c < cols; c++) {
    grid.push([]);
    for (let r = 0; r < rows; r++) {
      const idx = r * cols + c;
      const level = pattern[idx % pattern.length];
      const cell = document.createElement('div');
      const baseClass = 'cell' + (level > 0 ? ' l' + level : '');
      cell.className = baseClass;
      cell.dataset.base = baseClass;
      map.appendChild(cell);
      grid[c].push(cell);
    }
  }

  const path = [];
  for (let c = 0; c < cols; c++) {
    if (c % 2 === 0) {
      for (let r = 0; r < rows; r++) path.push(grid[c][r]);
    } else {
      for (let r = rows - 1; r >= 0; r--) path.push(grid[c][r]);
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    const bodyLen = 7;
    const pause = 14;
    let head = 0;

    function tick() {
      path.forEach((cell, i) => {
        const dist = head - i;
        if (dist >= 0 && dist < bodyLen) {
          const t = dist / bodyLen;
          const alpha = 1 - t * 0.82;
          cell.style.background = `rgba(74, 222, 128, ${alpha.toFixed(2)})`;
          cell.classList.toggle('snake-head', dist === 0);
          cell.style.boxShadow = dist === 0
            ? '0 0 9px 2px rgba(74, 222, 128, 0.85)'
            : (dist === 1 ? '0 0 5px 0px rgba(74, 222, 128, 0.4)' : 'none');
        } else {
          cell.style.background = '';
          cell.style.boxShadow = '';
          cell.classList.remove('snake-head');
        }
      });
      head = (head + 1) % (path.length + pause);
    }

    tick();
    setInterval(tick, 85);
  }
})();
