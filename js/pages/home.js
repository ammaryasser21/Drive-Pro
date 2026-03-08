/* ═══════════════════════════════════════════════
   DRIVE PRO — Home Page
   Booking form duration calc + featured cars render.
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
    const valid    = isFormValid();
    const anyFilled = Object.values(fields).some(f => f?.value);

    if (errorMsg) {
      if (!valid && anyFilled) {
        const { startDate, startTime, endDate, endTime } = fields;
        const sd = startDate?.value, st = startTime?.value;
        const ed = endDate?.value,   et = endTime?.value;
        let msg = (!sd || !st || !ed || !et)
          ? 'يرجى تعبئة جميع حقول التاريخ والوقت'
          : 'وقت النهاية يجب أن يكون بعد وقت البداية';
        errorMsg.style.display = 'flex';
        const spanEl = errorMsg.querySelector('span');
        if (spanEl) spanEl.textContent = msg;
      } else {
        errorMsg.style.display = 'none';
      }
    }
  }

  // Attach change listeners
  Object.values(fields).forEach(f => {
    if (!f) return;
    f.addEventListener('change', updateDuration);
    f.addEventListener('input',  updateDuration);
  });

  if (fields.startDate) {
    fields.startDate.addEventListener('change', () => {
      if (fields.endDate) fields.endDate.min = fields.startDate.value || today;
    });
  }

  // Save search data on button click
  if (searchBtn) {
    searchBtn.addEventListener('click', e => {
      if (!isFormValid()) { e.preventDefault(); return; }
      sessionStorage.setItem('homeSearch', JSON.stringify({
        pickup:      document.getElementById('pickup')?.value || '',
        destination: document.getElementById('destination')?.value || '',
        startDate:   fields.startDate?.value || '',
        startTime:   fields.startTime?.value || '',
        endDate:     fields.endDate?.value || '',
        endTime:     fields.endTime?.value || '',
        carType:     document.getElementById('carType')?.value || ''
      }));
    });
  }

  // Render featured cars (first 4)
  renderFeaturedCars();
})();

/**
 * Renders the first 4 cars from carsData into the featured cars grid.
 */
function renderFeaturedCars() {
  const wrap = document.getElementById('featuredCarsGrid');
  if (!wrap) return;

  const featured = carsData.slice(0, 4);
  wrap.innerHTML = featured.map(car => `
    <div class="car-card-home">
      <div class="car-card-img">
        <img src="${car.image}" alt="${car.name} - سيارة للتأجير" loading="lazy" width="400" height="180">
        <span class="car-badge car-badge-type">${svgTag(12)} ${getCarTypeLabel(car.type)}</span>
        <span class="car-badge car-badge-price">${car.price} ر.س/يوم</span>
      </div>
      <div class="car-card-body">
        <h3 class="car-card-name">${car.name}</h3>
        <p class="car-card-desc">${car.description}</p>
        <div class="car-card-meta">${svgCar(14)} <span>${car.capacity} ركاب</span></div>
        <a href="/templates/booking/index.html?car=${car.id}" class="btn-book-home">احجز الآن</a>
      </div>
    </div>
  `).join('');
}
