## 2025-02-21 - Secure Electron Navigation

**Vulnerability:**
The Electron app had an unrestrained `will-navigate` event listener (or missing entirely on some window webContents in development modes) and was missing a `setWindowOpenHandler`. This allowed potentially arbitrary web navigations, unauthorized external site navigation inside the main app frame, and arbitrary window creation from malicious user-supplied URLs or intercepted `window.open` calls.

**Learning:**
In Electron, any navigation triggered inside `BrowserWindow` must be strongly guarded via `webContents.setWindowOpenHandler` and `webContents.on("will-navigate")`. By default, Electron will load the URLs or open windows unconditionally unless explicitly denied or mapped to `shell.openExternal`. Also, in production builds, `process.env.ELECTRON_RENDERER_URL` may be undefined, so handlers checking for valid internal file paths (`file://.../renderer/index.html`) must safely fallback. Using `pathname.endsWith(...)` ensures cross-platform drive mapping consistency.

**Prevention:**
Always bind `setWindowOpenHandler` to block new windows outright (and only use `shell.openExternal` for strictly checked `http:` and `https:` URLs). Bind `will-navigate` to `event.preventDefault()` to deny external links from loading directly inside the app shell, and specifically allowlist local development UI payloads (`ELECTRON_RENDERER_URL`) or bundled UI payloads (`index.html`) using strict path checking wrapped in a try-catch for malformed inputs.
