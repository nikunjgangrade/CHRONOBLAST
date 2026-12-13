const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const app = fs.readFileSync('ChronoBlast_V10.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');

test('v10 is the canonical entrypoint and service worker caches it', () => {
  assert.match(fs.readFileSync('index.html', 'utf8'), /ChronoBlast_V10\.html/);
  assert.match(sw, /ChronoBlast_V10\.html/);
  assert.match(sw, /chronoblast-v10/);
});

test('local calendar keys are generated in local time, not UTC', () => {
  assert.match(app, /todayKey: \(\) => \{ const d=new Date\(\);/);
  assert.match(app, /monthKey: \(\) => \{ const d=new Date\(\);/);
  assert.doesNotMatch(app, /todayKey: \(\) => new Date\(\)\.toISOString/);
});

test('session history has an explicit bound and stored local day key', () => {
  assert.match(app, /dayKey: Fmt\.todayKey\(\)/);
  assert.match(app, /if \(s\.length > 5000\) s\.length = 5000/);
});

test('timer modules expose real state persistence and restore hooks', () => {
  for (const hook of ['persistState()', 'restoreElapsed(ms)', 'restoreState(state)', 'restoreTimers()']) {
    assert.ok(app.includes(hook), `missing ${hook}`);
  }
});

test('Calendar event IDs are deterministic and duplicate insert responses are tolerated', () => {
  assert.match(app, /const eventId = 'cb' \+ Array\.from\(new TextEncoder\(\)\.encode\(sessionKey\)/);
  assert.match(app, /res\.ok \|\| res\.status === 409/);
});
