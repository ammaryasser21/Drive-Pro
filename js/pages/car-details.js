/* ═══════════════════════════════════════════════
   DRIVE PRO — Car Details Page
   ALIVE: gallery thumbnail switching + live price preview.
   Car data is FROZEN in HTML (Rule 3).
   ═══════════════════════════════════════════════ */

'use strict';

(function initCarDetailsPage() {

  /* ── Gallery thumbnail switching — ALIVE ─ */
  const mainImg = document.getElementById('cdMainImg');
  const thumbs  = document.querySelectorAll('.cd-thumb');

  if (mainImg && thumbs.length > 0) {
    thumbs.forEach(btn => {
      btn.addEventListener('click', () => {
        // Deactivate all
        thumbs.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        // Activate clicked
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        // Crossfade to new image
        const newSrc = btn.dataset.src || btn.querySelector('img')?.src;
        if (newSrc) {
          mainImg.style.opacity = '0';
          mainImg.style.transition = 'opacity 0.18s ease';
          setTimeout(() => {
            mainImg.src           = newSrc;
            mainImg.style.opacity = '1';
          }, 180);
        }
      });
    });
  }

  /* ── Live price preview in sidebar — ALIVE ─ */
  const startDateEl    = document.getElementById('cdStartDate');
  const endDateEl      = document.getElementById('cdEndDate');
  const pricePreviewEl = document.getElementById('cdPricePreview');
  const today          = new Date().toISOString().split('T')[0];

  // Read price from frozen HTML (800 ريال/يوم → 800)
  const priceText = document.getElementById('cdCarPrice')?.textContent || '800';
  const pricePerDay = parseInt(priceText.replace(/\D/g, ''), 10) || 800;

  if (startDateEl) startDateEl.min = today;
  if (endDateEl)   endDateEl.min   = today;

  function updateSidebarPrice() {
    if (!startDateEl || !endDateEl || !pricePreviewEl) return;
    const sd = startDateEl.value, ed = endDateEl.value;

    if (!sd || !ed) {
      pricePreviewEl.innerHTML = '';
      return;
    }

    const days = Math.max(1, Math.ceil((new Date(ed) - new Date(sd)) / (1000 * 60 * 60 * 24)));
    if (new Date(ed) <= new Date(sd)) { pricePreviewEl.innerHTML = ''; return; }

    const sub   = days * pricePerDay;
    const tax   = sub * 0.15;
    const total = sub + tax + 500;

    pricePreviewEl.innerHTML = `
      <div class="sidebar-price-row">
        <span>${days} ${days === 1 ? 'يوم' : 'أيام'} × ${pricePerDay.toLocaleString('ar-SA')} ريال</span>
        <span>${sub.toLocaleString('ar-SA')} ريال</span>
      </div>
      <div class="sidebar-price-row">
        <span>ضريبة القيمة المضافة 15%</span>
        <span>${tax.toFixed(0)} ريال</span>
      </div>
      <div class="sidebar-price-row">
        <span>مبلغ الضمان</span>
        <span>500 ريال</span>
      </div>
      <div class="sidebar-price-total">
        <span>الإجمالي</span>
        <span>${total.toFixed(0)} ريال</span>
      </div>
    `;
  }

  if (startDateEl) startDateEl.addEventListener('change', updateSidebarPrice);
  if (endDateEl)   endDateEl.addEventListener('change',   updateSidebarPrice);

  if (startDateEl) {
    startDateEl.addEventListener('change', () => {
      if (endDateEl) endDateEl.min = startDateEl.value || today;
    });
  }

})();
