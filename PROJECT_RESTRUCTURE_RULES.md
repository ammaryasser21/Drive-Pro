# PROJECT RESTRUCTURE RULES
> **For Claude Models — Read every word. Apply every rule. No exceptions.**

---

## ⚙️ HOW TO USE THIS FILE

When you receive a project to restructure, you must:
1. **Audit first** — scan every file in the old project before touching anything
2. **Map everything** — understand where every style, script, and markup lives
3. **Apply the target structure** exactly as defined below
4. **Enforce all rules** in the RULES section without compromise
5. **Never guess** — if something is ambiguous, preserve original behavior

---

## 🌐 GLOBAL PROJECT IDENTITY — ARABIC WEBSITE

This project is an **Arabic-language website**. Every decision about direction, layout, text, and markup must reflect this. These rules apply to every single file in the project without exception.

### HTML Direction & Language
Every `<html>` tag across every page must be:
```html
<html lang="ar" dir="rtl">
```
- `lang="ar"` — declares Arabic as the document language
- `dir="rtl"` — sets right-to-left reading direction globally
- Never use `lang="en"` or omit `dir` on any page
- If a single inline element contains English/Latin text (e.g., a price, a brand name), wrap it with `<span dir="ltr">` only on that element

### RTL CSS Rules — Apply Everywhere
```css
/* In base/reset.css — sets the document baseline */
body {
  direction: rtl;
  text-align: right;
}
```

**Property replacements — when writing any CSS:**

| ❌ LTR property | ✅ RTL replacement |
|---|---|
| `text-align: left` | `text-align: right` |
| `padding-left` | `padding-inline-start` |
| `padding-right` | `padding-inline-end` |
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `border-left` | `border-inline-start` |
| `border-right` | `border-inline-end` |
| `left: 0` (for positioned elements) | `inset-inline-start: 0` |
| `right: 0` (for positioned elements) | `inset-inline-end: 0` |
| `float: left` | `float: inline-start` |
| `float: right` | `float: inline-end` |

**Icons and directional arrows:**
- Any icon that implies direction (arrows, chevrons, back/forward buttons) must be mirrored for RTL
- Use `transform: scaleX(-1)` on directional icons where needed, or use RTL-aware icon variants
- Breadcrumb separators must point right-to-left: `→` becomes `←` visually

**Flexbox in RTL:**
- Flexbox `row` direction automatically reverses in RTL — do NOT manually reverse it
- Only override flex direction when you explicitly need LTR order for a specific element

**Font rules:**
- The Arabic font used in the old project must be preserved exactly
- Arabic fonts require higher `line-height` values — minimum `1.7` for body text
- If old project mixed Arabic and Latin fonts, define both in `base/typography.css` using `@font-face` or Google Fonts import

---

## 🗂️ TARGET DIRECTORY STRUCTURE

```
project-root/
│
├── assets/
│   ├── imgs/
│   └── svg/
│
├── base/
│   ├── tokens.css
│   ├── typography.css
│   ├── utilities.css
│   └── reset.css
│
├── components/
│   ├── inputs.css
│   ├── buttons.css
│   ├── badges.css
│   ├── breadcrumbs.css
│   ├── headers.css
│   ├── header.html
│   ├── footer.css
│   ├── footer.html
│   ├── pagination.css
│   ├── fav-icon.css
│   ├── products.css
│   └── [any other shared component].css
│
├── js/
│   └── [all javascript files]
│
├── templates/
│   ├── home/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── manifest.json
│   ├── about/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── manifest.json
│   └── [every other page follows same pattern]/
│
└── README.md
```

---

## 📁 FOLDER & FILE SPECIFICATIONS

---

### `assets/`
**Purpose:** All static, fixed, binary assets only.

