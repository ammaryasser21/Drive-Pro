/* ═══════════════════════════════════════════════
   DRIVE PRO — Booking Page
   Fills car details & computes live cost summary.
   ═══════════════════════════════════════════════ */

'use strict';

(function initBookingPage() {
  const form = document.getElementById('bookingPageForm');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const carId  = params.get('car') || 'mercedes-s-class';
  const car    = getCarById(carId);

  if (!car) {
    window.location.href = '/templates/cars/index.html';
    return;
  }

  // Fill car info into the page
  setElText('carDetailName',  car.name);
  setElText('carDetailName2', car.name);
  setElText('carDetailType',  getCarTypeLabel(car.type));
  setElText('carDetailPrice', `${car.price} ريال/يوم`);
  setElText('carDetailCap',   `${car.capacity} ركاب`);

  // Update page title with car name
  document.title = `حجز ${car.name} — DRIVE PRO`;

  // Breadcrumb dynamic name
  setElText('carBreadcrumbName', car.name);

  const imgEl = document.getElementById('carDetailImg');
  if (imgEl) {
    imgEl.src = car.image;
    imgEl.alt = `${car.name} - للتأجير مع سائق`;
  }

  const featWrap = document.getElementById('carDetailFeatures');
  if (featWrap) {
    featWrap.innerHTML = car.features
      .map(f => `<div class="detail-feature">${f}</div>`)
      .join('');
  }

  setElText('sumCarName', car.name);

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

  // Pre-fill from home search
  try {
    const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
    if (homeSearch.pickup      && fields.pickup)      fields.pickup.value      = homeSearch.pickup;
    if (homeSearch.destination && fields.destination) fields.destination.value = homeSearch.destination;
    if (homeSearch.startDate   && fields.startDate)   fields.startDate.value   = homeSearch.startDate;
    if (homeSearch.startTime   && fields.startTime)   fields.startTime.value   = homeSearch.startTime;
    if (homeSearch.endDate     && fields.endDate)      fields.endDate.value     = homeSearch.endDate;
    if (homeSearch.endTime     && fields.endTime)      fields.endTime.value     = homeSearch.endTime;
  } catch {}

  /* ── Live cost computation — ALIVE ──── */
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
    const sub     = days * car.price;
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

  /* ── Field validation helpers ────────── */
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

  /* ── Form submit — ALIVE (validation) ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    ['bPickup', 'bStartDate', 'bStartTime', 'bEndDate', 'bEndTime'].forEach(clearError);

    let valid = true;

    if (!fields.pickup?.value.trim())  { showError('bPickup',    'موقع الانطلاق مطلوب');    valid = false; }
    if (!fields.startDate?.value)      { showError('bStartDate', 'تاريخ البداية مطلوب');    valid = false; }
    if (!fields.startTime?.value)      { showError('bStartTime', 'وقت البداية مطلوب');      valid = false; }
    if (!fields.endDate?.value)        { showError('bEndDate',   'تاريخ النهاية مطلوب');    valid = false; }
    if (!fields.endTime?.value)        { showError('bEndTime',   'وقت النهاية مطلوب');      valid = false; }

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

    // Save booking summary to session (will be read by payment page)
    sessionStorage.setItem('bookingSummary', JSON.stringify({
      carId:          car.id,
      carName:        car.name,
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

    window.location.href = '/templates/payment/index.html';
  });
})();
