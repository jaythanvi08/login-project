# Spec: Login Page Redesign

## Overview
The current `login.html` is a bare, unstyled form: a giant 100px heading, form
fields positioned with hardcoded inline `margin-left: 500px` styles, a
`background="..."` HTML attribute for the page image, and no real typography,
iconography, or responsive layout. This feature reworks `login.html` and
`login.css` (plus a small addition to `js/login.js` if needed for icon/error
wiring) into a polished, enterprise-style login screen — a centered card,
a proper background treatment, a real font pairing, inline SVG icons for the
email/password fields and password visibility toggle, and responsive/mobile
behavior — while preserving the existing validation logic and the
`localStorage.loginEmail` → `login2.html` redirect contract exactly as-is.

This is a visual/UX redesign only. It does not touch `login2.html`,
`login3.html`, or their CSS/JS. A future step should apply the same design
language to those pages for a consistent flow, but that is out of scope here.

## Depends on
None. This only touches the first page in the flow (`login.html`), which has
no dependency on prior steps.

## Routes
No new routes. This is a static, backend-less flow (per `CLAUDE.md`) — pages
are plain files, not server routes.

## Database changes
No database changes. This project has no database or backend.

## Templates
This project has no template engine (no Jinja/`base.html`). Instead:
- **Modify:** `login.html` — restructure markup into a centered login card
  (logo/heading, email field with icon, password field with icon + show/hide
  toggle, error region, submit button), remove the deprecated `background="..."`
  body attribute in favor of a CSS background on `body`.
- **Modify:** `login.css` — replace the inline-position-driven layout with a
  real card layout (flexbox/grid centering, CSS variables for colors/spacing/
  radius/shadow, a Google Fonts import for headings + body text, responsive
  breakpoints for narrow viewports).

## Files to change
- `login.html` — new markup structure, remove inline `style="margin-left:...px"`
  hacks from the `<input>`/`<button>` elements, remove `background="..."`
  attribute, add `<label>`s (visually hidden if needed) for accessibility, add
  inline SVG icons for email/password/toggle.
- `login.css` — full rewrite: CSS custom properties (`:root` variables) for
  color palette, font family, spacing, and border-radius; card-based layout;
  Google Fonts `@import` (e.g. Inter or similar); background image handled via
  `background-image`/`background-size: cover` instead of the `background`
  attribute; focus states; responsive rules for small screens.
- `js/login.js` — only touch if the password show/hide toggle needs a small
  event handler added; the existing validation/redirect logic
  (`localStorage.setItem('loginEmail', ...)`, redirect to `login2.html`, the
  email/password element IDs `email`/`password`/`loginError`) must be
  preserved unchanged so `login2.html`/`login3.html` keep working.

## Files to create
None expected. If an SVG icon set is added as separate files instead of
inline SVG, they would live under a new `assets/icons/` folder — inline SVG
is preferred to avoid extra files and extra HTTP requests for a project with
no build step.

## New dependencies
No npm/pip packages (this project has no package manager). If a webfont is
used, it will be a Google Fonts `<link>`/`@import` CDN reference in
`login.css`/`login.html` — no local font files or build tooling required.
State clearly that this requires internet access to load the font; document a
system-font fallback stack in the CSS `font-family` so the page still looks
reasonable offline.

## Rules for implementation
- Preserve the existing element IDs (`loginForm`, `email`, `password`,
  `loginError`) and the `localStorage.loginEmail` contract — `js/login.js`'s
  redirect to `login2.html` must keep working unmodified in behavior.
- Do not use inline `style="..."` attributes for layout/positioning — move all
  positioning into `login.css` using classes.
- Use CSS custom properties (`:root { --color-...; --font-...; }`) for colors,
  fonts, and spacing — never hardcode repeated hex values inline in the
  markup.
- Icons should be inline SVG (no external icon-font dependency, no extra
  network request per icon).
- Keep the page a single static HTML file openable directly via
  `file://login.html` or a static server — no build step, bundler, or
  framework.
- Maintain keyboard accessibility: visible focus states, real `<label>`
  elements associated with inputs (via `for`/`id`, can be visually hidden),
  and a password visibility toggle that's a real `<button type="button">`,
  not a clickable `<span>`.
- Layout must be responsive down to a typical mobile viewport (~375px wide)
  without horizontal scrolling or clipped content.
- Do not touch `login2.html`, `login3.html`, or their CSS/JS files.

## Definition of done
- [ ] Opening `login.html` in a browser shows a centered login card with a
      background image/gradient, a heading, labeled email and password
      fields with icons, and a styled submit button — no raw unstyled inputs.
- [ ] No inline `style="margin-left:...px"` attributes remain on any
      `<input>`/`<button>` in `login.html`.
- [ ] The `<body background="...">` attribute is removed; the background is
      applied via CSS.
- [ ] Submitting the form with empty fields still shows
      "Please enter both email and password." in `#loginError`, exactly as
      before.
- [ ] Submitting with a malformed email still shows
      "Please enter a valid email address." in `#loginError`.
- [ ] Submitting a valid email + non-empty password still sets
      `localStorage.loginEmail` and redirects to `login2.html`.
- [ ] The password field has a working show/hide toggle button.
- [ ] Resizing the browser to ~375px width shows no horizontal scrollbar and
      no overlapping/clipped elements.
- [ ] Tabbing through the form with the keyboard reaches email → password →
      toggle → submit in a logical order, each with a visible focus outline.
