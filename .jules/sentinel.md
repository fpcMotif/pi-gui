## 2024-08-01 - Missing Global WebContents Security Listeners
**Vulnerability:** Electron webContents lacked global `will-navigate` and `setWindowOpenHandler` listeners, allowing potential XSS to arbitrarily navigate the application or open malicious unvetted windows.
**Learning:** In Electron, contextIsolation/nodeIntegration=false is not enough; navigation and window creation must be restricted globally on `web-contents-created` to prevent separation-of-concern violations and secure all web contents.
**Prevention:** Always attach `will-navigate` and `setWindowOpenHandler` globally on `app.on('web-contents-created')` to validate protocols (e.g., only allowing http/https for externals, and local renderer paths for internal).
