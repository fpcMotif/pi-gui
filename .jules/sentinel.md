## 2025-01-01 - Global WebContents Security Listeners
**Vulnerability:** Electron web contents lacked global restrictions on navigation and window creation, allowing arbitrary URLs to load inside the app or open insecure external links.
**Learning:** Attaching security handlers on a per-window basis leaves other web contents unprotected.
**Prevention:** Always attach `setWindowOpenHandler` and `will-navigate` listeners globally via `app.on('web-contents-created')` to enforce security uniformly.
