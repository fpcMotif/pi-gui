import fs from 'node:fs';

let content = fs.readFileSync('apps/desktop/electron/main.ts', 'utf-8');

const replacement = `
  app.on("web-contents-created", (_event, contents) => {
    contents.setWindowOpenHandler((details) => {
      const url = new URL(details.url);
      if (["http:", "https:"].includes(url.protocol)) {
        void shell.openExternal(details.url);
      }
      return { action: "deny" };
    });

    contents.on("will-navigate", (event, url) => {
      const parsedUrl = new URL(url);
      if (isDev && parsedUrl.origin === new URL(process.env.ELECTRON_RENDERER_URL as string).origin) {
        return;
      }
      if (!isDev && parsedUrl.protocol === "file:" && parsedUrl.pathname.endsWith("renderer/index.html")) {
        return;
      }

      event.preventDefault();
      if (["http:", "https:"].includes(parsedUrl.protocol)) {
        void shell.openExternal(url);
      }
    });
  });

  app.on("activate", () => {`;

content = content.replace('  app.on("activate", () => {', replacement.trimStart());
fs.writeFileSync('apps/desktop/electron/main.ts', content);
