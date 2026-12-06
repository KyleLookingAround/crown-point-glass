// Makes the built site work from a sub-folder, for previewing on the
// temporary GitHub address (https://<user>.github.io/<repo>/) before the real
// domain is pointed here.
//
// The site is written to live at the root of its own domain, so every link
// starts with "/". The deploy workflow passes GitHub Pages' base path to this
// script: with a custom domain that's empty and nothing happens; without one
// it's "/<repo>", and this prefixes every root-relative link in dist/ and
// tells search engines not to index the preview copy.
//
//   node scripts/preview-base.mjs /crown-point-glass
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const base = (process.argv[2] || '').replace(/\/+$/, '');
if (!base) { console.log('preview-base: site is at the domain root, nothing to do'); process.exit(0); }

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}

let n = 0;
for await (const file of walk('dist')) {
  const ext = extname(file);
  if (!['.html', '.css', '.webmanifest'].includes(ext)) continue;
  let text = await readFile(file, 'utf8');
  if (ext === '.html') {
    text = text
      .replace(/(\s(?:href|src|action|poster|data-[\w-]+)=["'])\/(?!\/)/g, `$1${base}/`)
      .replace(/(\ssrcset=["'])([^"']+)/g, (_, a, list) => a + list.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`))
      .replace('<head>', '<head>\n<meta name="robots" content="noindex">');
  } else if (ext === '.css') {
    text = text.replace(/url\((["']?)\/(?!\/)/g, `url($1${base}/`);
  } else {
    text = text.replace(/"\/(?!\/)/g, `"${base}/`);
  }
  await writeFile(file, text);
  n++;
}
console.log(`preview-base: prefixed links in ${n} files with ${base}`);
