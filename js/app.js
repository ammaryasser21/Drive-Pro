/* =============================================
   DRIVE PRO — Main Application JavaScript
   ============================================= */

/* ── Navbar ────────────────────────────────── */
(function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

/* ── Auth State ────────────────────────────── */
function getUser() {
  try { return JSON.parse(sessionStorage.getItem('driveProUser') || 'null'); } catch { return null; }
}
function setUser(u) { sessionStorage.setItem('driveProUser', JSON.stringify(u)); }
function removeUser() { sessionStorage.removeItem('driveProUser'); }

// Update navbar based on auth
(function updateNavAuth() {
  const user = getUser();
  const loginLink = document.getElementById('navLoginLink');
  const userMenu = document.getElementById('navUserMenu');
  const logoutBtn = document.getElementById('navLogoutBtn');
  const mobileLoginLink = document.getElementById('mobileLoginLink');
  const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');

  if (user) {
    if (loginLink) loginLink.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';
    if (mobileLoginLink) mobileLoginLink.style.display = 'none';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'block';
  } else {
    if (loginLink) loginLink.style.display = '';
    if (userMenu) userMenu.style.display = 'none';
    if (mobileLoginLink) mobileLoginLink.style.display = '';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'none';
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      removeUser();
      window.location.href = 'index.html';
    });
  }
  if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener('click', () => {
      removeUser();
      window.location.href = 'index.html';
    });
  }
})();

/* ── Utility Functions ─────────────────────── */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
}

