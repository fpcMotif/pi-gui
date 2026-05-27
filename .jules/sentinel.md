## 2024-05-27 - [Electron Main Process Crash via Malformed URL]
**Vulnerability:** Unhandled Exceptions during external URL processing
**Learning:** `new URL(url)` will throw a `TypeError` if an invalid or unparsable URL string is passed. Because it's placed directly inside event handlers without a `try/catch` block, an unhandled exception here could crash the Electron main process. Also `process.env.ELECTRON_RENDERER_URL` may not be defined in production.
**Prevention:** Wrap URL parsing logic inside `try/catch` blocks and properly explicitly check `process.env.ELECTRON_RENDERER_URL`.
