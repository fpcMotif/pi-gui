
## 2024-11-20 - Secure Electron Window Creation and Navigation
**Vulnerability:** Electron web contents lacked global `will-navigate` and `setWindowOpenHandler` listeners.
**Learning:** Without these listeners, injected malicious scripts could navigate the app to arbitrary external sites or open unhardened internal browser windows, increasing the attack surface.
**Prevention:** Always restrict navigation to known safe origins (e.g., `file:` or local dev server) and intercept window creation to either deny it or delegate external links to the user's default OS browser via `shell.openExternal`.