**Rules:**
- `assets/imgs/` — all raster images (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`)
- `assets/svg/` — all vector files (`.svg`)
- No CSS, JS, or HTML goes here
- Update **every** path reference across all HTML and CSS files after moving assets
- Preserve original filenames exactly

---

### `base/`
**Purpose:** Foundation CSS — loaded globally, never page-specific.

Every page's HTML must link these files **in this exact order:**
```html
<link rel="stylesheet" href="/base/reset.css">
<link rel="stylesheet" href="/base/tokens.css">
<link rel="stylesheet" href="/base/typography.css">
<link rel="stylesheet" href="/base/utilities.css">
```

---

#### `base/tokens.css`
**Purpose:** Single source of truth for all design tokens. Contains ONLY a `:root {}` block.

**Required token categories and naming convention:**

```css
:root {
  /* ── COLORS ───────────────────────────── */
  --y-color-primary:            ;
  --y-color-primary-subtle:     ;
  --y-color-secondary:          ;
  --y-color-secondary-subtle:   ;
  --y-color-border:             ;
  --y-color-shadow:             ;
  --y-color-bg:                 ;
  --y-color-bg-subtle:          ;
  --y-color-text:               ;
  --y-color-text-muted:         ;
  --y-color-success:            ;
  --y-color-success-subtle:     ;
  --y-color-warning:            ;
  --y-color-warning-subtle:     ;
  --y-color-danger:             ;
  --y-color-danger-subtle:      ;

  /* ── FONT SIZES ───────────────────────── */
  --y-font-xs:    ;
  --y-font-s:     ;
  --y-font-m:     ;
  --y-font-l:     ;
  --y-font-xl:    ;
  --y-font-xxl:   ;
  --y-font-xxxl:  ;

  /* ── FONT WEIGHTS ─────────────────────── */
  --y-weight-regular:  400;
  --y-weight-medium:   500;
  --y-weight-semibold: 600;
  --y-weight-bold:     700;

  /* ── SPACING ──────────────────────────── */
  --y-space-xs:   ;
  --y-space-s:    ;
  --y-space-m:    ;
  --y-space-l:    ;
  --y-space-xl:   ;
  --y-space-xxl:  ;

  /* ── BORDER RADIUS ────────────────────── */
  --y-radius-s:   ;
  --y-radius-m:   ;
  --y-radius-l:   ;
  --y-radius-full: 9999px;

  /* ── SHADOWS ──────────────────────────── */
  --y-shadow-s:   ;
  --y-shadow-m:   ;
  --y-shadow-l:   ;

  /* ── TRANSITIONS ──────────────────────── */
  --y-transition-fast:   0.15s ease;
  --y-transition-normal: 0.25s ease;
  --y-transition-slow:   0.4s ease;

  /* ── Z-INDEX ──────────────────────────── */
  --y-z-dropdown:  100;
  --y-z-sticky:    200;
  --y-z-overlay:   300;
  --y-z-modal:     400;
  --y-z-toast:     500;
}
```

**Token extraction rules:**
- Scan the ENTIRE old project for any hardcoded hex, rgb, hsl, rem, px value that repeats 2+ times
- Every repeated value becomes a token
- Replace ALL occurrences across every CSS file with the token variable
- Do NOT add tokens that are used only once — use the value directly
- Fill token values from the old project's actual values — never invent values

---

#### `base/typography.css`
**Purpose:** All type-related global styles.

**Must include:**
```css
/* Font imports (@font-face or @import) */
/* body base font settings */
/* heading levels h1–h6 with size, weight, line-height, margin */
/* paragraph spacing */
/* link base styles (color, underline behavior) */
/* strong, em, small, mark, code, pre defaults */
/* selection highlight color (::selection) */
/* text utility classes if any existed in old project */
```

**Rules:**
- Use `var(--y-font-*)` for all sizes
- Use `var(--y-weight-*)` for all weights
- Use `var(--y-color-text)` and `var(--y-color-text-muted)` for all text colors
- No layout, no spacing, no component styles go here

---

#### `base/utilities.css`
**Purpose:** Single-purpose reusable utility classes.

**Required utilities to define (use actual values from tokens):**

```css
/* ── DISPLAY ──────────────── */
.y-u-flex        { display: flex; }
.y-u-flex-col    { display: flex; flex-direction: column; }
.y-u-grid        { display: grid; }
.y-u-block       { display: block; }
.y-u-inline      { display: inline; }
.y-u-inline-flex { display: inline-flex; }
.y-u-hidden      { display: none; }

/* ── ALIGNMENT ────────────── */
.y-u-center      { display: flex; align-items: center; justify-content: center; }
.y-u-between     { justify-content: space-between; }
.y-u-align-center { align-items: center; }
.y-u-text-center { text-align: center; }
.y-u-text-right  { text-align: right; }
.y-u-text-left   { text-align: left; }

/* ── SIZING ───────────────── */
.y-u-w-full      { width: 100%; }
.y-u-h-full      { height: 100%; }
.y-u-w-screen    { width: 100vw; }
.y-u-h-screen    { height: 100vh; }

/* ── SPACING ──────────────── */
.y-u-m-0         { margin: 0; }
.y-u-p-0         { padding: 0; }

/* ── OVERFLOW ─────────────── */
.y-u-overflow-hidden   { overflow: hidden; }
.y-u-overflow-auto     { overflow: auto; }
.y-u-overflow-scroll   { overflow: scroll; }

/* ── POSITION ─────────────── */
.y-u-relative    { position: relative; }
.y-u-absolute    { position: absolute; }
.y-u-fixed       { position: fixed; }
.y-u-sticky      { position: sticky; }

/* ── CURSOR ───────────────── */
.y-u-pointer     { cursor: pointer; }

/* ── VISUAL ───────────────── */
.y-u-rounded     { border-radius: var(--y-radius-m); }
.y-u-shadow      { box-shadow: var(--y-shadow-m); }
.y-u-truncate    { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
```

**Rules:**
- Scan old project for any repeated layout patterns → extract into utilities
- Never add utilities that don't exist or can't be derived from the old project's patterns
- All utilities use `y-u-` prefix

---

#### `base/reset.css`
**Purpose:** Normalize browser defaults. Applied universally.

**Must include:**
```css
/* Universal box-sizing */
*, *::before, *::after {
  box-sizing: border-box;
}

/* Remove default margin and padding */
* {
  margin: 0;
  padding: 0;
}

/* Remove default list styles where lists are used as UI */
ul[role="list"], ol[role="list"] {
  list-style: none;
}

/* Smooth scrolling unless user prefers reduced motion */
html {
  scroll-behavior: smooth;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

/* Body baseline */
body {
  min-height: 100vh;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* Media defaults */
img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

/* Form element font inheritance */
input, button, textarea, select {
  font: inherit;
}

/* Remove number input spinners */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
}
input[type="number"] {
  -moz-appearance: textfield;
}

/* Custom scrollbar — match website colors */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: var(--y-color-bg-subtle);
}
::-webkit-scrollbar-thumb {
  background: var(--y-color-primary);
  border-radius: var(--y-radius-full);
}
::-webkit-scrollbar-thumb:hover {
  background: var(--y-color-secondary);
}

/* Remove default button styles */
button {
  border: none;
  background: none;
  cursor: pointer;
}

/* Remove default anchor decoration */
a {
  text-decoration: none;
  color: inherit;
}

/* Remove default fieldset styles */
fieldset {
  border: none;
  padding: 0;
}
```

---

### `components/`
**Purpose:** Shared UI components used on **2 or more pages**.

**Decision rule:**
- Used on 1 page only → goes into that page's `templates/[page]/style.css`
- Used on 2+ pages → goes into the matching `components/*.css` file

---

#### `components/inputs.css`
Must include:
- `.form-group` — wrapper for label + input pair
- `.form-row` — side-by-side form-group layout (two columns)
- `label` styling inside form-group
- Base `input`, `textarea`, `select` styles
- `:focus`, `:disabled`, `:read-only`, `:invalid` states
- `.input-with-icon` — input that has a leading or trailing icon
- `.input-icon` — the icon element inside input wrapper
- Custom dropdown via `select` or custom `.y-dropdown`
- Custom checkbox and radio button styles
- Custom toggle/switch if present in old project
- Error message display (`.form-error`)
- Success state (`.form-success`)

---

#### `components/buttons.css`
Must include:
- `.y-btn` — base button style (shared properties)
- `.y-btn-main` — primary action button
- `.y-btn-suc` — success/confirm button
- `.y-btn-danger` — destructive action button
- `.y-btn-outline` — outlined variant
- `.y-btn-ghost` — no background, subtle hover
- `.y-btn-link` — text-only button styled as link
- `.y-btn-sm`, `.y-btn-lg` — size variants
- `.y-btn-icon` — icon-only round button
- `:hover`, `:active`, `:focus-visible`, `:disabled` states on all variants
- Micro-animation on hover (subtle translateY or scale)
- Loading state with spinner if old project had it

---

#### `components/badges.css`
- `.y-badge` base
- Color variants: primary, secondary, success, warning, danger, neutral
- Size variants if applicable
- Dot badge (notification indicator)

---

#### `components/breadcrumbs.css`
- `.y-breadcrumb` wrapper
- `.y-breadcrumb-item` with separator (via `::after` or CSS content)
- Active/current item styling
- Responsive truncation if applicable

---

#### `components/headers.css`
- All repeated section header patterns (e.g., section title + subtitle blocks)
- Page-level heading styles that repeat across multiple pages
- NOT the site header/navbar — that goes in `header.html` + its own styles

---

#### `components/header.html` + header styles
- The **complete** site navigation markup
- Must be injected into every page via JS or include system
- Styles go in `components/headers.css` or inline `<style>` inside `header.html`
- Header is **always `position: fixed; top: 0;`** (see RULES)
- All pages must add top padding/margin equal to header height to prevent content overlap

**Navbar logo — mandatory markup:**
```html
<!-- CORRECT — always use img tag for the navbar logo -->
<a href="/templates/home/index.html" class="navbar-logo-link">
  <img src="/assets/imgs/navbar-logo.png" alt="شعار الموقع" class="navbar-logo">
</a>
```
```
RULES for navbar logo:
- ALWAYS use <img> tag — never use <i>, <span>, text, or background-image for the main logo
- src must point exactly to /assets/imgs/navbar-logo.png — no other path
- alt must be a meaningful Arabic description of the logo
- The logo link must always navigate to the home page
- Never replace the img with an icon font or SVG inline element for the logo
```

---

#### `components/footer.html` + `components/footer.css`
- Complete footer markup and its CSS
- Injected the same way as header

**Footer logo — mandatory markup:**
```html
<!-- CORRECT — always use img tag for the footer logo -->
<a href="/templates/home/index.html" class="footer-logo-link">
  <img src="/assets/imgs/main-logo.png" alt="شعار الموقع" class="footer-logo">
</a>
```
```
RULES for footer logo:
- ALWAYS use <img> tag — never use <i>, <span>, text, or background-image for the footer logo
- src must point exactly to /assets/imgs/main-logo.png — no other path
- alt must be a meaningful Arabic description of the logo
- The footer logo link must navigate to the home page
- main-logo.png and navbar-logo.png are TWO separate files — do not use the same file for both
  (navbar logo is typically smaller/horizontal, main logo is typically larger/full version)
```

---

#### `components/pagination.css`
- `.y-pagination` wrapper
- `.y-page-item` and `.y-page-link`
- Active, disabled, hover states
- Previous/Next controls

---

#### `components/fav-icon.css`
- Heart/wishlist icon used in product cards
- Toggle active state (filled vs outline)
- Micro-animation on click (scale pulse or fill transition)

---

#### `components/products.css`
- `.y-product-grid` — the grid layout for product cards
- `.y-product-card` — individual card with image, name, price, badge, actions
- Card hover effects
- Out-of-stock state
- Sale/discount badge overlay
- Quick-action buttons on hover

---

### `js/`
**Purpose:** All JavaScript, written for maintainability and reusability.

**File organization pattern:**
```
js/
├── main.js           ← entry point, initializes everything
├── utils.js          ← pure helper functions (debounce, formatPrice, etc.)
├── header.js         ← header behavior (mobile menu, sticky, active link)
├── footer.js         ← footer behavior if any
├── [feature].js      ← one file per distinct feature/component
└── pages/
    └── [page-name].js ← page-specific logic only
```

**JavaScript rules:**

```
SOLID principles must be applied:
- Single Responsibility: each function/module does ONE thing
- Open/Closed: extend behavior without modifying core functions
- No God objects or monolithic files

Code style:
- Use const by default, let only when reassignment is needed, never var
- Arrow functions for callbacks
- Descriptive names: getUserById not getU, handleCartAdd not hCA
- Group related functions into named objects or ES6 modules
- Comment every function with its purpose, params, return value
- No inline event handlers in HTML (onclick="...") — attach via addEventListener
- Use data attributes for JS hooks: data-action="open-modal" not class="open-modal"
- Separate data from presentation — no hardcoded strings inside logic functions

Error handling:
- Wrap DOM queries: if (!el) return; before using element
- Try-catch around any storage access or parsing

Performance:
- Debounce scroll and resize listeners
- Use event delegation for repeated elements (product cards, list items)
- Query DOM once, store in variable — never query inside loops
```

---

### `templates/`
**Purpose:** One folder per page. Self-contained.

**Each page folder contains:**

| File | Purpose |
|---|---|
| `index.html` | Page markup — imports base, components, page CSS, and page JS |
| `style.css` | Page-specific styles only — nothing shared |
| `manifest.json` | Page metadata |

**`index.html` link order:**
```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>عنوان الصفحة — اسم الموقع</title>
  <link rel="manifest" href="manifest.json">

  <!-- Favicon — REQUIRED on every page, no exceptions -->
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/imgs/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/imgs/favicon-16x16.png">
  <link rel="apple-touch-icon" href="/assets/imgs/apple-touch-icon.png">
  <link rel="shortcut icon" href="/assets/imgs/favicon.ico">

  <!-- Base layer -->
  <link rel="stylesheet" href="/base/reset.css">
  <link rel="stylesheet" href="/base/tokens.css">
  <link rel="stylesheet" href="/base/typography.css">
  <link rel="stylesheet" href="/base/utilities.css">

  <!-- Component layer (only what this page uses) -->
  <link rel="stylesheet" href="/components/headers.css">
  <link rel="stylesheet" href="/components/buttons.css">
  <!-- ...other needed components... -->

  <!-- Page layer (always last) -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Injected header -->
  <div id="site-header"></div>

  <main>
    <!-- Page content -->
  </main>

  <!-- Injected footer -->
  <div id="site-footer"></div>

  <!-- Scripts -->
  <script src="/js/utils.js" defer></script>
  <script src="/js/header.js" defer></script>
  <script src="/js/main.js" defer></script>
  <!-- Page-specific script last -->
  <script src="/js/pages/[page-name].js" defer></script>
</body>
</html>
```

**Favicon rules:**
- The favicon link block above is **mandatory on every HTML page** — no page may be missing it
- If the old project had a favicon file, move it to `assets/imgs/` and update all references
- If the old project had no favicon, create placeholder links anyway — the paths must exist in the markup
- The favicon img files themselves live in `assets/imgs/` — never in root or any other location

**`manifest.json` structure:**
```json
{
  "page": "home",
  "title": "Home — Site Name",
  "description": "Short page description",
  "keywords": ["keyword1", "keyword2"]
}
```

---

### `README.md`
```markdown
# [Website Name]

[One paragraph: what this website is, who it's for, what it does.]

## Pages
- Home
- [List all pages]

## Stack
- HTML5, CSS3, Vanilla JS

## Structure
See PROJECT_RESTRUCTURE_RULES.md for architecture details.
```

---

## 📱 RESPONSIVENESS — MANDATORY IN EVERY CSS FILE

Every CSS file in the project — whether it is a base file, a component file, or a page-specific `style.css` — **must include responsive styles at multiple breakpoints**. No CSS file may be delivered without a responsive section.

### Standard Breakpoint System

Use these breakpoints consistently across the entire project. Define them in `base/tokens.css` as comments for reference, and use the exact pixel values in every media query:

```
xs  — max-width: 480px    → small phones (portrait)
sm  — max-width: 768px    → phones (landscape) and large phones
md  — max-width: 992px    → tablets
lg  — max-width: 1200px   → small desktops / large tablets
xl  — min-width: 1201px   → large desktops (default styles — no query needed)
```

The default (no media query) styles target **xl — desktop first**. Then override downward.

### Breakpoint Writing Pattern

Every CSS file must follow this structure at the bottom of the file:

```css
/* ═══════════════════════════════════════
   RESPONSIVE STYLES
   ═══════════════════════════════════════ */

/* ── Large Desktop (lg) ─────────────── */
@media (max-width: 1200px) {
  /* Adjust layouts, font sizes, spacing for smaller desktops */
}

/* ── Tablet (md) ────────────────────── */
@media (max-width: 992px) {
  /* Stack columns, reduce padding, adjust grid gaps */
}

/* ── Mobile Landscape / Large Phone (sm) */
@media (max-width: 768px) {
  /* Collapse navs, full-width elements, reduce font sizes */
}

/* ── Small Phone (xs) ───────────────── */
@media (max-width: 480px) {
  /* Fine-tune for smallest screens, touch targets minimum 44px */
}
```

### What Must Be Responsive in Each File

**`base/reset.css`**
- Base font size scaling
- Body padding adjustments per breakpoint

**`base/typography.css`**
```css
@media (max-width: 768px) {
  /* h1–h6 sizes must scale down — never let headings overflow on mobile */
  /* body font-size may reduce slightly */
  /* line-height increases slightly for mobile readability */
}
@media (max-width: 480px) {
  /* Further heading size reduction for xs screens */
}
```

**`base/utilities.css`**
```css
/* Responsive utility overrides */
@media (max-width: 768px) {
  .y-u-grid        { grid-template-columns: 1fr; }   /* single column on mobile */
  .y-u-flex-col-sm { flex-direction: column; }        /* optional: sm stack */
}
```

**`components/headers.css`**
- At `md` (992px): begin transitioning to mobile nav if hamburger menu exists
- At `sm` (768px): full mobile header — hamburger visible, links hidden or in drawer
- At `xs` (480px): logo size adjustment, icon sizes

**`components/inputs.css`**
- `.form-row` stacks to single column at `sm`
- Input height/padding adjustments at `xs`
- Labels adjust at `sm`

**`components/buttons.css`**
- Button padding reduces at `sm`
- Full-width buttons where appropriate at `xs`

**`components/products.css`**
- Product grid columns reduce per breakpoint:
```css
.y-product-grid {
  grid-template-columns: repeat(4, 1fr); /* xl default */
}
@media (max-width: 1200px) {
  .y-product-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 992px) {
  .y-product-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .y-product-grid { grid-template-columns: 1fr; }
}
```

**Every `templates/[page]/style.css`**
- All page-specific sections must have responsive rules
- Hero sections: font sizes, heights, image positions
- Content sections: column → single column transitions
- Any custom grid or flex layout must collapse gracefully
- Minimum 3 breakpoints must be present even for simple pages

### RTL Responsiveness Rules
- At mobile sizes, RTL layout must still be preserved — do NOT reset `direction` or `text-align` in any media query unless intentional
- Mobile hamburger menus open from the **right side** (start side in RTL)
- Drawers/sidebars slide in from the **right** in RTL (`transform: translateX(100%)` closed, `translateX(0)` open)
- Touch targets must be minimum 44×44px across all breakpoints

### Responsiveness Checklist Per File
Before finishing any CSS file, confirm:
- [ ] At least 3 `@media` blocks exist (sm, md, and one more)
- [ ] No element overflows horizontally on any breakpoint
- [ ] Font sizes are readable at `xs` (minimum 14px for body)
- [ ] All grids and flex containers collapse to single column at `sm` or `xs`
- [ ] Touch targets are at least 44px tall on `sm` and `xs`
- [ ] RTL direction is maintained across all breakpoints
- [ ] No horizontal scroll occurs on any breakpoint

---

## 🔍 SEO — MANDATORY ACROSS THE ENTIRE WEBSITE

SEO is not optional and not cosmetic. Every rule in this section must be applied to every HTML page. A page with missing or weak SEO is considered an **incomplete deliverable**.

This is an Arabic website — all SEO text (titles, descriptions, alt texts, headings) must be written in **Arabic** unless the content itself is inherently in another language (e.g., a brand name).

---

### `<head>` SEO Block — Required on Every Page

Every page's `<head>` must contain the following complete SEO block, placed after the `<meta charset>` and `<meta viewport>` tags and before any `<link>` tags:

```html
<!-- ═══════════════════════════════════════
     PRIMARY SEO
     ═══════════════════════════════════════ -->
<title>[اسم الصفحة] — [اسم الموقع] | [كلمة مفتاحية رئيسية]</title>
<meta name="description" content="[وصف الصفحة بين 120 و160 حرفاً — يشمل الكلمات المفتاحية الرئيسية ويصف محتوى الصفحة بدقة]">
<meta name="keywords" content="[كلمة1], [كلمة2], [كلمة3], [كلمة4], [كلمة5]">
<meta name="author" content="[اسم الموقع أو الشركة]">
<meta name="robots" content="index, follow">
<link rel="canonical" href="[الرابط الكامل لهذه الصفحة]">

<!-- ═══════════════════════════════════════
     OPEN GRAPH (Facebook, WhatsApp, LinkedIn)
     ═══════════════════════════════════════ -->
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta property="og:site_name" content="[اسم الموقع]">
<meta property="og:title" content="[اسم الصفحة] — [اسم الموقع]">
<meta property="og:description" content="[نفس وصف الصفحة أو نسخة مختصرة منه]">
<meta property="og:url" content="[الرابط الكامل لهذه الصفحة]">
<meta property="og:image" content="/assets/imgs/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="[وصف الصورة بالعربي]">

<!-- ═══════════════════════════════════════
     TWITTER / X CARD
     ═══════════════════════════════════════ -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[اسم الصفحة] — [اسم الموقع]">
<meta name="twitter:description" content="[نفس وصف الصفحة]">
<meta name="twitter:image" content="/assets/imgs/og-image.png">
<meta name="twitter:image:alt" content="[وصف الصورة بالعربي]">
```

**Rules for the `<head>` SEO block:**

| Element | Rule |
|---|---|
| `<title>` | 50–60 characters max. Format: `صفحة — موقع | كلمة مفتاحية`. Must be unique per page — never duplicate titles across pages |
| `<meta description>` | 120–160 characters. Must accurately describe the page. Must contain 1–2 primary keywords naturally. Never keyword-stuffed |
| `<meta keywords>` | 5–8 relevant Arabic keywords per page. Specific to page content — not the same list on every page |
| `<link rel="canonical">` | Always present. Always points to the definitive URL of this page |
| `og:image` | Must point to a real image at `assets/imgs/og-image.png`. Dimensions must be 1200×630px |
| All OG/Twitter text | Must match or closely mirror the page `<title>` and `<meta description>` |

---

### Image SEO — Every `<img>` Tag

**This is a zero-tolerance rule: every `<img>` tag in the entire project must have a descriptive `alt` attribute. An empty `alt=""` is only allowed for purely decorative images with no informational value.**

#### Alt Text Rules

```
GOOD alt text:
- Describes what the image shows, not what it is
- Includes a relevant keyword if it fits naturally
- Written in Arabic to match the page language
- Concise: 5–15 words is ideal
- Answers: "What would a blind user need to know about this image?"

BAD alt text (never do these):
- alt=""                        ← empty (unless purely decorative)
- alt="image"                   ← meaningless
- alt="img1"                    ← filename leak
- alt="photo"                   ← generic
- alt="click here"              ← action, not description
- alt="product"                 ← too vague
- Repeating the filename as alt ← forbidden
```

#### Alt Text by Image Type

| Image type | Required alt format | Example |
|---|---|---|
| Product image | `[اسم المنتج] - [لون/نوع/مميز]` | `حقيبة جلدية بني فاتح للرجال` |
| Category image | `[اسم الفئة] - [تفصيل إن وجد]` | `فئة الأحذية الرياضية للسيدات` |
| Hero/banner | Describe the scene or offer shown | `عرض الموسم - خصم 50% على جميع الملابس` |
| Team/person | `[الاسم الكامل] - [المسمى الوظيفي]` | `أحمد محمد - المدير التنفيذي` |
| Logo (`navbar-logo.png`) | `شعار [اسم الموقع]` | `شعار متجر نور` |
| Logo (`main-logo.png`) | `الشعار الرئيسي لـ[اسم الموقع]` | `الشعار الرئيسي لمتجر نور` |
| Icon with meaning | Describe its purpose | `أيقونة البحث`, `أيقونة سلة التسوق` |
| Decorative divider/shape | `alt=""` (empty — truly decorative) | — |
| Social media icon | `[اسم الشبكة] - [اسم الموقع]` | `إنستغرام - متجر نور` |
| Step/process illustration | Describe the step | `الخطوة الثانية: إضافة المنتجات للسلة` |
| Certificate/badge image | Full text of what it certifies | `شهادة جودة ISO 9001` |

#### Scanning Rule
After restructuring, scan every HTML file with this mental check:
```
For each <img> tag found:
  1. Does it have alt=""?  → Is it truly decorative? If yes, keep. If no, write a description.
  2. Does it have no alt at all? → CRITICAL VIOLATION — add alt immediately
  3. Does it have alt="image" or similar? → VIOLATION — replace with real description
  4. Is alt longer than 125 characters? → Trim it — screen readers truncate after ~125 chars
```

---

### Heading Hierarchy — Every Page

Search engines use heading structure to understand page content. Every page must have:

```
Rules:
- ONE and only ONE <h1> per page — describes the single most important topic
- <h1> must contain the page's primary keyword naturally
- <h2> tags divide the page into major sections (2–6 per page is normal)
- <h3> tags subdivide within <h2> sections
- NEVER skip a heading level (no jumping from <h2> to <h4>)
- NEVER use headings just for font size — use CSS for visual sizing
- Headings must read as meaningful text, not keyword lists
```

```html
<!-- Correct heading structure example for a product page -->
<h1>تسوق أحدث تشكيلة الأحذية الرياضية</h1>
  <h2>أحذية الرجال</h2>
    <h3>أحذية الجري</h3>
    <h3>أحذية كرة القدم</h3>
  <h2>أحذية السيدات</h2>
    <h3>أحذية المشي</h3>
```

---

### URL & Navigation SEO

**File and folder naming for `templates/`:**
```
- Use descriptive Arabic-transliterated or English slugs — never random names
- Use hyphens not underscores: about-us not about_us
- Lowercase only: products not Products
- Short and meaningful: /templates/about/ not /templates/page3/

Good examples:
  templates/home/
  templates/about/
  templates/store/
  templates/single-product/
  templates/contact/
  templates/cart/
  templates/checkout/

Bad examples:
  templates/page1/         ← meaningless
  templates/pg/            ← abbreviated
  templates/newPage/       ← camelCase
  templates/about_us/      ← underscore
```

**Internal links:**
- Every `<a>` tag pointing to another page of the site must have descriptive text — never "اضغط هنا" or "اقرأ المزيد" as the only link text
- Navigation links must use the exact page title or a clear description
- Breadcrumbs must be present on all pages that are more than one level deep

---

### Structured Data (Schema.org)

Add JSON-LD structured data in a `<script type="application/ld+json">` tag in the `<head>` of each relevant page:

**All pages — WebSite schema:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "[اسم الموقع]",
  "url": "[رابط الموقع]",
  "inLanguage": "ar",
  "description": "[وصف الموقع]"
}
</script>
```

**Home page — Organization schema (add alongside WebSite):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "[اسم الشركة]",
  "url": "[رابط الموقع]",
  "logo": "[رابط الموقع]/assets/imgs/main-logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service"
  }
}
</script>
```

**Product / Store pages — Product schema per card:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "[اسم المنتج]",
  "description": "[وصف المنتج]",
  "image": "[رابط صورة المنتج]",
  "offers": {
    "@type": "Offer",
    "price": "[السعر]",
    "priceCurrency": "SAR",
    "availability": "https://schema.org/InStock"
  }
}
</script>
```

