// Palette order and CSS roles from Atelier's query_canon.py --format css.
// https://github.com/bynanci/atelier (curatorial data, CC BY 4.0)
const studies = [
  {
    id: 'river',
    source: 'https://digitalarchive.npm.gov.tw/Collection/Detail/610?dep=P',
    credit: 'Ni Zan, Rongxi Studio, 1372 · National Palace Museum, Taipei',
    creditTC: '倪瓚《容膝齋圖》，1372 年，臺北國立故宮博物院',
    colors: {
      surface: '#E7DFCE', muted: '#CBC2AF', accent: '#6E6A60', ink: '#3C3A35',
      hairline: '#C5BEAF',
    },
    swatches: ['surface', 'muted', 'accent', 'ink'],
  },
  {
    id: 'nocturne',
    source: 'https://www.tate.org.uk/art/artworks/whistler-nocturne-blue-and-gold-old-battersea-bridge-n01959',
    credit: 'James McNeill Whistler, Nocturne: Blue and Gold – Old Battersea Bridge, c. 1872–75 · Tate, London',
    creditTC: '惠斯勒《藍與金的夜曲：舊巴特西橋》，約 1872–1875 年，倫敦泰特美術館',
    colors: {
      surface: '#1B2632', muted: '#2C3E4F', accent: '#C7A86B', ink: '#EAE5DA',
      hairline: '#495057', indigo: '#4B6378',
    },
    swatches: ['indigo', 'muted', 'surface', 'accent'],
  },
];

export default studies.map(study => ({
  ...study,
  css: [
    '/* ' + study.credit,
    '   ' + study.source,
    '   Adapted from https://github.com/bynanci/atelier · https://creativecommons.org/licenses/by/4.0/ */',
    ':root {',
    ...Object.entries(study.colors).map(([name, hex]) => '  --atelier-' + name + ': ' + hex + ';'),
    '}',
  ].join('\n'),
}));
