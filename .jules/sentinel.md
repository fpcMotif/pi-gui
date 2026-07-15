
## 2024-05-20 - Unrestricted Navigation and Window Creation in Electron App
**Vulnerability:** The Electron desktop application lacked `will-navigate` and `setWindowOpenHandler` event listeners on its `webContents`.
**Learning:** By default, Electron applications allow web contents to navigate to arbitrary URLs and open new windows. If a vulnerability like Cross-Site Scripting (XSS) exists, an attacker could abuse this to navigate the main application window to a malicious site or open phishing windows, compromising the user's local environment.
**Prevention:** Always restrict navigation explicitly by implementing a `will-navigate` event listener that only allows authorized URLs (like the local development server or the bundled `file://` HTML). Similarly, enforce a secure baseline by implementing `setWindowOpenHandler` to deny the creation of all new windows unless explicitly required and validated.
