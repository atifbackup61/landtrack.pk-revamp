// Next 16 static export writes route prefetch files as nested folders
// (about-us/__next.about-us/__PAGE__.txt) but the client requests them with
// dots (about-us/__next.about-us.__PAGE__.txt). Static hosts can't map one to
// the other, so write a copy under the dotted name next to each nested file.
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('out');
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) flatten(full, dir, entry.name);
    else if (entry.name !== '_next') walk(full);
  }
}

function flatten(nestedDir, parent, prefix) {
  for (const entry of fs.readdirSync(nestedDir, { withFileTypes: true })) {
    const full = path.join(nestedDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(full, parent, name);
    else {
      fs.copyFileSync(full, path.join(parent, name));
      copied++;
    }
  }
}

if (!fs.existsSync(OUT)) {
  console.error('postbuild: no out/ folder, run `next build` first');
  process.exit(1);
}
walk(OUT);
console.log(`postbuild: wrote ${copied} prefetch files`);
