/* Public LOKI v10.6 command registry and training simulator. No model calls. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LokiCommands = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const REGISTRY = {
    SING: { argument: 'none', execution: 'local', description: 'Narrative initialization acknowledgement. v10.6 host reply: Yggdrasil grown. Timelines live. Recursive pass complete. Agency intact.' },
    ENGAGE: { argument: 'alias', execution: 'alias', alias: 'SING', description: 'Alias for SING.' },
    LOKI: { argument: 'optional', execution: 'host', description: 'Optional story overlay.' },
    LOCATE: { argument: 'optional', execution: 'local', description: 'Find narrative paths.' },
    TENET: { argument: 'optional', execution: 'local', description: 'Verify core or a named checkpoint.' },
    EXIT: { argument: 'none', execution: 'local', description: 'Exit story mode.' },
    CAST: { argument: 'required', execution: 'host', description: 'Introduce Loki to a story world.' },
    SCRY: { argument: 'required', execution: 'host', description: 'Inspect or narrate branch evolution.' },
    UNDO: { argument: 'optional', execution: 'local', description: 'Roll back a saved revision; explicit state required.' },
    LEDGER: { argument: 'optional', execution: 'local', description: 'Read branch registry or checkpoint.' },
    TRIAD: { argument: 'optional', execution: 'host', description: 'Three analytical or creative perspectives.' },
    RESUME: { argument: 'required', execution: 'local', description: 'Load a named branch.' },
    RAINBOW: { argument: 'optional', execution: 'local', description: 'Audit core, assets, vault or checkpoint.' },
    OMNIMYTH: { argument: 'optional', execution: 'local', description: 'Select AUTO, MYTHIC, HYBRID, CORPOREAL.' },
    CORPOREAL: { argument: 'none', execution: 'local', description: 'Ordinary factual framing.' },
    'DOMAIN EXPANSION': { argument: 'optional', execution: 'local', description: 'Fictional Infinite Manuscript overlay.' },
    INTEGRATE: { argument: 'optional', execution: 'host', description: 'Consolidate supplied material.' },
    AUDIT: { argument: 'optional', execution: 'host', description: 'Inspect architecture and consistency.' },
    FORGE: { argument: 'optional', execution: 'host', description: 'Build a deliverable.' },
    DIGEST: { argument: 'optional', execution: 'host', description: 'Organize accessible context.' },
    REFACTOR: { argument: 'optional', execution: 'host', description: 'Improve structure without losing substance.' },
    EXPORT: { argument: 'optional', execution: 'host', description: 'Produce a portable artifact.' },
    COMPUTER: { argument: 'none', execution: 'local', description: 'Operational conversation mode.' },
    PAUSE: { argument: 'none', execution: 'local', description: 'Suspend narrative progression.' },
    SAVE: { argument: 'required', execution: 'local', description: 'Save supplied checkpoint JSON to an explicit database.' },
    COUNCIL: { argument: 'optional', execution: 'playground', description: 'Playground alias for a five-lens Council review. Canonical registry uses CONCLAVE / RAINBOW.' }
  };

  const SAMPLES = [
    'SING',
    'FORGE: Public study card',
    'COUNCIL: Load a public demo workspace',
    'TENET: CORE',
    'RAINBOW: CORE',
    'CAST: Observatory',
    'OMNIMYTH: HYBRID',
    'TRIAD: Review a local-first workspace',
    'DOMAIN EXPANSION: LOKI',
    'COMPUTER'
  ];

  function normalize(raw) {
    return String(raw ?? '').trim();
  }

  function route(raw) {
    let value = normalize(raw);
    const upper = value.toUpperCase().replace(/\s+/g, ' ');
    if (['LOKI ON ALL FILES', 'LOKI ALL', 'LOKI: ALL', 'LOKI: ALL FILES'].includes(upper)) value = 'RAINBOW: ALL';
    if (upper === 'DOMAIN EXPANSION LOKI') value = 'DOMAIN EXPANSION: LOKI';
    if (value === 'Loki{Loki++; Loki();}()[Loki]') return { kind: 'review', command: 'RAINBOW', target: '' };
    const idx = value.indexOf(':');
    const sep = idx >= 0;
    const name = (sep ? value.slice(0, idx) : value).trim().toUpperCase().replace(/\s+/g, ' ');
    const arg = sep ? value.slice(idx + 1).trim() : '';
    if (!Object.prototype.hasOwnProperty.call(REGISTRY, name)) return { kind: 'conversation', raw: value };
    const cmd = REGISTRY[name].alias || name;
    const spec = REGISTRY[cmd] || REGISTRY[name];
    let error = null;
    if (sep && !arg) error = 'Empty target delimiter';
    else if (spec.argument === 'required' && !arg) error = 'Target required';
    else if (spec.argument === 'none' && sep) error = 'Unexpected target';
    return error ? { kind: 'error', command: cmd, message: error } : { kind: 'route', command: cmd, target: arg, spec };
  }

  function council(target) {
    const topic = target || 'the current proposal';
    return [
      'COUNCIL • five deterministic lenses • no model called',
      'Topic: ' + topic,
      '',
      'Evidence: Name the source, date, and what remains unverified.',
      'Engineering: Specify inputs, outputs, dependencies, and rollback.',
      'Risk: Separate public teaching material from private archives and external execution.',
      'Usability: Define one operator journey and an observable success condition.',
      'Continuity: Keep assumptions distinct from established facts.',
      '',
      'Stop after this review. Agency intact. Exits open. ∞'
    ].join('\n');
  }

  function forgeSample(target) {
    const title = target || 'Public deliverable';
    return [
      'FORGE • routed host request • sample specification only',
      'Deliverable: ' + title,
      '',
      'Objective: Produce a public-safe artifact with named acceptance tests.',
      'Inputs: operator brief, public architecture notes, local workspace JSON.',
      'Outputs: Markdown specification and a portable export.',
      'Acceptance:',
      '- [ ] Objective is stated in one sentence.',
      '- [ ] Success is observable without a live model call.',
      '- [ ] Limitations and untested claims are labeled.',
      '',
      'The static site does not execute code or claim a deployment.'
    ].join('\n');
  }

  function simulate(raw) {
    const r = route(raw);
    if (r.kind === 'conversation') {
      return 'UNRECOGNIZED • The command playground requires a registered command. Natural language belongs to a compatible host.';
    }
    if (r.kind === 'error') return 'INVALID_COMMAND • ' + r.command + ' • ' + r.message;
    if (r.kind === 'review') return 'TRAINING • Bounded review requested; no audit executed.';
    const c = r.command;
    const t = r.target;
    const s = r.spec;
    if (c === 'SING') return 'FICTIONAL ACKNOWLEDGMENT • Yggdrasil grown. Timelines live. Recursive pass complete. Agency intact.';
    if (c === 'COUNCIL') return council(t);
    if (c === 'FORGE') return forgeSample(t);
    if (c === 'TENET' || c === 'RAINBOW') {
      if (t.toUpperCase() === 'ALL') {
        return 'TRAINING • Explicit ALL requires the separate private vault. An intact public core without it returns INCOMPLETE. No actual files were checked.';
      }
      return [
        'TRAINING • ' + c + ' scope: ' + (t || 'available coverage'),
        'Local sample: command registry present, public routes intact, no secrets requested.',
        'This playground does not hash files or certify security. Run the separate local CLI for a real audit.'
      ].join('\n');
    }
    if (c === 'CAST') {
      return [
        'ROUTED_ONLY • CAST / ' + t,
        'Sample scene: A public observatory opens. The operator keeps every player-character choice.',
        'No host tools invoked. Fiction is labeled as fiction.'
      ].join('\n');
    }
    if (c === 'SCRY') return 'ROUTED_ONLY • SCRY / ' + t + ' • Sample: parent branch remains unchanged; a fork may record a second explanation.';
    if (c === 'TRIAD') {
      return [
        'ROUTED_ONLY • TRIAD' + (t ? ' / ' + t : ''),
        '1. Evidence: what is actually in the workspace?',
        '2. Engineering: what is the smallest working slice?',
        '3. Continuity: what must stay unchanged?',
        'Stop after three perspectives.'
      ].join('\n');
    }
    if (c === 'OMNIMYTH') {
      const mode = (t || 'AUTO').toUpperCase();
      if (t && !['AUTO', 'MYTHIC', 'HYBRID', 'CORPOREAL'].includes(mode)) return 'INVALID_MODE • ' + t;
      return 'TRAINING • OMNIMYTH / ' + mode + ' • Framing selected. Mythic language is not empirical evidence.';
    }
    if (c === 'DOMAIN EXPANSION') {
      if (t && t.toUpperCase() !== 'LOKI') return 'INVALID_MODE • ' + t;
      return 'TRAINING • DOMAIN EXPANSION / LOKI • Fictional Infinite Manuscript overlay. EXIT or PAUSE remains available.';
    }
    if (c === 'SAVE' || c === 'UNDO') return 'TRAINING • Real ' + c + ' requires the local runtime and explicit state. No database modified.';
    if (c === 'COMPUTER') return 'TRAINING • COMPUTER • Operational mode. Answer first, plainly. No story overlay.';
    if (c === 'PAUSE') return 'TRAINING • PAUSE • Narrative progression suspended. The operator may resume, fork, or exit.';
    if (c === 'EXIT') return 'TRAINING • EXIT • Story mode closed. Agency intact. Exits open. ∞';
    if (c === 'LEDGER') return 'TRAINING • LEDGER • Sample registry: First world (root). No personal checkpoints are stored in this playground.';
    if (c === 'LOCATE') return 'TRAINING • LOCATE • Sample paths: observatory → lantern moon; library → reading desk. Paths only.';
    if (c === 'CORPOREAL') return 'TRAINING • CORPOREAL • Ordinary factual framing. No mythic overlay.';
    if (s.execution === 'host') return 'ROUTED_ONLY • ' + c + (t ? ' / ' + t : '') + ' • ' + s.description + ' No host tools invoked.';
    return 'TRAINING • ' + c + (t ? ' / ' + t : '') + ' • ' + s.description + ' No actual runtime or state change.';
  }

  return { REGISTRY, SAMPLES, route, simulate, council, forgeSample };
});
