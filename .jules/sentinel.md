## 2024-07-25 - Missing Electron Navigation Limits
**Vulnerability:** The Electron desktop application lacked global restrictions on `will-navigate` and `setWindowOpenHandler`.
**Learning:** This architectural gap exposed the application to potential arbitrary navigation or window opening, as there was no centralized enforcement across all web contents.
**Prevention:** Implement global `app.on("web-contents-created")` listeners to strictly limit navigation to the dev server or local `file:` protocol, and explicitly deny unhandled window opens while routing valid links externally.
