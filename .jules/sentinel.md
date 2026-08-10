
## 2024-05-15 - Add Navigation and Window Creation Security
**Vulnerability:** Electron webContents allowed unbounded window creation and navigation to arbitrary URLs, increasing the risk of XSS leading to arbitrary page loading or external popup exploitation.
**Learning:** Electron webPreferences like contextIsolation are helpful but don't prevent navigation or window opening attacks natively unless explicit event handlers are bound globally via `app.on("web-contents-created")`.
**Prevention:** Always restrict `will-navigate` to safe local origins/file paths and use `setWindowOpenHandler` to return `{ action: "deny" }` on all webContents.
