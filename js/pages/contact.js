/* ═══════════════════════════════════════════════
   DRIVE PRO — Contact Page
   Form validation + submit animation (no real send).
   ═══════════════════════════════════════════════ */

'use strict';

(function initContactPage() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fieldIds = ['contactName', 'contactPhone', 'contactEmail', 'contactSubject', 'contactMessage'];

  /* ── Field error helpers (same pattern as signup/login) ── */
  function showErr(id, msg) {
    const errEl = document.getElementById(id + 'Error');
    const input = document.getElementById(id);
    if (errEl) {
      errEl.style.display = 'flex';
      const span = errEl.querySelector('span');
      if (span) span.textContent = msg;
    }
    if (input) input.classList.add('error');
  }

  function clrErr(id) {
    const errEl = document.getElementById(id + 'Error');
    const input = document.getElementById(id);
    if (errEl) errEl.style.display = 'none';
    if (input) input.classList.remove('error');
  }

  /* ── Clear errors on input — ALIVE ──── */
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input',  () => clrErr(id));
      el.addEventListener('change', () => clrErr(id));
    }
  });

  /* ── Contact form submit — ALIVE ─────── */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    fieldIds.forEach(clrErr);

    const name    = document.getElementById('contactName')?.value.trim()    || '';
    const phone   = document.getElementById('contactPhone')?.value.trim()   || '';
    const email   = document.getElementById('contactEmail')?.value.trim()   || '';
    const subject = document.getElementById('contactSubject')?.value        || '';
    const message = document.getElementById('contactMessage')?.value.trim() || '';
    let valid = true;

    if (!name)    { showErr('contactName',    'الاسم الكامل مطلوب');          valid = false; }
    if (!phone)   { showErr('contactPhone',   'رقم الجوال مطلوب');           valid = false; }
    if (!email) {
      showErr('contactEmail', 'البريد الإلكتروني مطلوب'); valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showErr('contactEmail', 'البريد الإلكتروني غير صحيح'); valid = false;
    }
    if (!subject) { showErr('contactSubject', 'يرجى اختيار الموضوع');        valid = false; }
    if (!message) { showErr('contactMessage', 'الرسالة مطلوبة');             valid = false; }

    if (!valid) return;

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
