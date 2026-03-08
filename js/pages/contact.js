/* ═══════════════════════════════════════════════
   DRIVE PRO — Contact Page
   Form submit animation (no real send).
   ═══════════════════════════════════════════════ */

'use strict';

(function initContactPage() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  /* ── Contact form submit — ALIVE ─────── */
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const btn     = form.querySelector('button[type="submit"]');
    const success = document.getElementById('contactSuccess');

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> جاري الإرسال...';
    }

    await delay(1200);

    form.reset();

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
        إرسال الرسالة
      `;
    }

    if (success) {
      success.style.display = 'flex';
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => { success.style.display = 'none'; }, 6000);
    }
  });
})();
