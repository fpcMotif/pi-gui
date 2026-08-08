## 2024-08-08 - Missing web-contents security listeners in Electron
**Vulnerability:** The Electron main process did not implement `setWindowOpenHandler` or `will-navigate` listeners on web contents.
**Learning:** Without these listeners, malicious renderer code or XSS could open arbitrary windows or navigate the app window to external, untrusted URLs, potentially escalating privileges.
**Prevention:** Always implement `app.on("web-contents-created")` to restrict navigation to known local application URLs and forward all other valid web links to the system's default browser via `shell.openExternal`.
