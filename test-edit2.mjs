import fs from 'node:fs';

let content = fs.readFileSync('apps/desktop/electron/main.ts', 'utf-8');

// I'll restore it back to original
const originalReplacement = `  app.on("activate", () => {`;
content = content.replace(/  app\.on\("web-contents-created"[\s\S]*?app\.on\("activate", \(\) => \{/, originalReplacement);

fs.writeFileSync('apps/desktop/electron/main.ts', content);
