import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { strFromU8, unzipSync } from 'fflate';
import pages from '../src/_data/pages.js';

// Use the same public asset list and embedded fonts as the offline download.
// Read the rendered HTML separately so the ZIP download itself still works.
const archive = await readFile('dist/bynanci-website.zip');
const files = unzipSync(archive);
const output = 'preview/Nan-Chun-Preview.html';
const routes = new Map(pages.map(({ output, zh, id }) => [
  output, (zh ? 'zh' : 'en') + (id ? '/' + id : ''),
]));

function picture(name) {
  const mime = { '.webp': 'image/webp', '.svg': 'image/svg+xml' }[posix.extname(name)];
  const bytes = files['assets/' + name];
  if (!mime || !bytes) throw new Error('Unknown preview image: ' + name);
  return 'data:' + mime + ';base64,' + Buffer.from(bytes).toString('base64');
}

const cover = pages.find(page => page.zh && !page.id).output;
const coverImages = new Set();
function rewrite(html, path) {
  return html
    .replace(/href="([^":#]+\/)(#[^"]*)?"/g, (_, href, fragment = '') => {
      const route = routes.get(posix.join(posix.dirname(path), href, 'index.html'));
      if (!route) throw new Error('Broken link in ' + path + ': ' + href);
      return 'href="?folio=' + encodeURIComponent(route) + fragment + '"';
    })
    .replace(/href="[^"]*bynanci-website\.zip"/g, 'href="#" data-package')
    // Store the cover illustrations once, even inside the Atelier examples.
    .replace(/src="(?:\.\.?\/)*assets\/([\w.-]+\.webp)"/g, (src, name) => {
      const key = 'data-picture="' + name + '"';
      if (coverImages.has(name)) return key;
      if (path !== cover) return src;
      coverImages.add(name);
      return key + ' ' + src;
    })
    .replace(/"(?:\.\.?\/)*assets\/([\w.-]+\.(?:webp|svg))"/g, (_, name) => '"' + picture(name) + '"');
}

const css = strFromU8(files['assets/site.css']).replace(
  /url\('\.\/([\w.-]+)'\)/g, (_, name) => "url('" + picture(name) + "')"
);
const licenses = Object.keys(files).filter(name => name.endsWith('-license.txt'))
  .map(name => name + '\n' + strFromU8(files[name])).join('\n\n');
const scripts = [];
const templates = [];
const otherPages = [...routes.keys()].filter(path => path !== cover);
let home;
for (const path of [cover, ...otherPages]) {
  const route = routes.get(path);
  const html = rewrite(await readFile('dist/' + path, 'utf8'), path);
  if (path === cover) {
    home = html
      .replace(/<link rel="(?:alternate|preload)"[^>]*>/g, '')
      .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
      .replace(/<script defer src="(?:\.\.?\/)*assets\/([\w.-]+)"><\/script>/g, (_, name) => {
        scripts.push(strFromU8(files['assets/' + name]));
        return '';
      });
    continue;
  }
  // Templates are inert, including the nested Try buttons and duplicate SVG ids.
  const title = html.match(/<title>.*?<\/title>/s)[0];
  const description = html.match(/<meta name="description"[^>]*>/)[0];
  const main = html.match(/<main\b.*?<\/main>/s)[0];
  const lang = html.match(/<html lang="([^"]+)"/)[1];
  templates.push('<template data-folio="' + route + '" lang="' + lang + '">' +
    title + description + main + '</template>');
}

// Select only a pre-rendered page. No URL content is interpreted as HTML.
const navigation = `
(() => {
  const route = new URLSearchParams(location.search).get('folio');
  const images = new Map(Array.from(document.images, image => [image.dataset.picture, image.src]));
  for (const template of document.querySelectorAll('template[data-folio]')) {
    if (template.dataset.folio === route) {
      const page = template.content;
      document.documentElement.lang = template.lang;
      document.title = page.querySelector('title').textContent;
      document.querySelector('meta[name=description]').content = page.querySelector('meta').content;
      document.querySelector('main').replaceWith(page.querySelector('main'));
    }
    template.remove();
  }
  const demos = Array.from(document.querySelectorAll('main template'), template => template.content);
  for (const scope of [document, ...demos]) {
    for (const image of scope.querySelectorAll('img[data-picture]:not([src])')) {
      image.src = images.get(image.dataset.picture);
    }
  }
  const download = document.querySelector('a[data-package]');
  const data = document.getElementById('site-zip');
  if (download) {
    download.href = 'data:application/zip;base64,' + data.textContent;
    download.download = 'bynanci-website.zip';
  }
  data.remove();
})();
`;
if ([licenses, ...scripts].some(source => /<\/script/i.test(source))) {
  throw new Error('Unexpected closing script tag in a preview asset');
}
const extras = [
  ...templates,
  '<script type="text/plain" id="font-licenses">' + licenses + '</script>',
  '<script type="text/plain" id="site-zip">' + archive.toString('base64') + '</script>',
  ...[navigation, ...scripts].map(source => '<script>\n' + source + '\n</script>'),
].join('\n');

await mkdir(posix.dirname(output), { recursive: true });
await writeFile(output, home.replace('</body>', () => extras + '\n</body>'));
console.log('Wrote ' + output + ' (' + routes.size + ' pages)');
