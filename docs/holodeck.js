/* Playable public Holodeck / Yggdrasil scenarios. Fiction only; operator keeps every choice. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LokiHolodeck = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SCENARIOS = {
    observatory: {
      id: 'observatory',
      title: 'The Observatory',
      blurb: 'A public observatory, a lantern moon, and a fork that tests a second explanation.',
      start: 'deck',
      nodes: {
        deck: {
          title: 'The Observatory',
          body: 'An empty observatory overlooks an invented star system. A console displays a message from an unknown sender. The operator retains control of every next choice.',
          choices: [
            { label: 'Inspect the message', next: 'message' },
            { label: 'Look through the telescope', next: 'telescope' },
            { label: 'Pause the scene', next: 'pause' }
          ]
        },
        message: {
          title: 'The Message',
          body: 'The message contains coordinates to a fictional moon and asks for a volunteer expedition. No character is volunteered unless the operator chooses it.',
          choices: [
            { label: 'Record the coordinates', next: 'coords' },
            { label: 'Ask who sent the message', next: 'sender' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        telescope: {
          title: 'The Telescope',
          body: 'A pale moon crosses the lens. Its surface is marked by a geometric beacon. The beacon is a fictional signal, not a real-world location.',
          choices: [
            { label: 'Record the beacon', next: 'beacon' },
            { label: 'Compare the beacon with the message', next: 'compare' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        sender: {
          title: 'The Sender',
          body: 'The console offers two labeled interpretations: a lost survey drone, or a deliberate invitation. Neither is treated as fact until the operator records a choice.',
          choices: [
            { label: 'Treat it as a survey drone', next: 'drone' },
            { label: 'Treat it as an invitation', next: 'invite' },
            { label: 'Leave the sender unnamed', next: 'deck' }
          ]
        },
        coords: {
          title: 'Coordinates recorded',
          body: 'The coordinates sit on the reading desk. Continuity is durable only if the operator records the event in Yggdrasil.',
          choices: [
            { label: 'Follow the coordinates in fiction', next: 'moon' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        beacon: {
          title: 'Beacon recorded',
          body: 'The geometric beacon is logged as an observation. The operator may fork a second explanation without rewriting this one.',
          choices: [
            { label: 'Approach the moon', next: 'moon' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        compare: {
          title: 'Two signals',
          body: 'The message coordinates and the telescope beacon point to the same fictional moon. Agreement is an observation, not proof of intent.',
          choices: [
            { label: 'Approach the moon', next: 'moon' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        drone: {
          title: 'Survey drone',
          body: 'In this branch the sender is a survey drone. The parent observatory timeline stays intact if the operator forks before recording the event.',
          choices: [
            { label: 'Approach the moon', next: 'moon' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        invite: {
          title: 'Invitation',
          body: 'In this branch the sender is an invitation. Consent remains voluntary: the operator may decline the expedition.',
          choices: [
            { label: 'Accept the expedition', next: 'moon' },
            { label: 'Decline and return', next: 'deck' }
          ]
        },
        moon: {
          title: 'Lantern moon',
          body: 'The fictional moon is quiet. A lantern marks a fork point: one path studies the beacon, another leaves the moon untouched. The operator chooses.',
          choices: [
            { label: 'Study the beacon', next: 'study' },
            { label: 'Leave the moon untouched', next: 'leave' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        study: {
          title: 'Beacon study',
          body: 'The beacon is a teaching pattern, not a live system. The scene ends with an open choice: record the study, fork a quieter ending, or exit.',
          choices: [
            { label: 'Record the study and pause', next: 'pause' },
            { label: 'Return to the observatory', next: 'deck' }
          ]
        },
        leave: {
          title: 'Untouched moon',
          body: 'The moon remains unexplored. Restraint is a valid ending. Agency intact. Exits open.',
          choices: [
            { label: 'Return to the observatory', next: 'deck' },
            { label: 'Pause the scene', next: 'pause' }
          ]
        },
        pause: {
          title: 'Checkpoint',
          body: 'The scene is paused. The operator may resume, fork a new branch, or leave. No autonomous character continues the story.',
          choices: [
            { label: 'Return to the observatory', next: 'deck' }
          ]
        }
      }
    },
    library: {
      id: 'library',
      title: 'The Infinite Library',
      blurb: 'A reading desk, two source cards, and a riddle that never writes the operator’s answer.',
      start: 'desk',
      nodes: {
        desk: {
          title: 'Reading desk',
          body: 'Two cards rest on the desk: a verified architecture note and an unlabeled guess. The library does not invent provenance.',
          choices: [
            { label: 'Read the verified card', next: 'verified' },
            { label: 'Read the unlabeled card', next: 'guess' },
            { label: 'Ask the librarian for a riddle', next: 'riddle' }
          ]
        },
        verified: {
          title: 'Verified card',
          body: 'The card states: CODEX stores source-attributed records. Verification labels are operator-selected, not independently certified.',
          choices: [
            { label: 'Link it to the unlabeled card', next: 'link' },
            { label: 'Return to the desk', next: 'desk' }
          ]
        },
        guess: {
          title: 'Unlabeled card',
          body: 'The card is a guess. Direct Voice would label it as a guess. The operator may keep it, discard it, or ask for a source.',
          choices: [
            { label: 'Label it as a guess', next: 'labeled' },
            { label: 'Ask for a source', next: 'source' },
            { label: 'Return to the desk', next: 'desk' }
          ]
        },
        riddle: {
          title: 'The riddle',
          body: 'The librarian asks: “What stays intact when a story wants to close the door?” The operator answers, or leaves. The scene does not answer for them.',
          choices: [
            { label: 'Leave the riddle open', next: 'desk' },
            { label: 'Record that agency and exits stay intact', next: 'answer' }
          ]
        },
        link: {
          title: 'Named relationship',
          body: 'A relationship is useful only when both records exist. AKASHIC connects; it does not invent a missing source.',
          choices: [
            { label: 'Return to the desk', next: 'desk' }
          ]
        },
        labeled: {
          title: 'Guess labeled',
          body: 'The unlabeled card now reads: uninspected guess. Truth before convenience.',
          choices: [
            { label: 'Return to the desk', next: 'desk' }
          ]
        },
        source: {
          title: 'Source requested',
          body: 'No source is supplied. The honest result is incomplete, not a fabricated citation.',
          choices: [
            { label: 'Return to the desk', next: 'desk' }
          ]
        },
        answer: {
          title: 'Open door',
          body: 'Agency intact. Exits open. The operator may continue reading or leave the library.',
          choices: [
            { label: 'Return to the desk', next: 'desk' }
          ]
        }
      }
    },
    forge: {
      id: 'forge',
      title: 'The Forge Workshop',
      blurb: 'A specification table, acceptance tests, and a stop condition before any claim of completion.',
      start: 'table',
      nodes: {
        table: {
          title: 'Specification table',
          body: 'A blank specification waits. FORGE asks for a deliverable before any claim of completion. No code runs in this scene.',
          choices: [
            { label: 'Name the deliverable', next: 'named' },
            { label: 'Ask for acceptance tests first', next: 'tests' },
            { label: 'Leave the workshop', next: 'leave' }
          ]
        },
        named: {
          title: 'Deliverable named',
          body: 'The deliverable is a public study card for the fourteen systems. The next step is still a plan, not a finished artifact.',
          choices: [
            { label: 'Write acceptance tests', next: 'tests' },
            { label: 'Review the plan with Council', next: 'council' },
            { label: 'Return to the table', next: 'table' }
          ]
        },
        tests: {
          title: 'Acceptance tests',
          body: 'Three tests: the card names all fourteen systems; it labels public-web limits; it exports as Markdown. Untested claims stay unverified.',
          choices: [
            { label: 'Review the plan with Council', next: 'council' },
            { label: 'Stop with documented limits', next: 'stop' },
            { label: 'Return to the table', next: 'table' }
          ]
        },
        council: {
          title: 'Council review',
          body: 'Five lenses inspect the plan: evidence, engineering, risk, usability, continuity. Disagreement stays visible. The operator decides whether to continue.',
          choices: [
            { label: 'Accept the plan and stop', next: 'stop' },
            { label: 'Revise the tests', next: 'tests' },
            { label: 'Return to the table', next: 'table' }
          ]
        },
        stop: {
          title: 'Bounded stop',
          body: 'The workshop stops with a named deliverable, tests, and remaining limits. Completion is not claimed.',
          choices: [
            { label: 'Return to the table', next: 'table' },
            { label: 'Leave the workshop', next: 'leave' }
          ]
        },
        leave: {
          title: 'Workshop closed',
          body: 'The operator leaves. The specification remains a draft until someone records it. Exits stay open.',
          choices: [
            { label: 'Return to the table', next: 'table' }
          ]
        }
      }
    }
  };

  function list() {
    return Object.values(SCENARIOS).map(s => ({ id: s.id, title: s.title, blurb: s.blurb }));
  }

  function get(id) {
    return SCENARIOS[id] || SCENARIOS.observatory;
  }

  function node(scenarioId, nodeId) {
    const scenario = get(scenarioId);
    return scenario.nodes[nodeId] || scenario.nodes[scenario.start];
  }

  return { SCENARIOS, list, get, node };
});
