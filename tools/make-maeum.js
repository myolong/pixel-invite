// maeum.html로 받는 화면 2개(maeum-card.html, maeum-gift.html)와 카톡 미리보기 그림(assets/og/maeum*.png)을 만든다.
// maeum.html을 고치면 저장소 폴더에서: node tools/make-maeum.js   (그림까지 다시 그리려면 뒤에 --og)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'maeum.html'), 'utf8');
const PAGES = {
  card: ['캡슐이 하나 도착했어요', '눌러서 열어 보세요. 안에 쪽지가 들어 있어요'],
  gift: ['뽑기통이 도착했어요', '하루에 하나씩, 나를 위해 채운 쪽지를 뽑아 보세요'],
};
for (const [k, [title, desc]] of Object.entries(PAGES)) {
  const head = `<!-- tools/make-maeum.js가 maeum.html로 만든 파일. 직접 고치지 마세요. -->
  <meta name="robots" content="noindex">
  <title>${title} - 마음 뽑기</title>
  <meta name="description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="마음 뽑기">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="https://gamechodae.co.kr/assets/og/maeum-${k}.png?v=1">`;
  const out = src.replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head)
    .replace('<body>', `<body data-page="${k}">`)
    .replace('<section id="home">', '<section id="home" hidden>');
  fs.writeFileSync(path.join(ROOT, `maeum-${k}.html`), out);
}
if (process.argv.includes('--og')) (async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + path.join(ROOT, 'maeum.html'));
  await p.evaluate(() => document.fonts.ready);
  const T = { maeum: ['마음 뽑기', '오늘의 작은 다정함', '#ffe59a'], 'maeum-card': ['캡슐이 하나', '도착했어요', '#ffd9d2'], 'maeum-gift': ['하루에 하나씩', '뽑아 보세요', '#cfe8ff'] };
  for (const [name, [a, c, bg]] of Object.entries(T)) {
    await p.evaluate(([name, a, c, bg]) => {
      const { doll, capB, scrib, CS } = Maeum, at = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
      const cap = (x, y, i, s = 2) => at(x, y, s, `<g transform="rotate(${i * 23 - 30})" filter="url(#wob)">${capB(28, CS[i])}</g>`);
      const pic = name === 'maeum' ? at(800, 320, 2.7, doll('gyul', true)) + at(1010, 420, 1.7, doll('bam', false)) + cap(640, 465, 2)
        : name === 'maeum-card' ? at(860, 320, 1, `<g filter="url(#wob)">${`<g transform="rotate(-14) scale(5)">${capB(32, CS[1])}</g>`}</g>`) + at(1060, 480, 1.5, doll('egg', true))
          : [0, 1, 2, 3, 4, 0, 3].map((k, i) => cap(700 + (i % 4) * 118 + (i > 3 ? 59 : 0), i > 3 ? 300 : 405, k)).join('') + at(880, 185, 1.4, doll('kong', true));
      document.body.style.overflow = 'hidden';
      document.querySelector('main').hidden = document.querySelector('.foot').hidden = true;
      let s = document.getElementById('og');
      if (!s) document.body.insertAdjacentHTML('beforeend', '<div id="og"></div>');
      document.getElementById('og').innerHTML = `<svg viewBox="0 0 1200 630" width="1200" height="630">${scrib(585, 95, 560, 430, bg, 13)}${pic}
        <text x="80" y="285" font-size="${name === 'maeum' ? 118 : 84}" font-weight="700" fill="#2c2b33">${a}</text><text x="80" y="380" font-size="${name === 'maeum' ? 54 : 84}" font-weight="700" fill="#2c2b33">${c}</text></svg>`;
    }, [name, a, c, bg]);
    await p.screenshot({ path: path.join(ROOT, `assets/og/${name}.png`) });
  }
  await b.close();
})();
