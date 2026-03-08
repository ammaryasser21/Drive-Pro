/* ═══════════════════════════════════════════════
   DRIVE PRO — Payment Page
   Payment method tabs + card formatting + validation.
   ═══════════════════════════════════════════════ */

'use strict';

(function initPaymentPage() {
  const form = document.getElementById('paymentForm');
  if (!form) return;

  let payMethod = 'credit';

  /* ── Payment method tabs — ALIVE ─────── */
  document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.pay-method-btn').forEach(b => {
        b.classList.remove('active');
        const check = b.querySelector('.pay-method-check');
        if (check) check.style.display = 'none';
      });
      this.classList.add('active');
      const check = this.querySelector('.pay-method-check');
      if (check) check.style.display = '';

      payMethod = this.dataset.method;

      // Show matching panel
      document.querySelectorAll('.pay-panel').forEach(p => {
        p.style.display = 'none';
        p.classList.remove('active');
      });
      const panel = document.getElementById('panel-' + payMethod);
      if (panel) { panel.style.display = 'block'; panel.classList.add('active'); }
    });
  });

  /* ── Card number auto-format — ALIVE ─── */
  const cardNum = document.getElementById('cardNumber');
  if (cardNum) {
    cardNum.addEventListener('input', function () {
      const val = this.value.replace(/\D/g, '').slice(0, 16);
      this.value = val.match(/.{1,4}/g)?.join(' ') || val;
    });
  }

  /* ── Expiry date auto-format — ALIVE ─── */
  const expiry = document.getElementById('expiryDate');
  if (expiry) {
    expiry.addEventListener('input', function () {
      let val = this.value.replace(/\D/g, '').slice(0, 4);
      if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
      this.value = val;
    });
  }

  /* ── CVV digits only — ALIVE ─────────── */
  const cvv = document.getElementById('cvv');
  if (cvv) {
    cvv.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 3);
    });
  }

  /* ── Card name — letters only — ALIVE ── */
  const cardName = document.getElementById('cardName');
  if (cardName) {
    cardName.addEventListener('input', function () {
      this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
    });
  }

  /* ── Field validation helpers ────────── */
  function showPayError(id, msg) {
    const errEl = document.getElementById(id + 'Err');
    const input = document.getElementById(id);
    if (errEl) {
      errEl.style.display = 'flex';
      const span = errEl.querySelector('span');
      if (span) span.textContent = msg;
    }
    if (input) input.classList.add('error');
  }

  function clearPayError(id) {
    const errEl = document.getElementById(id + 'Err');
    const input = document.getElementById(id);
    if (errEl) errEl.style.display = 'none';
    if (input) input?.classList.remove('error');
  }

  ['cardNumber', 'cardName', 'expiryDate', 'cvv'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearPayError(id));
  });

  /* ── Form submit — validation ALIVE ──── */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    ['cardNumber', 'cardName', 'expiryDate', 'cvv'].forEach(clearPayError);

    let valid = true;

    if (payMethod === 'credit') {
      const name = cardName?.value.trim() || '';
      const num  = (cardNum?.value || '').replace(/\s/g, '');
      const exp  = expiry?.value || '';
      const cv   = cvv?.value    || '';

      if (!name) {
        showPayError('cardName', 'اسم حامل البطاقة مطلوب'); valid = false;
      } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showPayError('cardName', 'اسم حامل البطاقة يجب أن يحتوي على حروف إنجليزية فقط'); valid = false;
      }

      if (!num) {
        showPayError('cardNumber', 'رقم البطاقة مطلوب'); valid = false;
      } else if (num.length !== 16 || !/^\d+$/.test(num)) {
        showPayError('cardNumber', 'رقم البطاقة يجب أن يكون 16 رقماً'); valid = false;
      }

      if (!exp) {
        showPayError('expiryDate', 'تاريخ الانتهاء مطلوب'); valid = false;
      } else if (!/^\d{2}\/\d{2}$/.test(exp)) {
        showPayError('expiryDate', 'تنسيق التاريخ يجب أن يكون MM/YY'); valid = false;
      } else {
        const [m, y] = exp.split('/');
        const mn = parseInt(m, 10), yn = parseInt(y, 10) + 2000;
        if (mn < 1 || mn > 12) {
          showPayError('expiryDate', 'الشهر غير صحيح (01–12)'); valid = false;
        } else {
          const now = new Date(), cy = now.getFullYear(), cm = now.getMonth() + 1;
          if (yn < cy || (yn === cy && mn < cm)) {
            showPayError('expiryDate', 'البطاقة منتهية الصلاحية'); valid = false;
          }
        }
      }

      if (!cv) {
        showPayError('cvv', 'CVV مطلوب'); valid = false;
      } else if (cv.length !== 3) {
        showPayError('cvv', 'CVV يجب أن يكون 3 أرقام'); valid = false;
      }
    }

    if (!valid) return;

    // Loading state — ALIVE
    const submitBtn = document.getElementById('paySubmitBtn');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'جاري المعالجة...'; }

    await delay(1500);

    // Store confirmed booking in session (used if confirmation page reads from session)
    const summary = JSON.parse(sessionStorage.getItem('bookingSummary') || '{}');
    sessionStorage.setItem('confirmedBooking', JSON.stringify({
      ...summary,
      paymentMethod:      payMethod,
      confirmationNumber: 'CAR-2026-' + String(Math.floor(1000 + Math.random() * 9000)),
      paymentDate:        new Date().toISOString(),
    }));

    window.location.href = '/templates/confirmation/index.html';
  });
})();
