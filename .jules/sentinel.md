## 2024-05-18 - Missing External Navigation Protections
**Vulnerability:** The Electron desktop app does not properly configure `setWindowOpenHandler` and `will-navigate` listeners. This could allow unapproved external navigations or the creation of unauthorized new windows if a user clicks a malicious link or if renderer code gets compromised.
**Learning:** Default Electron behavior allows links to open new windows or navigate the current window away from the app. We need to lock this down to ensure only intended external URLs are opened in the system browser and no unauthorized navigations happen in the main window.
**Prevention:** Always attach `setWindowOpenHandler` and `will-navigate` event listeners to `window.webContents` during window creation to control external navigations.
