## 2024-06-25 - Missing Global Navigation Restrictions
**Vulnerability:** The Electron app lacked global navigation restrictions, meaning any window or webview could potentially navigate to arbitrary malicious URLs or open untrusted external windows.
**Learning:** It's standard practice to restrict all webContents navigation by listening to the global `app.on("web-contents-created")` event and applying `setWindowOpenHandler` and `will-navigate` rules, rather than relying on window-specific configuration.
**Prevention:** Always restrict navigation explicitly and globally in Electron apps to prevent arbitrary navigation and external window creation.
