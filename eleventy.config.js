import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { zipSync, strToU8 } from 'fflate';

const inter = 'node_modules/@fontsource-variable/inter';
const newsreader = 'node_modules/@fontsource-variable/newsreader';
const assets = {
  [newsreader + '/files/newsreader-latin-standard-normal.woff2']: 'assets/newsreader.woff2',
  [newsreader + '/files/newsreader-latin-wght-italic.woff2']: 'assets/newsreader-italic.woff2',
  [newsreader + '/LICENSE']: 'assets/newsreader-license.txt',
  [inter + '/files/inter-latin-wght-normal.woff2']: 'assets/inter.woff2',
  [inter + '/LICENSE']: 'assets/inter-license.txt',
  ...Object.fromEntries(['site.css', 'site.js', 'ink.js', 'film.js', 'paper.webp', 'seal.svg', 'tools.webp', 'desk.webp',
    'river.webp', 'serif-tc.woff2', 'serif-tc-license.txt']
    .map(name => ['src/assets/' + name, 'assets/' + name])),
};

export default function (config) {
  config.addPassthroughCopy(assets);
  config.addWatchTarget('src/assets/');

  // Only include public pages and their assets. The ZIP also works over file://.
  config.on('eleventy.after', async ({ results, dir }) => {
    const files = {};
    for (const [file, name] of Object.entries(assets)) {
      files[name] = await readFile(file);
    }
    // File URLs can taint the export canvas. Give the two home pages self-contained images.
    const paper = 'data:image/webp;base64,' + files['assets/paper.webp'].toString('base64');
    const stamp = 'data:image/svg+xml;base64,' + files['assets/seal.svg'].toString('base64');
    for (const { url, content } of results) {
      const html = content
        .replace(/<!-- online-only -->.*?<!-- \/online-only -->/gs, '')
        .replace(/<link rel="preload"[^>]*as="font"[^>]*>/g, '')
        .replace(/data-paper="[^"]+"/, 'data-paper="' + paper + '"')
        .replace(/data-stamp="[^"]+"/, 'data-stamp="' + stamp + '"')
        .replace(/href="([^":]*\/)(#[^"]*)?"/g, 'href="$1index.html$2"');
      files[url.slice(1) + 'index.html'] = strToU8(html);
    }
    // Chrome restricts file:// font requests. Embed them only in the offline CSS.
    const css = Buffer.from(files['assets/site.css']).toString('utf8');
    files['assets/site.css'] = strToU8(css.replace(/url\('\.\/([a-z-]+\.woff2)'\)/g, (_, file) => {
      const key = 'assets/' + file;
      const encoded = files[key].toString('base64');
      delete files[key];
      return "url('data:font/woff2;base64," + encoded + "')";
    }));
    await mkdir(dir.output, { recursive: true });
    // Stable entry order and ZIP timestamps keep unchanged downloads byte-identical.
    const ordered = Object.fromEntries(Object.keys(files).sort().map(name => [name, files[name]]));
    const archive = zipSync(ordered, { mtime: new Date(1980, 0, 1) });
    await writeFile(dir.output + '/bynanci-website.zip', archive);
  });

  return { dir: { input: 'src', output: 'dist' }, templateFormats: ['njk'] };
}
