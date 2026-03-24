/* ═══════════════════════════════════════════════
   DRIVE PRO — Booking Page
   ALIVE: form validation + live cost calculation.
   Car data is FROZEN in HTML (Rule 3).
   ═══════════════════════════════════════════════ */

'use strict';

(function initBookingPage() {
  const form = document.getElementById('bookingPageForm');
  if (!form) return;

  // Read frozen car price from HTML
  const priceText   = document.getElementById('carDetailPrice')?.textContent || '800';
  const pricePerDay = parseInt(priceText.replace(/\D/g, ''), 10) || 800;

  const today = new Date().toISOString().split('T')[0];
  const fields = {
    pickup:      document.getElementById('bPickup'),
    destination: document.getElementById('bDestination'),
    startDate:   document.getElementById('bStartDate'),
    startTime:   document.getElementById('bStartTime'),
    endDate:     document.getElementById('bEndDate'),
    endTime:     document.getElementById('bEndTime'),
  };

  if (fields.startDate) fields.startDate.min = today;
  if (fields.endDate)   fields.endDate.min   = today;

  // Initialize Flatpickr for date and time inputs
  if (typeof flatpickr !== 'undefined') {
    const flatpickrOptions = {
      locale: "ar",
      disableMobile: true,
      onChange: updateCost
    };

    if (fields.startDate) {
      flatpickr(fields.startDate, {
        ...flatpickrOptions,
        minDate: "today",
        onChange: function(selectedDates, dateStr) {
          if (fields.endDate && fields.endDate._flatpickr) {
            fields.endDate._flatpickr.set('minDate', dateStr);
          }
          updateCost();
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

  // Pre-fill from home search session if available
  try {
    const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
    if (homeSearch.pickup      && fields.pickup)      fields.pickup.value      = homeSearch.pickup;
    if (homeSearch.destination && fields.destination) fields.destination.value = homeSearch.destination;
    if (homeSearch.startDate   && fields.startDate)   fields.startDate.value   = homeSearch.startDate;
    if (homeSearch.startTime   && fields.startTime)   fields.startTime.value   = homeSearch.startTime;
    if (homeSearch.endDate     && fields.endDate)      fields.endDate.value     = homeSearch.endDate;
    if (homeSearch.endTime     && fields.endTime)      fields.endTime.value     = homeSearch.endTime;
  } catch {}

  /* ── Live cost calculation — ALIVE ────── */
  function updateCost() {
    const sd = fields.startDate?.value, st = fields.startTime?.value;
    const ed = fields.endDate?.value,   et = fields.endTime?.value;
    const dur = calculateDuration(sd, st, ed, et);

    const durationEl = document.getElementById('sumDuration');
    const subtotalEl = document.getElementById('sumSubtotal');
    const taxEl      = document.getElementById('sumTax');
    const totalEl    = document.getElementById('sumTotal');

    if (!dur || dur.error) {
      if (durationEl) durationEl.textContent = '--';
      if (subtotalEl) subtotalEl.textContent  = '-- ريال';
      if (taxEl)      taxEl.textContent        = '-- ريال';
      if (totalEl)    totalEl.textContent      = '-- ريال';
      return null;
    }

    const days    = Math.max(1, Math.ceil(dur.totalHours / 24));
    const sub     = days * pricePerDay;
    const tax     = sub * 0.15;
    const total   = sub + tax + 500;

    if (durationEl) durationEl.textContent = dur.text;
    if (subtotalEl) subtotalEl.textContent  = `${sub.toLocaleString('ar-SA')} ريال`;
    if (taxEl)      taxEl.textContent       = `${tax.toFixed(2)} ريال`;
    if (totalEl)    totalEl.textContent     = `${total.toFixed(2)} ريال`;

    return { days, sub, tax, total, duration: dur.text };
  }

  Object.values(fields).forEach(f => {
    if (!f) return;
    f.addEventListener('change', updateCost);
    f.addEventListener('input',  updateCost);
  });

  if (fields.startDate) {
    fields.startDate.addEventListener('change', () => {
      if (fields.endDate) fields.endDate.min = fields.startDate.value || today;
    });
  }
  updateCost();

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

  /* ── Field error helpers ────────────── */
  function showError(fieldId, msg) {
    const errEl = document.getElementById(fieldId + 'Err');
    const input = document.getElementById(fieldId);
    if (errEl) {
      errEl.style.display = 'flex';
      const span = errEl.querySelector('span');
      if (span) span.textContent = msg;
    }
    if (input) input.classList.add('error');
  }
  function clearError(fieldId) {
    const errEl = document.getElementById(fieldId + 'Err');
    const input = document.getElementById(fieldId);
    if (errEl) errEl.style.display = 'none';
    if (input) input.classList.remove('error');
  }

  ['bPickup', 'bStartDate', 'bStartTime', 'bEndDate', 'bEndTime', 'bFullName', 'bPhone', 'bEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        if (id === 'bPhone') {
          el.value = el.value.replace(/\D/g, '').slice(0, 10);
        }
        clearError(id);
      });
    }
  });

  /* ── Form submit — ALIVE validation ─── */
  form.addEventListener('submit', e => {
    e.preventDefault();
    ['bPickup', 'bStartDate', 'bStartTime', 'bEndDate', 'bEndTime', 'bFullName', 'bPhone', 'bEmail'].forEach(clearError);

    let valid = true;
    if (!fields.pickup?.value.trim())  { showError('bPickup',    'موقع الانطلاق مطلوب');    valid = false; }
    if (!fields.startDate?.value)      { showError('bStartDate', 'تاريخ البداية مطلوب');    valid = false; }
    if (!fields.startTime?.value)      { showError('bStartTime', 'وقت البداية مطلوب');      valid = false; }
    if (!fields.endDate?.value)        { showError('bEndDate',   'تاريخ النهاية مطلوب');    valid = false; }
    if (!fields.endTime?.value)        { showError('bEndTime',   'وقت النهاية مطلوب');      valid = false; }

    // Client details validation
    const fullName = document.getElementById('bFullName');
    const phone    = document.getElementById('bPhone');
    const email    = document.getElementById('bEmail');

    if (!fullName?.value.trim()) { showError('bFullName', 'الاسم الكامل مطلوب'); valid = false; }
    if (!phone?.value.trim()) {
      showError('bPhone', 'رقم الجوال مطلوب');
      valid = false;
    } else if (!isSaudiMobile(phone.value.trim())) {
      showError('bPhone', 'صيغة الجوال يجب أن تكون 05xxxxxxxx');
      valid = false;
    }
    
    if (email?.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError('bEmail', 'البريد الإلكتروني غير صحيح');
      valid = false;
    }

    if (!valid) return;

    const dur = calculateDuration(
      fields.startDate.value, fields.startTime.value,
      fields.endDate.value,   fields.endTime.value
    );
    if (!dur || dur.error) {
      showError('bEndTime', 'وقت النهاية يجب أن يكون بعد وقت البداية');
      return;
    }

    const costInfo = updateCost();

    // Read frozen car name from page HTML
    const carName = document.getElementById('carDetailName2')?.textContent || 'مرسيدس إس كلاس 2024';

    // Save booking summary for next steps
    sessionStorage.setItem('bookingSummary', JSON.stringify({
      carId:          'mercedes-s-class',
      carName,
      pickupLocation: fields.pickup.value,
      destination:    fields.destination?.value || '',
      startDate:      fields.startDate.value,
      startTime:      fields.startTime.value,
      endDate:        fields.endDate.value,
      endTime:        fields.endTime.value,
      duration:       dur.text,
      fullName:       document.getElementById('bFullName')?.value || '',
      phone:          document.getElementById('bPhone')?.value    || '',
      email:          document.getElementById('bEmail')?.value    || '',
      pickupDate:     formatDate(fields.startDate.value),
      pickupTime:     fields.startTime.value,
      subtotal:       costInfo?.sub   || 0,
      tax:            costInfo?.tax   || 0,
      total:          costInfo?.total || 0,
    }));

    window.location.href = '/templates/booking-summary/index.html';
  });

})();
