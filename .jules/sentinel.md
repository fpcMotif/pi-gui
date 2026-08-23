## 2025-02-23 - Restrict webContents globally
**Vulnerability:** Global webContents unrestricted navigation and window opening allowed potential external URL load or popup spawning.
**Learning:** `web-contents-created` listener needs to be attached globally to ensure all underlying WebContents (including those launched dynamically or indirectly) apply restrictions consistently, rather than tying them individually via BrowserWindow.
**Prevention:** Implement global `app.on('web-contents-created')` handler in the main electron file enforcing strict domain/protocol allowlists and overriding window open handlers to block unexpected new views.
