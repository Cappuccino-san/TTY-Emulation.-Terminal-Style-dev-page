import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getCompletions,
  findLongestCommonPrefix,
} from '../src/hooks/useAutocomplete';

describe('Terminal Autocomplete', () => {
  it('returns empty completions for blank input', () => {
    assert.deepEqual(getCompletions('', '/'), { ghostText: '', matchedOptions: [] });
  });

  it('completes command prefixes with inline ghost text', () => {
    const res = getCompletions('the', '/');
    assert.equal(res.ghostText, 'me');
    assert.deepEqual(res.matchedOptions, ['theme']);
  });

  it('completes theme names and toggle options', () => {
    const themeRes = getCompletions('theme amb', '/');
    assert.equal(themeRes.ghostText, 'er');
    assert.deepEqual(themeRes.matchedOptions, ['amber']);

    const crtRes = getCompletions('crt of', '/');
    assert.equal(crtRes.ghostText, 'f');
    assert.deepEqual(crtRes.matchedOptions, ['off']);
  });

  it('completes directories and nested file paths for cd and cat', () => {
    const cdRes = getCompletions('cd pro', '/');
    assert.equal(cdRes.ghostText, 'jects/');
    assert.ok(cdRes.matchedOptions.includes('projects/'));

    const catRes = getCompletions('cat about/who', '/');
    assert.equal(catRes.ghostText, 'ami.md');
    assert.deepEqual(catRes.matchedOptions, ['whoami.md']);
  });

  it('computes longest common prefixes deterministically', () => {
    assert.equal(findLongestCommonPrefix([]), '');
    assert.equal(findLongestCommonPrefix(['resume']), 'resume');
    assert.equal(findLongestCommonPrefix(['resume.md', 'resume.txt']), 'resume.');
    assert.equal(findLongestCommonPrefix(['amber', 'green']), '');
  });
});
