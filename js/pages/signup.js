/* ═══════════════════════════════════════════════
   DRIVE PRO — Signup Page
   Form validation + password toggle.
   ═══════════════════════════════════════════════ */

'use strict';

(function initSignupPage() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  const passInput = document.getElementById('signupPassword');
  const toggleBtn = document.getElementById('toggleSignupPassword');

  /* ── Password show/hide — ALIVE ─────── */
  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passInput.type === 'text';
      passInput.type = isText ? 'password' : 'text';
      toggleBtn.innerHTML = isText ? svgEye(20) : svgEyeOff(20);
    });
  }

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
  ['signupName', 'signupEmail', 'signupPhone', 'signupPassword'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clrErr(id));
  });
  const phoneInput = document.getElementById('signupPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  /* ── Form submit validation — ALIVE ──── */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    ['signupName', 'signupEmail', 'signupPhone', 'signupPassword'].forEach(clrErr);

    const name  = document.getElementById('signupName')?.value.trim()  || '';
    const email = document.getElementById('signupEmail')?.value.trim() || '';
    const phone = document.getElementById('signupPhone')?.value.trim() || '';
    const pass  = document.getElementById('signupPassword')?.value     || '';
    let valid   = true;

    if (!name)  { showErr('signupName',  'الاسم الكامل مطلوب'); valid = false; }
    if (!email) {
      showErr('signupEmail', 'البريد الإلكتروني مطلوب'); valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showErr('signupEmail', 'البريد الإلكتروني غير صحيح'); valid = false;
    }
    if (!phone) {
      showErr('signupPhone', 'رقم الجوال مطلوب'); valid = false;
    } else if (!isSaudiMobile(phone)) {
      showErr('signupPhone', 'صيغة الجوال يجب أن تكون 05xxxxxxxx'); valid = false;
    }
    if (!pass)  {
      showErr('signupPassword', 'كلمة المرور مطلوبة'); valid = false;
    } else if (pass.length < 6) {
      showErr('signupPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'); valid = false;
    }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'جاري إنشاء الحساب...'; }

    await delay(1200);

    sessionStorage.setItem('driveProOtpFlow', JSON.stringify({
      flow: 'signup',
      name,
      email,
      phone,
      password: pass,
    }));
    window.location.href = '/templates/otp/index.html';
  });
})();
