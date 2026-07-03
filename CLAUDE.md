# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, 3-page HTML/CSS/JS demo of a login → register → greeting flow. There is no
build tool, package manager, server, or test suite — it's plain files served directly
by a browser (or a Live Server-style static file server during development).

## Running it

Open `login.html` directly in a browser, or serve the folder with any static file
server (e.g. VS Code Live Server). There is no install/build/lint/test command —
none of that tooling exists in this project.

## Architecture

The three pages form a linear flow, chained by relative-path redirects and data
passed through `localStorage` (there is no backend):

1. **`login.html`** (`js/login.js`) — email/password form. Validates non-empty
   fields and email format, stores the email under `localStorage.loginEmail`,
   then redirects to `login2.html`.
2. **`login2.html`** (`js/register.js`) — registration form (name, DOB, mobile,
   address, profile pic). Validates required fields and a 10-digit mobile number,
   stores the result as a JSON blob under `localStorage.registeredUser`, then
   redirects to `login3.html`.
3. **`login3.html`** (`js/greet.js`) — reads `registeredUser` from `localStorage`
   and renders `HEY! <NAME>`. Its "Log out" button clears both `localStorage`
   keys and sends the user back to `login.html`.

Each page has its own same-numbered CSS file (`login.css`, `login2.css`,
`login3.css`) — there is no shared stylesheet. Styling is a mix of those
per-page stylesheets and heavy inline `style="margin-left: ...px"` positioning
on individual form inputs, so moving/resizing a field usually means editing the
inline style on that specific `<input>`, not the CSS file.

Background images (`bac.png.jpg`, `back.png.png`, `backgrond.png.png`) are wired
up via the deprecated HTML `background="..."` attribute on `<body>`, one distinct
image per page.

`form.html` and `form_files/` are an unrelated saved webpage that happens to sit
in this folder; they are excluded via `.gitignore` and should not be treated as
part of this project.
