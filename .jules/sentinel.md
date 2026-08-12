## 2024-05-24 - Unbounded Electron Navigation and Window Creation
**Vulnerability:** Electron web contents lacked global event listeners to restrict `will-navigate` and handle new window requests (`setWindowOpenHandler`), allowing potential unintended navigation or new window spawning.
**Learning:** In Electron, developers must proactively restrict navigation and window creation globally on webContents creation instead of attaching them to individual UI windows, as new web contents can sometimes spawn dynamically without explicit window attachment.
**Prevention:** Always use `app.on("web-contents-created")` to restrict navigation to known safe origins (local files or dev server) and universally deny window creation, delegating external links to `shell.openExternal`.
