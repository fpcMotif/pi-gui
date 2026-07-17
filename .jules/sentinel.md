## 2024-05-13 - Missing Navigation Restrictions in Electron

**Vulnerability:** The Electron main window lacks `setWindowOpenHandler` and `will-navigate` listeners. If the renderer process is compromised or navigates to an external attacker-controlled URL, it could execute untrusted code outside the sandbox context or bypass intended security boundaries.
**Learning:** By default, Electron allows `window.open` to create new windows and anchor links to navigate the current window. In a secure setup, only local navigation to the bundled UI should be allowed, and unauthorized windows should be blocked.
**Prevention:** Always implement `setWindowOpenHandler` returning `{ action: 'deny' }` (or carefully validating URLs before allowing) and `will-navigate` on `webContents` to restrict navigation solely to the expected renderer entry point (`index.html` or `ELECTRON_RENDERER_URL` during development).
