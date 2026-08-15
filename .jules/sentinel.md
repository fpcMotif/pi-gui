
## 2025-02-14 - Missing Electron Navigation Locks
**Vulnerability:** The Electron main application lacked global handlers for `setWindowOpenHandler` and `will-navigate`, potentially allowing malicious navigation or external window openings via `window.open` or `window.location` that could bypass the sandbox.
**Learning:** Security defaults in Electron must be explicitly applied. Even if `contextIsolation` and `sandbox` are enabled, web views can still navigate to arbitrary pages without global listener restrictions.
**Prevention:** Always add a `app.on("web-contents-created", ...)` listener at the top-level app initialization to explicitly deny arbitrary external window creations and navigations.
