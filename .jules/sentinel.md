## 2026-06-05 - Prevent Unrestricted Navigation
**Vulnerability:** The Electron desktop application main window allowed arbitrary external navigations and unapproved new windows via missing 'will-navigate' and 'setWindowOpenHandler' constraints.
**Learning:** In Electron, developers must explicitly lock down navigations inside window WebContents to prevent potentially malicious untrusted content from changing the app location or opening windows.
**Prevention:** Always implement 'setWindowOpenHandler' and 'will-navigate' listeners on 'window.webContents' in 'main.ts' to route allowed external HTTP/HTTPS links to the system default browser using 'shell.openExternal', and deny everything else.
