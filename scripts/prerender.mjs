// Puts the server-rendered page into dist/index.html, so every word is in the HTML
// (search engines, AI crawlers, no-JS readers), then removes the temporary SSR build.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = join(root, 'dist-ssr');
const indexPath = join(root, 'dist', 'index.html');

const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(indexPath, 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('dist/index.html has no <!--app-html--> marker');

await writeFile(indexPath, template.replace('<!--app-html-->', render()));
await rm(ssrDir, { recursive: true, force: true });
console.log('prerendered dist/index.html');
