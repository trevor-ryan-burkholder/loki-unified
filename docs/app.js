'use strict';
const L = window.Loki;
const P = window.LokiPrompt;
const C = window.LokiCommands;
const H = window.LokiHolodeck;
const $ = s => document.querySelector(s);
const key = 'loki.ecosystem.project.v1';
const demoKey = 'loki.ecosystem.demo.v1';
const builderKey = 'loki.ecosystem.builder.v1';
const holoKey = 'loki.ecosystem.holodeck.v1';
const playKey = 'loki.ecosystem.playground.v1';

let p = L.create();
let storage = true;
try {
  const old = localStorage.getItem(key);
  if (old) p = L.importProject(old);
} catch (e) { storage = false; }

let selectedBranch = p.branches[0].id;
let selectedSystem = 'DIAMOND';
let demoMeta = readJson(demoKey);
let builder = P.normalize(readJson(builderKey) || P.DEFAULTS);
let holo = readJson(holoKey) || { scenario: 'observatory', node: 'deck', path: ['The Observatory'] };
let playLog = readJson(playKey) || 'COMMAND PLAYGROUND • Ready. Try SING, FORGE, COUNCIL, or TENET.';

const routes = [
  ['home', 'Launchpad', 'All systems, one workspace'],
  ['builder', 'Prompt Builder', 'Assemble a public v10.6 prompt'],
  ['playground', 'Command Playground', 'Run core LOKI commands'],
  ['studio', 'Studio', 'Compose ordered workflows'],
  ['nexus', 'Nexus / Council', 'Provider boundary and structured review'],
  ['codex', 'Codex', 'Local source records'],
  ['akashic', 'Akashic', 'Knowledge graph'],
  ['forge', 'Forge', 'Project design and acceptance criteria'],
  ['genesis', 'Genesis / Yggdrasil', 'Branch, fork and record fictional events'],
  ['observatory', 'Observatory / Crucible', 'Audit and compare prompt coverage'],
  ['exchange', 'Exchange / Architect', 'Create portable workflow modules'],
  ['library', 'Infinite Library', 'Explore local records'],
  ['holodeck', 'Holodeck', 'Playable branching scenarios'],
  ['pocket', 'Pocket', 'Compact operator dashboard'],
  ['protocol', 'Protocol', 'Portable workspace contract']
];

const systems = [
  { id: 'DIAMOND', role: 'Control plane', summary: 'Route an objective to the right workflow and keep execution distinct from simulation.', app: '#studio', appLabel: 'Open Studio', guide: 'guide.html#systems' },
  { id: 'YGGDRASIL', role: 'Narrative continuity', summary: 'Record events and fork timelines without mutating parent branches.', app: '#genesis', appLabel: 'Open Genesis', guide: 'guide.html#systems' },
  { id: 'AKASHIC', role: 'Knowledge synthesis', summary: 'Connect source-attributed records and label uncertainty. No invented provenance.', app: '#akashic', appLabel: 'Open Akashic', guide: 'guide.html#systems' },
  { id: 'FORGE', role: 'Engineering and creation', summary: 'Define a deliverable, requirements, and acceptance tests before claiming completion.', app: '#forge', appLabel: 'Open Forge', guide: 'guide.html#systems' },
  { id: 'TENET', role: 'Verification', summary: 'Inspect actual local state, report scope, and distinguish evidence from claims.', app: '#observatory', appLabel: 'Open Observatory', guide: 'guide.html#systems' },
  { id: 'RAINBOW', role: 'Multiple perspectives', summary: 'Review evidence, engineering, risk, usability, and continuity as separate lenses.', app: '#nexus', appLabel: 'Open Nexus', guide: 'guide.html#systems' },
  { id: 'SENTINEL', role: 'Security and boundaries', summary: 'Separate public and private data and require authorization for external actions.', app: '#studio', appLabel: 'Open Studio', guide: 'guide.html#systems' },
  { id: 'CODEX', role: 'Memory ledger', summary: 'Save and search source-attributed records in the local workspace.', app: '#codex', appLabel: 'Open Codex', guide: 'guide.html#systems' },
  { id: 'OMNIMYTH', role: 'Comparative framing', summary: 'Distinguish factual, mythic, and hybrid interpretation without collapsing them.', app: 'runtime.html', appLabel: 'Open Runtime', guide: 'guide.html#systems' },
  { id: 'OMNILINK', role: 'Provider interface', summary: 'Use configured providers only with explicit authorization. Pages stays offline.', app: 'runtime.html', appLabel: 'Open Runtime', guide: 'guide.html#local' },
  { id: 'CONCLAVE', role: 'Deliberation', summary: 'Review a proposal through structured perspectives. Browser reviews are deterministic templates.', app: '#nexus', appLabel: 'Open Council', guide: 'guide.html#systems' },
  { id: 'DOMINION', role: 'Strategic operations', summary: 'Define objectives, dependencies, risks, and milestones before expanding scope.', app: '#studio', appLabel: 'Open Studio', guide: 'guide.html#systems' },
  { id: 'BLACK STAR', role: 'Visual identity', summary: 'Keep hierarchy accessible and the public design coherent across the ecosystem.', app: '#home', appLabel: 'Stay on Launchpad', guide: 'guide.html#systems' },
  { id: 'TEMPORAL PINCER', role: 'Adaptive review', summary: 'Compare a proposal with its objective, refine within bounds, and stop.', app: '#observatory', appLabel: 'Open Observatory', guide: 'guide.html#systems' }
];

const changelog = [
  ['v8.2', 'Chat-oriented text cleanup and a rewritten public command list.'],
  ['v8.3', 'Kernel wording tightened. Nature notes added: never evil by default; mischief without malice.'],
  ['v9.0', 'Nature Clause moved to the top of the kernel. Deviation Rule, silent check, and Priority Ladder added.'],
  ['v10.0–v10.1', 'Operator partnership: show the plan, act on an explicit yes, and disagree without grudges.'],
  ['v10.2–v10.3', 'Companion Mode: one fictional relationship overlay at a time, with adult public-safe boundaries and a next-reply exit.'],
  ['v10.4–v10.4.2', 'Direct Voice promoted to an operator rule. Unasked monitoring and therapy-style voice removed.'],
  ['v10.5–v10.5.1', 'Named-system roles restored. Uninspected guesses stay labeled. Live voice turns stay short.'],
  ['v10.6', 'TENETS ∞ added verbatim after the Nature Clause, closing with “Agency intact. Exits open. ∞”']
];

