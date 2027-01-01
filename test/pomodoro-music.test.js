const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const app = fs.readFileSync('ChronoBlast_V10.html', 'utf8');
const pomoStart = app.indexOf('const Pomo = (() => {');
const pomoEnd = app.indexOf('// ── MODULE: TASKS', pomoStart);
const pomo = app.slice(pomoStart, pomoEnd);

test('Pomodoro countdown starts initialized to the displayed default duration', () => {
  assert.match(pomo, /let startTs=0, rem=MODES\[0\]\.work\*60000, orig=MODES\[0\]\.work\*60000/);
  assert.doesNotMatch(pomo, /let startTs=0, rem=0, orig=0/);
});

test('Pomodoro only credits a naturally completed work phase', () => {
  assert.match(pomo, /const phaseEnd = \(completed=true\) =>/);
  assert.match(pomo, /if \(completed\) \{\s*rounds\.push/);
  assert.match(pomo, /skip\(\) \{ ticker\.stop\(\); rem=0; phaseEnd\(false\); \}/);
});

test('Pomodoro phase boundaries and countdown timer completion stop focus music', () => {
  assert.match(pomo, /const phaseEnd = \(completed=true\) => \{\s*\/\/ Stop focus audio[\s\S]*?FocusMusic\.stop\(\);/);
  assert.match(app, /FocusMusic\.stop\(\);\s*Audio\.done\(\);/);
});

test('final three seconds have distinct countdown tones and stronger end cue', () => {
  assert.match(app, /if \(sec >= 1 && sec <= 3\) Audio\.countdown\(sec\)/);
  assert.match(app, /timerEnd: \(\) => \{[\s\S]*?tone\(f, 'triangle', 0\.34, 0\.22, d\)/);
});
