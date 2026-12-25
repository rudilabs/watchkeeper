// Run with: node --test tools/tests/telemetry.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = join(import.meta.dirname, '../../.claude/skills/watchkeeper/telemetry.mjs');
const lines = (rows) => rows.map((r) => JSON.stringify(r)).join('\n') + '\n';

function project() {
  const root = mkdtempSync(join(tmpdir(), 'wk-'));
  mkdirSync(join(root, '.watchkeeper/telemetry'), { recursive: true });
  return root;
}
const run = (root, ...args) => execFileSync('node', [script, ...args, '--root', root], { encoding: 'utf8' });
const summary = (root) => JSON.parse(readFileSync(join(root, '.watchkeeper/telemetry/summary.json'), 'utf8'));

test('pairs agent events, counts each reply once and assigns the stage', () => {
  const root = project();
  const transcript = join(root, 'agent.jsonl');
  const reply = {
    type: 'assistant', timestamp: '2026-01-01T10:01:00Z',
    message: { id: 'm1', model: 'x', usage: { input_tokens: 10, output_tokens: 5, cache_read_input_tokens: 100 } },
  };
  writeFileSync(transcript, lines([reply, reply]));
  const t = join(root, '.watchkeeper/telemetry');
  writeFileSync(join(t, 'stage-events.jsonl'), lines([{ type: 'stage', ts: '2026-01-01T09:00:00Z', stage: 'build' }]));
  writeFileSync(join(t, 'hook-events.jsonl'), lines([
    { ts: '2026-01-01T10:00:00Z', event: { hook_event_name: 'SubagentStart', agent_id: 'a', agent_type: 'watchkeeper-worker' } },
    { ts: '2026-01-01T10:02:30Z', event: { hook_event_name: 'SubagentStop', agent_id: 'a', agent_type: 'watchkeeper-worker', agent_transcript_path: transcript } },
    { ts: '2026-01-01T10:03:00Z', event: { hook_event_name: 'SubagentStart', agent_id: 'b', agent_type: 'watchkeeper-tester' } },
  ]) + 'broken\n');
  run(root, 'report');
  let out = summary(root);
  assert.equal(out.agentRuns[0].seconds, 150);
  assert.equal(out.agentRuns[0].stage, 'build');
  assert.deepEqual(out.stages[0].tokens, { input: 10, output: 5, cacheWrite: 0, cacheRead: 100 });
  assert.equal(out.agentRuns[1].seconds, null);
  assert.equal(out.agentRuns[1].tokens, null);
  assert.equal(out.agentRuns[1].outcome, 'no stop recorded');
  assert.equal(out.unreadableLines, 1);

  // The transcript being cleaned up must not lose the count.
  rmSync(transcript);
  run(root, 'report');
  out = summary(root);
  assert.equal(out.agentRuns[0].tokens.output, 5);
});

test('records reported work and leaves unknown time unmeasured', () => {
  const root = project();
  run(root, 'record', '--stage', 'research', '--agent', 'thread', '--what', 'a | b', '--outcome', 'done');
  run(root, 'report');
  const out = summary(root);
  assert.equal(out.reportedWork[0].seconds, null);
  assert.equal(out.stages[0].tokens, null);
  const md = readFileSync(join(root, '.watchkeeper/telemetry/TELEMETRY.md'), 'utf8');
  assert.match(md, /\| research \| thread \| a \/ b \| done \| not measured \|/);
});

test('refuses an incomplete or badly dated record', () => {
  const root = project();
  assert.throws(() => run(root, 'record', '--stage', 's'));
  assert.throws(() => run(root, 'record', '--stage', 's', '--agent', 'a', '--what', 'w', '--outcome', 'o', '--started', 'soon'));
});
