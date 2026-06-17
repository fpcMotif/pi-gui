
## 2024-05-24 - [Secure Electron WebContents Surface Area]
**Vulnerability:** Electron webContents exposed without `will-navigate` or `setWindowOpenHandler` handlers. This allowed unapproved external navigations inside the Electron window and the creation of unauthorized popup windows.
**Learning:** Default Electron behavior allows target="_blank" and top-level navigations unless explicitly denied. Because we build an AI coding assistant, user-provided code/markdown might contain malicious links or scripts.
**Prevention:** Always secure `BrowserWindow` instances by attaching `setWindowOpenHandler` (returning `{ action: "deny" }` and only allowing shell opens for `http:`/`https:`) and `will-navigate` (preventing any navigation outside the bundled renderer index).
