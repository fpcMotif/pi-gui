## 2026-08-07 - Restrict Electron Navigation and Window Creation
**Vulnerability:** Missing `will-navigate` and `setWindowOpenHandler` security listeners in Electron `webContents`.
**Learning:** By default, Electron allows web contents to navigate to arbitrary URLs or open new windows, which can be exploited for RCE or data exfiltration if an attacker controls navigation.
**Prevention:** Always attach `will-navigate` and `setWindowOpenHandler` listeners globally via `app.on('web-contents-created')` to restrict navigations to safe local files and force external links to open securely via `shell.openExternal`.