function calculateDuration(startDate, startTime, endDate, endTime) {
  if (!startDate || !startTime || !endDate || !endTime) return null;
  const start = new Date(`${startDate}T${startTime}`);
  const end   = new Date(`${endDate}T${endTime}`);
  if (end <= start) return { error: true, text: 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية' };
  const diffMs = end - start;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays  = Math.floor(diffHours / 24);
  const remHours  = diffHours % 24;
  let text = '';
  if (diffDays > 0 && remHours > 0) text = `${diffDays} ${diffDays === 1 ? 'يوم' : 'أيام'} و ${remHours} ${remHours === 1 ? 'ساعة' : 'ساعات'}`;
  else if (diffDays > 0) text = `${diffDays} ${diffDays === 1 ? 'يوم' : 'أيام'}`;
  else if (diffHours > 0) text = `${diffHours} ${diffHours === 1 ? 'ساعة' : 'ساعات'}`;
  else text = 'أقل من ساعة';
  return { error: false, text, diffDays, diffHours, totalHours: diffHours };
}

/* ── Cars Data ─────────────────────────────── */
const carsData = [
  {
    id: 'mercedes-s-class',
    name: 'مرسيدس إس كلاس',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1706977384830-df8b515e6b70?w=800&q=80',
    description: 'سيارة فاخرة بمواصفات عالمية تجمع بين الأناقة والراحة القصوى',
    price: 800,
    capacity: 4,
    features: ['مقاعد جلدية فاخرة', 'نظام ملاحة متطور', 'تكييف أوتوماتيكي']
  },
  {
    id: 'bmw-7-series',
    name: 'بي إم دبليو الفئة السابعة',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1734299388217-2ebc605ef43f?w=800&q=80',
    description: 'تقنية ألمانية متقدمة مع أداء استثنائي وراحة لا مثيل لها',
    price: 750,
    capacity: 4,
    features: ['شاشة ترفيهية كبيرة', 'مقاعد مدفأة ومبردة', 'نظام صوتي متطور']
  },
  {
    id: 'lexus-ls',
    name: 'لكزس إل إس',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1657715978164-8a586531686e?w=800&q=80',
    description: 'راحة يابانية فائقة مع تصميم عصري وأداء موثوق',
    price: 700,
    capacity: 4,
    features: ['تحكم صوتي', 'مقاعد مساج', 'إضاءة محيطية']
  },
  {
    id: 'toyota-camry',
    name: 'تويوتا كامري',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1663530079695-f7bea03451bd?w=800&q=80',
    description: 'سيارة عملية وموثوقة بسعر مناسب ومواصفات ممتازة',
    price: 500,
    capacity: 4,
    features: ['نظام أمان متقدم', 'استهلاك وقود اقتصادي', 'مساحة داخلية واسعة']
  },
  {
    id: 'black-sedan',
    name: 'سيدان فاخرة',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1764605206511-7a649d9df63b?w=800&q=80',
    description: 'سيارة أنيقة بتصميم كلاسيكي وأداء قوي',
    price: 600,
    capacity: 4,
    features: ['تصميم عصري', 'راحة فائقة', 'أداء قوي']
  },
  {
    id: 'family-suv',
    name: 'دفع رباعي عائلية',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1735620731955-b047a7122892?w=800&q=80',
    description: 'سيارة دفع رباعي واسعة مثالية للعائلات والرحلات الطويلة',
    price: 650,
    capacity: 7,
    features: ['7 مقاعد', 'مساحة تخزين كبيرة', 'نظام ترفيهي خلفي']
  }
];

function getCarById(id) { return carsData.find(c => c.id === id) || null; }

function getCarTypeLabel(type) {
  const labels = { sedan: 'سيدان', suv: 'دفع رباعي', luxury: 'فاخرة' };
  return labels[type] || type;
}

/* ============================================
   HOME PAGE
   ============================================= */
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

  // Set min dates
  if (fields.startDate) fields.startDate.min = today;
  if (fields.endDate)   fields.endDate.min   = today;

  function updateDuration() {
    const { startDate, startTime, endDate, endTime } = fields;
    const sd = startDate?.value, st = startTime?.value, ed = endDate?.value, et = endTime?.value;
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
        if (icon)  { icon.className  = 'duration-icon error'; icon.innerHTML  = svgAlert(18); }
        if (val)   { val.className   = 'duration-value error'; val.textContent = result.text; }
        if (check) check.style.display = 'none';
      } else {
        durationBox.className = 'duration-box valid full';
        if (icon)  { icon.className  = 'duration-icon valid'; icon.innerHTML  = svgClock(18); }
        if (val)   { val.className   = 'duration-value valid'; val.textContent = result.text; }
        if (check) { check.style.display = ''; check.textContent = '✓ تم الحساب'; }
      }
    }
    validateForm();
  }

  function isFormValid() {
    const sd = fields.startDate?.value, st = fields.startTime?.value;
    const ed = fields.endDate?.value,   et = fields.endTime?.value;
    if (!sd || !st || !ed || !et) return false;
    const r = calculateDuration(sd, st, ed, et);
    return r && !r.error;
  }

  function validateForm() {
    const valid = isFormValid();
    if (searchBtn) {
      searchBtn.disabled = !valid;
    }
    if (errorMsg) {
      const anyFilled = Object.values(fields).some(f => f?.value);
      if (!valid && anyFilled) {
        const sd = fields.startDate?.value, st = fields.startTime?.value;
        const ed = fields.endDate?.value,   et = fields.endTime?.value;
        let msg = '';
        if (!sd || !st || !ed || !et) msg = 'يرجى تعبئة جميع حقول التاريخ والوقت';
        else msg = 'وقت النهاية يجب أن يكون بعد وقت البداية';
        errorMsg.style.display = 'flex';
        errorMsg.querySelector('span').textContent = msg;
      } else {
        errorMsg.style.display = 'none';
      }
    }
  }

  Object.values(fields).forEach(f => {
    if (f) f.addEventListener('change', updateDuration);
    if (f) f.addEventListener('input', updateDuration);
  });

  // Handle end-date min constraint
  if (fields.startDate) {
    fields.startDate.addEventListener('change', () => {
      if (fields.endDate) fields.endDate.min = fields.startDate.value || today;
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
      if (!isFormValid()) { e.preventDefault(); return; }
      // Save form data to session
      sessionStorage.setItem('homeSearch', JSON.stringify({
        pickup:      document.getElementById('pickup')?.value || '',
        destination: document.getElementById('destination')?.value || '',
        startDate:   fields.startDate?.value,
        startTime:   fields.startTime?.value,
        endDate:     fields.endDate?.value,
        endTime:     fields.endTime?.value,
        carType:     document.getElementById('carType')?.value || ''
      }));
    });
  }

  // Render featured cars
  renderFeaturedCars();
})();

