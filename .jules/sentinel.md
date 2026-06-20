## 2025-02-27 - Restrict WebContents Navigation and Window Creation
**Vulnerability:** The Electron main window (`mainWindow`) lacked `will-navigate` and `setWindowOpenHandler` event listeners, potentially allowing unapproved navigations or new windows to be spawned (e.g., via malicious links or cross-site scripting/XSS).
**Learning:** `BrowserWindow` instances by default can navigate their `webContents` or open new windows without strict OS or app-level validation.
**Prevention:** Always implement `setWindowOpenHandler` to explicitly deny unauthorized windows and validate external URLs using `shell.openExternal`. Always handle `will-navigate` to restrict internal and external navigation correctly.