**Breadcrumb pages — BreadcrumbList schema:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "[رابط الرئيسية]" },
    { "@type": "ListItem", "position": 2, "name": "[اسم الصفحة الحالية]", "item": "[رابطها]" }
  ]
}
</script>
```

---

### Performance SEO — Technical

These directly affect Google's Core Web Vitals scoring:

```html
<!-- Preconnect to external font origins — add to every page <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Preload the hero image on pages that have one — prevents LCP delay -->
<link rel="preload" as="image" href="/assets/imgs/hero-image.webp">
```

```html
<!-- All images must use loading="lazy" EXCEPT the first visible image -->
<img src="..." alt="..." loading="lazy">

<!-- The hero/first image on any page must use loading="eager" (or no attribute) -->
<img src="..." alt="..." loading="eager">
```

```html
<!-- All images must declare explicit width and height to prevent layout shift (CLS) -->
<img src="/assets/imgs/product.png" alt="..." width="400" height="400" loading="lazy">
```

**Image format rule:**
- Prefer `.webp` for all photos and complex images — smaller file size, better Core Web Vitals
- Keep `.png` only for images that require transparency and cannot be webp
- Keep `.svg` for all icons and logos
- Never use `.bmp` or uncompressed formats

---

### `manifest.json` SEO Enhancement

Each page's `manifest.json` must be expanded to include SEO-useful metadata:

```json
{
  "page": "[page-slug]",
  "title": "[عنوان الصفحة] — [اسم الموقع]",
  "description": "[وصف الصفحة بين 120 و160 حرفاً]",
  "keywords": ["كلمة1", "كلمة2", "كلمة3", "كلمة4", "كلمة5"],
  "lang": "ar",
  "dir": "rtl",
  "canonical": "[الرابط الكامل للصفحة]",
  "og_image": "/assets/imgs/og-image.png"
}
```

---

### `robots.txt` — Add at Project Root

Create a `robots.txt` file at the project root:

```
User-agent: *
Allow: /

