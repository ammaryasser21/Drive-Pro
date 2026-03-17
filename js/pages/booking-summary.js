/* ═══════════════════════════════════════════════
   DRIVE PRO — Booking Summary Page
   Terms checkbox + proceed to payment.
   Client details validation before proceed.
   ═══════════════════════════════════════════════ */

'use strict';

(function initBookingSummaryPage() {
  const termsCheckbox = document.getElementById('termsAgree');
  const confirmBtn    = document.getElementById('confirmPaymentBtn');

  /* ── Error message helper ───────────────── */
  function showValidationError(msg) {
    let errEl = document.getElementById('summaryValidationErr');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.id = 'summaryValidationErr';
      errEl.className = 'form-error';
      errEl.setAttribute('role', 'alert');
      errEl.style.marginTop = 'var(--y-space-m)';
      if (confirmBtn && confirmBtn.parentNode) {
        confirmBtn.parentNode.insertBefore(errEl, confirmBtn);
      }
    }
    errEl.style.display = 'flex';
    errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation" style="font-size: 14px;"></i><span>${msg}</span>`;
  }
  function clearValidationError() {
    const errEl = document.getElementById('summaryValidationErr');
    if (errEl) errEl.style.display = 'none';
  }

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

      clearValidationError();

      /* Validate client details from sessionStorage */
      let summary;
      try {
        summary = JSON.parse(sessionStorage.getItem('bookingSummary') || 'null');
      } catch {
        summary = null;
      }

      if (!summary || !summary.carName) {
        window.location.href = '/templates/booking/index.html';
        return;
      }

      const fullName = (summary.fullName || '').trim();
      const phone    = (summary.phone || '').trim();
      const email    = (summary.email || '').trim();

      if (!fullName) {
        showValidationError('الاسم الكامل مطلوب. يرجى العودة وتعبئة بياناتك الشخصية.');
        return;
      }
      if (!phone) {
        showValidationError('رقم الجوال مطلوب. يرجى العودة وتعبئة بياناتك الشخصية.');
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showValidationError('البريد الإلكتروني غير صحيح. يرجى تصحيحه في صفحة الحجز.');
        return;
      }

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
