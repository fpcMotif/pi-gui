## 2026-08-04 - Prevent Electron Unintended Navigations and Popups
**Vulnerability:** Missing `will-navigate` and `setWindowOpenHandler` restrictions on WebContents allowed potential unintended app navigation and window creation.
**Learning:** By default, Electron webContents can navigate to arbitrary domains and open new windows, expanding the attack surface if XSS occurs.
**Prevention:** Always attach `will-navigate` and `setWindowOpenHandler` listeners via `app.on('web-contents-created')` to globally enforce safe navigation bounds and securely proxy external links to the OS browser.
