# ProfileSpace

A responsive professional profile dashboard built with React, Vite, and plain CSS. It displays profile details, skills, working hours, contact actions, and external links.

## Getting started

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite in your browser.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `node --test tests/*.test.js` | Run the automated tests |

## Edit the profile

All profile data lives in `src/data/profile.js`. Update the name, role, bio, location, timezone, email, avatar URL, skills, links, or working hours there.

- Use an IANA timezone such as `Asia/Kolkata`. Invalid timezones fall back to the visitor’s local timezone.
- Skill levels range from 0 to 100. The normalizer clamps numeric values and converts invalid values to 0.
- Links with empty URLs are hidden. Add a URL to the portfolio entry to display it.
- Working days use Sunday = 0 through Saturday = 6. Start and end hours use 24-hour time and can include fractional hours. Overnight shifts are supported.
- The avatar URL can be empty to display initials.

## Project structure

```text
src/
  components/      Profile, contact, clock, navigation, and error UI
  context/         Theme provider and hook
  data/            Profile data
  hooks/           Clipboard and local-time hooks
  styles/          Layout and light/dark color variables
  utils/           Profile normalization, time, and vCard helpers
  main.jsx         App entry point
tests/             Node.js automated tests
index.html         Page metadata and early theme initialization
```

## Features

- Mobile-first layout with keyboard focus indicators, a skip link, reduced-motion support, and a friendly error screen.
- Light and dark themes follow the system initially. A user’s choice is saved in local storage when available and synchronized across tabs.
- Copy Email tries the Clipboard API, then a selection-based fallback. If both fail, the email is displayed for manual copying.
- Save Contact downloads a vCard with a safe filename.
- The local clock and availability badge use the profile timezone and working hours.

Clipboard access may depend on browser permissions and a secure context such as HTTPS or localhost. If storage is blocked, the theme still works in the current tab.
