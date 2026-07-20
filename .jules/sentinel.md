## 2024-10-29 - Missing Electron Security Event Listeners
**Vulnerability:** Missing `will-navigate` and `setWindowOpenHandler` event listeners on `window.webContents`.
**Learning:** Without these listeners, the Electron application is vulnerable to unauthorized navigations and arbitrary window creation. An attacker could exploit an XSS vulnerability to navigate the application away from the intended UI or open malicious external links (potentially leading to RCE via custom protocol schemes).
**Prevention:** Always attach `setWindowOpenHandler` and `will-navigate` to `window.webContents` to restrict external navigations to safe protocols (`http:`, `https:`) and limit local navigations to expected UI endpoints.
