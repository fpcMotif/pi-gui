## 2025-02-21 - WebContents Navigation Restrictions
**Vulnerability:** Unrestricted navigation in Electron `webContents`.
**Learning:** `setWindowOpenHandler` and `will-navigate` listeners must gracefully handle malformed URLs (using `try/catch`). Development environments rely on `process.env.ELECTRON_RENDERER_URL`, while production uses `file:` protocols, both of which must be explicitly allowed.
**Prevention:** Always secure `webContents` navigation early in setup and include logic to support both dev server and packaged build environments without crashing.
