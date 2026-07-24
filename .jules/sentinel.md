## 2025-02-23 - Prevent arbitrary navigations and external windows
**Vulnerability:** The Electron desktop application did not adequately restrict the main `BrowserWindow` from opening unauthorized new windows or navigating to unapproved external URLs.
**Learning:** By default, Electron windows can be navigated to arbitrary URLs (e.g., via `window.location`) or tricked into opening new windows (`window.open`). This could lead to a compromise if the application renders any attacker-controlled content.
**Prevention:** Always ensure `setWindowOpenHandler` is used to explicitly deny unexpected new window creation, and hook `will-navigate` to strictly validate `file://` scheme navigations (checking the pathname) and deny all other unapproved protocols.