Sitemap: [رابط الموقع]/sitemap.xml
```

### `sitemap.xml` — Add at Project Root

Create a `sitemap.xml` file at the project root listing all pages:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <url>
    <loc>[رابط الموقع]/templates/home/</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="[رابط الموقع]/templates/home/"/>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Repeat a <url> block for every page in templates/ -->
  <url>
    <loc>[رابط الموقع]/templates/about/</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="[رابط الموقع]/templates/about/"/>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

</urlset>
```

Update the directory structure to include these files:
```
project-root/
├── robots.txt       ← NEW
├── sitemap.xml      ← NEW
├── assets/
├── base/
├── components/
├── js/
├── templates/
└── README.md
```

---

## 🚨 ABSOLUTE RULES — NEVER VIOLATE

---

### RULE 1 — ZERO BEHAVIOR CHANGE
```
The restructured project must be pixel-perfect and behavior-identical to the original.
- Every style that existed must still apply
- Every animation and transition must still work
- Every click, hover, focus, and keyboard interaction must still function
- Every navigation path must still resolve correctly
- Every responsive breakpoint must still behave the same
- NO visual regression. NO interaction regression. NO navigation regression.
```

---

### RULE 2 — HEADER IS ALWAYS FIXED
```css
/* This must exist in components/headers.css — non-negotiable */
#site-header,
.site-header,
header.main-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: var(--y-z-sticky);
}
```
```css
/* This must exist in base/reset.css or every page's style.css */
body {
  padding-top: [exact header height from old project]px;
}
```
If the old project did not have a fixed header, it becomes fixed now. Adjust page body padding accordingly.

