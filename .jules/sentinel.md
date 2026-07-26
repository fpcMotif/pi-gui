## 2024-05-14 - Fix missing window webContents security boundaries
**Vulnerability:** Missing `will-navigate` and `setWindowOpenHandler` on the main `BrowserWindow` webContents.
**Learning:** In Electron, failing to explicitly deny unapproved external navigations and new window creations can lead to unapproved pages being loaded or new windows opening, which is a significant security risk (e.g., loading remote malicious content within the app's context).
**Prevention:** Always attach `will-navigate` and `setWindowOpenHandler` event listeners to `window.webContents` when creating new `BrowserWindow` instances.
