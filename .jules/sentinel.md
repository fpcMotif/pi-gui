## 2025-01-28 - Missing Navigation and Window Controls in Electron
**Vulnerability:** The Electron main window (`createWindow`) does not configure `setWindowOpenHandler` or `will-navigate` listeners. Additionally, `createRuntimeLoginCallbacks` passes arbitrary URLs to `shell.openExternal`.
**Learning:** This exposes the application to potential RCE if it navigates to or opens new windows for custom/malicious protocols, or if unverified local URLs are loaded.
**Prevention:** Always attach `setWindowOpenHandler` and `will-navigate` to `window.webContents` to restrict navigation to expected origins/protocols. Always validate the protocol (`http:`, `https:`) before passing user/runtime URLs to `shell.openExternal`.