---

### RULE 3 — ALL DATA-DRIVEN PAGES ARE FIXED DEMO BUILDS

This is the most important content rule in the entire document. Read it fully before touching any data-driven or dynamic page.

**The core principle:**
> This website is a **static demo**. It is not connected to any backend, database, or API. Every page that would normally require a server to function must be built with fixed, hardcoded content that never changes — regardless of what the user does. The goal is to make the website look and feel fully real, while every card, product, profile entry, booking detail, and search result is permanently frozen in HTML.

---

#### THE TWO CATEGORIES — UNDERSTAND THEM COMPLETELY

**CATEGORY A — FROZEN: Never changes, no matter what the user does**
These are all things whose source of truth would be a backend in a real app:
- Cards (product cards, listing cards, result cards, booking cards, order cards)
- Displayed data values (prices, names, descriptions, dates, ratings, stock status)
- Lists (order history, notification list, saved items, reviews)
- Search results (what appears after typing in a search box)
- Filter/sort results (what appears after selecting a filter or sort option)
- Pagination content (what appears on page 2, page 3, etc.)
- Profile field values (name, email, phone, address — hardcoded, never editable for real)
- Step-to-step data in multi-step flows (data from step 1 does NOT travel to step 2)

**CATEGORY B — ALIVE: Works fully as interactive UI**
These are all things that are purely frontend behavior with no backend dependency:
- Toggle switches (on/off, enabled/disabled visual state)
- Tab navigation (switching between account tabs, product detail tabs, etc.)
- Accordion open/close
- Modal open/close
- Dropdown open/close
- Form field validation (required, email format, min length, pattern matching)
- Input character counters
- Quantity increment/decrement counters (the number updates visually)
- Wishlist/heart icon toggle (filled vs outline state)
- Star rating click interaction (visual only)
- Password show/hide toggle
- "Edit mode" toggle on profile fields (fields become editable inputs on click)
- Stepper/progress bar advancing through steps
- Notification badge count (static number, not fetched)
- Mobile menu open/close
- Carousel/slider navigation
- Image gallery zoom or thumbnail switching
- Tooltip show/hide
- Copy-to-clipboard button feedback
- Scroll-to-top button visibility
- Any CSS animation or micro-interaction

