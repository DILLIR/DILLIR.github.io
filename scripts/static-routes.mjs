import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Directory entry points make direct links work on GitHub Pages as well as Vite.
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const topics = ['ai-agents', 'aws-deployment', 'cybersecurity', 'web-applications', 'personal-server', 'iot-devices', 'android', 'quantum-computing'];
for (const base of ['', '/variant-a', '/variant-b']) {
  for (const page of ['', '/about', '/work', '/experience', '/contacts', '/contact', ...topics.map(topic => `/work/${topic}`)]) {
    const route = `${base}${page}`;
    if (!route) continue;
    const directory = new URL(`../dist${route}/`, import.meta.url);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), html);
  }
}
await writeFile(new URL('../dist/404.html', import.meta.url), html);
await writeFile(new URL('../dist/.nojekyll', import.meta.url), '');
