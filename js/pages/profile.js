/* ═══════════════════════════════════════════════
   DRIVE PRO — Profile Page
   Tabs, edit mode + inline password, address forms.
   All displayed data is FROZEN per Rule 3.
   ═══════════════════════════════════════════════ */

'use strict';

(function initProfilePage() {

  /* ════════════════════════════════════════
     TAB NAVIGATION — ALIVE
     ════════════════════════════════════════ */
  const tabBtns   = document.querySelectorAll('.profile-tab-btn');
  const tabPanels = document.querySelectorAll('.profile-tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      tabPanels.forEach(p => { p.classList.remove('active'); p.setAttribute('hidden', ''); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(`panel-${target}`);
      if (panel) { panel.classList.add('active'); panel.removeAttribute('hidden'); }
    });
  });

  /* ════════════════════════════════════════
     PERSONAL INFO — EDIT MODE — ALIVE
     Password section revealed only in edit mode.
     ════════════════════════════════════════ */
  const editBtn        = document.getElementById('editInfoBtn');
  const saveBtn        = document.getElementById('saveInfoBtn');
  const cancelBtn      = document.getElementById('cancelInfoBtn');
  const infoFields     = document.querySelectorAll('.profile-info-field');
  const infoEdits      = document.querySelectorAll('.profile-info-edit');
  const editActions    = document.getElementById('editActions');
  const passwordSection = document.getElementById('passwordSection');
  const saveSuccessEl  = document.getElementById('saveSuccess');

  function enterEditMode() {
    infoFields.forEach(f => f.style.display = 'none');
    infoEdits.forEach(f  => f.style.display  = '');
    if (editBtn)          editBtn.style.display          = 'none';
    if (editActions)      editActions.style.display      = 'flex';
    if (passwordSection)  passwordSection.style.display  = 'block';
  }

  function exitEditMode() {
    infoFields.forEach(f => f.style.display = '');
    infoEdits.forEach(f  => f.style.display  = 'none');
    if (editBtn)         editBtn.style.display         = '';
    if (editActions)     editActions.style.display     = 'none';
    if (passwordSection) passwordSection.style.display = 'none';
    // Clear password fields on exit
    ['currentPassword', 'newPassword', 'confirmPassword'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.value = ''; el.classList.remove('error'); }
    });
    document.querySelectorAll('.pass-error').forEach(e => e.style.display = 'none');
    const passMsg = document.getElementById('passSuccessMsg');
    if (passMsg) passMsg.style.display = 'none';
  }

  if (editBtn)   editBtn.addEventListener('click', enterEditMode);
  if (cancelBtn) cancelBtn.addEventListener('click', exitEditMode);

  /* Save personal info — shows success then RESETS to frozen data */
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      // Validate password fields only if filled
      const cur  = document.getElementById('currentPassword')?.value || '';
      const newP = document.getElementById('newPassword')?.value     || '';
      const conf = document.getElementById('confirmPassword')?.value || '';

      let passValid = true;
      document.querySelectorAll('.pass-error').forEach(e => e.style.display = 'none');
      ['currentPassword', 'newPassword', 'confirmPassword'].forEach(id => {
        document.getElementById(id)?.classList.remove('error');
      });

      // Only validate password if the user started filling it
      if (cur || newP || conf) {
        if (!cur)  { showPassErr('currentPasswordErr', 'currentPassword', 'كلمة المرور الحالية مطلوبة'); passValid = false; }
        if (!newP) { showPassErr('newPasswordErr',     'newPassword',     'كلمة المرور الجديدة مطلوبة'); passValid = false; }
        else if (newP.length < 6) { showPassErr('newPasswordErr', 'newPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'); passValid = false; }
        if (!conf) { showPassErr('confirmPasswordErr', 'confirmPassword', 'تأكيد كلمة المرور مطلوب'); passValid = false; }
        else if (newP !== conf) { showPassErr('confirmPasswordErr', 'confirmPassword', 'كلمة المرور وتأكيدها غير متطابقتين'); passValid = false; }
      }

      if (!passValid) return;

      saveBtn.disabled = true;
      saveBtn.textContent = 'جاري الحفظ...';

      await delay(1000);

      // Exit edit mode (data stays FROZEN)
      exitEditMode();
      saveBtn.disabled  = false;
      saveBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> حفظ التغييرات`;

      // Show success
      if (saveSuccessEl) {
        saveSuccessEl.style.display = 'flex';
        // If password was filled, also show password success
        if (cur && newP && conf) {
          const pMsg = document.getElementById('passSuccessMsg');
          if (pMsg) { pMsg.style.display = 'flex'; }
        }
        setTimeout(() => {
          saveSuccessEl.style.display = 'none';
          const pMsg = document.getElementById('passSuccessMsg');
          if (pMsg) pMsg.style.display = 'none';
        }, 4000);
      }
    });
  }

  function showPassErr(errId, inputId, msg) {
    const errEl  = document.getElementById(errId);
    const input  = document.getElementById(inputId);
    if (errEl) { errEl.textContent = msg; errEl.style.display = 'flex'; }
    if (input) input.classList.add('error');
  }

  /* ── Password toggles — ALIVE ────────── */
  [['toggleCurPass', 'currentPassword'],
   ['toggleNewPass', 'newPassword'],
   ['toggleConfPass', 'confirmPassword']
  ].forEach(([btnId, inputId]) => {
    const toggleEl = document.getElementById(btnId);
    const inputEl  = document.getElementById(inputId);
    if (toggleEl && inputEl) {
      toggleEl.addEventListener('click', () => {
        const isText = inputEl.type === 'text';
        inputEl.type = isText ? 'password' : 'text';
        toggleEl.innerHTML = isText ? svgEye(18) : svgEyeOff(18);
      });
    }
  });

  /* ── Avatar upload UI — ALIVE ────────── */
  const avatarInput   = document.getElementById('avatarInput');
  const avatarChange  = document.getElementById('changeAvatarBtn');
  if (avatarChange && avatarInput) {
    avatarChange.addEventListener('click', () => avatarInput.click());
    avatarInput.addEventListener('change', () => {
      if (avatarInput.files.length > 0) {
        const feedback = document.getElementById('avatarFeedback');
        if (feedback) {
          feedback.textContent = 'تم اختيار الصورة — معاينة غير متوفرة في النسخة التجريبية';
          feedback.style.display = 'block';
          setTimeout(() => { feedback.style.display = 'none'; }, 3000);
        }
      }
      avatarInput.value = '';
    });
  }

  /* ════════════════════════════════════════
     ADDRESSES — ALIVE interactions
     Edit forms, toggle default, add new.
     Displayed data stays FROZEN (Rule 3).
     ════════════════════════════════════════ */
  initAddresses();

  /* ── Notification toggles — ALIVE ───── */
  document.querySelectorAll('.notif-toggle').forEach(toggle => {
    toggle.addEventListener('change', () => {
      const label = toggle.closest('.notif-item')?.querySelector('.notif-status');
      if (label) label.textContent = toggle.checked ? 'مفعّل' : 'معطّل';
    });
  });

})();

/* ════════════════════════════════════════
   ADDRESS INTERACTIONS
   ════════════════════════════════════════ */
function initAddresses() {
  const addressCards = document.querySelectorAll('.address-card');

  addressCards.forEach(card => {
    const display   = card.querySelector('.address-display');
    const editForm  = card.querySelector('.address-edit-form');
    const editBtn   = card.querySelector('[data-action="edit-address"]');
    const cancelBtn = card.querySelector('[data-action="cancel-edit"]');
    const saveBtn   = card.querySelector('[data-action="save-edit"]');
    const defaultBtn = card.querySelector('[data-action="toggle-default"]');
    const feedback  = card.querySelector('.address-save-feedback');

    /* ── Toggle default — ALIVE ──────── */
    if (defaultBtn) {
      defaultBtn.addEventListener('click', () => {
        // Remove default from all cards
        document.querySelectorAll('.address-card').forEach(c => {
          c.classList.remove('address-default');
          const badge   = c.querySelector('.default-badge');
          const setBtn  = c.querySelector('[data-action="toggle-default"]');
          const deleteBtn = c.querySelector('.btn-delete-address');
          if (badge)  badge.style.display  = 'none';
          if (setBtn) setBtn.style.display  = '';
          if (deleteBtn) deleteBtn.style.display = '';
        });

        // Set this card as default
        card.classList.add('address-default');
        const badge = card.querySelector('.default-badge');
        if (badge)     badge.style.display    = '';
        if (defaultBtn) defaultBtn.style.display = 'none';
        const deleteBtn = card.querySelector('.btn-delete-address');
        if (deleteBtn) deleteBtn.style.display = 'none';
      });
    }

    /* ── Open edit form — ALIVE ──────── */
    if (editBtn && editForm && display) {
      editBtn.addEventListener('click', () => {
        display.style.opacity  = '0.4';
        editForm.style.display = 'block';
        editForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        editBtn.setAttribute('aria-expanded', 'true');
      });
    }

    /* ── Cancel edit — ALIVE ─────────── */
    if (cancelBtn && editForm && display) {
      cancelBtn.addEventListener('click', () => {
        display.style.opacity  = '';
        editForm.style.display = 'none';
        editBtn?.setAttribute('aria-expanded', 'false');
        // Clear error states
        editForm.querySelectorAll('.form-input.error').forEach(el => el.classList.remove('error'));
        editForm.querySelectorAll('.addr-err').forEach(el => el.style.display = 'none');
      });
    }

    /* ── Save edit — validate + ALIVE feedback, no real change ─ */
    if (saveBtn && editForm) {
      saveBtn.addEventListener('click', async () => {
        const nameInput    = editForm.querySelector('[data-field="name"]');
        const detailsInput = editForm.querySelector('[data-field="details"]');
        const errors       = editForm.querySelectorAll('.addr-err');
        let valid = true;

        // Clear errors
        editForm.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));
        errors.forEach(el => el.style.display = 'none');

        if (!nameInput?.value.trim()) {
          nameInput?.classList.add('error');
          errors[0] && (errors[0].style.display = 'flex');
          valid = false;
        }
        if (!detailsInput?.value.trim()) {
          detailsInput?.classList.add('error');
          errors[1] && (errors[1].style.display = 'flex');
          valid = false;
        }

        if (!valid) return;

        saveBtn.disabled    = true;
        saveBtn.textContent = 'جاري الحفظ...';

        await delay(800);

        // Exit edit form (data is FROZEN — display stays the same)
        display.style.opacity  = '';
        editForm.style.display = 'none';
        editBtn?.setAttribute('aria-expanded', 'false');
        saveBtn.disabled    = false;
        saveBtn.textContent = 'حفظ التعديلات';

        // Brief success feedback
        if (feedback) {
          feedback.style.display = 'flex';
          setTimeout(() => { feedback.style.display = 'none'; }, 3000);
        }
      });
    }

    /* ── Delete — visual remove — ALIVE ─ */
    const deleteBtn = card.querySelector('.btn-delete-address');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', async () => {
        card.style.transition = 'opacity .3s, transform .3s';
        card.style.opacity    = '0';
        card.style.transform  = 'scaleY(0.8)';
        await delay(300);
        card.style.display = 'none';
      });
    }
  });

  /* ── Add new address form toggle — ALIVE ─ */
  const addBtn       = document.getElementById('addAddressBtn');
  const addForm      = document.getElementById('newAddressForm');
  const cancelAddBtn = document.getElementById('cancelAddAddress');
  const saveNewBtn   = document.getElementById('saveNewAddress');

  if (addBtn && addForm) {
    addBtn.addEventListener('click', () => {
      addForm.style.display = 'block';
      addBtn.style.display  = 'none';
      addForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (cancelAddBtn && addForm) {
    cancelAddBtn.addEventListener('click', () => {
      addForm.style.display = 'none';
      addBtn.style.display  = '';
      resetNewAddressForm();
    });
  }

  /* ── Save new address — validate + ALIVE feedback, no real add ─ */
  if (saveNewBtn) {
    saveNewBtn.addEventListener('click', async () => {
      const nameInput    = document.getElementById('newAddressName');
      const detailsInput = document.getElementById('newAddressDetails');
      const nameErr      = document.getElementById('newAddressNameErr');
      const detailsErr   = document.getElementById('newAddressDetailsErr');
      let valid = true;

      // Clear errors
      nameInput?.classList.remove('error');
      detailsInput?.classList.remove('error');
      if (nameErr)    nameErr.style.display    = 'none';
      if (detailsErr) detailsErr.style.display = 'none';

      if (!nameInput?.value.trim()) {
        nameInput?.classList.add('error');
        if (nameErr) nameErr.style.display = 'flex';
        valid = false;
      }
      if (!detailsInput?.value.trim()) {
        detailsInput?.classList.add('error');
        if (detailsErr) detailsErr.style.display = 'flex';
        valid = false;
      }

      if (!valid) return;

      saveNewBtn.disabled    = true;
      saveNewBtn.textContent = 'جاري الإضافة...';

      await delay(900);

      // Reset and close (no real add — Rule 3)
      resetNewAddressForm();
      if (addForm) addForm.style.display = 'none';
      if (addBtn)  addBtn.style.display  = '';
      saveNewBtn.disabled    = false;
      saveNewBtn.innerHTML   = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> إضافة العنوان`;

      // Show toast-style feedback
      showAddressFeedback();
    });
  }
}

function resetNewAddressForm() {
  const nameInput    = document.getElementById('newAddressName');
  const detailsInput = document.getElementById('newAddressDetails');
  const typeSelect   = document.getElementById('newAddressType');
  const nameErr      = document.getElementById('newAddressNameErr');
  const detailsErr   = document.getElementById('newAddressDetailsErr');

  if (nameInput)    { nameInput.value    = ''; nameInput.classList.remove('error'); }
  if (detailsInput) { detailsInput.value = ''; detailsInput.classList.remove('error'); }
  if (typeSelect)   typeSelect.selectedIndex = 0;
  if (nameErr)      nameErr.style.display    = 'none';
  if (detailsErr)   detailsErr.style.display = 'none';
}

function showAddressFeedback() {
  const toast = document.createElement('div');
  toast.className = 'address-toast-feedback';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    تم إضافة العنوان بنجاح
  `;
  document.body.appendChild(toast);
  setTimeout(() => { toast.classList.add('show'); }, 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