---

#### PAGE-BY-PAGE IMPLEMENTATION RULES

##### Store / Shop / Product Listing Page
```
DATA (FROZEN):
- Code a minimum of 12 hardcoded product cards directly in the HTML
- Each card must have: image, name, price, rating stars, badge (if applicable), add-to-cart button
- Cards never change — filtering does NOT remove, hide, reorder, or replace any card
- Pagination buttons exist and are styled but clicking page 2 does NOT load new cards
- Sort dropdown opens and an option can be selected (active state applies) but card order stays identical

UI (ALIVE):
- Filter checkboxes and radio buttons toggle their checked state visually
- Sort dropdown opens/closes with animation
- Add-to-cart button has hover effect and click micro-animation
- Wishlist/heart icon on each card toggles filled/outline
- Filter sidebar opens/closes on mobile
- Pagination items show active/hover states
```

##### Single Product Page
```
DATA (FROZEN):
- All product information is hardcoded: name, price, description, specs, reviews
- This page always shows the same fixed product — clicking different products in the store always leads here
- Review list is hardcoded with fixed reviewer names, ratings, and text
- "Related products" section is hardcoded — same cards every time

UI (ALIVE):
- Main image changes when a thumbnail is clicked (gallery works)
- Color/size variant selector highlights the selected option
- Quantity counter increments and decrements (number updates visually, minimum 1)
- Tabs (Description / Specs / Reviews) switch content correctly
- Wishlist heart toggles
- Add-to-cart button click triggers its animation/feedback state
- Image zoom on hover works if old project had it
- Star rating in review section is display-only (not interactive)
```

