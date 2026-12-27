// Bundles src/ into js/site.js. The committed bundle is what the page loads,
// so GitHub Pages needs no build step. Run this only after editing src/ or
// changing a picture in assets/bench, assets/papers, assets/studio, assets/things or assets/wall.
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { build, context } from 'esbuild';

const options = {
  entryPoints: ['src/main.js'],
  outfile: 'js/site.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome100', 'safari15.4', 'firefox110'],
  loader: { '.glsl': 'text' },
  legalComments: 'none',
  banner: { js: '/* Source in src/. three.js is MIT licensed, https://threejs.org/license */' },
  logLevel: 'info',
};

/**
 * js/local.js: a copy of what the scenes load, for a page opened by double-clicking index.html.
 * Browsers do not let such a page read the files beside it. A page on the web never asks for this one.
 */
function shelf() {
  const plain = /^studio\/(still-|evening|soft)|^(wall|papers)\/still/;   // used by the style sheet and the page itself
  const files = ['bench', 'papers', 'studio', 'things', 'wall'].flatMap((d) => readdirSync(`assets/${d}`).map((f) => `${d}/${f}`)).filter((f) => !plain.test(f));
  const text = files.map((f) => `${JSON.stringify(f)}:"${readFileSync(`assets/${f}`).toString('base64')}"`).join(',\n');
  writeFileSync('js/local.js', `/* Made by build.mjs from assets/. Only for opening index.html without a server. */\nwindow.localFiles={${text}};\n`);
  console.log(`  js/local.js  ${(statSync('js/local.js').size / 1048576).toFixed(1)}mb, ${files.length} files`);
}

/** Marks the script and the style sheet with a version in the pages, so that no browser puts an old one with a new page. */
function stamp() {
  const mark = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8);
  const films = readdirSync('watch', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `watch/${d.name}/index.html`);
  for (const page of ['index.html', 'about.html', 'credits.html', ...films]) {
    const text = readFileSync(page, 'utf8');
    writeFileSync(page, text.replace(/"((?:\.\.\/)*)(js\/site\.js|css\/site\.css)(\?v=\w+)?"/g, (_, up, f) => `"${up}${f}?v=${mark(f)}"`));
  }
}

if (process.argv.includes('--watch')) {
  const ctx = await context(options);
  await ctx.watch();
} else {
  await build(options);
  shelf();
  stamp();
  copyFileSync('assets/Manognya-Lokesh-Reddy-Resume.pdf', 'resume.pdf');   // its address on the site before this one: old links still open it
}
