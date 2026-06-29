/**
 * CampusCare — main.js
 * Purpose: Shared utilities, navigation, theme toggle, toast system,
 * modal system, form validation, local storage helpers, and animations.
 * Used across all pages of the CampusCare platform.
 */

/* ─────────────────────────────────────────────
   THEME MANAGEMENT
───────────────────────────────────────────── */
const ThemeManager = (() => {
  const DARK = 'dark';
  const KEY  = 'cc_theme';
  const html = document.documentElement;

  function get() { return localStorage.getItem(KEY) || 'light'; }
  function set(t){ localStorage.setItem(KEY, t); html.setAttribute('data-theme', t); updateIcons(t); }
  function toggle() { set(get() === DARK ? 'light' : DARK); }
  function init()   { html.setAttribute('data-theme', get()); updateIcons(get()); }
  function updateIcons(t) {
    document.querySelectorAll('.theme-toggle i').forEach(i => {
      i.className = t === DARK ? 'fas fa-sun' : 'fas fa-moon';
    });
  }
  return { init, toggle, get };
})();

/* ─────────────────────────────────────────────
   NAVBAR / HAMBURGER
───────────────────────────────────────────── */
const NavManager = (() => {
  function init() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Theme toggles
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', ThemeManager.toggle);
    });

    // Highlight active link
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .sidebar-link').forEach(link => {
      const href = (link.getAttribute('href') || '').split('/').pop();
      if (href === path) link.classList.add('active');
    });
  }
  return { init };
})();

/* ─────────────────────────────────────────────
   TOAST NOTIFICATIONS
───────────────────────────────────────────── */
const Toast = (() => {
  let container;

  function ensureContainer() {
    if (container) return container;
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  }

  const ICONS = {
    success: 'fa-check-circle',
    error:   'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info:    'fa-info-circle'
  };

  function show(msg, type = 'success', duration = 3500) {
    const c = ensureContainer();
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `
      <i class="fas ${ICONS[type] || ICONS.info} toast-icon"></i>
      <p>${msg}</p>`;
    c.appendChild(t);

    setTimeout(() => {
      t.classList.add('toast-out');
      setTimeout(() => t.remove(), 350);
    }, duration);
  }
  return { show };
})();

/* ─────────────────────────────────────────────
   MODAL SYSTEM
───────────────────────────────────────────── */
const Modal = (() => {
  function open(id)  { document.getElementById(id)?.classList.add('open'); }
  function close(id) { document.getElementById(id)?.classList.remove('open'); }
  function confirm({ title, body, onConfirm, danger = false }) {
    const id = '_cc_modal_confirm';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'modal-backdrop';
      el.innerHTML = `
        <div class="modal">
          <h3 id="${id}_title"></h3>
          <p id="${id}_body"></p>
          <div class="modal-actions">
            <button class="btn btn-ghost btn-sm" id="${id}_cancel">Cancel</button>
            <button class="btn btn-sm" id="${id}_ok">Confirm</button>
          </div>
        </div>`;
      document.body.appendChild(el);
      el.addEventListener('click', e => { if (e.target === el) close(id); });
      document.getElementById(`${id}_cancel`).addEventListener('click', () => close(id));
    }
    document.getElementById(`${id}_title`).textContent = title;
    document.getElementById(`${id}_body`).textContent  = body;
    const okBtn = document.getElementById(`${id}_ok`);
    okBtn.className = `btn btn-sm ${danger ? 'btn-danger' : 'btn-primary'}`;
    okBtn.textContent = danger ? 'Yes, Proceed' : 'Confirm';
    const newOk = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOk, okBtn);
    newOk.addEventListener('click', () => { close(id); onConfirm?.(); });
    open(id);
  }
  return { open, close, confirm };
})();

