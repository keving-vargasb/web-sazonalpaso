---
name: dev
description: Starts the local dev server (npm run dev) and confirms the URL for checking changes in the browser.
---

Run `npm run dev` in the background (use `run_in_background: true` in Bash) and confirm the
local URL to the user (default `http://localhost:5173`). If the port is already in use, check
Vite's output for the actual port it assigned.

Don't kill processes from other sessions without confirming with the user first.
