const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');

const ENTRIES = ['index.html', 'style.css', 'main.js'];
const DIRS = ['img'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let bytes = 0;
let count = 0;

function copyFile(rel) {
  const from = path.join(root, rel);
  const to = path.join(out, rel);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  bytes += fs.statSync(to).size;
  count++;
}

function copyDir(rel) {
  const from = path.join(root, rel);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const child = path.posix.join(rel, entry.name);
    if (entry.isDirectory()) copyDir(child);
    else if (entry.isFile()) copyFile(child);
  }
}

for (const file of ENTRIES) {
  if (!fs.existsSync(path.join(root, file))) {
    console.error(`build: missing ${file}`);
    process.exit(1);
  }
  copyFile(file);
}

for (const dir of DIRS) {
  if (fs.existsSync(path.join(root, dir))) copyDir(dir);
}

console.log(`build: ${count} files -> dist/ (${(bytes / 1024).toFixed(1)} KB)`);