##### Cart Page
```
DATA (FROZEN):
- Cart contains hardcoded items — always the same items, always the same prices
- Subtotal, shipping, and total are hardcoded numbers that never recalculate
- Coupon code field accepts input but applying a code does NOT change any price

UI (ALIVE):
- Quantity +/- buttons update the number shown next to each item (visual counter only)
- Remove item button triggers its animation/transition (item can visually disappear with CSS)
- Coupon field accepts typing and shows a "تم التطبيق" feedback on submit (hardcoded response)
- "Proceed to checkout" navigates to the checkout page
```

##### Checkout / Booking / Multi-Step Form Pages
```
DATA (FROZEN):
- Each step displays its own fixed UI — no data from a previous step carries forward
- Step 2 does not know what was typed in step 1
- The order summary shown at any step is hardcoded
- The "confirmation" final screen is hardcoded — same order number, same details every time

UI (ALIVE):
- Stepping forward and backward between steps works
- Progress bar / step indicator advances and retreats correctly
- Form validation fires on each step: required fields, email format, phone format, etc.
- Error messages appear and disappear based on field state
- Input fields accept typing freely
- Radio/checkbox selections within a step toggle correctly
- Payment method selection highlights the chosen option
- The "complete order" button triggers its loading state then transitions to confirmation screen
```

##### Search Results Page
```
DATA (FROZEN):
- A fixed set of hardcoded result cards is always shown — regardless of what was typed
- The search query text that appears in "نتائج البحث عن: ..." can reflect what was typed
  using a simple JS read of the URL query param or input value — this one display is allowed
- Filters and sort on the results page behave identically to the store page (frozen)

UI (ALIVE):
- Search input accepts typing
- Filter toggles and sort dropdown have their interactive states
- Result cards have hover effects, wishlist toggles, add-to-cart animations
```

##### Profile / Account Page
```
DATA (FROZEN):
- All profile field values are hardcoded: name, email, phone, address, avatar
- Submitting the edit form does NOT change any displayed value
- After pressing "save", fields return to their original hardcoded values
- Order history list is hardcoded — same orders always appear
- Saved addresses are hardcoded
- Avatar image never changes — upload UI exists but selecting a file does nothing

UI (ALIVE):
- Tab navigation between profile sections works (personal info / orders / addresses / settings)
- "Edit" button switches fields from read-only display to editable input mode
- Form validation fires when saving (required, format checks)
- Toggle switches for notifications/settings update their visual on/off state
- Password change form validates (confirm password match, min length) — submitting shows
  a hardcoded "تم تغيير كلمة المرور" success message, password is not actually changed
- Accordion sections in settings open/close
```

##### Dashboard / Stats Pages (if present)
```
DATA (FROZEN):
- All numbers, charts, and statistics are hardcoded
- No chart animates based on real data — chart libraries can animate on load with fixed values
- Date range pickers exist and are interactive but selecting a new range does NOT change data

UI (ALIVE):
- Tab/period switcher (today / week / month) toggles active state — data behind each tab
  is hardcoded per tab (each tab can show different fixed numbers)
- Chart tooltips appear on hover with hardcoded values
- Stat cards have their hover effects
```

---

#### THE DECISION TEST — APPLY TO EVERY INTERACTION

Before writing any JavaScript, ask:

```
Is this interaction about DISPLAYING or CHANGING stored/server data?
  YES → Freeze the data. Write JS only for the UI state (active class, animation, counter).
         The underlying data in HTML never changes.

Is this interaction purely about the UI layer — showing/hiding, toggling, counting,
  validating format, animating?
  YES → Build it fully. Make it work exactly as a real app would.
```

```
CLEAR EXAMPLES:

✅ ALIVE — build fully:
  - Clicking a tab shows its panel, hides others
  - Toggle switch flips on/off
  - Typing in a field triggers validation, shows error
  - Quantity goes from 3 to 4 when + is pressed
  - Heart icon fills when clicked
  - Accordion opens on click
  - Modal appears on button click
  - Password field shows/hides text

❌ FROZEN — hardcode in HTML, no JS should change it:
  - Product cards shown after clicking a filter
  - Price total after changing quantity
  - Search results after typing a new query
  - Profile name after submitting edit form
  - Orders list after selecting a date range
  - New page of products after clicking page 2
  - Cart item count in the header badge (hardcode a fixed number)
  - "Related products" cards on product page
```

---

#### HARDCODED CONTENT QUALITY STANDARD

When hardcoding demo data, it must look real and complete. Never use placeholder text like "lorem ipsum", "منتج 1", "اسم المستخدم", or "123".

```
Product cards: real Arabic product names, realistic prices in SAR, real category names
Profile data:  a real Arabic name, a properly formatted email, a Saudi phone number format
Order history: realistic order numbers (e.g. #ORD-2024-0047), real dates, real status labels
Reviews:       full Arabic sentences as review text, realistic reviewer names
Addresses:     real Saudi city names, realistic street descriptions
Statistics:    plausible numbers (not round numbers like 1000, 2000 — use 1,247 or 3,891)
```

---

## ✅ PRE-DELIVERY CHECKLIST

Before declaring the restructure complete, verify every item:

**SEO — Head & Meta**
- [ ] Every page has a unique `<title>` (50–60 chars, Arabic, contains primary keyword)
- [ ] Every page has `<meta name="description">` (120–160 chars, Arabic, unique per page)
- [ ] Every page has `<meta name="keywords">` (5–8 Arabic keywords, unique per page)
- [ ] Every page has `<meta name="robots" content="index, follow">`
- [ ] Every page has `<link rel="canonical">` pointing to its own URL
- [ ] Every page has the full Open Graph block (og:title, og:description, og:image, og:url, og:locale)
- [ ] Every page has the Twitter Card meta block
- [ ] `og:image` points to `/assets/imgs/og-image.png` (1200×630px)
- [ ] `og:locale` is set to `ar_AR`

**SEO — Images**
- [ ] Every `<img>` tag has an `alt` attribute — zero exceptions
- [ ] No `alt` is empty unless the image is purely decorative
- [ ] No `alt` contains "image", "photo", "img", or a filename
- [ ] All alt texts are written in Arabic
- [ ] All alt texts are 5–125 characters
- [ ] Product images: alt includes product name and key attribute
- [ ] Logo images: alt is `شعار [اسم الموقع]` or `الشعار الرئيسي لـ[اسم الموقع]`
- [ ] All images have explicit `width` and `height` attributes declared
- [ ] All images except the first visible one use `loading="lazy"`
- [ ] Hero/first-visible image uses `loading="eager"`

