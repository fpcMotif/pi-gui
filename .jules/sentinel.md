## 2024-08-18 - Restrict Electron WebContents Navigation and Windows
**Vulnerability:** Electron apps can be coerced to navigate the main application frame to an external attacker-controlled URL or spawn arbitrary malicious windows.
**Learning:** Default Electron behavior allows web contents to navigate away from the local app or create popups. Even with context isolation and `nodeIntegration: false`, an attacker can use this to spoof UI or phishing attacks.
**Prevention:** Always restrict navigation and window creation by defining restrictive `will-navigate` and `setWindowOpenHandler` listeners on the global `app`'s `web-contents-created` event. Ensure parsing untrusted URLs uses a `try-catch` block to prevent crashing the main process on malformed URLs.