/* ─────────────────────────────────────────────
   LOCAL STORAGE HELPERS
───────────────────────────────────────────── */
const Store = (() => {
  function get(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
  function push(key, item) {
    const arr = get(key, []);
    arr.unshift({ ...item, id: Date.now(), createdAt: new Date().toISOString() });
    set(key, arr);
    return arr;
  }
  function clear(key) { localStorage.removeItem(key); }
  return { get, set, push, clear };
})();

/* ─────────────────────────────────────────────
   FORM VALIDATION
───────────────────────────────────────────── */
const Validator = (() => {
  function validate(field) {
    const val    = field.value.trim();
    const rules  = field.dataset;
    let   err    = '';

    if (rules.required !== undefined && !val)
      err = rules.requiredMsg || 'This field is required.';
    else if (rules.minlength && val.length < +rules.minlength)
      err = `Minimum ${rules.minlength} characters required.`;
    else if (rules.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
      err = 'Enter a valid email address.';

    setError(field, err);
    return !err;
  }

  function setError(field, msg) {
    const errEl = field.parentElement.querySelector('.form-error')
                || field.closest('.form-group')?.querySelector('.form-error');
    if (errEl) { errEl.textContent = msg; errEl.classList.toggle('show', !!msg); }
    field.classList.toggle('error', !!msg);
    field.classList.toggle('success', !msg && !!field.value);
  }

  function validateForm(formEl) {
    let valid = true;
    formEl.querySelectorAll('[data-required]').forEach(f => {
      const val = f.value.trim();
      if (!val) {
        setError(f, f.dataset.requiredMsg || 'Required.');
        valid = false;
      } else {
        setError(f, '');
      }
    });
    return valid;
  }

  function attachLiveValidation(formEl) {
    formEl.querySelectorAll('[data-required]').forEach(f => {
      f.addEventListener('blur', () => validateForm(formEl));
      f.addEventListener('input', () => { if (f.classList.contains('error')) setError(f, ''); });
    });
  }
  return { validateForm, setError, attachLiveValidation };
})();

/* ─────────────────────────────────────────────
   ANIMATED COUNTERS
───────────────────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.dataset.counter;
      const suffix = el.dataset.suffix || '';
      const dur    = 1600;
      const step   = dur / 60;
      let   cur    = 0;
      const inc    = target / (dur / 16);
      const timer  = setInterval(() => {
        cur += inc;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: .3 });
  counters.forEach(c => observer.observe(c));
}

/* ─────────────────────────────────────────────
   SCROLL ANIMATIONS (fade-in-up)
───────────────────────────────────────────── */
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('fade-in-up'); obs.unobserve(e.target); }
    });
  }, { threshold: .15 });
  els.forEach(e => obs.observe(e));
}

/* ─────────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ─────────────────────────────────────────────
   PASSWORD TOGGLE
───────────────────────────────────────────── */
function initPasswordToggles() {
  document.querySelectorAll('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling || btn.closest('.input-icon-wrap').querySelector('input');
      const show  = input.type === 'password';
      input.type  = show ? 'text' : 'password';
      btn.className = `toggle-pass fas fa-${show ? 'eye-slash' : 'eye'}`;
    });
  });
}

/* ─────────────────────────────────────────────
   AUTH GUARD — redirect if not logged in
───────────────────────────────────────────── */
function requireAuth() {
  let user = Store.get('cc_user');
  const publicPages = ['index.html', 'login.html', 'signup.html', ''];
  const page = location.pathname.split('/').pop();
  if (!user && !publicPages.includes(page)) {
    user = typeof createDemoSession === 'function'
      ? createDemoSession()
      : {
          uid: 'demo-user-001',
          email: 'student@campuscare.demo',
          name: 'Demo Student',
          studentId: 'DEMO/2026/001',
          faculty: 'Faculty of Computing, Engineering & Technology',
          department: 'Computer Science',
          level: '300L',
          phone: '08000000000',
          role: 'student',
          demoMode: true,
          loginAt: new Date().toISOString(),
        };
    Store.set('cc_user', user);
  }
  return user;
}

