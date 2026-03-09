/* ═══════════════════════════════════════════════
   DRIVE PRO — Booking Summary Page
   Terms checkbox + proceed to payment.
   ═══════════════════════════════════════════════ */

'use strict';

(function initBookingSummaryPage() {
  const termsCheckbox = document.getElementById('termsAgree');
  const confirmBtn    = document.getElementById('confirmPaymentBtn');

  /* ── Terms checkbox — ALIVE ──────────────── */
  if (termsCheckbox && confirmBtn) {
    confirmBtn.disabled = true;

    termsCheckbox.addEventListener('change', () => {
      confirmBtn.disabled = !termsCheckbox.checked;

      if (termsCheckbox.checked) {
        confirmBtn.classList.remove('btn-disabled');
      } else {
        confirmBtn.classList.add('btn-disabled');
      }
    });
  }

  /* ── Proceed to payment ──────────────────── */
  if (confirmBtn) {
    confirmBtn.addEventListener('click', async () => {
      if (confirmBtn.disabled) return;

      confirmBtn.disabled = true;
      confirmBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span> جاري التحويل للدفع...`;

      await delay(1000);
      window.location.href = '/templates/payment/index.html';
    });
  }

  /* ── Step indicator — visual only ────────── */
  const steps = document.querySelectorAll('.booking-step');
  steps.forEach((step, idx) => {
    if (idx < 3) step.classList.add('completed');
    if (idx === 2) { step.classList.add('active'); step.classList.remove('completed'); }
  });
})();