**SEO — Heading Structure**
- [ ] Every page has exactly ONE `<h1>` tag
- [ ] The `<h1>` contains the page's primary keyword
- [ ] No heading levels are skipped (no h2 → h4 jumps)
- [ ] Headings are not used purely for visual sizing

**SEO — Structured Data**
- [ ] Every page has WebSite JSON-LD schema
- [ ] Home page has Organization JSON-LD schema
- [ ] Product/store pages have Product JSON-LD schema
- [ ] Multi-level pages have BreadcrumbList JSON-LD schema

**SEO — Technical**
- [ ] `robots.txt` exists at project root
- [ ] `sitemap.xml` exists at project root with all pages listed
- [ ] `<link rel="preconnect">` added for any external font origins
- [ ] Hero images use `<link rel="preload">` in their page `<head>`
- [ ] All photo images use `.webp` format where possible
- [ ] Internal link text is descriptive — no "اضغط هنا" or "اقرأ المزيد" as sole link text
- [ ] Page folder slugs in `templates/` are lowercase, hyphenated, and meaningful

**Arabic & RTL**
- [ ] Every `<html>` tag has `lang="ar" dir="rtl"`
- [ ] `body` has `direction: rtl; text-align: right;` in `reset.css`
- [ ] No `padding-left/right` or `margin-left/right` — replaced with logical properties
- [ ] Directional icons are mirrored for RTL
- [ ] Arabic font is preserved and loaded correctly
- [ ] Line-height is minimum 1.7 for Arabic body text

**Favicon**
- [ ] Every HTML page has the 4-line favicon link block in `<head>`
- [ ] Favicon files exist in `assets/imgs/`

**Logos**
- [ ] Navbar uses `<img src="/assets/imgs/navbar-logo.png">` — not an icon or text
- [ ] Footer uses `<img src="/assets/imgs/main-logo.png">` — not an icon or text
- [ ] Both logo images have meaningful Arabic `alt` text

**Responsiveness**
- [ ] Every CSS file has at minimum 3 responsive breakpoint blocks
- [ ] Breakpoints used: 480px, 768px, 992px, 1200px
- [ ] Product grid collapses: 4col → 3col → 2col → 1col
- [ ] `.form-row` stacks to single column at 768px
- [ ] Header has mobile version at 768px
- [ ] No horizontal scroll at any breakpoint
- [ ] RTL direction maintained across all breakpoints
- [ ] Touch targets minimum 44px at mobile sizes

**Structure**
- [ ] All folders exist exactly as defined
- [ ] No files are outside their designated folder
- [ ] Every page has its own folder under `templates/`
- [ ] Every page folder has `index.html`, `style.css`, `manifest.json`
- [ ] `README.md` exists at root

**Tokens**
- [ ] `tokens.css` contains only `:root {}`
- [ ] Every repeated color, size, or spacing value is tokenized
- [ ] Every token is used — no unused tokens
- [ ] No hardcoded hex/rgb values remain in any CSS file (except `tokens.css` itself)

**Base**
- [ ] `reset.css` includes scrollbar customization
- [ ] `reset.css` includes number input spinner removal
- [ ] `reset.css` sets `direction: rtl; text-align: right` on body
- [ ] `typography.css` handles all text elements globally
- [ ] `utilities.css` has `y-u-` prefix on all classes

**Components**
- [ ] Header is `position: fixed`
- [ ] Body has padding-top matching header height
- [ ] All component CSS uses token variables
- [ ] No page-specific style exists inside component files

**JavaScript**
- [ ] No `var` declarations remain
- [ ] No inline `onclick` handlers in HTML
- [ ] All functions have a single responsibility
- [ ] DOM queries are cached in variables
- [ ] Scroll/resize events are debounced

**Behavior — RULE 3 (Fixed Demo Data)**
- [ ] RULE 1: Zero visual or behavioral changes from original
- [ ] RULE 2: Header is fixed on every page
- [ ] All navigation links resolve correctly with new folder structure
- [ ] All asset paths updated and resolve correctly
- [ ] All responsive breakpoints behave identically to original

**Rule 3 — Frozen Data Verification**
- [ ] Store page: minimum 12 hardcoded product cards in HTML
- [ ] Store page: filtering/sorting does NOT remove, hide, or reorder cards
- [ ] Store page: pagination does NOT change shown cards
- [ ] Single product page: always shows the same fixed hardcoded product
- [ ] Single product page: quantity counter updates visually but price never recalculates
- [ ] Cart page: items are hardcoded, totals are hardcoded and never recalculate
- [ ] Cart page: quantity +/- updates the counter number only — nothing else changes
- [ ] Checkout/booking: data from step 1 does NOT appear in step 2 or beyond
- [ ] Checkout/booking: confirmation screen is hardcoded
- [ ] Profile page: submitting the edit form resets fields to original hardcoded values
- [ ] Profile page: avatar upload UI exists but selecting a file changes nothing
- [ ] Search results: same hardcoded cards always shown regardless of search query
- [ ] Dashboard stats: all numbers and charts are hardcoded — date range changes nothing

**Rule 3 — Alive UI Verification**
- [ ] All toggle switches update their visual on/off state on click
- [ ] All tabs (product detail tabs, account tabs, etc.) switch their visible panel correctly
- [ ] All accordions open and close
- [ ] All modals open and close
- [ ] All form validation fires correctly (required, email, phone, password match, min length)
- [ ] Error messages appear on invalid submit and disappear when corrected
- [ ] Quantity counters increment and decrement with a minimum of 1
- [ ] Wishlist/heart icons toggle between filled and outline state
- [ ] Password show/hide toggle works
- [ ] Profile "edit" button switches fields to editable input mode
- [ ] Step progress bar advances and retreats correctly in multi-step flows
- [ ] Mobile menu opens and closes correctly
- [ ] All carousels and image galleries navigate correctly
- [ ] All dropdowns open and close with correct animation

**Rule 3 — Demo Data Quality**
- [ ] No placeholder text like "lorem ipsum", "منتج 1", or "اسم المستخدم" exists anywhere
- [ ] All product names are real Arabic product names
- [ ] All prices are realistic SAR values
- [ ] Profile data uses a real Arabic name, properly formatted email, Saudi phone format
- [ ] Order history uses realistic order numbers (e.g. #ORD-2024-0047) and real dates
- [ ] Review text is full Arabic sentences, not filler
- [ ] Statistics use plausible non-round numbers (1,247 not 1,000)

---

*End of rules. Apply completely. Apply consistently. Ask nothing. Deliver everything.*