/* ─────────────────────────────────────────────
   USER AVATAR / CHIP in navbar
───────────────────────────────────────────── */
function renderUserChip() {
  const user = Store.get('cc_user');
  const chip = document.getElementById('navUserChip');
  if (!chip) return;
  if (user) {
    const initials = (user.name || 'U').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    chip.innerHTML = `
      <a class="nav-user-chip" href="dashboard.html">
        <div class="chip-avatar">${initials}</div>
        <span>${user.name?.split(' ')[0] || 'Student'}</span>
      </a>`;
  } else {
    chip.innerHTML = `<a class="btn btn-primary btn-sm" href="login.html">Login</a>`;
  }
}

/* ─────────────────────────────────────────────
   LOGOUT
───────────────────────────────────────────── */
function logout() {
  Store.clear('cc_user');
  location.href = 'login.html';
}

/* ─────────────────────────────────────────────
   PAGE LOADER
───────────────────────────────────────────── */
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('done');
      setTimeout(() => loader.remove(), 500);
    }, 400);
  });
}

/* ─────────────────────────────────────────────
   DATE HELPERS
───────────────────────────────────────────── */
function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso)) / 1000;
  if (diff < 60)   return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff/3600)}h ago`;
  return `${Math.floor(diff/86400)}d ago`;
}
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-NG', { day:'numeric', month:'short', year:'numeric' });
}
function fmtTime(iso) {
  return new Date(iso).toLocaleTimeString('en-NG', { hour:'2-digit', minute:'2-digit' });
}

/* ─────────────────────────────────────────────
   SAMPLE / SEED DATA (for demo)
───────────────────────────────────────────── */
function seedDemoData() {
  if (Store.get('cc_seeded')) return;

  Store.set('cc_sos_history', [
    { id: 1001, type: 'Medical Emergency', location: 'Faculty of Science', status: 'Resolved', createdAt: new Date(Date.now() - 86400000*2).toISOString() },
    { id: 1002, type: 'Security Threat',   location: 'Hostel Block C',    status: 'Resolved', createdAt: new Date(Date.now() - 86400000*5).toISOString() },
  ]);

  Store.set('cc_welfare_requests', [
    { id: 2001, type: 'Medical Support',       reason: 'Fever and malaria, need medication.',        status: 'Pending',  anonymous: false, createdAt: new Date(Date.now() - 3600000*6).toISOString() },
    { id: 2002, type: 'Food Support',          reason: 'Ran out of feeding money for the week.',    status: 'Review',   anonymous: false, createdAt: new Date(Date.now() - 86400000).toISOString() },
    { id: 2003, type: 'Financial Assistance',  reason: 'Unable to pay school fees for the semester.', status: 'Resolved', anonymous: true,  createdAt: new Date(Date.now() - 86400000*3).toISOString() },
  ]);

  Store.set('cc_reports', [
    { id: 3001, category: 'Security',    description: 'Strange individuals near the library at night.', status: 'Active',   anonymous: true,  createdAt: new Date(Date.now() - 3600000*2).toISOString() },
    { id: 3002, category: 'Health',      description: 'Water from hostel tap smells unusual.',           status: 'Review',   anonymous: false, createdAt: new Date(Date.now() - 86400000*1).toISOString() },
    { id: 3003, category: 'Electricity', description: 'No power in Faculty of Engineering for 3 days.', status: 'Pending',  anonymous: false, createdAt: new Date(Date.now() - 86400000*4).toISOString() },
    { id: 3004, category: 'Harassment',  description: 'A lecturer is demanding money for marks.',        status: 'Active',   anonymous: true,  createdAt: new Date(Date.now() - 3600000*10).toISOString() },
  ]);

  Store.set('cc_seeded', true);
}

/* ─────────────────────────────────────────────
   BOOTSTRAP — runs on every page
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  NavManager.init();
  initPageLoader();
  initFAQ();
  initPasswordToggles();
  animateCounters();
  initScrollAnimations();
  renderUserChip();
  seedDemoData();

  // Logout buttons
  document.querySelectorAll('[data-logout]').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); logout(); });
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', e => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });
});
