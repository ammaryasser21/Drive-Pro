/* ═══════════════════════════════════════════════
   DRIVE PRO — Utility Functions
   Pure helpers with no DOM side effects.
   ═══════════════════════════════════════════════ */

'use strict';

/* ── Auth ─────────────────────────────────────── */

/**
 * Retrieves the current user from localStorage (with session fallback).
 * @returns {object|null} User object or null
 */
function getUser() {
  try {
    const localUser = localStorage.getItem('driveProUser');
    if (localUser) return JSON.parse(localUser);
    return JSON.parse(sessionStorage.getItem('driveProUser') || 'null');
  } catch {
    return null;
  }
}

/**
 * Saves user object to localStorage and sessionStorage.
 * @param {object} user
 */
function setUser(user) {
  localStorage.setItem('driveProUser', JSON.stringify(user));
  sessionStorage.setItem('driveProUser', JSON.stringify(user));
}

/** Removes user session from both storages. */
function removeUser() {
  localStorage.removeItem('driveProUser');
  sessionStorage.removeItem('driveProUser');
}

/** Saudi phone validation: 05xxxxxxxx */
function isSaudiMobile(phone) {
  return /^05\d{8}$/.test(String(phone || '').trim());
}

/* ── DOM Helpers ──────────────────────────────── */

/**
 * Sets text content of element by ID.
 * @param {string} id
 * @param {string} text
 */
function setElText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/**
 * Returns a Promise that resolves after ms milliseconds.
 * @param {number} ms
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ── Date & Time ──────────────────────────────── */

/**
 * Formats a date string as Arabic locale date.
 * @param {string} dateStr — YYYY-MM-DD
 * @returns {string}
 */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * Calculates duration between two date-time pairs.
 * @returns {object} { error, text, diffDays, diffHours, totalHours } or null
 */
function calculateDuration(startDate, startTime, endDate, endTime) {
  if (!startDate || !startTime || !endDate || !endTime) return null;
  const start = new Date(`${startDate}T${startTime}`);
  const end   = new Date(`${endDate}T${endTime}`);
  if (end <= start) return { error: true, text: 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية' };

  const diffMs    = end - start;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays  = Math.floor(diffHours / 24);
  const remHours  = diffHours % 24;

  let text = '';
  if (diffDays > 0 && remHours > 0) {
    text = `${diffDays} ${diffDays === 1 ? 'يوم' : 'أيام'} و ${remHours} ${remHours === 1 ? 'ساعة' : 'ساعات'}`;
  } else if (diffDays > 0) {
    text = `${diffDays} ${diffDays === 1 ? 'يوم' : 'أيام'}`;
  } else if (diffHours > 0) {
    text = `${diffHours} ${diffHours === 1 ? 'ساعة' : 'ساعات'}`;
  } else {
    text = 'أقل من ساعة';
  }

  return { error: false, text, diffDays, diffHours, totalHours: diffHours };
}

/* ── Debounce ─────────────────────────────────── */

/**
 * Debounces a function call.
 * @param {Function} fn
 * @param {number} ms
 */
function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/* ── SVG Icon Strings ─────────────────────────── */

const svgClock = (s = 20) =>
  `<i class="fa-solid fa-clock" style="font-size: ${s}px;"></i>`;

const svgAlert = (s = 20) =>
  `<i class="fa-solid fa-triangle-exclamation" style="font-size: ${s}px;"></i>`;

const svgTag = (s = 16) =>
  `<i class="fa-solid fa-tag" style="font-size: ${s}px;"></i>`;

const svgCar = (s = 16) =>
  `<i class="fa-solid fa-car" style="font-size: ${s}px;"></i>`;

const svgUsers = (s = 16) =>
  `<i class="fa-solid fa-users" style="font-size: ${s}px;"></i>`;

const svgFilter = (s = 18) =>
  `<i class="fa-solid fa-filter" style="font-size: ${s}px;"></i>`;

const svgEye = (s = 20) =>
  `<i class="fa-solid fa-eye" style="font-size: ${s}px;"></i>`;

const svgEyeOff = (s = 20) =>
  `<i class="fa-solid fa-eye-slash" style="font-size: ${s}px;"></i>`;

const svgCarBig = () =>
  `<i class="fa-solid fa-car" style="font-size: 80px;"></i>`;
