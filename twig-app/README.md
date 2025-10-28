# TicketApp — Twig Implementation (client-side Twig.js)

This folder contains a complete Twig-based front-end implementation using Twig.js (client-side Twig) and vanilla JS. It simulates authentication and ticket storage using localStorage so you can run it as a static site.

## Features
- Landing page with wave hero, decorative circles, and cards — max width 1440px.
- Login and Signup screens with validation and toasts.
- Dashboard showing total/open/closed ticket counts.
- Ticket Management (Create/Read/Update/Delete) with inline validation and toasts.
- Auth protected routes enforced in client-side JS using `localStorage` key `ticketapp_session`.
- Accessibility considerations: semantic HTML, visible focus states.

## Requirements
- Any modern browser.
- Optional: a static server (recommended) or open `public/index.html` directly.

## Run locally (recommended)
From the `twig-app/public` directory run a simple static server (example with Python):

Windows (cmd):

```
cd twig-app\public
python -m http.server 8000
```

Then open http://localhost:8000

Or open `twig-app/public/index.html` directly in your browser (some browsers limit module behavior when opened as file).

## Files
- `public/index.html` — Main HTML with Twig templates embedded and Twig.js runtime.
- `public/css/styles.css` — Styles implementing the design rules.
- `public/js/app.js` — Router, auth simulation, ticket CRUD logic.

## UI & State
- Session token key: `ticketapp_session` (localStorage). Logging in or signing up sets this key.
- Tickets stored in localStorage key: `ticketapp_tickets` — an array of ticket objects {id,title,description,status}

## Example test credentials
- Any username/password works. Passwords must be at least 6 chars for signup.

## Notes & Limitations
- This is a client-only implementation using Twig.js to render Twig templates in the browser — no server-side Twig rendering.
- For a PHP + server-side Twig implementation, install `twig/twig` via Composer and adapt templates to be rendered by PHP.

## Next steps (optional)
- Add persistence via a JSON server or API.
- Add better accessibility (aria labels) and keyboard-only interactions for modal dialogs.
