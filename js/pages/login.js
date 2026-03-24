/* ═══════════════════════════════════════════════
   DRIVE PRO — Login Page
   Form validation + password toggle.
   ═══════════════════════════════════════════════ */

'use strict';

(function initLoginPage() {
  const form       = document.getElementById('loginForm');
  if (!form) return;

  const emailInput = document.getElementById('loginEmail');
  const phoneInput = document.getElementById('loginPhone');
  const passInput  = document.getElementById('loginPassword');
  const toggleBtn  = document.getElementById('togglePassword');
  const submitBtn  = document.getElementById('loginSubmit');
  const genError   = document.getElementById('loginGenError');
  const btnText    = document.getElementById('loginBtnText');
  const spinner    = document.getElementById('loginSpinner');
  const loginIcon  = document.getElementById('loginIcon');
  const modeEmailBtn = document.getElementById('loginModeEmail');
  const modePhoneBtn = document.getElementById('loginModePhone');
  const emailGroup = document.getElementById('emailLoginGroup');
  const phoneGroup = document.getElementById('phoneLoginGroup');
  const passwordGroup = document.getElementById('passwordLoginGroup');
  const auxOptions = document.getElementById('loginAuxOptions');
  let loginMode = 'email';

  /* ── Password show/hide — ALIVE ─────── */
  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passInput.type === 'text';
      passInput.type = isText ? 'password' : 'text';
      toggleBtn.innerHTML = isText ? svgEye(20) : svgEyeOff(20);
      toggleBtn.setAttribute('aria-label', isText ? 'إظهار كلمة المرور' : 'إخفاء كلمة المرور');
    });
  }

  function setLoginMode(mode) {
    loginMode = mode === 'phone' ? 'phone' : 'email';
    const isPhone = loginMode === 'phone';
    if (emailGroup) emailGroup.style.display = isPhone ? 'none' : '';
    if (passwordGroup) passwordGroup.style.display = isPhone ? 'none' : '';
    if (auxOptions) auxOptions.style.display = isPhone ? 'none' : 'flex';
    if (phoneGroup) phoneGroup.style.display = isPhone ? '' : 'none';
    if (modeEmailBtn) modeEmailBtn.setAttribute('aria-pressed', String(!isPhone));
    if (modePhoneBtn) modePhoneBtn.setAttribute('aria-pressed', String(isPhone));
    if (btnText) btnText.textContent = isPhone ? 'إرسال رمز التحقق' : 'تسجيل الدخول';
    clearFieldError('loginEmail');
    clearFieldError('loginPassword');
    clearFieldError('loginPhone');
  }

  if (modeEmailBtn) modeEmailBtn.addEventListener('click', () => setLoginMode('email'));
  if (modePhoneBtn) modePhoneBtn.addEventListener('click', () => setLoginMode('phone'));
  setLoginMode('email');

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
  if (phoneInput) phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    clearFieldError('loginPhone');
  });

  /* ── Form submit validation — ALIVE ──── */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearFieldError('loginEmail');
    clearFieldError('loginPassword');
    clearFieldError('loginPhone');
    if (genError) genError.style.display = 'none';

    const email = emailInput?.value.trim() || '';
    const phone = phoneInput?.value.trim() || '';
    const pass  = passInput?.value || '';
    let valid   = true;

    if (loginMode === 'phone') {
      if (!phone) {
        showFieldError('loginPhone', 'رقم الجوال مطلوب');
        valid = false;
      } else if (!isSaudiMobile(phone)) {
        showFieldError('loginPhone', 'صيغة الجوال يجب أن تكون 05xxxxxxxx');
        valid = false;
      }
    } else {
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
    }

    if (!valid) return;

    // Simulate loading state — ALIVE
    if (submitBtn) submitBtn.disabled = true;
    if (btnText)   btnText.textContent = 'جاري تسجيل الدخول...';
    if (spinner)   spinner.style.display = 'block';
    if (loginIcon) loginIcon.style.display = 'none';

    await delay(1200);

    if (loginMode === 'phone') {
      sessionStorage.setItem('driveProOtpFlow', JSON.stringify({
        flow: 'login-phone',
        phone,
      }));
      window.location.href = '/templates/otp/index.html';
      return;
    }

    // Mock authentication — accept any valid email/password
    setUser({ email, name: email.split('@')[0], phone: '', loggedIn: true });
    window.location.href = '/templates/home/index.html';
  });
})();
