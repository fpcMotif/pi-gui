## 2024-08-02 - Missing Global Navigation Restrictions
**Vulnerability:** Electron navigations (`will-navigate`) and window creation (`setWindowOpenHandler`) were unrestricted, allowing potential arbitrary local file access or unexpected remote navigation if the renderer payload is compromised.
**Learning:** Security listeners should be attached globally via `app.on('web-contents-created')` rather than per-window, ensuring all web contents (including implicit or new windows) are uniformly protected. Local file validation needs careful pathname checking (e.g., `.pathname.endsWith`) due to cross-platform format differences.
**Prevention:** Always implement `will-navigate` and `setWindowOpenHandler` on global `web-contents-created` and strictly whitelist allowed navigation URLs.