function renderFeaturedCars() {
  const wrap = document.getElementById('featuredCarsGrid');
  if (!wrap) return;
  const featured = carsData.slice(0, 4);
  wrap.innerHTML = featured.map(car => `
    <div class="car-card-home">
      <div class="car-card-img">
        <img src="${car.image}" alt="${car.name}" loading="lazy">
        <span class="car-badge car-badge-type">${svgTag(12)} ${getCarTypeLabel(car.type)}</span>
        <span class="car-badge car-badge-price">${car.price} ر.س/يوم</span>
      </div>
      <div class="car-card-body">
        <h3 class="car-card-name">${car.name}</h3>
        <p class="car-card-desc">${car.description}</p>
        <div class="car-card-meta">${svgCar(14)} <span>${car.capacity} ركاب</span></div>
        <a href="booking.html?car=${car.id}" class="btn-book-home">احجز الآن</a>
      </div>
    </div>
  `).join('');
}

/* ============================================
   CARS PAGE
   ============================================= */
(function initCarsPage() {
  const grid = document.getElementById('carsGrid');
  if (!grid) return;

  let filters = { type: 'all', priceRange: 'all', capacity: 'all', search: '', sortBy: 'default' };

  const searchInput = document.getElementById('carSearch');
  const typeSelect  = document.getElementById('filterType');
  const priceSelect = document.getElementById('filterPrice');
  const capSelect   = document.getElementById('filterCap');
  const sortSelect  = document.getElementById('filterSort');
  const countEl     = document.getElementById('resultsCount');
  const filterToggle= document.getElementById('filterToggle');
  const filterGrid  = document.getElementById('filterGridEl');

  if (filterToggle && filterGrid) {
    filterToggle.addEventListener('click', () => {
      const open = filterGrid.classList.toggle('open');
      filterToggle.innerHTML = open
        ? `${svgFilter(18)} إخفاء الفلاتر`
        : `${svgFilter(18)} إظهار الفلاتر`;
    });
  }

  function applyFilters() {
    filters.type       = typeSelect?.value  || 'all';
    filters.priceRange = priceSelect?.value || 'all';
    filters.capacity   = capSelect?.value   || 'all';
    filters.search     = searchInput?.value || '';
    filters.sortBy     = sortSelect?.value  || 'default';
    renderCars();
  }

  [searchInput, typeSelect, priceSelect, capSelect, sortSelect].forEach(el => {
    if (el) el.addEventListener('change', applyFilters);
    if (el && el.tagName === 'INPUT') el.addEventListener('input', applyFilters);
  });

  // Pre-fill search from home
  const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
  if (homeSearch.carType && typeSelect) { typeSelect.value = homeSearch.carType; }

  renderCars();

  function renderCars() {
    let list = carsData.filter(car => {
      const matchType  = filters.type === 'all' || car.type === filters.type;
      const matchPrice = filters.priceRange === 'all'
        || (filters.priceRange === 'budget'  && car.price <= 500)
        || (filters.priceRange === 'mid'     && car.price > 500 && car.price <= 700)
        || (filters.priceRange === 'premium' && car.price > 700);
      const matchCap  = filters.capacity === 'all' || car.capacity.toString() === filters.capacity;
      const matchSrch = !filters.search || car.name.includes(filters.search);
      return matchType && matchPrice && matchCap && matchSrch;
    });

    if (filters.sortBy === 'price-asc')  list.sort((a,b) => a.price - b.price);
    if (filters.sortBy === 'price-desc') list.sort((a,b) => b.price - a.price);

    if (countEl) countEl.innerHTML = `تم العثور على <strong>${list.length}</strong> سيارة`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="no-results" style="grid-column:1/-1">
          ${svgCarBig()}
          <h3>لا توجد نتائج</h3>
          <p>جرب تغيير معايير البحث أو الفلاتر</p>
        </div>`;
      return;
    }

    grid.innerHTML = list.map(car => `
      <div class="car-card">
        <div class="car-img-wrap">
          <img src="${car.image}" alt="${car.name}" loading="lazy">
          <span class="car-badge car-badge-type">${svgTag(12)} ${getCarTypeLabel(car.type)}</span>
          <span class="car-badge car-badge-price">${car.price} ريال/يوم</span>
          <div class="car-capacity-badge">${svgUsers(14)} <span>${car.capacity} ركاب</span></div>
        </div>
        <div class="car-body">
          <h3 class="car-name">${car.name}</h3>
          <p class="car-desc">${car.description}</p>
          <div class="car-features">
            ${car.features.map(f => `<div class="car-feature">${f}</div>`).join('')}
          </div>
          <a href="booking.html?car=${car.id}" class="btn-car-detail">عرض التفاصيل والحجز</a>
        </div>
      </div>
    `).join('');
  }
})();

/* ============================================
   BOOKING PAGE
   ============================================= */
(function initBookingPage() {
  const form = document.getElementById('bookingPageForm');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const carId  = params.get('car') || 'mercedes-s-class';
  const car    = getCarById(carId);

  if (!car) { window.location.href = 'cars.html'; return; }

  // Fill car info
  setElText('carDetailName', car.name);
  setElText('carDetailPrice', `${car.price} ريال/يوم`);
  setElText('carDetailType', getCarTypeLabel(car.type));
  setElText('carDetailCap', `${car.capacity} ركاب`);

  const imgEl = document.getElementById('carDetailImg');
  if (imgEl) imgEl.src = car.image;

  const featWrap = document.getElementById('carDetailFeatures');
  if (featWrap) {
    featWrap.innerHTML = car.features.map(f => `<div class="detail-feature">${f}</div>`).join('');
  }

  // Summary car name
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
  const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
  if (homeSearch.pickup      && fields.pickup)      fields.pickup.value      = homeSearch.pickup;
  if (homeSearch.destination && fields.destination) fields.destination.value = homeSearch.destination;
  if (homeSearch.startDate   && fields.startDate)   fields.startDate.value   = homeSearch.startDate;
  if (homeSearch.startTime   && fields.startTime)   fields.startTime.value   = homeSearch.startTime;
  if (homeSearch.endDate     && fields.endDate)      fields.endDate.value     = homeSearch.endDate;
  if (homeSearch.endTime     && fields.endTime)      fields.endTime.value     = homeSearch.endTime;

  function updateCost() {
    const sd = fields.startDate?.value, st = fields.startTime?.value;
    const ed = fields.endDate?.value,   et = fields.endTime?.value;
    const dur = calculateDuration(sd, st, ed, et);

    const durationEl  = document.getElementById('sumDuration');
    const subtotalEl  = document.getElementById('sumSubtotal');
    const taxEl       = document.getElementById('sumTax');
    const totalEl     = document.getElementById('sumTotal');
    const depositEl   = document.getElementById('sumDeposit');

    if (!dur || dur.error) {
      if (durationEl) durationEl.textContent = '--';
      if (subtotalEl) subtotalEl.textContent  = '-- ريال';
      if (taxEl)      taxEl.textContent        = '-- ريال';
      if (totalEl)    totalEl.textContent      = '-- ريال';
      return;
    }

    const days    = Math.max(1, Math.ceil(dur.totalHours / 24));
    const sub     = days * car.price;
    const tax     = sub * 0.15;
    const total   = sub + tax + 500; // 500 deposit

    if (durationEl) durationEl.textContent = dur.text;
    if (subtotalEl) subtotalEl.textContent  = `${sub.toFixed(0)} ريال`;
    if (taxEl)      taxEl.textContent        = `${tax.toFixed(2)} ريال`;
    if (totalEl)    totalEl.textContent      = `${total.toFixed(2)} ريال`;
    if (depositEl)  depositEl.textContent    = '500.00 ريال';

    return { days, sub, tax, total, duration: dur.text };
  }

  Object.values(fields).forEach(f => {
    if (f) { f.addEventListener('change', updateCost); f.addEventListener('input', updateCost); }
  });
  if (fields.startDate) {
    fields.startDate.addEventListener('change', () => {
      if (fields.endDate) fields.endDate.min = fields.startDate.value || today;
    });
  }
  updateCost();

  // Validation
  function showError(fieldId, msg) {
    const errEl = document.getElementById(fieldId + 'Err');
    const input = document.getElementById(fieldId);
    if (errEl) { errEl.style.display = 'flex'; errEl.querySelector('span').textContent = msg; }
    if (input) input.classList.add('error');
  }
  function clearError(fieldId) {
    const errEl = document.getElementById(fieldId + 'Err');
    const input = document.getElementById(fieldId);
    if (errEl) errEl.style.display = 'none';
    if (input) input.classList.remove('error');
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    ['bPickup','bStartDate','bStartTime','bEndDate','bEndTime'].forEach(id => clearError(id));

    if (!fields.pickup?.value.trim()) { showError('bPickup', 'موقع الانطلاق مطلوب'); valid = false; }
    if (!fields.startDate?.value)     { showError('bStartDate', 'تاريخ البداية مطلوب'); valid = false; }
    if (!fields.startTime?.value)     { showError('bStartTime', 'وقت البداية مطلوب'); valid = false; }
    if (!fields.endDate?.value)       { showError('bEndDate', 'تاريخ النهاية مطلوب'); valid = false; }
    if (!fields.endTime?.value)       { showError('bEndTime', 'وقت النهاية مطلوب'); valid = false; }

    if (valid) {
      const dur = calculateDuration(fields.startDate.value, fields.startTime.value, fields.endDate.value, fields.endTime.value);
      if (!dur || dur.error) { showError('bEndTime', 'وقت النهاية يجب أن يكون بعد وقت البداية'); return; }

      const costInfo = updateCost();
      sessionStorage.setItem('bookingSummary', JSON.stringify({
        carId:           car.id,
        carName:         car.name,
        pickupLocation:  fields.pickup.value,
        destination:     fields.destination?.value || '',
        startDate:       fields.startDate.value,
        startTime:       fields.startTime.value,
        endDate:         fields.endDate.value,
        endTime:         fields.endTime.value,
        duration:        dur.text,
        fullName:        document.getElementById('bFullName')?.value || '',
        phone:           document.getElementById('bPhone')?.value || '',
        email:           document.getElementById('bEmail')?.value || '',
        pickupDate:      formatDate(fields.startDate.value),
        pickupTime:      fields.startTime.value,
        subtotal:        costInfo?.sub || 0,
        tax:             costInfo?.tax || 0,
        total:           costInfo?.total || 0,
      }));
      window.location.href = 'payment.html';
    }
  });
})();

/* ============================================
   LOGIN PAGE
   ============================================= */
(function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const emailInput = document.getElementById('loginEmail');
  const passInput  = document.getElementById('loginPassword');
  const toggleBtn  = document.getElementById('togglePassword');
  const submitBtn  = document.getElementById('loginSubmit');
  const genError   = document.getElementById('loginGenError');
  const btnText    = document.getElementById('loginBtnText');
  const spinner    = document.getElementById('loginSpinner');

  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passInput.type === 'text';
      passInput.type = isText ? 'password' : 'text';
      toggleBtn.innerHTML = isText ? svgEye(20) : svgEyeOff(20);
    });
  }

  function showFieldError(fieldId, msg) {
    const err   = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (err) { err.style.display = 'flex'; err.querySelector('span').textContent = msg; }
    if (input) input.classList.add('error');
  }
  function clearFieldError(fieldId) {
    const err   = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (err) err.style.display = 'none';
    if (input) input.classList.remove('error');
  }

  if (emailInput) emailInput.addEventListener('input', () => clearFieldError('loginEmail'));
  if (passInput)  passInput.addEventListener('input',  () => clearFieldError('loginPassword'));

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    clearFieldError('loginEmail');
    clearFieldError('loginPassword');
    if (genError) genError.style.display = 'none';

    const email = emailInput?.value.trim() || '';
    const pass  = passInput?.value || '';
    let valid   = true;

    if (!email) { showFieldError('loginEmail', 'البريد الإلكتروني مطلوب'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('loginEmail', 'البريد الإلكتروني غير صحيح'); valid = false; }

    if (!pass) { showFieldError('loginPassword', 'كلمة المرور مطلوبة'); valid = false; }
    else if (pass.length < 6) { showFieldError('loginPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'); valid = false; }

    if (!valid) return;

    // Simulate loading
    if (submitBtn) submitBtn.disabled = true;
    if (btnText)   btnText.textContent = 'جاري تسجيل الدخول...';
    if (spinner)   spinner.style.display = 'block';

    await delay(1200);

    // Mock auth: accept any valid email/pass
    setUser({ email, name: email.split('@')[0], loggedIn: true });
    window.location.href = 'index.html';
  });
})();

/* ============================================
   SIGNUP PAGE
   ============================================= */
(function initSignupPage() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  const passInput  = document.getElementById('signupPassword');
  const toggleBtn  = document.getElementById('toggleSignupPassword');

  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passInput.type === 'text';
      passInput.type = isText ? 'password' : 'text';
      toggleBtn.innerHTML = isText ? svgEye(20) : svgEyeOff(20);
    });
  }

  function showErr(id, msg) {
    const err = document.getElementById(id + 'Error');
    const inp = document.getElementById(id);
    if (err) { err.style.display = 'flex'; err.querySelector('span').textContent = msg; }
    if (inp) inp.classList.add('error');
  }
  function clrErr(id) {
    const err = document.getElementById(id + 'Error');
    const inp = document.getElementById(id);
    if (err) err.style.display = 'none';
    if (inp) inp.classList.remove('error');
  }

  ['signupName','signupEmail','signupPhone','signupPassword'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clrErr(id));
  });

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    ['signupName','signupEmail','signupPhone','signupPassword'].forEach(clrErr);

    const name  = document.getElementById('signupName')?.value.trim() || '';
    const email = document.getElementById('signupEmail')?.value.trim() || '';
    const phone = document.getElementById('signupPhone')?.value.trim() || '';
    const pass  = document.getElementById('signupPassword')?.value || '';
    let valid   = true;

    if (!name)  { showErr('signupName',  'الاسم الكامل مطلوب'); valid = false; }
    if (!email) { showErr('signupEmail', 'البريد الإلكتروني مطلوب'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('signupEmail', 'البريد الإلكتروني غير صحيح'); valid = false; }
    if (!phone) { showErr('signupPhone', 'رقم الجوال مطلوب'); valid = false; }
    if (!pass)  { showErr('signupPassword', 'كلمة المرور مطلوبة'); valid = false; }
    else if (pass.length < 6) { showErr('signupPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'); valid = false; }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    await delay(1200);
    setUser({ email, name, phone, loggedIn: true });
    window.location.href = 'index.html';
  });
})();

/* ============================================
   PAYMENT PAGE
   ============================================= */
(function initPaymentPage() {
  const form = document.getElementById('paymentForm');
  if (!form) return;

  const summary = JSON.parse(sessionStorage.getItem('bookingSummary') || 'null');
  if (!summary) { window.location.href = 'cars.html'; return; }

  // Fill summary
  setElText('payCarName',  summary.carName);
  setElText('paySubtotal', `${Number(summary.subtotal).toFixed(0)} ريال`);
  setElText('payTax',      `${Number(summary.tax).toFixed(2)} ريال`);
  setElText('payTotal',    `${Number(summary.total).toFixed(2)} ريال`);

  let payMethod = 'credit';

  // Payment method buttons
  document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      payMethod = this.dataset.method;
      document.querySelectorAll('.pay-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById('panel-' + payMethod);
      if (panel) panel.classList.add('active');
    });
  });

  // Card number formatting
  const cardNum = document.getElementById('cardNumber');
  if (cardNum) {
    cardNum.addEventListener('input', function() {
      let val = this.value.replace(/\D/g, '').slice(0, 16);
      this.value = val.match(/.{1,4}/g)?.join(' ') || val;
    });
  }

  // Expiry formatting
  const expiry = document.getElementById('expiryDate');
  if (expiry) {
    expiry.addEventListener('input', function() {
      let val = this.value.replace(/\D/g, '').slice(0, 4);
      if (val.length >= 3) val = val.slice(0,2) + '/' + val.slice(2);
      this.value = val;
    });
  }

  // CVV
  const cvv = document.getElementById('cvv');
  if (cvv) {
    cvv.addEventListener('input', function() {
      this.value = this.value.replace(/\D/g, '').slice(0, 3);
    });
  }

  // Card name
  const cardName = document.getElementById('cardName');
  if (cardName) {
    cardName.addEventListener('input', function() {
      this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
    });
  }

  function showPayError(id, msg) {
    const err = document.getElementById(id + 'Err');
    const inp = document.getElementById(id);
    if (err) { err.style.display = 'flex'; err.querySelector('span').textContent = msg; }
    if (inp) inp.classList.add('error');
  }
  function clearPayError(id) {
    const err = document.getElementById(id + 'Err');
    const inp = document.getElementById(id);
    if (err) err.style.display = 'none';
    if (inp) inp?.classList.remove('error');
  }

  ['cardNumber','cardName','expiryDate','cvv'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearPayError(id));
  });

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    ['cardNumber','cardName','expiryDate','cvv'].forEach(clearPayError);

    let valid = true;

    if (payMethod === 'credit') {
      const name = cardName?.value.trim() || '';
      const num  = (cardNum?.value || '').replace(/\s/g, '');
      const exp  = expiry?.value || '';
      const cv   = cvv?.value || '';

      if (!name) { showPayError('cardName', 'اسم حامل البطاقة مطلوب'); valid = false; }
      else if (!/^[a-zA-Z\s]+$/.test(name)) { showPayError('cardName', 'اسم حامل البطاقة يجب أن يحتوي على حروف إنجليزية فقط'); valid = false; }

      if (!num) { showPayError('cardNumber', 'رقم البطاقة مطلوب'); valid = false; }
      else if (num.length !== 16 || !/^\d+$/.test(num)) { showPayError('cardNumber', 'رقم البطاقة يجب أن يكون 16 رقماً'); valid = false; }

      if (!exp) { showPayError('expiryDate', 'تاريخ الانتهاء مطلوب'); valid = false; }
      else if (!/^\d{2}\/\d{2}$/.test(exp)) { showPayError('expiryDate', 'تنسيق التاريخ يجب أن يكون MM/YY'); valid = false; }
      else {
        const [m, y] = exp.split('/');
        const mn = parseInt(m, 10), yn = parseInt(y, 10) + 2000;
        if (mn < 1 || mn > 12) { showPayError('expiryDate', 'الشهر غير صحيح (01–12)'); valid = false; }
        else {
          const now = new Date(), cy = now.getFullYear(), cm = now.getMonth() + 1;
          if (yn < cy || (yn === cy && mn < cm)) { showPayError('expiryDate', 'البطاقة منتهية الصلاحية'); valid = false; }
        }
      }

      if (!cv) { showPayError('cvv', 'CVV مطلوب'); valid = false; }
      else if (cv.length !== 3) { showPayError('cvv', 'CVV يجب أن يكون 3 أرقام'); valid = false; }
    }

    if (!valid) return;

    const submitBtn = document.getElementById('paySubmitBtn');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'جاري المعالجة...'; }

    await delay(1500);

    sessionStorage.setItem('confirmedBooking', JSON.stringify({
      ...summary,
      paymentMethod: payMethod,
      confirmationNumber: 'CAR' + Date.now(),
      paymentDate: new Date().toISOString(),
    }));
    window.location.href = 'confirmation.html';
  });
})();

/* ============================================
   CONFIRMATION PAGE
   ============================================= */
(function initConfirmationPage() {
  const wrap = document.getElementById('confirmationContent');
  if (!wrap) return;

  const booking = JSON.parse(sessionStorage.getItem('confirmedBooking') || 'null');
  if (!booking) { window.location.href = 'cars.html'; return; }

  setElText('confNumber',   booking.confirmationNumber);
  setElText('confCarName',  booking.carName);
  setElText('confPickup',   booking.pickupLocation);
  setElText('confDate',     booking.pickupDate || formatDate(booking.startDate));
  setElText('confTime',     booking.pickupTime || booking.startTime);
  setElText('confName',     booking.fullName);
  setElText('confPhone',    booking.phone);
  setElText('confEmail',    booking.email || '');
  setElText('confTotal',    `${Number(booking.total).toFixed(2)} ريال`);

  if (booking.destination) {
    const destEl = document.getElementById('confDestWrap');
    if (destEl) destEl.style.display = 'flex';
    setElText('confDest', booking.destination);
  }

  wrap.style.display = 'block';

  // Print / share
  const printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());
})();

/* ── Helpers ───────────────────────────────── */
function setElText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ── SVG Icons ─────────────────────────────── */
function svgClock(s=20) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
}
function svgAlert(s=20) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
}
function svgTag(s=16) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`;
}
function svgCar(s=16) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`;
}
function svgUsers(s=16) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
}
function svgFilter(s=18) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`;
}
function svgEye(s=20) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
}
function svgEyeOff(s=20) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
}
function svgCarBig() {
  return `<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`;
}