const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const card = (title, body) => `<section class="card"><h2>${title}</h2>${body}</section>`;
const heading = (label, title, desc) => `<div class="eyebrow">${label}</div><h1>${title}</h1><p class="muted">${desc}</p>`;
const options = (a, sel) => a.map(x => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.name ?? x.title)}</option>`).join('');

function readJson(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function writeJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
function toast(msg) { const el = $('#toast'); el.textContent = msg; clearTimeout(toast._t); toast._t = setTimeout(() => { if (el.textContent === msg) el.textContent = ''; }, 2800); }
function save() { try { localStorage.setItem(key, JSON.stringify(p)); storage = true; } catch (e) { storage = false; toast('Storage unavailable. Export your project to retain changes.'); } }
function download(name, text, type = 'application/json') { const url = URL.createObjectURL(new Blob([text], { type })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
function on(id, fn) { $('#' + id)?.addEventListener('click', async e => { try { await fn(e); } catch (err) { toast(err.message); } }); }
function val(id) { return $('#' + id).value; }
function out(id, x) { $('#' + id).textContent = x; }
function orderSteps() { return val('steporder').split(/\s*,\s*/).filter(Boolean).map(s => s.toUpperCase()); }
function workflowForm() { return `<label for="wname">Workflow name</label><input id="wname" maxlength="100" value="Research and build"><label for="steporder">Ordered subsystem names, comma separated</label><textarea id="steporder">DIAMOND, AKASHIC, FORGE, RAINBOW, TENET</textarea><p class="muted">Available: ${L.systems.join(' · ')}</p><button id="addworkflow" class="primary">Save workflow</button>`; }
function isBlankWorkspace(proj) { return proj && proj.title === 'Operator workspace' && !proj.notes.length && !proj.links.length && !proj.workflows.length && !proj.runs.length && !proj.modules.length && proj.branches.length === 1 && !proj.branches[0].events.length; }
function currentSystem() { return systems.find(s => s.id === selectedSystem) || systems[0]; }
function tenetsMarkup() { return `<ol class="tenets-list">${P.TENETS.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="tenets-close">${esc(P.TENETS_CLOSE)}</p>`; }
function demoLoaded() { return !!demoMeta?.loaded || p.title === 'Public demo workspace'; }
function emptyBanner() {
  if (demoLoaded() || !isBlankWorkspace(p)) return '';
  return `<div class="notice"><strong>This workspace is empty.</strong><p>Load the public demo to populate every application with public-safe example records. Existing saved work is never overwritten silently.</p><div class="row"><button type="button" class="primary load-demo-inline">Load demo workspace</button></div></div>`;
}
function bindDemoButtons(root = document) {
  root.querySelectorAll('.load-demo-inline').forEach(btn => btn.addEventListener('click', loadDemoWorkspace));
}

function buildDemoWorkspace() {
  const demo = L.create();
  demo.title = 'Public demo workspace';
  const records = [
    ['Nature Clause', 'Loki is never evil by default. Mischief is allowed. Malice is not. Locks and boundaries stay in force.', 'Public LOKI v10.6 guide', 'verified'],
    ['Priority Ladder', 'Safety locks and boundaries outrank operator direction, Nature Clause, story, and style.', 'Public LOKI v10.6 guide', 'verified'],
    ['TENETS ∞', 'Eleven public tenets close with: Agency intact. Exits open. ∞', 'Public LOKI v10.6 TENETS', 'verified'],
    ['Direct Voice', 'Answer first, plainly. Label uninspected guesses. No unasked caretaking or invented results.', 'Public LOKI v10.6 guide', 'source-reported'],
    ['Companion Mode', 'One fictional overlay at a time, with adult public-safe boundaries and a next-reply exit.', 'Public LOKI v10.6 guide', 'source-reported'],
    ['Working modes', 'Practical Partner, Creative Storyteller, Technical Architect, and Companion are selectable Prompt Builder modes.', 'Public Prompt Builder', 'verified'],
    ['DIAMOND control plane', 'DIAMOND routes an objective to an ordered workflow and keeps simulation distinct from execution.', 'Public architecture notes', 'source-reported'],
    ['CODEX ledger', 'CODEX stores source-attributed records. Verification labels are operator-selected, not independently certified.', 'Public architecture notes', 'source-reported'],
    ['AKASHIC graph', 'AKASHIC connects existing CODEX records with explicit relationships. It does not invent provenance.', 'Public architecture notes', 'source-reported'],
    ['FORGE specification', 'FORGE turns a title and objective into a downloadable engineering specification with acceptance criteria.', 'Public architecture notes', 'source-reported'],
    ['YGGDRASIL continuity', 'YGGDRASIL records fictional events and forks timelines without mutating the parent branch.', 'Public architecture notes', 'source-reported'],
    ['Nexus Council', 'Council reviews a proposal through evidence, engineering, risk, usability, and continuity lenses.', 'Public architecture notes', 'source-reported'],
    ['Observatory audit', 'Observatory inspects local workspace counts and structural prompt coverage. It is not a model benchmark.', 'Public architecture notes', 'verified'],
    ['Exchange modules', 'Exchange stores portable workflow modules that can be installed as local Studio workflows.', 'Public architecture notes', 'source-reported'],
    ['Holodeck scenarios', 'Holodeck offers playable fictional branches. The operator keeps every choice and may fork into Yggdrasil.', 'Public architecture notes', 'verified'],
    ['Protocol contract', 'Protocol validates and exports the local JSON workspace. There is no network sync.', 'Public architecture notes', 'verified'],
    ['SENTINEL boundary', 'SENTINEL keeps public educational material separate from private archives, credentials, and external execution.', 'Public architecture notes', 'verified'],
    ['Academy orientation', 'The public Academy teaches v10.6 routing, TENETS ∞, Direct Voice, and verification with a simulated terminal.', 'Public Academy', 'source-reported'],
    ['Public web limits', 'GitHub Pages hosts deterministic browser tools only. Live model calls require the separate local runtime.', 'Public README', 'verified'],
    ['Command playground', 'The playground simulates SING, FORGE, COUNCIL, TENET and the rest of the public command list.', 'Public LOKI v10.6 site', 'verified']
  ];
  const notes = records.map(([title, body, source, status]) => L.note(demo, title, body, source, status));
  const byTitle = Object.fromEntries(notes.map(n => [n.title, n]));
  const edges = [
    ['Nature Clause', 'TENETS ∞', 'precedes'],
    ['Nature Clause', 'Priority Ladder', 'constrains'],
    ['Priority Ladder', 'Direct Voice', 'includes'],
    ['Direct Voice', 'Working modes', 'governs'],
    ['Working modes', 'Companion Mode', 'includes'],
    ['DIAMOND control plane', 'FORGE specification', 'routes to'],
    ['CODEX ledger', 'AKASHIC graph', 'feeds'],
    ['AKASHIC graph', 'YGGDRASIL continuity', 'informs'],
    ['Nexus Council', 'Observatory audit', 'reviews'],
    ['FORGE specification', 'Exchange modules', 'packages'],
    ['YGGDRASIL continuity', 'Holodeck scenarios', 'records'],
    ['Holodeck scenarios', 'Command playground', 'practices'],
    ['Protocol contract', 'Public web limits', 'exports'],
    ['SENTINEL boundary', 'Public web limits', 'enforces'],
    ['Academy orientation', 'TENETS ∞', 'teaches'],
    ['Direct Voice', 'Public web limits', 'applies to']
  ];
  for (const [from, to, rel] of edges) L.link(demo, byTitle[from].id, byTitle[to].id, rel);
  demo.workflows.push(L.workflow('Build and verify', ['DIAMOND', 'FORGE', 'RAINBOW', 'TENET']));
  demo.workflows.push(L.workflow('Knowledge weave', ['DIAMOND', 'CODEX', 'AKASHIC', 'TENET']));
  demo.workflows.push(L.workflow('Continuity review', ['DIAMOND', 'YGGDRASIL', 'RAINBOW', 'TEMPORAL PINCER']));
  demo.workflows.push(L.workflow('Council then verify', ['DIAMOND', 'CONCLAVE', 'RAINBOW', 'TENET']));
  demo.modules.push(L.moduleSpec('Public review pack', 'Portable deterministic review for a public educational workspace.', ['DIAMOND', 'RAINBOW', 'TENET', 'SENTINEL']));
  demo.modules.push(L.moduleSpec('Knowledge pack', 'Portable CODEX to AKASHIC study workflow.', ['DIAMOND', 'CODEX', 'AKASHIC', 'TENET']));
  demo.modules.push(L.moduleSpec('Story continuity pack', 'Portable Yggdrasil and Holodeck continuity workflow.', ['DIAMOND', 'YGGDRASIL', 'OMNIMYTH', 'TENET']));
  L.event(demo, 'root', 'A public observatory opens with fourteen named systems and a blank operator desk.');
  L.event(demo, 'root', 'The operator records the Nature Clause and TENETS ∞ as source-attributed study notes.');
  L.event(demo, 'root', 'A lantern signal marks the first successful local workflow: build, review, then verify.');
  const fork = L.fork(demo, 'root', 'Lantern branch');
  L.event(demo, fork.id, 'The lantern branch tests a second explanation without rewriting the parent timeline.');
  const library = L.fork(demo, 'root', 'Library branch');
  L.event(demo, library.id, 'The library branch labels an unlabeled card as a guess and leaves the riddle open.');
  L.run(demo, demo.workflows[0], 'Draft a public study card for the fourteen LOKI systems.');
  L.run(demo, demo.workflows[1], 'Connect Nature Clause, TENETS ∞, and Direct Voice as source-attributed records.');
  L.run(demo, demo.workflows[3], 'Review the public demo workspace through Council lenses, then verify local structure.');
  return demo;
}

function demoForgeMeta() {
  return {
    loaded: true,
    forgeTitle: 'Public LOKI learning portal refresh',
    forgeObjective: 'Design a static GitHub Pages landing experience that teaches the 14 systems, loads a public demo workspace, and exports a v10.6 prompt.',
    spec: L.forge('Public LOKI learning portal refresh', 'Design a static GitHub Pages landing experience that teaches the 14 systems, loads a public demo workspace, and exports a v10.6 prompt.'),
    councilSample: 'Load a public demo workspace, then review whether every application has example records and an honest public-web limit.',
    observatoryBaseline: 'Build a learning portal with a named objective, cited sources, acceptance tests, privacy scope, and a stop condition.',
    holodeckScenario: 'observatory'
  };
}

function applyWorkspace(next, branchId) {
  p = next;
  selectedBranch = branchId || p.branches[0].id;
  save();
}

function loadDemoWorkspace() {
  if (!isBlankWorkspace(p)) {
    if (confirm('This browser already has a saved workspace. Replace it with the public demo? Export first to keep your current work.')) {
      applyWorkspace(buildDemoWorkspace(), 'root');
    } else if (confirm('Merge public demo records into the current workspace instead? Existing records stay in place.')) {
      mergeDemoWorkspace();
      return;
    } else return;
  } else {
    applyWorkspace(buildDemoWorkspace(), 'root');
  }
  demoMeta = demoForgeMeta();
  writeJson(demoKey, demoMeta);
  holo = { scenario: 'observatory', node: 'deck', path: ['The Observatory'] };
  writeJson(holoKey, holo);
  render();
  toast('Demo workspace loaded');
}

function mergeDemoWorkspace() {
  const demo = buildDemoWorkspace();
  const idMap = {};
  for (const n of demo.notes) { const copy = L.note(p, n.title, n.body, n.source, n.status); idMap[n.id] = copy.id; }
  for (const l of demo.links) { if (idMap[l.from] && idMap[l.to]) L.link(p, idMap[l.from], idMap[l.to], l.relation); }
  for (const w of demo.workflows) p.workflows.push(L.workflow(w.name + ' (demo)', w.steps));
  for (const m of demo.modules) p.modules.push(L.moduleSpec(m.name + ' (demo)', m.description, m.steps));
  const branch = L.fork(p, p.branches[0].id, 'Public demo timeline');
  for (const e of demo.branches[0].events) L.event(p, branch.id, e.description);
  selectedBranch = branch.id;
  save();
  demoMeta = demoForgeMeta();
  writeJson(demoKey, demoMeta);
  render();
  toast('Demo records merged');
}

function resetDemoWorkspace() {
  if (!confirm('Clear this local workspace and demo markers? Export first if you want to keep current work.')) return;
  applyWorkspace(L.create(), 'root');
  demoMeta = null;
  try { localStorage.removeItem(demoKey); } catch (e) {}
  holo = { scenario: 'observatory', node: 'deck', path: ['The Observatory'] };
  writeJson(holoKey, holo);
  render();
  toast('Demo workspace reset');
}

function persistBuilder() { writeJson(builderKey, builder); }
function currentPrompt() { return P.build(builder); }
function updateBuilderPreview() {
  const prompt = currentPrompt();
  const stats = P.measure(prompt);
  const preview = $('#prompt-preview');
  const count = $('#prompt-count');
  if (preview) preview.textContent = prompt;
  if (count) count.textContent = `${stats.characters} characters · ${stats.bytes} bytes`;
}

async function copyPrompt() {
  const prompt = currentPrompt();
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(prompt);
    else {
      const area = document.createElement('textarea');
      area.value = prompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    toast('Prompt copied');
  } catch (err) { toast('Copy failed. Select the preview and copy manually.'); }
}

function renderHome(m) {
  const sys = currentSystem();
  m.innerHTML = `<section class="hero">
    <div class="hero-copy">
      <div class="eyebrow">BLACK STAR / Front door · LOKI v10.6</div>
      <h1>One architecture.<br>One cosmos.<br>One song without end.</h1>
      <p class="lede">A public, local-first LOKI workspace. Load a coherent demo, study the eleven TENETS ∞, explore all 14 systems, run commands, play Holodeck branches, or assemble a paste-ready v10.6 prompt.</p>
      <div class="hero-cta">
        <button id="load-demo" class="primary">Load demo workspace</button>
        <button id="reset-demo">Reset demo</button>
        <a class="cta-link" href="#builder">Open Prompt Builder</a>
        <a class="cta-link" href="#playground">Open Command Playground</a>
        <a class="cta-link" href="#holodeck">Play Holodeck</a>
        <a class="cta-link" href="#studio">Enter Studio</a>
        <a class="cta-link" href="academy/index.html">Start Academy</a>
      </div>
      <p class="muted hero-note">${demoLoaded() ? 'Public demo markers are active in this browser. Every workspace has example records.' : 'A fresh browser starts empty. Load the demo to populate every workspace with public-safe example records.'} Storage: ${storage ? 'available' : 'unavailable'}.</p>
    </div>
    <aside class="hero-tenets" aria-labelledby="hero-tenets-title">
      <div class="eyebrow">TENETS ∞</div>
      <h2 id="hero-tenets-title">Eleven public tenets</h2>
      ${tenetsMarkup()}
    </aside>
  </section>
  <section class="start-strip" id="start" aria-labelledby="start-title">
    <div class="eyebrow">BLACK STAR / First minute</div>
    <h2 id="start-title">Start in 60 seconds</h2>
    <ol class="start-steps">
      <li><strong>Build and copy a v10.6 prompt.</strong> Open the Prompt Builder, keep the public-safe defaults, and copy the result into Grok or any LLM.<div class="row"><a class="cta-link" href="#builder">Open Prompt Builder</a></div></li>
      <li><strong>Load the demo workspace.</strong> Populate every workspace with coherent public-safe example records, then try a command or a Holodeck branch.<div class="row"><button type="button" id="start-demo" class="primary">Load demo workspace</button></div></li>
      <li><strong>Study Loki University.</strong> Complete the Academy curriculum, assessment, and printable certificate.<div class="row"><a class="cta-link" href="academy/index.html">Enter Academy</a></div></li>
    </ol>
  </section>
  <section class="cap-strip" id="capabilities" aria-labelledby="cap-title">
    <div class="eyebrow">DIAMOND / What you can do</div>
    <h2 id="cap-title">LOKI v10.6 capabilities</h2>
    <div class="cap-grid">
      <article><h3>Kernel rules</h3><p>Nature Clause, Priority Ladder, Direct Voice, and the eleven TENETS ∞ govern every public teaching prompt. Closing line: Agency intact. Exits open. ∞</p></article>
      <article><h3>Working modes</h3><p>Practical Partner, Creative Storyteller, Technical Architect, and Companion Mode. Lateral advising, storytelling, engineering, and knowledge work stay operator-directed.</p></article>
      <article><h3>Local-first workspaces</h3><p>Studio, Codex, Akashic, Forge, Genesis, Council, Observatory, Exchange, Library, Holodeck, Pocket, and Protocol store portable JSON in this browser.</p></article>
    </div>
  </section>
  <section class="about-strip" id="about" aria-labelledby="about-title">
    <div class="eyebrow">DIAMOND / About</div>
    <h2 id="about-title">About LOKI</h2>
    <div class="about-grid">
      <article><h3>What it is</h3><p>LOKI is an open modular architecture for AI-assisted engineering, knowledge organization, creative workflows, and fictional simulation. Fourteen named systems keep routing, memory, creation, review, and verification distinct.</p></article>
      <article><h3>Why local-first</h3><p>This public edition uses zero tracking and zero server lock-in. Workspace changes stay in the current browser when storage is available, and the project exports as portable JSON you can keep or move yourself.</p></article>
      <article><h3>How the web edition pairs with an LLM</h3><p>Assemble a public-safe v10.6 prompt here, paste it into Grok or any compatible host, and use this static site for study, demo records, and deterministic local tools. The website itself makes no model calls.</p></article>
    </div>
  </section>
  <section class="notice"><strong>Public web edition · LOKI v10.6</strong><p>Studio, Codex, Akashic, timeline branching, module authoring, Prompt Builder, Command Playground, Holodeck, and Academy work in your browser. v10.6 teaches the Nature Clause, Priority Ladder, Direct Voice, and TENETS ∞. The Python runtime and external model calls require the separate local installation. <a href="guide.html#capabilities">See exactly what is available.</a></p></section>
  <section class="explorer" aria-labelledby="explorer-title">
    <div class="eyebrow">DIAMOND / 14 systems</div>
    <h2 id="explorer-title">Interactive system overview</h2>
    <p class="muted">Select a system to read its role, then open the related workspace app or Operator Guide section.</p>
    <div class="sys-grid" role="list">${systems.map(s => `<button type="button" class="sys-chip${s.id === sys.id ? ' selected' : ''}" data-system="${esc(s.id)}" aria-pressed="${s.id === sys.id}">${esc(s.id)}<small>${esc(s.role)}</small></button>`).join('')}</div>
    <article class="card sys-detail" id="sys-detail">
      <div class="eyebrow">${esc(sys.id)}</div>
      <h3>${esc(sys.role)}</h3>
      <p>${esc(sys.summary)}</p>
      <div class="row"><a class="primary cta-link" href="${esc(sys.app)}">${esc(sys.appLabel)}</a><a href="${esc(sys.guide)}">Operator Guide section</a></div>
    </article>
  </section>
  <div class="grid">${routes.filter(r => r[0] !== 'home').map(([r, n, d]) => card(n, `<p>${d}</p><a href="#${r}">Open ${n} →</a>`)).join('')}${card('Academy / University', '<p>Complete curriculum, knowledge checks, assessment, progress tracking, and a printable certificate.</p><a href="academy/index.html">Enter Academy →</a>')}${card('Runtime / Providers', '<p>Command playground, local Python setup, and optional model orchestration notes. Pages does not execute Python.</p><a href="runtime.html">Open runtime console →</a>')}${card('Operator guide / System directory', '<p>v10.6 principles, TENETS ∞, 14 core systems, 25 commands, tutorials, search, and capability boundaries.</p><a href="guide.html">Read the guide →</a>')}</div>`
    + card('Workspace management', `<p>All changes are local to this browser (${storage ? 'storage available' : 'storage unavailable'}). Export JSON before moving devices. Imported projects replace this workspace only after validation and confirmation. Loading the demo never overwrites a saved workspace silently.</p><label for="import">Import project JSON</label><input type="file" id="import" accept=".json,application/json"><div class="row"><button id="sample">Load demo workspace</button><button id="reset">Reset demo</button></div>`)
    + `<section class="changelog" id="changelog" aria-labelledby="changelog-title">
    <div class="eyebrow">TENET / Public release timeline</div>
    <h2 id="changelog-title">Changelog · v8.2 through v10.6</h2>
    <p class="muted">Public-safe architectural milestones only. Private archives, personal notes, and unpublished host packages are not part of this repository.</p>
    <ol class="timeline">${changelog.map(([ver, text]) => `<li><strong>${esc(ver)}</strong><span>${esc(text)}</span></li>`).join('')}</ol>
    <p class="muted">Major public beats: modular architecture, Nature Clause, Companion Mode, Direct Voice, and v10.6 TENETS ∞. <a href="guide.html#history">Read the Operator Guide history</a>.</p>
  </section>`;
  $('#import').addEventListener('change', async e => {
    try {
      let f = e.target.files[0];
      if (!f) return;
      if (f.size > 5_000_000) throw Error('File exceeds 5 MB');
      let next = L.importProject(await f.text());
      if (confirm('Replace current workspace? Export first to preserve it.')) {
        p = next;
        selectedBranch = p.branches[0].id;
        save();
        render();
        toast('Imported validated project');
      }
    } catch (err) { toast(err.message); }
  });
  on('load-demo', loadDemoWorkspace);
  on('sample', loadDemoWorkspace);
  on('start-demo', loadDemoWorkspace);
  on('reset-demo', resetDemoWorkspace);
  on('reset', resetDemoWorkspace);
  m.querySelectorAll('[data-system]').forEach(btn => btn.addEventListener('click', () => { selectedSystem = btn.dataset.system; render(); }));
}

function renderBuilder(m) {
  const prompt = currentPrompt();
  const stats = P.measure(prompt);
  m.innerHTML = heading('BLACK STAR / Prompt Builder', 'Public LOKI v10.6 prompt', 'Assemble a clean, public-safe system prompt for Grok or any compatible host. Nothing is sent to a model from this page.')
    + `<div class="builder">
    <section class="card builder-controls">
      <label for="mode">Companion / working mode</label>
      <select id="mode">${Object.values(P.MODES).map(mode => `<option value="${esc(mode.id)}" ${builder.mode === mode.id ? 'selected' : ''}>${esc(mode.label)}</option>`).join('')}</select>
      <label for="voice">Voice preset</label>
      <select id="voice">${Object.values(P.VOICES).map(voice => `<option value="${esc(voice.id)}" ${builder.voice === voice.id ? 'selected' : ''}>${esc(voice.label)}</option>`).join('')}</select>
      <fieldset class="toggle-set"><legend>Core v10.6 blocks</legend>
        <label class="checkline"><input id="nature" type="checkbox" ${builder.nature ? 'checked' : ''}> Nature Clause</label>
        <label class="checkline"><input id="ladder" type="checkbox" ${builder.ladder ? 'checked' : ''}> Priority Ladder</label>
        <label class="checkline"><input id="tenets" type="checkbox" ${builder.tenets ? 'checked' : ''}> 11 TENETS ∞ (verbatim)</label>
        <label class="checkline"><input id="directVoice" type="checkbox" ${builder.directVoice ? 'checked' : ''}> Direct Voice rules</label>
      </fieldset>
      <fieldset class="toggle-set"><legend>Subsystem modules</legend>
        <div class="chips">${P.MODULES.map(mod => `<label><input name="module" type="checkbox" value="${esc(mod.id)}" ${builder.modules[mod.id] ? 'checked' : ''}> ${esc(mod.label)}</label>`).join('')}</div>
      </fieldset>
      <label for="focus">Optional operator focus / project note</label>
      <textarea id="focus" maxlength="1200" placeholder="Public, non-sensitive focus for this prompt">${esc(builder.focus)}</textarea>
      <p class="muted">Keep notes architectural and public-safe. Do not paste secrets, credentials, or private records.</p>
      <p class="muted"><a href="guide.html#modes">Read working modes</a> · <a href="academy/index.html">Study Prompt Builder in Academy</a></p>
    </section>
    <section class="card builder-preview">
      <div class="row preview-bar"><strong id="prompt-count">${stats.characters} characters · ${stats.bytes} bytes</strong><button id="copy-prompt" class="primary">Copy prompt</button><button id="download-prompt">Download .md</button></div>
      <pre id="prompt-preview" class="prompt-preview">${esc(prompt)}</pre>
    </section>
  </div>`;
  const sync = () => {
    builder = P.normalize({
      mode: val('mode'),
      voice: val('voice'),
      nature: $('#nature').checked,
      ladder: $('#ladder').checked,
      tenets: $('#tenets').checked,
      directVoice: $('#directVoice').checked,
      modules: Object.fromEntries(P.MODULES.map(mod => [mod.id, !!m.querySelector(`[name=module][value="${mod.id}"]`)?.checked])),
      focus: val('focus')
    });
    persistBuilder();
    updateBuilderPreview();
  };
  ['mode', 'voice', 'nature', 'ladder', 'tenets', 'directVoice', 'focus'].forEach(id => $('#' + id)?.addEventListener('input', sync));
  m.querySelectorAll('[name=module]').forEach(el => el.addEventListener('change', sync));
  on('copy-prompt', copyPrompt);
  on('download-prompt', () => download('LOKI_v10.6_prompt.md', currentPrompt(), 'text/markdown'));
}

function renderPlayground(m) {
  m.innerHTML = heading('DIAMOND / Command Playground', 'Interactive command playground', 'Run core LOKI commands and read realistic sample outputs. This simulator never calls a model, reads private files, or claims a real audit passed.')
    + emptyBanner()
    + card('Training terminal', `<pre id="play-log" class="playground-log" role="log" aria-live="polite">${esc(playLog)}</pre>
      <form id="play-form" class="row"><label class="muted" for="play-input" style="flex:1">Command<input id="play-input" autocomplete="off" placeholder="SING, FORGE: study card, COUNCIL, TENET: CORE"></label><button class="primary" type="submit">Run</button><button type="button" id="play-clear">Clear</button></form>
      <div class="chips" id="play-samples">${C.SAMPLES.map(cmd => `<button type="button" data-cmd="${esc(cmd)}">${esc(cmd)}</button>`).join('')}</div>
      <p class="muted">COUNCIL is a playground review command. The canonical registry uses CONCLAVE and RAINBOW. Quoted commands are data. <a href="guide.html#commands">Command reference</a> · <a href="runtime.html">Runtime console</a></p>`);
  const run = raw => {
    const cmd = String(raw || '').trim();
    if (!cmd) return;
    playLog += `\n\n> ${cmd}\n${C.simulate(cmd)}`;
    writeJson(playKey, playLog);
    const log = $('#play-log');
    if (log) { log.textContent = playLog; log.scrollTop = log.scrollHeight; }
  };
  $('#play-form').addEventListener('submit', e => { e.preventDefault(); run(val('play-input')); $('#play-input').value = ''; });
  on('play-clear', () => { playLog = 'COMMAND PLAYGROUND • Ready.'; writeJson(playKey, playLog); out('play-log', playLog); });
  m.querySelectorAll('[data-cmd]').forEach(btn => btn.addEventListener('click', () => run(btn.dataset.cmd)));
  bindDemoButtons(m);
}

function renderStudio(m) {
  m.innerHTML = heading('DIAMOND / Studio', 'Workflow studio', 'Compose and execute ordered deterministic subsystem steps. These are local templates, not model-generated reasoning.')
    + emptyBanner()
    + `<div class="grid">${card('Compose', workflowForm())}${card('Execute', `<label for="wf">Saved workflow</label><select id="wf">${options(p.workflows) || '<option value="">No workflows yet</option>'}</select><label for="objective">Objective</label><textarea id="objective" placeholder="Describe a deliverable">${demoLoaded() ? 'Draft a public study card for the fourteen LOKI systems.' : ''}</textarea><button id="run" class="primary" ${p.workflows.length ? '' : 'disabled'}>Run locally</button><pre id="runout" aria-live="polite">${p.runs.length ? esc(p.runs[p.runs.length - 1].outputs.map(o => o.system + '\n' + o.text).join('\n\n')) : 'No run selected. Load the demo or save a workflow, then run it.'}</pre>`)}</div>`
    + card('Saved workflows', p.workflows.map(w => `<p><strong>${esc(w.name)}</strong><br>${w.steps.map(esc).join(' → ')}</p>`).join('') || '<p>No workflows yet. Load the demo or save one above.</p>')
    + card('Recent runs', p.runs.slice().reverse().slice(0, 6).map(r => `<p><strong>${esc(r.workflow)}</strong> · ${esc(r.objective)}<br><small>${esc(r.createdAt)}</small></p>`).join('') || '<p>No recorded runs yet.</p>');
  on('addworkflow', () => { p.workflows.push(L.workflow(val('wname'), orderSteps())); save(); render(); toast('Workflow saved'); });
  on('run', () => {
    let w = p.workflows.find(x => x.id === val('wf'));
    if (!w) throw Error('Save a workflow first');
    let r = L.run(p, w, val('objective'));
    save();
    out('runout', r.outputs.map(o => o.system + '\n' + o.text).join('\n\n'));
  });
  bindDemoButtons(m);
}

function renderNexus(m) {
  const sample = demoMeta?.councilSample || '';
  m.innerHTML = heading('OMNILINK / CONCLAVE', 'Nexus & Council', 'Local review lenses are deterministic. Use the Runtime / Providers console for actual Python execution and opt-in external model calls.')
    + emptyBanner()
    + `<div class="grid">${card('Council chamber', `<label for="council">Question or proposal</label><textarea id="council">${esc(sample)}</textarea><button class="primary" id="deliberate">Review with five lenses</button><pre id="councilout">${sample ? 'Demo proposal loaded. Review it with five lenses.' : 'Awaiting proposal. Load the demo or enter a public-safe question.'}</pre>`)}${card('Provider interface', '<p>Browser: offline only. No keys, endpoints or external calls.</p><p>Repository CLI: one OpenAI-compatible HTTP adapter with explicit send flag. Use your own authorized provider and credentials. Live connectivity is not tested here.</p><p><a href="runtime.html">Open runtime console</a> · <a href="guide.html#local">Local setup instructions</a> · <a href="#playground">Practice COUNCIL</a></p>')}</div>`;
  on('deliberate', () => {
    let s = val('council');
    if (!s.trim()) throw Error('Enter a proposal');
    out('councilout', L.review(s).map(x => x.lens + '\n' + x.finding).join('\n\n'));
  });
  bindDemoButtons(m);
}

function renderCodex(m) {
  m.innerHTML = heading('CODEX / Memory', 'Knowledge ledger', 'Add source-attributed records and search their text. Verification labels are selected by the operator, not independently certified.')
    + emptyBanner()
    + `<div class="grid">${card('New record', '<label for="nt">Title</label><input id="nt"><label for="nb">Record</label><textarea id="nb"></textarea><label for="ns">Source / provenance</label><input id="ns" placeholder="Source title or URL"><label for="status">Evidence status</label><select id="status"><option>unverified</option><option>source-reported</option><option>verified</option></select><button class="primary" id="addnote">Save record</button>')}${card('Search ledger', '<label for="search">Search title, text, source</label><input id="search"><div id="notelist"></div>')}</div>`;
  let show = () => {
    let q = val('search').toLowerCase();
    $('#notelist').innerHTML = p.notes.filter(n => [n.title, n.body, n.source].join(' ').toLowerCase().includes(q)).map(n => `<article><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><small>${esc(n.source)} · ${esc(n.status)}</small></article>`).join('') || '<p>No matching records. Load the demo or save a source-attributed note.</p>';
  };
  $('#search').addEventListener('input', show);
  show();
  on('addnote', () => { L.note(p, val('nt'), val('nb'), val('ns'), val('status')); save(); render(); toast('Record saved'); });
  bindDemoButtons(m);
}

function renderAkashic(m) {
  m.innerHTML = heading('AKASHIC / Graph', 'Knowledge constellation', 'Connect existing CODEX records with explicit relationships. No automatic inference or invented provenance.')
    + emptyBanner()
    + card('Create relationship', `<div class="grid"><div><label for="from">From</label><select id="from">${options(p.notes)}</select></div><div><label for="to">To</label><select id="to">${options(p.notes, p.notes[1]?.id)}</select></div><div><label for="rel">Relationship</label><input id="rel" value="supports"></div></div><button id="addlink" ${p.notes.length < 2 ? 'disabled' : ''}>Link records</button>`)
    + card('Constellation', '<svg id="graph" class="graph" viewBox="0 0 720 430" role="img" aria-label="Local knowledge relationship graph"></svg><div>' + (p.links.map(l => `<p>${esc(p.notes.find(n => n.id === l.from)?.title)} → ${esc(l.relation)} → ${esc(p.notes.find(n => n.id === l.to)?.title)}</p>`).join('') || '<p>No relationships yet. Load the demo or link two Codex records.</p>') + '</div>');
  const pts = p.notes.slice(0, 40).map((n, i, a) => ({ n, x: 360 + 245 * Math.cos(i * 2 * Math.PI / Math.max(a.length, 1)), y: 215 + 165 * Math.sin(i * 2 * Math.PI / Math.max(a.length, 1)) }));
  const pos = Object.fromEntries(pts.map(x => [x.n.id, x]));
  $('#graph').innerHTML = p.links.filter(l => pos[l.from] && pos[l.to]).map(l => `<line x1="${pos[l.from].x}" y1="${pos[l.from].y}" x2="${pos[l.to].x}" y2="${pos[l.to].y}" stroke="#766581" stroke-width="2"/>`).join('') + pts.map(({ n, x, y }) => `<circle cx="${x}" cy="${y}" r="13" fill="#ff58a9"/><text x="${x}" y="${y + 28}" fill="#f7f3ff" font-size="11" text-anchor="middle">${esc(n.title.slice(0, 18))}</text>`).join('');
  on('addlink', () => { L.link(p, val('from'), val('to'), val('rel')); save(); render(); });
  bindDemoButtons(m);
}

function renderForge(m) {
  const title = demoMeta?.forgeTitle || '';
  const objective = demoMeta?.forgeObjective || '';
  const specText = demoMeta?.spec || 'Your specification will appear here. Load the demo for a public sample, or generate one from a title and objective.';
  m.innerHTML = heading('FORGE / Engineering', 'The Forge', 'Generate a structured engineering specification template, then download and extend it. No code is executed.')
    + emptyBanner()
    + card('Project specification', `<label for="ft">Project title</label><input id="ft" value="${esc(title)}"><label for="fo">Objective</label><textarea id="fo">${esc(objective)}</textarea><div class="row"><button class="primary" id="forge">Generate spec</button><button id="specdownload">Download Markdown</button></div><pre id="spec">${esc(specText)}</pre>`);
  let spec = demoMeta?.spec || '';
  on('forge', () => { spec = L.forge(val('ft'), val('fo')); out('spec', spec); });
  on('specdownload', () => { if (!spec) throw Error('Generate a specification first'); download('FORGE_SPEC.md', spec, 'text/markdown'); });
  bindDemoButtons(m);
}

function renderGenesis(m) {
  if (!p.branches.some(x => x.id === selectedBranch)) selectedBranch = p.branches[0].id;
  let b = p.branches.find(x => x.id === selectedBranch);
  m.innerHTML = heading('YGGDRASIL / Genesis', 'The World Tree', 'Fork a fictional timeline without mutating its parent. Only explicitly entered events become branch records.')
    + emptyBanner()
    + `<div class="grid">${card('Branch controls', `<label for="branch">Active branch</label><select id="branch">${options(p.branches, b.id)}</select><label for="forkname">New branch name</label><input id="forkname" value="Second explanation"><button id="fork">Fork at current event</button><label for="eventtext">New fictional event</label><textarea id="eventtext"></textarea><button class="primary" id="addevent">Record event</button>`)}${card(esc(b.name), `<p>Parent: ${esc(p.branches.find(x => x.id === b.parent)?.name ?? 'None')} · fork position: ${b.forkAt}</p><ol>${b.events.map(e => `<li>${esc(e.description)}</li>`).join('') || '<li>No events yet. Load the demo or record a fictional event.</li>'}</ol>`)}</div>`
    + card('Branch registry', p.branches.map(x => `<p>${esc(x.name)} · ${x.events.length} events · parent: ${esc(p.branches.find(y => y.id === x.parent)?.name ?? 'root')}</p>`).join(''))
    + `<p class="muted"><a href="#holodeck">Play a Holodeck scenario</a> and fork the current scene into Yggdrasil.</p>`;
  $('#branch').addEventListener('change', () => { selectedBranch = val('branch'); render(); });
  on('fork', () => { selectedBranch = L.fork(p, selectedBranch, val('forkname')).id; save(); render(); });
  on('addevent', () => { L.event(p, selectedBranch, val('eventtext')); save(); render(); });
  bindDemoButtons(m);
}

function renderObservatory(m) {
  const baseline = demoMeta?.observatoryBaseline || 'Build a learning portal.';
  m.innerHTML = heading('TENET / Crucible', 'Observatory', 'Inspect actual local state and compare structural prompt coverage. This is not a benchmark of model performance.')
    + emptyBanner()
    + `<div class="grid">${['notes', 'branches', 'workflows', 'runs'].map(k => card(k, `<div class="stat">${p[k].length}</div>`)).join('')}</div>`
    + card('Integrity check', '<button id="audit">Validate project</button><pre id="auditout">Not yet checked. Validate the local schema, or load the demo first.</pre>')
    + card('Crucible / coverage experiment', `<label for="baseline">Baseline prompt</label><textarea id="baseline">${esc(baseline)}</textarea><button id="compare" class="primary">Compare structural coverage</button><div id="comparison"></div>`)
    + card('Execution ledger', p.runs.slice().reverse().map(r => `<p>${esc(r.workflow)} · ${esc(r.createdAt)} · ${r.outputs.length} steps · ${esc(r.mode)}</p>`).join('') || '<p>No recorded runs. Load the demo or run a Studio workflow.</p>');
  on('audit', () => { let errors = L.validate(p); out('auditout', errors.length ? errors.join('\n') : 'PASS: local project schema and references. No external checks.'); });
  on('compare', () => {
    let r = L.benchmark(val('baseline'));
    $('#comparison').innerHTML = `<p>${esc(r.label)}</p><table><thead><tr><th>Criterion</th><th>Baseline</th><th>Structured</th></tr></thead><tbody>${r.rows.map(x => `<tr><td>${esc(x.criterion)}</td><td>${x.baseline ? 'Yes' : 'No'}</td><td>${x.structured ? 'Yes' : 'No'}</td></tr>`).join('')}</tbody></table><pre>${esc(r.enhanced)}</pre>`;
  });
  bindDemoButtons(m);
}

function renderExchange(m) {
  m.innerHTML = heading('ARCHITECT / Exchange', 'Module workshop', 'Define portable workflow templates. This is a local exchange, not a hosted marketplace or an executable plugin loader.')
    + emptyBanner()
    + card('Author module', '<label for="mn">Name</label><input id="mn"><label for="md">Description</label><textarea id="md"></textarea><label for="steporder">Ordered subsystem names, comma separated</label><textarea id="steporder">DIAMOND, TENET</textarea><button class="primary" id="makemodule">Create module</button>')
    + card('Local module catalog', p.modules.map(x => `<article><h3>${esc(x.name)}</h3><p>${esc(x.description)}</p><p>${x.steps.map(esc).join(' → ')}</p><button data-use="${esc(x.id)}">Install as workflow</button> <button data-export="${esc(x.id)}">Export JSON</button></article>`).join('') || '<p>No modules created. Load the demo or author one above.</p>')
    + card('Import module', '<label for="modulefile">Select a module JSON</label><input type="file" id="modulefile" accept=".json,application/json">');
  on('makemodule', () => { p.modules.push(L.moduleSpec(val('mn'), val('md'), orderSteps())); save(); render(); });
  m.querySelectorAll('[data-use]').forEach(e => e.onclick = () => { let x = p.modules.find(x => x.id === e.dataset.use); p.workflows.push(L.workflow(x.name, x.steps)); save(); toast('Installed as local workflow'); });
  m.querySelectorAll('[data-export]').forEach(e => e.onclick = () => download('LOKI_module.json', JSON.stringify(p.modules.find(x => x.id === e.dataset.export), null, 2)));
  $('#modulefile').onchange = async e => {
    try {
      let f = e.target.files[0];
      if (!f) return;
      if (f.size > 100000) throw Error('Module too large');
      let x = JSON.parse(await f.text());
      p.modules.push(L.moduleSpec(x.name, x.description, x.steps));
      save();
      render();
    } catch (err) { toast(err.message); }
  };
  bindDemoButtons(m);
}

function renderLibrary(m) {
  m.innerHTML = heading('Infinite Library / Spatial prototype', 'The Infinite Library', 'A CSS-perspective bookshelf of your records, not a navigable 3D world.')
    + emptyBanner()
    + `<div class="stack">${p.notes.map(n => `<button class="book" data-book="${esc(n.id)}">${esc(n.title)}<br><small>${esc(n.status)}</small></button>`).join('') || '<p>Add records in CODEX or load the demo to populate the shelves.</p>'}</div>`
    + card('Reading desk', '<div id="reading">Select a record. Demo shelves open after the public workspace is loaded.</div>');
  m.querySelectorAll('[data-book]').forEach(b => b.onclick = () => {
    let n = p.notes.find(x => x.id === b.dataset.book);
    $('#reading').innerHTML = `<h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><small>${esc(n.source)}</small>`;
  });
  bindDemoButtons(m);
}

function persistHolo() { writeJson(holoKey, holo); }

function renderHolodeck(m) {
  const scenarios = H.list();
  if (!scenarios.some(s => s.id === holo.scenario)) holo = { scenario: 'observatory', node: 'deck', path: ['The Observatory'] };
  const scenario = H.get(holo.scenario);
  const node = H.node(holo.scenario, holo.node);
  m.innerHTML = heading('HOLODECK / Fiction', 'Playable Yggdrasil scenarios', 'Click through authored fictional branches, then fork the current scene into Genesis. No autonomous character or AI generation.')
    + emptyBanner()
    + `<div class="holo-toolbar">
        <label for="holo-scenario">Scenario<select id="holo-scenario">${scenarios.map(s => `<option value="${esc(s.id)}" ${s.id === holo.scenario ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</select></label>
        <button type="button" id="holo-reset">Restart scenario</button>
        <button type="button" id="holo-record">Record event in Yggdrasil</button>
        <button type="button" class="primary" id="holo-fork">Fork this scene</button>
      </div>
      <p class="muted">${esc(scenario.blurb)}</p>
      <p class="holo-path">Path: ${holo.path.map(esc).join(' → ')}</p>
      <div class="scene"><h2>${esc(node.title)}</h2><p>${esc(node.body)}</p><div class="row">${node.choices.map((c, i) => `<button data-choice="${i}">${esc(c.label)}</button>`).join('')}</div></div>
      <p class="muted">Scene choice is temporary until you record or fork it. The operator keeps every player-character decision. <a href="#genesis">Open Yggdrasil</a></p>`;
  $('#holo-scenario').addEventListener('change', () => {
    const next = H.get(val('holo-scenario'));
    holo = { scenario: next.id, node: next.start, path: [next.nodes[next.start].title] };
    persistHolo();
    render();
  });
  on('holo-reset', () => {
    holo = { scenario: scenario.id, node: scenario.start, path: [scenario.nodes[scenario.start].title] };
    persistHolo();
    render();
  });
  on('holo-record', () => {
    L.event(p, selectedBranch, `Holodeck / ${scenario.title}: ${node.title}. ${node.body}`);
    save();
    toast('Event recorded in Yggdrasil');
  });
  on('holo-fork', () => {
    const fork = L.fork(p, selectedBranch, `${scenario.title} fork`);
    L.event(p, fork.id, `Forked from Holodeck at ${node.title}. Path: ${holo.path.join(' → ')}`);
    selectedBranch = fork.id;
    save();
    toast('Scene forked into Yggdrasil');
  });
  m.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => {
    const choice = node.choices[Number(b.dataset.choice)];
    const next = H.node(holo.scenario, choice.next);
    holo.node = choice.next;
    holo.path = [...holo.path, next.title].slice(-12);
    persistHolo();
    render();
  });
  bindDemoButtons(m);
}

function renderPocket(m) {
  m.innerHTML = heading('POCKET / Mobile', 'Operator pocket', 'A compact dashboard for mobile use. This is a responsive web view, not a native mobile app.')
    + emptyBanner()
    + `<div class="grid">${card('Records', `<div class="stat">${p.notes.length}</div><a href="#codex">Open CODEX</a>`)}${card('Timelines', `<div class="stat">${p.branches.length}</div><a href="#genesis">Open YGGDRASIL</a>`)}${card('Workflows', `<div class="stat">${p.workflows.length}</div><a href="#studio">Open Studio</a>`)}${card('Modules', `<div class="stat">${p.modules.length}</div><a href="#exchange">Open Exchange</a>`)}${card('Runs', `<div class="stat">${p.runs.length}</div><a href="#observatory">Open Observatory</a>`)}${card('Playground', `<p>Run SING, FORGE, COUNCIL, or TENET.</p><a href="#playground">Open commands</a>`)}</div>`
    + card('Portable snapshot', `<p>Workspace title: ${esc(p.title)}. Export JSON to move this pocket view to another device.</p><button id="pocketexport">Export workspace</button>`);
  on('pocketexport', exportProject);
  bindDemoButtons(m);
}

function renderProtocol(m) {
  m.innerHTML = heading('LOKI Protocol / Draft', 'Portable context', 'A versioned JSON data contract for interchange. No network protocol, automatic memory sync or cross-provider guarantee.')
    + emptyBanner()
    + card('Current project', `<p>Schema: ${esc(p.schema)} · title: ${esc(p.title)} · records, edges, workflows, branches, runs and modules.</p><button id="protocolcheck">Validate</button> <button id="protocolexport">Export project</button><pre id="protocolout">${esc(JSON.stringify({ schema: p.schema, title: p.title, counts: { notes: p.notes.length, links: p.links.length, workflows: p.workflows.length, branches: p.branches.length, runs: p.runs.length, modules: p.modules.length }, collections: ['notes', 'links', 'workflows', 'branches', 'runs', 'modules'] }, null, 2))}</pre>`)
    + card('Try the contract', '<p>Validate the local workspace, export JSON, then import it from the Launchpad. The Command Playground can also simulate EXPORT as a host-routed request.</p><div class="row"><a class="cta-link" href="#playground">Open Command Playground</a><a class="cta-link" href="guide.html#protocol">Protocol notes</a></div>');
  on('protocolcheck', () => out('protocolout', L.validate(p).join('\n') || 'PASS: local structural checks'));
  on('protocolexport', exportProject);
  bindDemoButtons(m);
}

function render() {
  const raw = location.hash.slice(1) || 'home';
  const jump = ['about', 'start', 'changelog', 'capabilities'].includes(raw) ? raw : '';
  let page = jump ? 'home' : raw;
  if (!routes.some(r => r[0] === page)) page = 'home';
  $('#nav').innerHTML = routes.map(([r, n]) => `<a href="#${r}" class="${page === r ? 'active' : ''}" ${page === r ? 'aria-current="page"' : ''}>${n}</a>`).join('') + '<a href="academy/index.html">Academy / University ↗</a><a href="runtime.html">Runtime / Providers ↗</a><a href="guide.html">Operator guide / All systems ↗</a>';
  const m = $('#main');
  if (page === 'home') renderHome(m);
  if (page === 'builder') renderBuilder(m);
  if (page === 'playground') renderPlayground(m);
  if (page === 'studio') renderStudio(m);
  if (page === 'nexus') renderNexus(m);
  if (page === 'codex') renderCodex(m);
  if (page === 'akashic') renderAkashic(m);
  if (page === 'forge') renderForge(m);
  if (page === 'genesis') renderGenesis(m);
  if (page === 'observatory') renderObservatory(m);
  if (page === 'exchange') renderExchange(m);
  if (page === 'library') renderLibrary(m);
  if (page === 'holodeck') renderHolodeck(m);
  if (page === 'pocket') renderPocket(m);
  if (page === 'protocol') renderProtocol(m);
  if (jump) document.getElementById(jump)?.scrollIntoView({ block: 'start' });
}

function exportProject() {
  let errors = L.validate(p);
  if (errors.length) throw Error(errors.join('; '));
  download('LOKI_workspace.json', JSON.stringify(p, null, 2));
}

on('export', exportProject);
window.addEventListener('hashchange', () => { render(); if (!['about', 'start', 'changelog', 'capabilities'].includes(location.hash.slice(1))) $('#main').focus(); });
render();

const mobileMenu = document.getElementById('menu-toggle');
if (mobileMenu) {
  const nav = document.getElementById('nav');
  const closeMenu = () => { nav.classList.remove('mobile-open'); mobileMenu.setAttribute('aria-expanded', 'false'); };
  mobileMenu.addEventListener('click', () => { const expanded = nav.classList.toggle('mobile-open'); mobileMenu.setAttribute('aria-expanded', String(expanded)); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  window.addEventListener('hashchange', closeMenu);
}
