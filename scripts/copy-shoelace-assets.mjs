import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const source = path.join(
  projectRoot,
  'node_modules',
  '@shoelace-style',
  'shoelace',
  'dist',
  'assets'
);
const destination = path.join(projectRoot, 'public', 'shoelace-assets');

await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });

console.log('Copied Shoelace assets to public/shoelace-assets');
