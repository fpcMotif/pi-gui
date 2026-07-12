## 2026-07-12 - [Missing Electron Navigation Controls]
**Vulnerability:** The main Electron BrowserWindow lacks `setWindowOpenHandler` and `will-navigate` event listeners, potentially allowing unapproved external navigations or unauthorized new windows if an XSS or unintended navigation is triggered.
**Learning:** Electron webContents require explicit security handlers to restrict navigation to the bundled UI or dev server, as default behavior allows navigation.
**Prevention:** Always attach `setWindowOpenHandler` (returning `{ action: 'deny' }`) and `will-navigate` listeners with strict URL validation to any `BrowserWindow.webContents`.
