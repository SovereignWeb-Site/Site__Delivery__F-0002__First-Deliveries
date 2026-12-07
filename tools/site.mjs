// Builds the whole website into _site/: a hub page at the root and each delivery's own site under F-NNNN/.
// Each delivery is built by tools/build.mjs and checked by tools/check.mjs; the hub is checked here.
// Address: https://sovereignweb-site.github.io/Site__Delivery__F-0002__First-Deliveries/ (GitHub Pages, HTTPS,
// no DNS entry: Dinis Cruz, 7 Dec 2026, in Site__Factory CLAUDE.md).  Usage: node tools/site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const OUT = '_site', HOME = 'https://sovereignweb-site.github.io/Site__Delivery__F-0002__First-Deliveries/';
const FACTORY = 'https://sovereignweb-site.github.io/Site__Factory/';
const e = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const ids = fs.readdirSync('deliveries').filter(d => /^F-\d{4}$/.test(d)).sort();
const items = [];
for (const id of ids) {
  const D = path.join('deliveries', id);
  execFileSync('node', ['tools/build.mjs', D], { stdio: 'inherit' });
  execFileSync('node', ['tools/check.mjs', path.join(D, 'site')], { stdio: 'inherit' });
  fs.cpSync(path.join(D, 'site'), path.join(OUT, id), { recursive: true });
  const d = JSON.parse(fs.readFileSync(path.join(D, 'delivery.json'), 'utf8'));
  const st = JSON.parse(fs.readFileSync(path.join(D, 'status.json'), 'utf8'));
  const signed = fs.existsSync(path.join(D, 'sign-off.json'));
  items.push(`<li><h3><a href="${id}/">${e(id)}: ${e(d.title)}</a></h3><p>${e(d.summary)}</p><p><small>Phase ${e(st.phase)} ${e(st.phase_name)}. ${signed ? 'Signed off.' : `Awaiting Dinis's sign-off: the result shows here once signed; meanwhile it is on the <a href="${FACTORY}deliveries/${id}/">Factory's mini site</a>.`} <a href="https://github.com/SovereignWeb-Site/Site__Delivery__F-0002__First-Deliveries/tree/dev/deliveries/${id}">Sources</a>.</small></p></li>`);
}
fs.copyFileSync('tools/assets/delivery.css', path.join(OUT, 'delivery.css'));
fs.copyFileSync(path.join('deliveries', ids[0], 'site', 'card.svg'), path.join(OUT, 'card.svg'));
const T = 'First deliveries | The Factory', DESC = 'The Factory\'s first mini deliveries in one place: infographics about the Factory and two research briefings, each with everything made on the way.';
const page = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T}</title>
<meta name="description" content="${e(DESC)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${T}">
<meta property="og:description" content="${e(DESC)}">
<meta property="og:url" content="${HOME}">
<meta property="og:image" content="${FACTORY}assets/card.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${T}">
<meta name="twitter:description" content="${e(DESC)}">
<meta name="twitter:image" content="${FACTORY}assets/card.svg">
<link rel="stylesheet" href="delivery.css">
</head>
<body>
<main>
<p><a href="${FACTORY}deliveries/">All deliveries of the Factory</a></p>
<h1>First deliveries</h1>
<p>The Factory's first mini deliveries, combined in one repository at Dinis Cruz's word ("yes, combine them and turn Pages on", 7 Dec 2026). Each keeps its own page: the result, the prompts, the models, everything made on the way, and how to make it again.</p>
<h2>Deliveries</h2>
<ul>
${items.join('\n')}
</ul>
</main>
<footer><p>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Code Apache-2.0; text CC BY 4.0.</p></footer>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), page);
for (const tag of ['og:title', 'og:description', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:image']) if (!page.includes(`"${tag}"`)) throw new Error(`hub: no ${tag}`);
if (/—/.test(page)) throw new Error('hub: em dash');
console.log(`_site: hub and ${ids.length} deliveries (${ids.join(', ')})`);
