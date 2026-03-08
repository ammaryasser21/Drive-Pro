/* ═══════════════════════════════════════════════
   DRIVE PRO — Login Page
   Form validation + password toggle.
   ═══════════════════════════════════════════════ */

'use strict';

(function initLoginPage() {
  const form       = document.getElementById('loginForm');
  if (!form) return;

  const emailInput = document.getElementById('loginEmail');
  const passInput  = document.getElementById('loginPassword');
  const toggleBtn  = document.getElementById('togglePassword');
  const submitBtn  = document.getElementById('loginSubmit');
  const genError   = document.getElementById('loginGenError');
  const btnText    = document.getElementById('loginBtnText');
  const spinner    = document.getElementById('loginSpinner');
  const loginIcon  = document.getElementById('loginIcon');

  /* ── Password show/hide — ALIVE ─────── */
  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passInput.type === 'text';
      passInput.type = isText ? 'password' : 'text';
      toggleBtn.innerHTML = isText ? svgEye(20) : svgEyeOff(20);
      toggleBtn.setAttribute('aria-label', isText ? 'إظهار كلمة المرور' : 'إخفاء كلمة المرور');
    });
  }

  /* ── Field-level error helpers ───────── */
  function showFieldError(fieldId, msg) {
    const errEl = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errEl) {
      errEl.style.display = 'flex';
      const span = errEl.querySelector('span');
      if (span) span.textContent = msg;
    }
    if (input) input.classList.add('error');
  }

  function clearFieldError(fieldId) {
    const errEl = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errEl) errEl.style.display = 'none';
    if (input) input.classList.remove('error');
  }

  /* ── Clear errors on input — ALIVE ──── */
  if (emailInput) emailInput.addEventListener('input', () => clearFieldError('loginEmail'));
  if (passInput)  passInput.addEventListener('input',  () => clearFieldError('loginPassword'));

  /* ── Form submit validation — ALIVE ──── */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearFieldError('loginEmail');
    clearFieldError('loginPassword');
    if (genError) genError.style.display = 'none';

    const email = emailInput?.value.trim() || '';
    const pass  = passInput?.value || '';
    let valid   = true;

    if (!email) {
      showFieldError('loginEmail', 'البريد الإلكتروني مطلوب');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFieldError('loginEmail', 'البريد الإلكتروني غير صحيح');
      valid = false;
    }

    if (!pass) {
      showFieldError('loginPassword', 'كلمة المرور مطلوبة');
      valid = false;
    } else if (pass.length < 6) {
      showFieldError('loginPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      valid = false;
    }

    if (!valid) return;

    // Simulate loading state — ALIVE
    if (submitBtn) submitBtn.disabled = true;
    if (btnText)   btnText.textContent = 'جاري تسجيل الدخول...';
    if (spinner)   spinner.style.display = 'block';
    if (loginIcon) loginIcon.style.display = 'none';

    await delay(1200);

    // Mock authentication — accept any valid email/password
    setUser({ email, name: email.split('@')[0], loggedIn: true });
    window.location.href = '/templates/home/index.html';
  });
})();
