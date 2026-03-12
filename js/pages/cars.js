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
  const searchBtn   = document.getElementById('searchBtn');

  function triggerSearch() {
    const query = searchInput.value.trim();
    if (query) {
      console.log('Searching for:', query);
      // In a real app, this would filter the grid or redirect
      // For now, we simulate a search action
      searchInput.classList.add('search-active');
      setTimeout(() => searchInput.classList.remove('search-active'), 500);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', debounce(() => {
      // Visual feedback only — cards are frozen HTML
      const query = searchInput.value.trim();
      const countEl = document.getElementById('resultsCount');
      if (countEl && !query) {
        countEl.innerHTML = `تم العثور على <strong>12</strong> سيارة`;
      }
    }, 300));

    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        triggerSearch();
      }
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', triggerSearch);
  }

  /* ── Pre-fill from home search ────────── */
  try {
    const homeSearch = JSON.parse(sessionStorage.getItem('homeSearch') || '{}');
    if (homeSearch.carType && typeSelect) {
      typeSelect.value = homeSearch.carType;
    }
  } catch {}

  /* ── Pre-fill search from URL query ───── */
  const urlParams = new URLSearchParams(window.location.search);
  const queryParam = urlParams.get('q');
  if (queryParam && searchInput) {
    searchInput.value = queryParam;
    triggerSearch();
  }
})();
