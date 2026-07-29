## 2024-05-24 - Restrict Electron web content navigations
**Vulnerability:** Electron web contents lacked navigation restrictions (`will-navigate` and `setWindowOpenHandler`), which could allow arbitrary navigations to external sites or custom protocols, potentially leading to RCE or phishing attacks.
**Learning:** These restrictions must be applied globally via `app.on('web-contents-created')` to ensure all windows are protected, and URL validation must carefully handle `process.env.ELECTRON_RENDERER_URL` being undefined in production builds.
**Prevention:** Always implement `will-navigate` and `setWindowOpenHandler` listeners globally when creating Electron applications, strictly validating the protocol and destination.
