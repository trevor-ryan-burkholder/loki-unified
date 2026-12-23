'use strict';
const $ = id => document.getElementById(id);
let config = null, steps = [], last = null, project = null, busy = false;
function option(text, value) { const o = document.createElement('option'); o.textContent = text; o.value = value; return o; }
function render() {
  const box = $('steps');
  box.replaceChildren();
  steps.forEach((step, i) => {
    const row = document.createElement('div');
    row.className = 'row';
    const sys = document.createElement('select'), provider = document.createElement('select');
    sys.setAttribute('aria-label', `Step ${i + 1} subsystem`);
    provider.setAttribute('aria-label', `Step ${i + 1} provider`);
    for (const s of Loki.systems) sys.append(option(s, s));
    for (const p of config.providers) provider.append(option(`${p.name} / ${p.model}`, p.name));
    sys.value = step.system;
    provider.value = step.provider;
    sys.onchange = () => { step.system = sys.value; $('confirmSend').checked = false; };
    provider.onchange = () => { step.provider = provider.value; $('confirmSend').checked = false; };
    row.append(sys, provider);
    box.append(row);
  });
  $('addStep').disabled = busy || !config?.providers.length || steps.length >= 6;
  $('removeStep').disabled = busy || steps.length <= 1;
  $('run').disabled = busy || !config?.providers.length || !steps.length;
  $('workflow').disabled = busy || !config?.providers.length;
}
async function post(path, data) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Loki-Token': config.token }, body: JSON.stringify(data) });
  const j = await r.json();
  if (!r.ok) throw Error(j.error || 'Request failed');
  return j;
}
function show(id, data) { $(id).textContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2); }

function initPlayground() {
  const C = window.LokiCommands;
  if (!C || !$('play-form')) return;
  let log = 'COMMAND PLAYGROUND • Ready. Try SING, FORGE, COUNCIL, or TENET.';
  const write = () => { $('play-log').textContent = log; $('play-log').scrollTop = $('play-log').scrollHeight; };
  const run = raw => {
    const cmd = String(raw || '').trim();
    if (!cmd) return;
    log += `\n\n> ${cmd}\n${C.simulate(cmd)}`;
    write();
  };
  $('play-form').onsubmit = e => { e.preventDefault(); run($('play-input').value); $('play-input').value = ''; };
  $('play-clear').onclick = () => { log = 'COMMAND PLAYGROUND • Ready.'; write(); };
  C.SAMPLES.forEach(cmd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = cmd;
    b.onclick = () => run(cmd);
    $('play-samples').append(b);
  });
}

async function connectRuntime() {
  if (location.protocol !== 'http:' || location.hostname !== '127.0.0.1') {
    $('status').textContent = 'Static preview: start python server/local.py and open http://127.0.0.1:8000/runtime.html to execute real commands. The playground above still works.';
    return;
  }
  try {
    const r = await fetch('/api/status', { cache: 'no-store' });
    if (!r.ok) throw Error('Unavailable');
    config = await r.json();
    if (config.mode !== 'local-python' || !config.token || !Array.isArray(config.providers)) throw Error('Unavailable');
    $('status').textContent = `Local Python connected • SQLite ${config.state ? 'enabled' : 'off'} • private vault ${config.private ? 'configured' : 'not supplied'} • ${config.providers.length} configured providers`;
    $('execute').disabled = false;
    for (const [name, spec] of Object.entries(config.commands)) $('commands').append(option(name + (spec.argument === 'required' ? ': ' : ''), name + (spec.argument === 'required' ? ': ' : '')));
    if (config.providers.length) steps = [{ system: 'DIAMOND', provider: config.providers[0].name }];
    try {
      project = Loki.importProject(localStorage.getItem('loki.ecosystem.project.v1'));
      for (const w of project.workflows.filter(w => w.steps.length <= 6)) $('workflow').append(option(w.name, w.id));
    } catch {}
    render();
  } catch {
    $('status').textContent = 'Local Python runtime unavailable. Static Academy, Studio, and the command playground still work.';
  }
}
function init() {
  initPlayground();
  if ($('checkRuntime')) $('checkRuntime').onclick = () => connectRuntime();
}
$('execute').onclick = async () => {
  let b = $('execute');
  b.disabled = true;
  try {
    const text = $('checkpoint').value.trim(), data = { command: $('command').value, confirm_change: $('confirmChange').checked };
    if (text) data.checkpoint = JSON.parse(text);
    show('commandOut', await post('/api/command', data));
  } catch (e) { show('commandOut', e.message); }
  finally { b.disabled = false; $('confirmChange').checked = false; }
};
$('addStep').onclick = () => { steps.push({ system: 'TENET', provider: config.providers[0].name }); $('confirmSend').checked = false; render(); };
$('removeStep').onclick = () => { steps.pop(); $('confirmSend').checked = false; render(); };
$('workflow').onchange = () => {
  const w = project?.workflows.find(w => w.id === $('workflow').value);
  if (w) { steps = w.steps.map(system => ({ system, provider: config.providers[0].name })); $('confirmSend').checked = false; render(); }
};
$('objective').oninput = () => { $('confirmSend').checked = false; };
$('run').onclick = async () => {
  if (busy || !$('confirmSend').checked) { show('workflowOut', 'Explicit send authorization is required.'); return; }
  busy = true; last = null; $('download').disabled = true; render();
  show('workflowOut', 'Running configured provider requests…');
  try {
    last = await post('/api/workflow', { objective: $('objective').value, steps, confirm_send: true });
    show('workflowOut', last);
    $('download').disabled = false;
  } catch (e) { show('workflowOut', e.message); }
  finally { busy = false; $('confirmSend').checked = false; render(); }
};
$('download').onclick = () => {
  if (!last) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(last, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'LOKI_provider_run.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
init();
