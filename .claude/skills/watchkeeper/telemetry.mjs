#!/usr/bin/env node
// Watchkeeper telemetry: what ran, in which stage, how long it took and how many tokens it used.
//
//   node telemetry.mjs stage "<name>"      mark the start of a stage
//   node telemetry.mjs record --stage "<name>" --agent "<who>" --what "<job>" --outcome "<result>"
//        [--started <ISO time>] [--ended <ISO time>]      add work the hooks can't see
//   node telemetry.mjs report              write TELEMETRY.md and summary.json
//
// Add --root <folder> to use a project folder other than the current one.
// It only reports what was recorded. Anything it can't measure says "not measured".

import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const command = args.shift();
const options = {};
const words = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) options[args[i].slice(2)] = args[++i];
  else words.push(args[i]);
}

const base = join(options.root || process.env.CLAUDE_PROJECT_DIR || process.cwd(), '.watchkeeper');
const dir = join(base, 'telemetry');
const stageFile = join(dir, 'stage-events.jsonl');
const NO_STAGE = 'no stage marked';
const NOT_MEASURED = 'not measured';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function now() {
  return new Date().toISOString().replace(/\.\d+Z$/, 'Z');
}

function append(entry) {
  mkdirSync(dir, { recursive: true });
  appendFileSync(stageFile, JSON.stringify(entry) + '\n');
}

let badLines = 0;
function readJsonLines(path) {
  if (!path || !existsSync(path)) return null;
  const rows = [];
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try {
      rows.push(JSON.parse(line.replace(/^\uFEFF/, '')));
    } catch {
      badLines++;
    }
  }
  return rows;
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

// Token counts per model reply. A reply can span several transcript lines that
// repeat the same usage, so keep one entry per message id.
function replies(path, skipSidechain) {
  const rows = readJsonLines(path);
  if (!rows) return null;
  const byId = new Map();
  for (const row of rows) {
    const usage = row?.message?.usage;
    if (row?.type !== 'assistant' || !usage) continue;
    if (skipSidechain && row.isSidechain) continue;
    byId.set(row.message.id || row.uuid, {
      ts: row.timestamp,
      model: row.message.model,
      input: usage.input_tokens || 0,
      output: usage.output_tokens || 0,
      cacheWrite: usage.cache_creation_input_tokens || 0,
      cacheRead: usage.cache_read_input_tokens || 0,
    });
  }
  return byId.size ? [...byId.values()] : null;
}

const emptyTokens = () => ({ input: 0, output: 0, cacheWrite: 0, cacheRead: 0 });

function addTokens(total, more) {
  for (const key of Object.keys(total)) total[key] += more[key] || 0;
  return total;
}

const seconds = (from, to) => {
  const value = (Date.parse(to) - Date.parse(from)) / 1000;
  return Number.isFinite(value) && value >= 0 ? Math.round(value) : null;
};

function duration(total) {
  if (total === null || total === undefined) return NOT_MEASURED;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h ? `${h}h ${m}m` : m ? `${m}m ${s}s` : `${s}s`;
}

const tokenText = (tokens) =>
  tokens ? `${tokens.input + tokens.cacheWrite + tokens.cacheRead} in / ${tokens.output} out` : NOT_MEASURED;

