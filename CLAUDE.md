# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"msite" — a music/video platform with a Node.js backend (Express) and static HTML frontend. Features a login gate, media playback (audio + video), and a server-side video views counter persisted to `views.json`.

## Commands

- **Start server:** `npm start` (runs `node server.js` on port 3000 by default, configurable via `PORT` env var)
- **Dev server with auto-reload:** `npm run dev` (uses nodemon)
- **Install dependencies:** `npm install`

There are no tests, linter, or build step configured.

## Architecture

- **`server.js`** — Express server. Serves static files from the app directory, exposes two API endpoints (`GET /api/views`, `POST /api/views/increment`), and routes `/` to `index.html` and `/menu` to `menu.html`. View count is kept in memory and persisted to `views.json` on each increment.
- **`index.html`** — Login page. Credentials are checked client-side (hardcoded: `test` / `testing123`). On valid input, shows an "Enter" link to `menu.html`.
- **`menu.html`** — Main platform page. Contains navbar, collapsible sidebar, featured playlists (placeholder), an audio player, a video player with a views counter overlay, and a sign-up form. Calls the views API on video play/load. Uses `sessionStorage` to limit one view increment per session.

## Key Details

- Static files are served from the app directory (`express.static(__dirname)`), so all top-level files (media, HTML) are publicly accessible.
- `views.json` is gitignored and auto-created at runtime.
- Media assets (`letgo.mp4`, `Smoke my dope fr.mp3`, `mlogo.png`) are committed directly in the repo root.
- Deployment target is Hostinger Premium (see `HOSTINGER-DEPLOYMENT.md`). The app root on Hostinger is `/public_html`.
