#!/usr/bin/env node
// Renders docs/history/index.html from docs/history.json: every released app, every version.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { run, apps } = JSON.parse(readFileSync(resolve(root, 'docs/history.json'), 'utf8'));
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const day = date => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
const names = { submitted: 'Sent to Apple', changes: 'Sent back', live: 'On the App Store' };

for (const app of apps) {
  for (const file of [app.icon, app.oldIcon, ...app.looks.map(look => look.src)].filter(Boolean)) {
    if (!existsSync(resolve(root, 'docs', file))) throw new Error(`${app.slug}: missing docs/${file}`);
  }
  if (app.events.some((event, i) => i && event.date < app.events[i - 1].date)) throw new Error(`${app.slug}: events out of order`);
}

function event(item) {
  const current = item.version === run.version;
  return `<li class="${current ? 'now' : item.kind}"><time datetime="${item.date}">${day(item.date)}</time><div><h4>${item.version && item.kind !== 'changes' ? `<b>${esc(item.version)}</b> ` : ''}<span${current ? ' data-run-state' : ''}>${current ? 'At Apple' : esc(item.title || names[item.kind])}</span></h4>${current ? `<p class="built">Built with ${esc(run.model)}</p>` : ''}${item.text ? `<p>${esc(item.text)}</p>` : ''}</div></li>`;
}

function section(app) {
  const icon = app.icon ? `<img src="../${esc(app.icon)}" alt="" width="64" height="64">` : `<span class="t-icon" aria-hidden="true">${esc(app.name.replace('Open ', '')[0])}</span>`;
  const looks = app.looks.length ? `<div class="looks">${app.looks.map(look => `<figure><img src="../${esc(look.src)}" alt="${esc(app.name)}, ${esc(look.label)}" loading="lazy"><figcaption>${esc(look.label)}</figcaption></figure>`).join('')}</div>` : '';
  const logos = app.oldIcon ? `<div class="logos"><figure><img src="../${esc(app.oldIcon)}" alt="${esc(app.name)}, logo before ${esc(run.version)}" loading="lazy"><figcaption>Logo before ${esc(run.version)}</figcaption></figure><figure><img src="../${esc(app.icon)}" alt="${esc(app.name)}, logo from ${esc(run.version)}" loading="lazy"><figcaption>From ${esc(run.version)}</figcaption></figure></div>` : '';
  // One picture sits beside the timeline; several run in a strip under it, oldest first.
  const beside = app.looks.length === 1;
  return `<section class="life" id="${esc(app.slug)}" data-asc-id="${esc(app.ascId)}">
  <header>${icon}<div><h2>${esc(app.name)}</h2><p class="tagline">${esc(app.job)}</p></div></header>
  <div class="life-grid">
    <div class="life-why"><h3>Why it exists</h3><p>${esc(app.why)}</p><p><a class="get store" href="${esc(app.store)}" rel="noopener">Get the app</a>${app.page ? ` <a class="life-more" href="../${esc(app.page)}">More about it</a>` : ''}</p>${logos}${beside ? looks : ''}</div>
    <ol class="events">${app.events.map(event).join('\n')}</ol>
  </div>
  ${beside ? '' : looks}
</section>`;
}

const title = `The history of all ${apps.length} apps`;
writeFileSync(resolve(root, 'docs/history/index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Open AppCo</title>
<meta name="description" content="Every version of every Open AppCo app: when it went to Apple, when it was sent back, when it came out, and what changed.">
<link rel="canonical" href="https://openappco.com/history/">
<meta property="og:title" content="Open AppCo: ${title.toLowerCase()}">
<meta property="og:description" content="Every version, including the ones Apple sent back.">
<meta property="og:image" content="https://openappco.com/assets/apps/open-piano/shot.jpg">
<meta property="og:url" content="https://openappco.com/history/">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="../site.css">
<script src="https://pulse.polyfeeds.dev/_pulse/posthog.js" defer></script>
</head>
<body>
<header class="top wrap">
  <a class="brand" href="../" aria-label="Open AppCo home"><img src="../assets/mark.svg" alt="" width="30" height="30">Open AppCo</a>
  <nav aria-label="Main"><a href="../#benchmark">Benchmark</a><a href="../#apps">Apps</a><a href="./" aria-current="page">History</a></nav>
</header>
<main class="wrap history" data-run-version="${esc(run.version)}">
  <p class="eyebrow">History</p>
  <h1>How each app got here.</h1>
  <p class="lead">Every version of all ${apps.length} apps, including the ones Apple sent back. On ${day(run.submitted)} they all went to Apple again as ${esc(run.version)}, redesigned with ${esc(run.model)}. <span data-run-count>They’re waiting for Apple’s review.</span></p>
  <p class="muted">We didn’t write down which model built the earlier versions, so we don’t say. From ${esc(run.version)} on, every version is labeled.</p>
  <nav class="jump" aria-label="Apps">${apps.map(app => `<a href="#${esc(app.slug)}">${esc(app.name.replace('Open ', ''))}</a>`).join('')}</nav>
${apps.map(section).join('\n')}
</main>
<footer class="wrap foot"><div><a class="brand small" href="../"><img src="../assets/mark.svg" alt="" width="22" height="22">Open AppCo</a><p>Dates are in UTC.</p></div><div class="foot-links"><a href="https://github.com/pauljump/openappco">GitHub</a><a href="../history.json">This page as data</a></div></footer>
<script src="../versions.js" defer></script>
</body>
</html>
`);
console.log(`Rendered the history of ${apps.length} apps.`);
