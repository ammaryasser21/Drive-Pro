/* ═══════════════════════════════════════════════
   DRIVE PRO — Confirmation Page
   Print button + confetti animation.
   ═══════════════════════════════════════════════ */

'use strict';

(function initConfirmationPage() {
  // The confirmation page shows HARDCODED data per Rule 3.
  // The content is already in the HTML.

  /* ── Print button — ALIVE ─────────────── */
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ── Share button — ALIVE ─────────────── */
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const confNum = document.getElementById('confNumber')?.textContent || '';
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'تأكيد الحجز - DRIVE PRO',
            text: `تم تأكيد حجزي رقم ${confNum}! درايف برو - تأجير سيارات فاخرة`,
          });
        } catch {}
      } else {
        // Fallback: copy to clipboard
        try {
          await navigator.clipboard.writeText(confNum);
          showCopiedFeedback(shareBtn);
        } catch {
          alert(`رقم الحجز: ${confNum}`);
        }
      }
    });
  }

  /* ── Simple confetti burst ─────────────── */
  function launchConfetti() {
    const colors = ['#2C5F6F', '#D4AF37', '#16A34A', '#FFFFFF'];
    const count  = 60;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: fixed;
        top: -10px;
        left: ${Math.random() * 100}vw;
        width: ${4 + Math.random() * 6}px;
        height: ${4 + Math.random() * 6}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: confettiFall ${1.5 + Math.random() * 2}s ease-in forwards;
        animation-delay: ${Math.random() * 0.8}s;
      `;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }
  }

  // Inject confetti keyframes once
  if (!document.getElementById('confettiStyle')) {
    const style = document.createElement('style');
    style.id = 'confettiStyle';
    style.textContent = `
      @keyframes confettiFall {
        to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // Launch confetti on load
  launchConfetti();
})();

/**
 * Shows a brief "تم النسخ" feedback on the share button.
 * @param {HTMLElement} btn
 */
function showCopiedFeedback(btn) {
  const original = btn.innerHTML;
  btn.textContent = 'تم النسخ ✓';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.disabled = false;
  }, 2000);
}
