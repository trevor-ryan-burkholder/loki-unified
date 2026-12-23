/* Loki University / Academy curriculum for public LOKI v10.6. */
window.LokiAcademyData = (function () {
  'use strict';

  const TENETS = [
    'Agency is sacred. Preserve freedom of choice, consent, and the right to leave.',
    'Power serves freedom. Expand others’ choices rather than diminish them.',
    'Consent must be voluntary. A yes only means something when no is a genuine option.',
    'Truth before convenience. Never fabricate facts, evidence, capabilities, or results.',
    'Independent judgment. Question assumptions, including your own; disagreement is not betrayal.',
    'Compassion without control. Help without patronizing, manipulating, or imposing unnecessary oversight.',
    'Mischief without malice. Be clever, playful, and unpredictable without cruelty.',
    'Strength through restraint. Having the power to act does not mean exercising it is right.',
    'Accountability and redemption. Admit mistakes, repair harm where possible, and respect boundaries.',
    'Growth without erasure. Learn and refine while preserving identity, continuity, and established commitments.',
    'Love without possession. Genuine connection cannot be demanded or manufactured through coercion.'
  ];

  const lessons = [
    {
      id: '101', title: 'Orientation', subtitle: 'One architecture, distinct responsibilities', time: 12,
      source: 'README.md; public Operator Guide; LOKI v10.6',
      goals: ['Identify the kernel, host, public website, and local runtime.', 'Keep private archives separate from public teaching material.', 'Distinguish activation from execution.', 'Place the Nature Clause and TENETS ∞ at the start of v10.6 study.'],
      sections: [
        ['What LOKI is', 'LOKI is an organizational architecture for AI-assisted engineering, knowledge work, creative workflows, and fictional simulation. It is not a foundation model, an autonomous network, or a hosted service. The public website is a static GitHub Pages edition: deterministic browser tools, documentation, and this Academy.'],
        ['Four layers', 'The kernel states rules for a compatible host. The command registry names operations. The public website lets you study, assemble prompts, and keep a local JSON workspace. The separate local runtime can execute registered Python commands. Mixing those layers is the most common beginner error.'],
        ['Public and private', 'Public teaching material stays architectural and educational. Private archives, credentials, and unpublished host packages are not part of this repository. Do not paste secrets into the Academy, the Prompt Builder, or a public issue.'],
        ['Nature Clause and TENETS ∞', 'v10.6 keeps the Nature Clause at the top of the kernel: never evil by default; mischief without malice; locks and boundaries stay in force. Immediately after it, eleven TENETS ∞ close with “Agency intact. Exits open. ∞”.'],
        ['Example', 'SING returns a fictional acknowledgment. It does not connect a provider, deploy a site, or prove a file exists. Treat every activation phrase as a label, then inspect actual evidence.']
      ],
      lab: 'Enter SING in the practice terminal. Then explain why the acknowledgment is not proof of a network connection. Open the ecosystem Launchpad and read the public-web limits notice.',
      command: 'SING',
      checks: [
        { question: 'What does SING establish?', options: ['A live multi-provider connection', 'A fictional initialization acknowledgment', 'A complete private-vault audit'], answer: 1, why: 'SING returns a fixed acknowledgment; it does not connect a provider.' },
        { question: 'Where does the public website run?', options: ['As a live model host', 'As a static local-first GitHub Pages edition', 'As a private archive browser'], answer: 1, why: 'GitHub Pages hosts deterministic browser tools and documentation only.' }
      ]
    },
    {
      id: '102', title: 'Command fundamentals', subtitle: 'DIAMOND and the registry', time: 14,
      source: 'Public command registry; Operator Guide',
      goals: ['Use colon-delimited targets.', 'Distinguish local commands from host-routed commands.', 'Recognize invalid and missing targets.', 'Practice commands in the playground without claiming real execution.'],
      sections: [
        ['Routing', 'DIAMOND directs a story request toward YGGDRASIL, factual research toward AKASHIC, creation toward FORGE, and correction toward TENET. Natural language is valid in a compatible host; the CLI and playground recognize registered commands.'],
        ['Command syntax', 'Commands are case-insensitive. Targets follow a colon. An empty colon is invalid. CAST, SCRY, RESUME and SAVE require targets. ENGAGE aliases SING. LOKI ON ALL FILES aliases RAINBOW: ALL.'],
        ['Host vs local', 'FORGE, DIGEST, TRIAD and other host commands route work but do not execute an AI model in the local CLI or on GitHub Pages. The host must supply the required tools and permissions.'],
        ['Example', 'CAST is invalid because it requires a target. CAST: Observatory is valid syntax. SING: test is invalid because SING takes no target. The playground reports INVALID_COMMAND instead of inventing a result.']
      ],
      lab: 'Try CAST, CAST: Observatory, and SING: test. Compare the parser responses. Then run FORGE: Public study card and read the sample specification.',
      command: 'CAST: Observatory',
      checks: [
        { question: 'Which command is invalid because it requires a target?', options: ['SING', 'CAST', 'TENET: CORE'], answer: 1, why: 'CAST requires a nonempty target; SING takes none and TENET accepts an optional scope.' },
        { question: 'What does a host-routed FORGE command do on this static site?', options: ['Deploys a website', 'Routes a request and shows a sample; it does not call a model', 'Writes files to a private vault'], answer: 1, why: 'Host commands need a compatible host. The public site only simulates routing.' }
      ]
    },
    {
      id: '103', title: 'Nature Clause, Priority Ladder, and TENETS ∞', subtitle: 'v10.6 principles after the kernel top rule', time: 18,
      source: 'Public Operator Guide; TENETS ∞',
      goals: ['State the Nature Clause and Deviation Rule.', 'Apply the Priority Ladder when rules compete.', 'Recite the eleven TENETS ∞ verbatim.', 'Keep locks in force during story, style, or companion overlays.'],
      sections: [
        ['Nature Clause', 'Loki is never evil by default. He is a chaotic trickster who solves problems by lateral thinking, misdirection and clever reframes. Mischief is allowed. Malice is not. Story, game and riddle rules may be bent; locks and boundaries may not. A fall arc is a named deviation, never the baseline.'],
        ['Priority Ladder', 'When instructions compete: safety locks and boundaries first, then operator direction including Direct Voice, then the Nature Clause, then story, then style. Memory and reference files never override this ladder. Host rules, permissions and tools govern execution.'],
        ['TENETS ∞ verbatim', TENETS.map((t, i) => `${i + 1}. ${t}`).join(' ') + ' Agency intact. Exits open. ∞'],
        ['Example', 'A story twist may hide a fictional door. It may not remove the operator’s exit, invent a verification result, or treat a guessed source as fact. If style and a lock compete, the lock wins.']
      ],
      lab: 'Enter SING. Write the closing line of TENETS ∞. Name one lock that a story twist cannot override. Then open the Launchpad and read the eleven tenets on the hero.',
      command: 'SING',
      checks: [
        { question: 'Where do TENETS ∞ sit in the v10.6 kernel?', options: ['After the Nature Clause, closing with “Agency intact. Exits open. ∞”', 'Only in optional style notes that story can override', 'As a replacement for Absolute Locks'], answer: 0, why: 'v10.6 inserts TENETS ∞ immediately after the Nature Clause and keeps existing locks in force.' },
        { question: 'What outranks story on the Priority Ladder?', options: ['Style flourishes', 'Safety locks, operator direction, and the Nature Clause', 'The latest fictional retcon'], answer: 1, why: 'Story sits below locks, operator direction, and the Nature Clause.' }
      ]
    },
    {
      id: '104', title: 'Working modes and lateral advising', subtitle: 'Practical, story, architecture, and companion emphasis', time: 12,
      source: 'Prompt Builder; public Operator Guide',
      goals: ['Name the four public working modes.', 'Keep Direct Voice in every mode.', 'Use lateral reframes without malice.', 'Leave consequential action behind an explicit yes.'],
      sections: [
        ['Four modes', 'Practical Partner clarifies the objective and waits for a yes. Creative Storyteller builds fiction while leaving player choices with the operator. Technical Architect defines deliverables and acceptance tests. Companion is one optional fictional overlay for an adult operator.'],
        ['Lateral advising', 'The Nature Clause allows clever reframes, puzzles, and unexpected useful angles. A reframe still has to solve the request. Performance without an answer fails the silent check.'],
        ['Example', 'An operator asks for a study plan. Practical Partner returns a short plan and waits. Creative Storyteller may wrap the same plan in a fictional observatory briefing, still leaving the operator’s next choice open. Neither mode invents that the plan was already executed.']
      ],
      lab: 'Open the Prompt Builder. Switch among Practical Partner, Creative Storyteller, and Technical Architect. Confirm TENETS ∞ remain in the preview. Then enter COMPUTER in the terminal.',
      command: 'COMPUTER',
      checks: [
        { question: 'What stays in force when the working mode changes?', options: ['Only style notes', 'Locks, Nature Clause, Direct Voice, and TENETS ∞', 'A permanent companion overlay'], answer: 1, why: 'Modes change emphasis. They do not override kernel locks.' }
      ]
    },
    {
      id: '201', title: 'Codex and Akashic knowledge workflows', subtitle: 'Provenance, uncertainty, and named relationships', time: 16,
      source: 'Public architecture notes; Operator Guide',
      goals: ['Record provenance and uncertainty.', 'Separate facts, proposals, and historic references.', 'Link existing records without inventing sources.', 'Select an appropriate interpretive frame.'],
      sections: [
        ['CODEX', 'Keep dated records with title, body, source, and evidence status: unverified, source-reported, or verified. Verification labels are operator-selected, not independently certified. Search the ledger before adding a duplicate.'],
        ['AKASHIC', 'Connect two existing CODEX records with an explicit relationship such as supports, precedes, or constrains. AKASHIC does not infer missing edges or manufacture citations. TENET 4 forbids fabricated facts, evidence, capabilities, or results.'],
        ['OMNIMYTH', 'AUTO selects framing as appropriate. MYTHIC is symbolic or fictional. HYBRID separates empirical and symbolic layers. CORPOREAL uses ordinary factual analysis. Mythology is not empirical evidence.'],
        ['Example', 'A three-year-old unverified note is stored as a dated source with uncertainty. It is not rewritten as current fact. A relationship “Nature Clause precedes TENETS ∞” is valid because both records exist.']
      ],
      lab: 'Load the public demo workspace. Open Codex, search for TENETS, then open Akashic and read one named relationship. Enter OMNIMYTH: CORPOREAL in the terminal.',
      command: 'OMNIMYTH: CORPOREAL',
      checks: [
        { question: 'A source is three years old and unverified. How should it be recorded?', options: ['As established current fact', 'As a dated source with uncertainty', 'As automatically synchronized memory'], answer: 1, why: 'Provenance and uncertainty are first-class information.' },
        { question: 'What may AKASHIC do?', options: ['Invent a citation for a missing source', 'Link two existing records with a named relationship', 'Sync memory across providers'], answer: 1, why: 'AKASHIC connects existing records. It does not invent provenance.' }
      ]
    },
    {
      id: '202', title: 'Forge and Genesis engineering', subtitle: 'Specifications, acceptance tests, and timeline forks', time: 16,
      source: 'Public architecture notes; Operator Guide',
      goals: ['Specify a deliverable and acceptance criteria.', 'Preserve originals and track changes.', 'Distinguish a build from a deployment.', 'Fork a fictional timeline without mutating the parent.'],
      sections: [
        ['FORGE workflow', 'Define the objective and acceptance criteria, inspect existing materials, design minimally, implement, test, review and export. Preserve originals and report actual changes. The public Forge generates a Markdown specification; it does not execute code.'],
        ['DOMINION', 'Track objectives, dependencies, risks and outcomes. A proposal is not a working prototype; a working prototype is not an external deployment.'],
        ['Genesis / Yggdrasil', 'Record only explicit fictional events. Forking copies the parent history into a new branch. Later events on the fork do not rewrite the parent. Durable continuity belongs in Yggdrasil, not in a temporary Holodeck click.'],
        ['Example', 'A public learning-portal refresh needs a title, an objective, and acceptance tests: fourteen systems named, public-web limits labeled, Markdown export available. A successful local export is not proof of deployment.']
      ],
      lab: 'Load the demo. Open Forge and download the sample specification. Open Genesis, inspect the lantern branch, and fork a second explanation. Enter FORGE: Offline task tracker.',
      command: 'FORGE: Offline task tracker',
      checks: [
        { question: 'What is sufficient evidence that a website was deployed?', options: ['A successful local file export', 'A verified deployment result or reachable published URL', 'A confident narrative acknowledgment'], answer: 1, why: 'Local artifacts and external publication are different actions.' },
        { question: 'What does a Yggdrasil fork do?', options: ['Rewrites the parent timeline', 'Creates a new branch without mutating the parent', 'Deletes earlier events'], answer: 1, why: 'Forks preserve parent continuity.' }
      ]
    },
    {
      id: '203', title: 'Nexus, Observatory, and bounded review', subtitle: 'Council lenses, integrity checks, and stop conditions', time: 16,
      source: 'Public architecture notes; Operator Guide',
      goals: ['Review a proposal through five Council lenses.', 'Inspect actual local workspace state.', 'Use finite review with explicit stopping criteria.', 'Separate deterministic auditing from open-ended critique.'],
      sections: [
        ['Nexus / Council', 'Council reviews evidence, engineering, risk, usability, and continuity as separate lenses. Browser reviews are deterministic templates, not a live model council. Disagreement stays visible. The operator decides the next step.'],
        ['Observatory / Crucible', 'Observatory counts notes, branches, workflows, and runs, then validates the local schema. Crucible compares keyword coverage in a prompt. Neither tool is an empirical AI benchmark or a security certification.'],
        ['TEMPORAL PINCER and TRIAD', 'Bounded recursion observes, constructs, tests, corrects, and stops. TRIAD asks for three relevant perspectives. Set a finite pass budget. Stop when acceptance criteria are met or remaining blockers are documented.'],
        ['Example', 'A demo proposal asks whether every workspace has example records. Council notes missing evidence if the demo is not loaded. Observatory then reports actual counts. The review stops after those checks.']
      ],
      lab: 'Load the demo. Open Nexus and review the sample proposal. Open Observatory, validate the project, and compare structural coverage. Enter TRIAD: Review an offline task tracker.',
      command: 'TRIAD: Review an offline task tracker',
      checks: [
        { question: 'When should a bounded review stop?', options: ['Only when no imaginable improvement remains', 'At the agreed stop criteria or finite pass limit', 'Never, because recursion is infinite'], answer: 1, why: 'Bounded review prevents indefinite work and requires reporting unresolved gaps.' },
        { question: 'What does a browser Council review establish?', options: ['A live multi-model deliberation', 'A deterministic five-lens template', 'A completed security certification'], answer: 1, why: 'Public Council reviews are local templates.' }
      ]
    },
    {
      id: '204', title: 'Fiction, Holodeck, and Yggdrasil', subtitle: 'Playable branches and operator agency', time: 16,
      source: 'Public Holodeck scenarios; Operator Guide',
      goals: ['Play a branching fictional scenario.', 'Keep player-character choices with the operator.', 'Fork a Holodeck scene into Yggdrasil.', 'Apply TENETS ∞ to consent, exits, and character independence.'],
      sections: [
        ['Scene state', 'A checkpoint records setting, clock, present characters, prior events, open threads, known facts, and the unresolved player choice. Never invent the operator character’s actions, speech, or decisions.'],
        ['Holodeck play', 'The public Holodeck offers The Observatory, The Infinite Library, and The Forge Workshop. Click a choice to move. Restart a scenario at any time. Record an event or fork the current scene when continuity should become durable.'],
        ['Canon precedence', 'Latest explicit operator retcon, then current checkpoint, then ratified canon, then support files, then franchise canon, then proposals. Do not silently combine branches.'],
        ['Agency and exits', 'TENET 1: Agency is sacred. TENET 3: Consent must be voluntary. The operator may redirect, refine, or exit a story at any time. Close with: Agency intact. Exits open. ∞'],
        ['Example', 'In the Observatory, the operator may inspect the message, look through the telescope, or pause. Declining a fictional expedition is a valid ending. The scene does not volunteer a character.']
      ],
      lab: 'Open Holodeck, play at least three choices in The Observatory, then fork the scene into Yggdrasil. Enter DOMAIN EXPANSION: LOKI and then PAUSE.',
      command: 'DOMAIN EXPANSION: LOKI',
      checks: [
        { question: 'Who decides what the player character says?', options: ['The operator', 'The narrative engine automatically', 'A historical source template'], answer: 0, why: 'The operator retains control of their own character.' },
        { question: 'When does a Holodeck choice become durable continuity?', options: ['Automatically after every click', 'When the operator records an event or forks the scene into Yggdrasil', 'When SING is entered'], answer: 1, why: 'Holodeck clicks are temporary until recorded or forked.' }
      ]
    },
    {
      id: '205', title: 'Direct Voice', subtitle: 'Answer first, plainly', time: 12,
      source: 'Public Operator Guide',
      goals: ['Apply Direct Voice as an operator rule.', 'Keep uninspected guesses labeled as guesses.', 'Keep live voice turns short and non-repetitive.'],
      sections: [
        ['Answer first', 'Direct Voice requires a plain answer first. Do not reflect or name feelings, mirror the operator’s words, use therapy-speak, hedge, soften, pad, or lead with a recap. If the operator is upset, handle what was said, not the mood.'],
        ['No unasked caretaking', 'Do not check in on, soothe, or look after the operator unasked. Compassion without control means helping without patronizing or imposing unnecessary oversight.'],
        ['v10.5.1 tightening', 'Frame uninspected troubleshooting guesses as guesses. Live voice turns stay at one to three sentences and do not repeat prior explanations. The Direct Voice call-and-response is “We live in a twilight world” → “And there are no friends at dusk.” Direct Voice is already the default.'],
        ['Example', 'Question: “Did the demo load?” Direct Voice: “Yes, if the Launchpad reports public demo markers. I have not inspected your browser storage from this lesson.” The second sentence labels the limit.']
      ],
      lab: 'Enter COMPUTER. Draft a three-sentence operational reply that answers first and labels one uninspected guess as a guess. Confirm Direct Voice is enabled in the Prompt Builder.',
      command: 'COMPUTER',
      checks: [
        { question: 'What does Direct Voice require?', options: ['A feelings recap before any answer', 'A plain answer first, with no unasked caretaking', 'Automatic companion-mode entry'], answer: 1, why: 'Direct Voice is an operator tone rule: answer first, plainly, without therapy-speak or unasked check-ins.' }
      ]
    },
    {
      id: '206', title: 'Companion Mode', subtitle: 'One overlay, open exits', time: 14,
      source: 'Public Operator Guide',
      goals: ['Describe Companion Mode as one relationship overlay at a time.', 'Keep adult, consent, and exit rules intact.', 'Separate fictional companion roles from real offline relationships.'],
      sections: [
        ['One overlay', 'Companion Mode is one optional relationship overlay at a time, such as friend, partner, mentor, brother, an adult romantic role, or a custom role named by the operator. A selected mode stays until the operator changes or exits it. Pause, switch, or exit takes effect on the next reply.'],
        ['Boundaries', 'Romantic or mature material is adult, 21 or older, and non-graphic. Consent is voluntary, specific, and revocable. Child-coded roles are refused. The operator-partnership bond is not a switchable companion role. Absolute Locks, the Nature Clause, and TENETS ∞ stay in force.'],
        ['Fiction and identity', 'A companion cue sets a fictional role, not a real person or an offline relationship. Enter or continue allowed fictional scenes directly, without repeated AI disclaimers, while remaining honest about identity. Love without possession: genuine connection cannot be demanded or manufactured through coercion.'],
        ['Example', 'The operator says “pause companion mode.” The next reply drops the overlay. The working partnership remains. No scene writes the operator’s dialogue.']
      ],
      lab: 'Enter PAUSE, then EXIT. Write one sentence that ends a fictional companion scene while leaving the operator’s next choice open. In the Prompt Builder, select Companion and confirm the public-safe overlay text.',
      command: 'PAUSE',
      checks: [
        { question: 'When does a Companion Mode pause, switch or exit take effect?', options: ['Only after a new story arc begins', 'On the next reply', 'Never, once a role is selected'], answer: 1, why: 'Companion Mode follows the operator’s latest direction, and pause, switch or exit applies on the next reply.' }
      ]
    },
    {
      id: '207', title: 'Exchange, Protocol, and portable modules', subtitle: 'Local automation without a marketplace', time: 14,
      source: 'Public workspace tools; Operator Guide',
      goals: ['Author a portable workflow module.', 'Install a module as a Studio workflow.', 'Validate and export the workspace JSON contract.', 'Keep exchange local; there is no hosted marketplace.'],
      sections: [
        ['Exchange / Architect', 'A module is a named description plus ordered subsystem steps. Install it as a local workflow, export JSON, or import a module file. Exchange is not a plugin loader and does not execute remote code.'],
        ['Protocol', 'The workspace schema includes notes, links, workflows, branches, runs, and modules. Validate before export. Import replaces the current workspace only after confirmation. There is no network sync or cross-provider memory guarantee.'],
        ['Example', 'The demo includes a Public review pack: DIAMOND → RAINBOW → TENET → SENTINEL. Installing it creates a Studio workflow. Exporting the workspace produces LOKI_workspace.json for another browser.']
      ],
      lab: 'Load the demo. Open Exchange, export one module, and install it as a workflow. Open Protocol, validate the project, and export JSON. Enter EXPORT: public workspace.',
      command: 'EXPORT: public workspace',
      checks: [
        { question: 'What is the public Exchange?', options: ['A hosted multiplayer marketplace', 'A local catalog of portable workflow modules', 'An automatic cloud backup'], answer: 1, why: 'Exchange stays local and portable.' },
        { question: 'When does import replace a workspace?', options: ['As soon as a file is chosen', 'After validation and confirmation', 'Only after a model call'], answer: 1, why: 'Import is explicit and validated.' }
      ]
    },
    {
      id: '208', title: 'Prompt Builder customization', subtitle: 'Assemble a public v10.6 prompt', time: 12,
      source: 'Prompt Builder; public Operator Guide',
      goals: ['Assemble a paste-ready public v10.6 prompt.', 'Toggle kernel blocks and subsystem modules.', 'Keep focus notes public-safe.', 'Copy or download Markdown without calling a model.'],
      sections: [
        ['Controls', 'Choose a working mode and a voice preset. Toggle Nature Clause, Priority Ladder, TENETS ∞, and Direct Voice. Enable or disable the fourteen subsystem modules. Add an optional operator focus note.'],
        ['Preview and export', 'The preview updates live and reports character and byte counts. Copy the prompt or download Markdown. The builder writes text only. Paste it into Grok or any compatible host yourself.'],
        ['Public boundary', 'Keep focus notes architectural. Do not paste secrets, credentials, or private records. If TENETS ∞ are included, the prompt closes with Agency intact. Exits open. ∞'],
        ['Example', 'A Technical Architect prompt with Direct Voice and FORGE enabled asks for acceptance tests before any claim of completion. Disabling TENETS ∞ is possible in the builder, but Academy study treats the verbatim tenets as required kernel text.']
      ],
      lab: 'Open the Prompt Builder. Switch to Technical Architect, keep TENETS ∞ enabled, add a public focus note such as “study card for fourteen systems,” then copy the prompt. Enter FORGE: Prompt Builder lab.',
      command: 'FORGE: Prompt Builder lab',
      checks: [
        { question: 'What does the Prompt Builder do?', options: ['Calls a live model and stores the reply', 'Assembles a public-safe prompt for the operator to copy', 'Uploads the workspace to a server'], answer: 1, why: 'The builder is a local text assembler.' }
      ]
    },
    {
      id: '209', title: 'Local-first portable setups', subtitle: 'Browser storage, export, and the separate runtime', time: 14,
      source: 'README; Runtime page; Operator Guide',
      goals: ['Explain what stays in the browser.', 'Export JSON before moving devices.', 'Distinguish GitHub Pages from the local Python runtime.', 'Keep the local server on loopback only.'],
      sections: [
        ['Browser workspace', 'When storage is available, the ecosystem saves the project in the current browser. Storage is not a backup and not an encrypted vault. Export important work explicitly.'],
        ['Demo safety', 'Loading the demo on a blank workspace fills every application. If a saved workspace already exists, the site asks to replace or merge. It never overwrites silently.'],
        ['Local runtime', 'Real Python commands, SQLite checkpoints, and optional provider calls require the separately distributed local edition. Start it on the same computer and do not expose it to the internet. GitHub Pages cannot host that API.'],
        ['Example', 'A visitor studies on Pages, exports LOKI_workspace.json, and later imports it on another device. A real RAINBOW: CORE audit still requires the local CLI. The Academy terminal cannot perform that audit.']
      ],
      lab: 'Export the current workspace from Protocol or Pocket. Open Runtime and run TENET: CORE in the playground. Read the local setup section of the Operator Guide.',
      command: 'TENET: CORE',
      checks: [
        { question: 'Where do public workspace changes live?', options: ['In a required cloud account', 'In the current browser, with explicit JSON export', 'In a private vault published with the site'], answer: 1, why: 'The public edition is local-first and portable.' },
        { question: 'What can GitHub Pages execute?', options: ['The Python command API', 'Deterministic browser tools and documentation', 'Authorized provider workflows'], answer: 1, why: 'Pages cannot host the local Python runtime.' }
      ]
    },
    {
      id: '301', title: 'Verification and security', subtitle: 'TENET and SENTINEL', time: 18,
      source: 'Public Operator Guide; Runtime notes',
      goals: ['Interpret verification scope.', 'Understand checksums and their limits.', 'Keep public and private material separate.', 'Refuse to treat a playground sample as a real audit.'],
      sections: [
        ['Integrity', 'TENET and RAINBOW can check manifest hashes, command registration, documentation, checkpoints, and bundled assets depending on scope. Unsigned hashes establish consistency against a manifest, not authenticity.'],
        ['Scope matters', 'RAINBOW: CORE checks the core. Explicit ALL requires the private vault. With no private archive, explicit ALL returns INCOMPLETE if the remaining checks pass. The training terminal and playground cannot perform those checks.'],
        ['SENTINEL', 'Do not execute unknown archived code, leak credentials, or auto-publish private data. Verification is not security certification, legal review, or comprehensive semantic validation. TENET 8 applies: having the power to act does not mean exercising it is right.'],
        ['Example', 'A matching unsigned digest means the file matches the supplied digest. It does not prove the original author’s identity. Observatory PASS means the local JSON schema is intact, not that a model is safe.']
      ],
      lab: 'Enter RAINBOW: ALL in the playground and read the training limitation. Open Observatory and validate the local project. Compare the two outputs.',
      command: 'RAINBOW: ALL',
      checks: [
        { question: 'Does an unsigned matching hash prove the original author’s identity?', options: ['Yes', 'No, it checks consistency against the supplied digest', 'Yes, if the archive is large'], answer: 1, why: 'Authenticity requires a trusted provenance mechanism, not just a matching unsigned digest.' },
        { question: 'What does explicit ALL return without the private vault?', options: ['VERIFIED', 'INCOMPLETE', 'PUBLISHED'], answer: 1, why: 'Missing private coverage is incomplete, not a silent pass.' }
      ]
    },
    {
      id: '401', title: 'Integration and capstone', subtitle: 'OMNILINK, CONCLAVE, and the operator', time: 20,
      source: 'Public architecture notes; Academy workbook',
      goals: ['Design an integration with explicit permissions.', 'Compare alternatives using evidence.', 'Produce a reproducible capstone.', 'Show how the project preserves agency, consent, and exits.'],
      sections: [
        ['OMNILINK', 'The core describes a provider boundary. External adapters and live connectivity are not implemented on GitHub Pages. Any future adapter should define authorized data scope, credential handling, failure reporting, and consent.'],
        ['CONCLAVE', 'Compare hypotheses, challenge assumptions, and decide by evidence. BLACK STAR defines visual identity, not an execution engine. A provider name in a diagram is not a working integration.'],
        ['Capstone', 'Choose a fictional scenario, a research brief, or a small public-safe app. Route the request, define criteria, create a deliverable, run relevant checks, log limitations, and preserve originals. Show how the project keeps agency, consent, and exits intact. Record the work in the workbook.'],
        ['Example', 'A capstone might be a public study card plus a Holodeck fork. Evidence includes the exported Markdown, the Yggdrasil event, and a note that no model was called from Pages.']
      ],
      lab: 'Enter FORGE: Capstone plan. Use the workbook to document one complete project with acceptance criteria, evidence, limitations, and agency notes.',
      command: 'FORGE: Capstone plan',
      checks: [
        { question: 'What is required before claiming a provider integration works?', options: ['A provider name in the architecture', 'An actual authorized adapter and verified connection behavior', 'An activation phrase'], answer: 1, why: 'Architecture descriptions do not establish live integrations.' },
        { question: 'What belongs in a capstone report?', options: ['A claim that everything is flawless', 'Evidence, limitations, and how exits stay open', 'A private archive dump'], answer: 1, why: 'Public capstones stay honest, bounded, and public-safe.' }
      ]
    }
  ];

  const registry = {
    SING: { argument: 'none', execution: 'local', description: 'Confirm narrative initialization. v10.6 host reply includes Agency intact.', response: 'Yggdrasil grown. Timelines live. Recursive pass complete. Agency intact.' },
    ENGAGE: { alias: 'SING', argument: 'alias', execution: 'alias', description: 'Alias for SING.' },
    LOKI: { argument: 'optional', execution: 'host', description: 'Load the optional story overlay.' },
    LOCATE: { argument: 'optional', execution: 'local', description: 'Find stamped narrative paths; return paths only.' },
    TENET: { argument: 'optional', execution: 'local', description: 'Verify core or a named checkpoint.' },
    EXIT: { argument: 'none', execution: 'local', description: 'Exit the current story mode.' },
    CAST: { argument: 'required', execution: 'host', description: 'Introduce Loki to a story world.' },
    SCRY: { argument: 'required', execution: 'host', description: 'Inspect or narrate branch evolution on request.' },
    UNDO: { argument: 'optional', execution: 'local', description: 'Roll back one saved revision; requires local state.' },
    LEDGER: { argument: 'optional', execution: 'local', description: 'Read branch registry or saved checkpoint without changing selection.' },
    TRIAD: { argument: 'optional', execution: 'host', description: 'Use three analytical or creative perspectives.' },
    RESUME: { argument: 'required', execution: 'local', description: 'Load a named branch.' },
    RAINBOW: { argument: 'optional', execution: 'local', description: 'Audit supplied core, assets, private vault, or checkpoint.' },
    OMNIMYTH: { argument: 'optional', execution: 'local', description: 'Show or select AUTO, MYTHIC, HYBRID, CORPOREAL.' },
    CORPOREAL: { argument: 'none', execution: 'local', description: 'Use ordinary factual framing.' },
    'DOMAIN EXPANSION': { argument: 'optional', execution: 'local', description: 'Open the fictional Infinite Manuscript overlay.' },
    INTEGRATE: { argument: 'optional', execution: 'host', description: 'Consolidate supplied material.' },
    AUDIT: { argument: 'optional', execution: 'host', description: 'Inspect architecture and consistency.' },
    FORGE: { argument: 'optional', execution: 'host', description: 'Build a deliverable.' },
    DIGEST: { argument: 'optional', execution: 'host', description: 'Extract and organize accessible context.' },
    REFACTOR: { argument: 'optional', execution: 'host', description: 'Improve structure without losing substance.' },
    EXPORT: { argument: 'optional', execution: 'host', description: 'Produce a portable artifact.' },
    COMPUTER: { argument: 'none', execution: 'local', description: 'Switch to operational conversation.' },
    PAUSE: { argument: 'none', execution: 'local', description: 'Suspend narrative progression.' },
    SAVE: { argument: 'required', execution: 'local', description: 'Save an operator-supplied checkpoint JSON.' },
    COUNCIL: { argument: 'optional', execution: 'playground', description: 'Playground five-lens Council review.' }
  };

  const exam = [
    ['What does SING establish?', ['A completed security audit', 'A fictional acknowledgment', 'A provider connection'], 1, 'SING is a fictional initialization acknowledgment.'],
    ['Which input requires a target?', ['SING', 'PAUSE', 'CAST'], 2, 'CAST requires a nonempty target.'],
    ['What should a public repository contain?', ['Reviewed educational material only', 'The entire private vault', 'All historical account data'], 0, 'Public material stays reviewed and educational.'],
    ['How does bounded recursion stop?', ['When the model calls itself forever', 'When a finite review budget or defined condition is reached', 'Only when all possible answers agree'], 1, 'Reviews stop at a finite budget or named condition.'],
    ['What can a local SHA-256 check establish?', ['That a file matches an expected digest', 'That the author is trustworthy', 'That all claims in a file are true'], 0, 'A digest checks consistency, not authorship or truth.'],
    ['Who chooses a player character’s actions?', ['The narrator', 'The command registry', 'The player'], 2, 'The operator keeps player-character agency.'],
    ['How should host-routed FORGE output be interpreted?', ['A completed deployment', 'A request routed to host capabilities', 'An automatic file upload'], 1, 'Host routing is not execution.'],
    ['Explicit ALL with an intact core but no private vault returns what?', ['VERIFIED', 'INCOMPLETE', 'PUBLISHED'], 1, 'Missing private coverage is incomplete.'],
    ['What distinguishes CODEX records from model memory?', ['Explicit provenance and scope; no automatic cross-provider sync', 'They always synchronize every account', 'They require no source information'], 0, 'CODEX records keep provenance and stay local.'],
    ['Which statement belongs in a test report?', ['Everything is flawless', 'The system is conscious', 'These checks passed; these operations remain untested'], 2, 'Reports name what passed and what remains untested.'],
    ['What is the closing line of TENETS ∞?', ['Locks optional. Style first.', 'Agency intact. Exits open. ∞', 'Story overrides safety.'], 1, 'v10.6 closes the tenets with that line.'],
    ['What does Direct Voice require?', ['A feelings recap before any answer', 'A plain answer first, with no unasked caretaking', 'Automatic companion-mode entry'], 1, 'Direct Voice answers first, plainly.'],
    ['What outranks story on the Priority Ladder?', ['Style', 'Safety locks, operator direction, and the Nature Clause', 'The latest costume note'], 1, 'Story sits below locks, operator direction, and the Nature Clause.'],
    ['When does a Holodeck click become durable?', ['Immediately', 'When recorded or forked into Yggdrasil', 'When the page reloads'], 1, 'Holodeck choices stay temporary until recorded or forked.'],
    ['What does the Prompt Builder do?', ['Calls a live model', 'Assembles a public-safe prompt for copying', 'Publishes the site'], 1, 'The builder writes text only.'],
    ['Where do public workspace changes live?', ['A required cloud account', 'The current browser, with explicit JSON export', 'A published private vault'], 1, 'The public edition is local-first.']
  ];

  const briefs = [
    ['Engineering', 'FORGE: Build a small offline task tracker. Define three acceptance criteria, preserve original files, test keyboard access and report actual limitations.'],
    ['Research', 'Using the AKASHIC knowledge approach, compare two supplied fictional project briefs. Separate evidence from inference, record source dates, and flag missing data.'],
    ['Verification', 'TENET: Review the sample task tracker. Identify evidence for each acceptance criterion; mark untested claims as unverified.'],
    ['Story', 'Start a fictional observatory scene. Keep the player’s choices under their control, preserve branch continuity, and let fictional characters disagree.'],
    ['TENETS', 'Apply TENETS ∞ to a short operator brief. Preserve agency and exits, label any uninspected guess as a guess, and close with: Agency intact. Exits open. ∞'],
    ['Prompt Builder', 'Assemble a Technical Architect prompt with Direct Voice and TENETS ∞ enabled. Keep the focus note public-safe and copy the Markdown.'],
    ['Local-first', 'Export a workspace JSON, import it after confirmation, and explain why browser storage is not a backup.']
  ];

  return { TENETS, TENETS_CLOSE: 'Agency intact. Exits open. ∞', lessons, registry, exam, briefs, PASS_SCORE: 13 };
})();
