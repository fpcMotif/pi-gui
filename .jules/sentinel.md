
## 2026-06-19 - Prevent Unapproved Navigations and Unauthorized New Windows in Electron
**Vulnerability:** The Electron desktop application did not have `will-navigate` or `setWindowOpenHandler` event listeners attached to the main window's `webContents`. This could allow unapproved external navigations or the creation of unauthorized new windows if malicious content were loaded or an XSS occurred.
**Learning:** These basic Electron security features were completely missing, which is a common oversight but critical for defense-in-depth, especially since `shell.openExternal` was used elsewhere. We need to make sure `process.env.ELECTRON_RENDERER_URL` being undefined in prod doesn't cause errors by correctly verifying the URL path.
**Prevention:** Always ensure `will-navigate` and `setWindowOpenHandler` are explicitly attached to `window.webContents` when setting up a `BrowserWindow` in Electron to prevent unapproved remote external navigations and new window launches.
