import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { THEMES } from '../src/styles/themes';
import type { ThemeId } from '../src/types/terminal';

const EXPECTED_THEMES: ThemeId[] = [
  'green',
  'amber',
  'matrix',
  'dracula',
  'synthwave',
  'nord',
  'cyberpunk',
];

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

describe('Phosphor Theme Registry', () => {
  it('defines all seven CRT/terminal themes with valid color tokens', () => {
    assert.deepEqual(Object.keys(THEMES).sort(), [...EXPECTED_THEMES].sort());

    for (const id of EXPECTED_THEMES) {
      const cfg = THEMES[id];
      assert.equal(cfg.id, id);
      assert.ok(cfg.name.length > 0);
      assert.ok(cfg.description.length > 0);
      assert.match(cfg.bg, HEX_COLOR);
      assert.match(cfg.text, HEX_COLOR);
      assert.match(cfg.accent, HEX_COLOR);
      assert.match(cfg.cursor, HEX_COLOR);
      assert.ok(cfg.scanlineIntensity > 0 && cfg.scanlineIntensity <= 1);
    }
  });
});
