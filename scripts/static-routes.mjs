import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Directory entry points make direct links work on GitHub Pages as well as Vite.
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const topics = [
  'ai-agents',
  'aws-deployment',
  'cybersecurity',
  'web-applications',
  'personal-server',
  'iot-devices',
  'android',
  'quantum-computing',
];
const routes = ['/work', '/experience', '/contacts', ...topics.map((topic) => `/work/${topic}`)];

for (const route of routes) {
  const directory = new URL(`../dist${route}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

await writeFile(new URL('../dist/404.html', import.meta.url), html);
await writeFile(new URL('../dist/.nojekyll', import.meta.url), '');
