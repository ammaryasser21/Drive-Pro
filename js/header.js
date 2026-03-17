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

  // Mobile search: close menu and open header search dropdown
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');
  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      const toggleBtn = document.getElementById('navSearchToggle');
      const dropdown = document.getElementById('navSearchDropdown');
      if (toggleBtn && dropdown) {
        dropdown.classList.add('active');
        const input = document.getElementById('navSearchInput');
        if (input) input.focus();
      }
    });
  }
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

/**
 * Initializes the nav search toggle and submission.
 */
function initNavSearch() {
  const toggleBtn = document.getElementById('navSearchToggle');
  const dropdown = document.getElementById('navSearchDropdown');
  const input = document.getElementById('navSearchInput');
  const submitBtn = document.getElementById('navSearchSubmit');

  if (!toggleBtn || !dropdown || !input || !submitBtn) return;

  // Toggle dropdown
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = dropdown.classList.toggle('active');
    if (isActive) {
      input.focus();
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
      dropdown.classList.remove('active');
    }
  });

  // Prevent closing when clicking inside dropdown
  dropdown.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Handle search submission
  const handleSearch = () => {
    const query = input.value.trim();
    if (query) {
      window.location.href = `/templates/cars/index.html?q=${encodeURIComponent(query)}`;
    }
  };

  submitBtn.addEventListener('click', handleSearch);

  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  });
}

/* ── Init on DOMContentLoaded ─────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Load header component
  loadComponent('/components/header.html', 'site-header', () => {
    initHamburger();
    updateNavAuth();
    markActiveNavLink();
    initNavSearch();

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
