/* ═══════════════════════════════════════════════
   DRIVE PRO — Home Page
   Booking form: date validation + duration calc.
   Featured cars are FROZEN in HTML (no JS render).
   ═══════════════════════════════════════════════ */

'use strict';

(function initHomePage() {
  if (!document.getElementById('bookingForm')) return;

  const today = new Date().toISOString().split('T')[0];
  const fields = {
    startDate: document.getElementById('startDate'),
    startTime: document.getElementById('startTime'),
    endDate:   document.getElementById('endDate'),
    endTime:   document.getElementById('endTime'),
  };
  const durationBox = document.getElementById('durationBox');
  const searchBtn   = document.getElementById('searchBtn');
  const errorMsg    = document.getElementById('formError');

  // Set minimum dates
  if (fields.startDate) fields.startDate.min = today;
  if (fields.endDate)   fields.endDate.min   = today;

  /* ── Duration display — ALIVE ──────── */
  function updateDuration() {
    const { startDate, startTime, endDate, endTime } = fields;
    const sd = startDate?.value, st = startTime?.value;
    const ed = endDate?.value,   et = endTime?.value;
    const result = calculateDuration(sd, st, ed, et);

    if (!result) {
      if (durationBox) durationBox.style.display = 'none';
      return;
    }

    if (durationBox) {
      durationBox.style.display = 'flex';
      const icon  = durationBox.querySelector('.duration-icon');
      const val   = durationBox.querySelector('.duration-value');
      const check = durationBox.querySelector('.duration-check');

      if (result.error) {
        durationBox.className = 'duration-box error full';
        if (icon)  { icon.className = 'duration-icon error'; icon.innerHTML = svgAlert(18); }
        if (val)   { val.className  = 'duration-value error'; val.textContent = result.text; }
        if (check)   check.style.display = 'none';
      } else {
        durationBox.className = 'duration-box valid full';
        if (icon)  { icon.className = 'duration-icon valid'; icon.innerHTML = svgClock(18); }
        if (val)   { val.className  = 'duration-value valid'; val.textContent = result.text; }
        if (check) { check.style.display = ''; check.textContent = '✓ تم الحساب'; }
      }
    }
    validateForm();
  }

  function isFormValid() {
    const { startDate, startTime, endDate, endTime } = fields;
    const sd = startDate?.value, st = startTime?.value;
    const ed = endDate?.value,   et = endTime?.value;
    if (!sd || !st || !ed || !et) return false;
    const r = calculateDuration(sd, st, ed, et);
    return r && !r.error;
  }

  function validateForm() {
    const valid     = isFormValid();
    const anyFilled = Object.values(fields).some(f => f?.value);

    if (errorMsg) {
      if (!valid && anyFilled) {
        const { startDate, startTime, endDate, endTime } = fields;
        const sd = startDate?.value, st = startTime?.value;
        const ed = endDate?.value,   et = endTime?.value;
        const msg = (!sd || !st || !ed || !et)
          ? 'يرجى تعبئة جميع حقول التاريخ والوقت'
          : 'وقت النهاية يجب أن يكون بعد وقت البداية';
        errorMsg.style.display = 'flex';
        const span = errorMsg.querySelector('span');
        if (span) span.textContent = msg;
      } else {
        errorMsg.style.display = 'none';
      }
    }
  }

  // Attach change listeners to all date/time fields
  Object.values(fields).forEach(f => {
    if (!f) return;
    f.addEventListener('change', updateDuration);
    f.addEventListener('input',  updateDuration);
  });

  // Trigger date/time picker when clicking the icon
  document.querySelectorAll('.input-wrap .input-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      const input = icon.nextElementSibling;
      if (input && (input.type === 'date' || input.type === 'time' || input.type === 'text')) {
        try {
          if (typeof input.showPicker === 'function') {
            input.showPicker();
          } else {
            input.focus();
            input.click();
          }
        } catch (e) {
          input.focus();
          input.click();
        }
      }
    });
  });

  // Trigger select when clicking the icon or arrow
  document.querySelectorAll('.select-wrap .input-icon, .select-wrap .select-arrow').forEach(el => {
    el.addEventListener('click', () => {
      const select = el.parentElement.querySelector('select');
      if (select) {
        try {
          if (typeof select.showPicker === 'function') {
            select.showPicker();
          } else {
            select.focus();
            select.click();
          }
        } catch (e) {
          select.focus();
          select.click();
        }
      }
    });
  });

  if (fields.startDate) {
    fields.startDate.addEventListener('change', () => {
      if (fields.endDate) fields.endDate.min = fields.startDate.value || today;
    });
  }

  // Save search to session on button click
  if (searchBtn) {
    searchBtn.addEventListener('click', e => {
      if (!isFormValid()) { e.preventDefault(); return; }
      sessionStorage.setItem('homeSearch', JSON.stringify({
        pickup:      document.getElementById('pickup')?.value      || '',
        destination: document.getElementById('destination')?.value || '',
        startDate:   fields.startDate?.value || '',
        startTime:   fields.startTime?.value || '',
        endDate:     fields.endDate?.value   || '',
        endTime:     fields.endTime?.value   || '',
        carType:     document.getElementById('carType')?.value     || ''
      }));
    });
  }

})();
