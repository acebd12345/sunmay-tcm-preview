import fs from 'node:fs';
import path from 'node:path';

const rawBase = process.argv[2] || '/sunmay-tcm-preview';
const base = rawBase.replace(/\/+$/, '');
const distDir = path.resolve(process.argv[3] || 'dist');

if (!base || base === '/') {
  console.log('No base prefix needed.');
  process.exit(0);
}

const walk = (dir) => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
};

let modified = 0;
for (const file of walk(distDir)) {
  if (!/\.(html|css|js|mjs)$/i.test(file)) continue;
  const orig = fs.readFileSync(file, 'utf8');
  let next = orig;

  // 1. HTML attributes: href="/..." src="/..." (skip protocol-relative "//")
  next = next.replace(/(href|src)=["']\/(?!\/)([^"']*)["']/g, (m, attr, rest) => {
    if (rest.startsWith(base.slice(1) + '/') || rest === base.slice(1)) return m;
    return `${attr}="${base}/${rest}"`;
  });

  // 2. Meta refresh url=/...
  next = next.replace(/url=\/(?!\/)([^"';\s]+)/gi, (m, rest) => {
    if (rest.startsWith(base.slice(1))) return m;
    return `url=${base}/${rest}`;
  });

  // 3. CSS url(/...)
  next = next.replace(/url\((["']?)\/(?!\/)([^)"']+)\1\)/g, (m, q, rest) => {
    if (rest.startsWith(base.slice(1) + '/')) return m;
    return `url(${q}${base}/${rest}${q})`;
  });

  // 4. Embedded JSON / inline script image paths: "/images/...
  next = next.replace(/(['"])\/(images\/[^'"]+)\1/g, (m, q, rest) => {
    return `${q}${base}/${rest}${q}`;
  });

  if (next !== orig) {
    fs.writeFileSync(file, next, 'utf8');
    modified++;
  }
}

console.log(`Rewrote root-relative paths with base "${base}" across ${modified} files in ${distDir}.`);
