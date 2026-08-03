## 2025-02-28 - Restrict Electron will-navigate and setWindowOpenHandler for security
**Vulnerability:** Missing restriction on what URLs can be opened or navigated to inside the Electron app, leading to potential RCE or unintended navigations.
**Learning:** `will-navigate` was completely missing, allowing `window.location` to navigate to arbitrary URLs within the app frame. `setWindowOpenHandler` was also not defined, leaving `window.open` unhandled and potentially creating unsafe new windows.
**Prevention:** Always implement `will-navigate` to restrict internal navigation to the dev URL or local `file://` scheme targeting `index.html`. Always implement `setWindowOpenHandler` and explicitly reject non-http(s) window openings, passing valid ones to `shell.openExternal`.
