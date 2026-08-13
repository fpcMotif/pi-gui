## 2025-03-05 - Missing Electron Navigation & Window Creation Constraints
**Vulnerability:** The Electron app lacked global protections restricting `will-navigate` and `setWindowOpenHandler` on all webContents.
**Learning:** By default, untrusted content rendered in Electron might trigger navigations or popups. Attaching constraints globally via `app.on('web-contents-created', ...)` instead of per-window is required to catch all renderer contexts. External link handling must safely wrap URL parsing in `try-catch` to avoid crashes.
**Prevention:** Always secure `will-navigate` and `setWindowOpenHandler` for all `webContents` via `app.on('web-contents-created')` to deny unexpected navigations and delegate valid URLs to `shell.openExternal()`.
