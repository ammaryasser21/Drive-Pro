/* ═══════════════════════════════════════════════
   DRIVE PRO — Cars Page
   Filter toggle (visual UI only — cards stay frozen).
   ═══════════════════════════════════════════════ */

'use strict';

(function initCarsPage() {
  const filterToggle = document.getElementById('filterToggle');
  const filterGrid   = document.getElementById('filterGridEl');
  const sortSelect   = document.getElementById('filterSort');
  const typeSelect   = document.getElementById('filterType');

  /* ── Filter toggle (mobile) — ALIVE ─── */
  if (filterToggle && filterGrid) {
    filterToggle.addEventListener('click', () => {
      const open = filterGrid.classList.toggle('open');
      filterToggle.innerHTML = open
        ? `${svgFilter(18)} إخفاء الفلاتر`
        : `${svgFilter(18)} إظهار الفلاتر`;
    });
  }

  /* ── Sort dropdown visual state — ALIVE ─ */
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      // Visual: update active appearance only — card order stays frozen
      sortSelect.classList.add('sort-applied');
    });
  }

  /* ── Filter dropdowns visual state — ALIVE ─ */
  [document.getElementById('filterType'),
   document.getElementById('filterPrice'),
   document.getElementById('filterCap')].forEach(sel => {
    if (!sel) return;
    sel.addEventListener('change', () => {
      sel.classList.add('filter-applied');
    });
  });

  /* ── Search input visual state — ALIVE ─ */
  const searchInput = document.getElementById('carSearch');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(() => {
      // Visual feedback only — cards are frozen HTML
      const query = searchInput.value.trim();
      const countEl = document.getElementById('resultsCount');
      if (countEl && !query) {
        countEl.innerHTML = `تم العثور على <strong>12</strong> سيارة`;
      }
    }, 300));
  }

  /* ── Pre-fill from home search ────────── */
  try {
    const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
    if (homeSearch.carType && typeSelect) {
      typeSelect.value = homeSearch.carType;
    }
  } catch {}
})();
