## 2024-10-24 - Missing Navigation Security
**Vulnerability:** Missing will-navigate and setWindowOpenHandler listeners
**Learning:** By default, Electron window webContents allows navigation and opening new windows, which can be a severe security risk (e.g. escaping the isolated renderer).
**Prevention:** Apply app-wide web-contents-created listener to lock down setWindowOpenHandler and will-navigate.
