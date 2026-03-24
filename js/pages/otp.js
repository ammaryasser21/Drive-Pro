'use strict';

(function initOtpPage() {
  const form = document.getElementById('otpForm');
  if (!form) return;

  const otpInput = document.getElementById('otpCode');
  const otpErr = document.getElementById('otpCodeError');
  const otpSentToText = document.getElementById('otpSentToText');
  const submitBtn = document.getElementById('otpSubmit');
  const submitText = document.getElementById('otpSubmitText');

  let flowData = null;
  try {
    flowData = JSON.parse(sessionStorage.getItem('driveProOtpFlow') || 'null');
  } catch {
    flowData = null;
  }

  if (!flowData || !flowData.flow) {
    window.location.href = '/templates/login/index.html';
    return;
  }

  if (otpSentToText) {
    const destination = flowData.phone ? `تم إرسال الرمز إلى ${flowData.phone}` : 'تم إرسال رمز التحقق إلى رقم الجوال';
    otpSentToText.textContent = destination;
  }

  function showOtpError(msg) {
    if (!otpErr) return;
    otpErr.style.display = 'flex';
    const span = otpErr.querySelector('span');
    if (span) span.textContent = msg;
    if (otpInput) otpInput.classList.add('error');
  }

  function clearOtpError() {
    if (otpErr) otpErr.style.display = 'none';
    if (otpInput) otpInput.classList.remove('error');
  }

  function persistConfirmedBooking(paymentMethod) {
    const summary = JSON.parse(sessionStorage.getItem('bookingSummary') || '{}');
    sessionStorage.setItem('confirmedBooking', JSON.stringify({
      ...summary,
      paymentMethod: paymentMethod || summary.paymentMethod || 'credit',
      confirmationNumber: 'CAR-2026-' + String(Math.floor(1000 + Math.random() * 9000)),
      paymentDate: new Date().toISOString(),
    }));
  }

  if (otpInput) {
    otpInput.addEventListener('input', () => {
      otpInput.value = otpInput.value.replace(/\D/g, '').slice(0, 6);
      clearOtpError();
    });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearOtpError();

    const code = otpInput?.value.trim() || '';
    if (!code) {
      showOtpError('رمز التحقق مطلوب');
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      showOtpError('رمز التحقق يجب أن يكون 6 أرقام');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.textContent = 'جاري التحقق...';
    await delay(900);

    if (flowData.flow === 'login-phone') {
      setUser({
        name: 'مستخدم',
        phone: flowData.phone || '',
        email: '',
        loggedIn: true,
      });
      sessionStorage.removeItem('driveProOtpFlow');
      window.location.href = '/templates/home/index.html';
      return;
    }

    if (flowData.flow === 'signup') {
      setUser({
        name: flowData.name || 'مستخدم',
        phone: flowData.phone || '',
        email: flowData.email || '',
        loggedIn: true,
      });
      sessionStorage.removeItem('driveProOtpFlow');
      window.location.href = '/templates/home/index.html';
      return;
    }

    if (flowData.flow === 'checkout-guest') {
      setUser({
        name: flowData.name || '',
        phone: flowData.phone || '',
        email: flowData.email || '',
        address: flowData.address || '',
        loggedIn: true,
      });
      persistConfirmedBooking(flowData.paymentMethod);
      sessionStorage.removeItem('driveProOtpFlow');
      window.location.href = '/templates/confirmation/index.html';
      return;
    }

    sessionStorage.removeItem('driveProOtpFlow');
    window.location.href = '/templates/home/index.html';
  });
})();
