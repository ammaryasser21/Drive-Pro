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

})();
