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

  // Initialize Flatpickr for date and time inputs
  if (typeof flatpickr !== 'undefined') {
    const flatpickrOptions = {
      locale: "ar",
      disableMobile: true,
      onChange: updateDuration
    };

    if (fields.startDate) {
      flatpickr(fields.startDate, {
        ...flatpickrOptions,
        minDate: "today",
        onChange: function(selectedDates, dateStr) {
          if (fields.endDate && fields.endDate._flatpickr) {
            fields.endDate._flatpickr.set('minDate', dateStr);
          }
          updateDuration();
        }
      });
    }

    if (fields.endDate) {
      flatpickr(fields.endDate, {
        ...flatpickrOptions,
        minDate: "today"
      });
    }

    if (fields.startTime) {
      flatpickr(fields.startTime, {
        ...flatpickrOptions,
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: false
      });
    }

    if (fields.endTime) {
      flatpickr(fields.endTime, {
        ...flatpickrOptions,
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: false
      });
    }
  }

  /* ── Duration display — ALIVE ──────── */
  function updateDuration() {
    const { startDate, startTime, endDate, endTime } = fields;
    const sd = startDate?.value, st = startTime?.value;
    const ed = endDate?.value,   et = endTime?.value;
    
    // Only calculate if we have both dates. Times can be optional for the "box" 
    // but the calculation needs them or defaults.
    if (!sd || !ed) {
      if (durationBox) durationBox.style.display = 'none';
      validateForm();
      return;
    }

    const result = calculateDuration(sd, st || "00:00", ed, et || "00:00");

    if (!result) {
      if (durationBox) durationBox.style.display = 'none';
      validateForm();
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
    
    // All fields are required for a valid search
    if (!sd || !st || !ed || !et) return false;
    
    const r = calculateDuration(sd, st, ed, et);
    return r && !r.error;
  }

  function validateForm() {
    const valid     = isFormValid();
    const fieldsArr = Object.values(fields);
    const anyFilled = fieldsArr.some(f => f?.value);
    const allFilled = fieldsArr.every(f => f?.value);

    if (errorMsg) {
      if (!valid && anyFilled) {
        const { startDate, startTime, endDate, endTime } = fields;
        const sd = startDate?.value, st = startTime?.value;
        const ed = endDate?.value,   et = endTime?.value;
        
        let msg = '';
        if (!allFilled) {
          msg = 'يرجى تعبئة جميع حقول التاريخ والوقت';
        } else {
          const r = calculateDuration(sd, st, ed, et);
          if (r && r.error) {
            msg = r.text;
          }
        }

        if (msg) {
          errorMsg.style.display = 'flex';
          const span = errorMsg.querySelector('span');
          if (span) span.textContent = msg;
        } else {
          errorMsg.style.display = 'none';
        }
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
  document.querySelectorAll('.input-wrap .input-icon-left').forEach(icon => {
    icon.addEventListener('click', () => {
      const input = icon.nextElementSibling;
      if (input) {
        if (input._flatpickr) {
          input._flatpickr.open();
        } else if (input.type === 'date' || input.type === 'time' || input.type === 'text') {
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
      }
    });
  });

  // Trigger select when clicking the icon or arrow
  document.querySelectorAll('.select-wrap .input-icon-left, .select-wrap .select-arrow').forEach(el => {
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
      if (!isFormValid()) {
        e.preventDefault();
        // Force show error if user clicks search with invalid form
        const fieldsArr = Object.values(fields);
        const allFilled = fieldsArr.every(f => f?.value);
        
        if (errorMsg) {
          errorMsg.style.display = 'flex';
          const span = errorMsg.querySelector('span');
          if (span) {
            if (!allFilled) {
              span.textContent = 'يرجى تعبئة جميع حقول التاريخ والوقت';
            } else {
              const { startDate, startTime, endDate, endTime } = fields;
              const r = calculateDuration(startDate.value, startTime.value, endDate.value, endTime.value);
              if (r && r.error) span.textContent = r.text;
            }
          }
        }
        return;
      }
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
