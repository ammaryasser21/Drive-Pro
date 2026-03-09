/* ═══════════════════════════════════════════════
   DRIVE PRO — Forgot Password Page
   Email validation + hardcoded success state.
   ═══════════════════════════════════════════════ */

'use strict';

(function initForgotPasswordPage() {
  const form     = document.getElementById('forgotForm');
  const emailInput = document.getElementById('forgotEmail');
  const formCard = document.getElementById('forgotFormCard');
  const successCard = document.getElementById('forgotSuccessCard');
  const sentEmail = document.getElementById('sentEmailDisplay');

  if (!form) return;

  /* ── Clear error on input — ALIVE ───────── */
  if (emailInput) {
    emailInput.addEventListener('input', () => {
      emailInput.classList.remove('error');
      const err = document.getElementById('forgotEmailError');
      if (err) err.style.display = 'none';
    });
  }

  /* ── Form submit — ALIVE validation ─────── */
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const email = emailInput?.value.trim() || '';
    const err   = document.getElementById('forgotEmailError');
    let valid   = true;

    emailInput?.classList.remove('error');
    if (err) err.style.display = 'none';

    if (!email) {
      emailInput?.classList.add('error');
      if (err) { err.textContent = 'البريد الإلكتروني مطلوب'; err.style.display = 'flex'; }
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput?.classList.add('error');
      if (err) { err.textContent = 'البريد الإلكتروني غير صحيح'; err.style.display = 'flex'; }
      valid = false;
    }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> جاري الإرسال...'; }

    await delay(1500);

    // Show hardcoded success state (FROZEN — no real email sent)
    if (formCard)    formCard.style.display    = 'none';
    if (successCard) successCard.style.display = 'block';
    if (sentEmail)   sentEmail.textContent     = email;
  });

  /* ── Resend link (ALIVE - just resets timer UI) ─ */
  const resendBtn = document.getElementById('resendBtn');
  let resendTimer = null;

  if (resendBtn) {
    resendBtn.addEventListener('click', async () => {
      resendBtn.disabled = true;
      let countdown = 60;
      resendBtn.textContent = `أعد الإرسال (${countdown}s)`;
      resendTimer = setInterval(() => {
        countdown--;
        resendBtn.textContent = `أعد الإرسال (${countdown}s)`;
        if (countdown <= 0) {
          clearInterval(resendTimer);
          resendBtn.disabled  = false;
          resendBtn.textContent = 'إعادة إرسال الرابط';
        }
      }, 1000);
    });
  }
})();