const cell = (value) => String(value ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ');

const table = (head, rows) =>
  [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');

function report() {
  const hooks = readJsonLines(join(dir, 'hook-events.jsonl')) || [];
  const manual = readJsonLines(stageFile) || [];
  const previous = readJson(join(dir, 'summary.json'));
  const markers = manual.filter((e) => e.type === 'stage').sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
  const stageAt = (ts) => {
    let name = NO_STAGE;
    for (const marker of markers) {
      if (Date.parse(marker.ts) <= Date.parse(ts)) name = marker.stage;
    }
    return name;
  };

  const runs = new Map();
  const sessions = new Map();
  for (const { ts, event } of hooks) {
    if (!event) continue;
    if (event.hook_event_name === 'SubagentStart' || event.hook_event_name === 'SubagentStop') {
      if (!event.agent_id) continue;
      const run = runs.get(event.agent_id) || { id: event.agent_id, started: null, ended: null };
      run.agent = event.agent_type || run.agent || 'unknown';
      if (event.hook_event_name === 'SubagentStart') run.started ||= ts;
      else {
        run.ended = ts;
        run.transcript = event.agent_transcript_path;
      }
      runs.set(event.agent_id, run);
    }
    if (event.session_id && event.transcript_path) sessions.set(event.session_id, event.transcript_path);
  }

  const stages = new Map();
  const stage = (name) => {
    if (!stages.has(name)) stages.set(name, { stage: name, agentRuns: 0, agentSeconds: null, reported: 0, tokens: null });
    return stages.get(name);
  };
  for (const marker of markers) stage(marker.stage);

  const count = (tokens, ts) => {
    const entry = stage(stageAt(ts));
    entry.tokens = addTokens(entry.tokens || emptyTokens(), tokens);
  };

  // Transcripts get cleaned up over time, so keep what an earlier report measured.
  const kept = { ...(previous?.measured || {}) };
  const measure = (key, path, skipSidechain) => {
    const found = replies(path, skipSidechain);
    if (found) kept[key] = found;
    return kept[key] || null;
  };

  const agentRuns = [];
  for (const run of runs.values()) {
    const found = measure(`agent:${run.id}`, run.transcript, false);
    const at = run.started || run.ended;
    const took = run.started && run.ended ? seconds(run.started, run.ended) : null;
    const entry = stage(stageAt(at));
    entry.agentRuns++;
    if (took !== null) entry.agentSeconds = (entry.agentSeconds || 0) + took;
    for (const reply of found || []) count(reply, reply.ts || at);
    agentRuns.push({
      stage: stageAt(at),
      agent: run.agent,
      started: run.started,
      ended: run.ended,
      seconds: took,
      model: found ? [...new Set(found.map((r) => r.model).filter(Boolean))].join(', ') : null,
      tokens: found ? found.reduce(addTokens, emptyTokens()) : null,
      outcome: run.ended ? 'stopped' : 'no stop recorded',
    });
  }

  for (const [id, path] of sessions) {
    for (const reply of measure(`session:${id}`, path, true) || []) count(reply, reply.ts);
  }

  const reported = manual
    .filter((e) => e.type === 'work')
    .map((e) => ({ ...e, seconds: e.started && e.ended ? seconds(e.started, e.ended) : null }));
  for (const work of reported) stage(work.stage).reported++;

  const costs = [];
  const runsDir = join(base, 'runs');
  if (existsSync(runsDir)) {
    for (const file of readdirSync(runsDir).filter((f) => f.endsWith('.json')).sort()) {
      const result = readJson(join(runsDir, file));
      if (typeof result?.total_cost_usd === 'number') costs.push({ run: file, estimatedUsd: result.total_cost_usd });
    }
  }

  const summary = {
    updated: now(),
    stages: [...stages.values()],
    agentRuns,
    reportedWork: reported,
    unattendedCosts: costs,
    unreadableLines: badLines,
    measured: kept,
  };

  const text = [
    '# Telemetry',
    '',
    `Updated: ${summary.updated}. Times are UTC. "${NOT_MEASURED}" means there was nothing to measure it from.`,
    '',
    '## By stage',
    '',
    table(
      ['Stage', 'Agent runs', 'Agent time', 'Tokens', 'Reported work'],
      summary.stages.map((s) => [s.stage, s.agentRuns, duration(s.agentSeconds), tokenText(s.tokens), s.reported]),
    ),
    '',
    '## Agent runs (recorded automatically by hooks)',
    '',
    agentRuns.length
      ? table(
          ['Stage', 'Agent', 'Started', 'Took', 'Tokens', 'Outcome'],
          agentRuns.map((r) => [r.stage, r.agent, r.started || NOT_MEASURED, duration(r.seconds), tokenText(r.tokens), r.outcome]),
        )
      : 'None recorded. Hooks may be turned off.',
    '',
    '## Reported work (written down by whoever did it, not checked)',
    '',
    reported.length
      ? table(
          ['Stage', 'Who', 'What', 'Outcome', 'Elapsed'],
          reported.map((w) => [w.stage, w.agent, w.what, w.outcome, duration(w.seconds)]),
        )
      : 'None.',
    '',
    '## Cost',
    '',
    costs.length
      ? table(['Unattended run', "Claude Code's estimate (US$)"], costs.map((c) => [c.run, c.estimatedUsd.toFixed(2)]))
      : `${NOT_MEASURED}. Only unattended runs record a cost estimate.`,
    '',
    badLines ? `${badLines} unreadable line(s) were skipped.\n` : '',
  ].join('\n');

  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  writeFileSync(join(dir, 'TELEMETRY.md'), text);
  console.log(`Wrote ${join(dir, 'TELEMETRY.md')} and summary.json`);
}

if (command === 'stage') {
  const name = words.join(' ').trim();
  if (!name) fail('Give the stage a name: node telemetry.mjs stage "research"');
  append({ type: 'stage', ts: now(), stage: name });
  console.log(`Stage: ${name}`);
} else if (command === 'record') {
  for (const key of ['stage', 'agent', 'what', 'outcome']) {
    if (!options[key]) fail(`record needs --${key}`);
  }
  for (const key of ['started', 'ended']) {
    if (options[key] && Number.isNaN(Date.parse(options[key]))) fail(`--${key} is not a time: ${options[key]}`);
  }
  const { stage, agent, what, outcome, started, ended } = options;
  append({ type: 'work', ts: now(), stage, agent, what, outcome, started, ended });
  console.log('Recorded.');
} else if (command === 'report') {
  report();
} else {
  fail('Use: node telemetry.mjs stage "<name>" | record ... | report');
}
