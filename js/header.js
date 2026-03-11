/* ═══════════════════════════════════════════════
   DRIVE PRO — Header & Footer Injection
   Loads header/footer components and manages
   hamburger, auth state, and active nav link.
   ═══════════════════════════════════════════════ */

'use strict';

/**
 * Loads an HTML component file via fetch and inserts it into an element.
 * @param {string} url  - Path to the component HTML file
 * @param {string} elId - ID of the container element
 * @param {Function} [callback] - Called after insertion
 */
function loadComponent(url, elId, callback) {
  const el = document.getElementById(elId);
  if (!el) return;

  fetch(url)
    .then(r => {
      if (!r.ok) throw new Error(`Failed to load ${url}`);
      return r.text();
    })
    .then(html => {
      el.innerHTML = html;
      if (typeof callback === 'function') callback();
    })
    .catch(() => {
      // Silently fail — component not available (e.g. opened via file://)
    });
}

/**
 * Marks the current page's nav link as active based on pathname.
 */
function markActiveNavLink() {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.nav-links a[data-page], .mobile-menu a[data-page]');

  const pageMap = {
    '/templates/home/':         'home',
    '/templates/cars/':         'cars',
    '/templates/about/':        'about',
    '/templates/contact/':      'contact',
    '/templates/login/':        'login',
    '/templates/signup/':       null,
    '/templates/booking/':      'cars',
    '/templates/payment/':      null,
    '/templates/confirmation/': null,
  };

  let currentPage = null;
  for (const [pattern, page] of Object.entries(pageMap)) {
    if (path.includes(pattern)) { currentPage = page; break; }
  }

  links.forEach(link => {
    link.classList.remove('active');
    if (currentPage && link.dataset.page === currentPage) {
      link.classList.add('active');
    }
  });
}

/**
 * Initializes the hamburger menu toggle.
 */
function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });

  // Close menu on any nav link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

/**
 * Updates navbar to reflect login/logout state.
 */
function updateNavAuth() {
  const user             = getUser();
  const loginLink        = document.getElementById('navLoginLink');
  const userMenu         = document.getElementById('navUserMenu');
  const logoutBtn        = document.getElementById('navLogoutBtn');
  const mobileLoginLink  = document.getElementById('mobileLoginLink');
  const mobileProfileLink = document.getElementById('mobileProfileLink');
  const mobileLogoutBtn  = document.getElementById('mobileLogoutBtn');

  if (user) {
    if (loginLink)       loginLink.style.display       = 'none';
    if (userMenu)        userMenu.style.display        = 'flex';
    if (mobileLoginLink) mobileLoginLink.style.display = 'none';
    if (mobileProfileLink) mobileProfileLink.style.display = 'flex';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'flex';
  } else {
    if (loginLink)       loginLink.style.display       = '';
    if (userMenu)        userMenu.style.display        = 'none';
    if (mobileLoginLink) mobileLoginLink.style.display = 'flex';
    if (mobileProfileLink) mobileProfileLink.style.display = 'none';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'none';
  }

  const handleLogout = () => {
    removeUser();
    window.location.href = '/templates/home/index.html';
  };

  if (logoutBtn)        logoutBtn.addEventListener('click', handleLogout);
  if (mobileLogoutBtn)  mobileLogoutBtn.addEventListener('click', handleLogout);
}

/* ── Init on DOMContentLoaded ─────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Load header component
  loadComponent('/components/header.html', 'site-header', () => {
    initHamburger();
    updateNavAuth();
    markActiveNavLink();

    // Update footer year after potential footer injection
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

  // Load footer component
  loadComponent('/components/footer.html', 'site-footer', () => {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
});
