## 2024-07-16 - Electron Navigation Restrictions
**Vulnerability:** The Electron desktop application did not restrict webContents navigation or window creation, meaning potentially maliciously loaded content could navigate the application to arbitrary paths or spawn unauthorized windows without explicit shell.openExternal authorization constraints.
**Learning:** `process.env.ELECTRON_RENDERER_URL` may be undefined in production, thus safe navigations must also explicitly check `file:` schemes resolving to the bundled index.html to avoid breaking app launches.
**Prevention:** Always attach `will-navigate` and `setWindowOpenHandler` listeners to any created `BrowserWindow` instances using strict origin validations (with safe URL protocol checks like `.pathname.endsWith()`).
