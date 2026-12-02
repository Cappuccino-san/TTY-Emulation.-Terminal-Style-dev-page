import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  executeTerminalCommand,
  formatBytes,
  buildAsciiTree,
} from '../src/commands/commandRegistry';
import { getNodeAtPath, getAllTags } from '../src/vfs/fileSystem';
import type { CommandContext, ThemeId } from '../src/types/terminal';

function createMockContext(overrides: Partial<CommandContext> = {}) {
  const calls = {
    theme: null as ThemeId | null,
    sound: null as boolean | null,
    scanlines: null as boolean | null,
    curvature: null as boolean | null,
    cleared: false,
    matrix: false,
    dino: false,
    poweredOff: false,
    degaussed: false,
    mailOpened: false,
  };

  const context: CommandContext = {
    cwd: '/',
    theme: 'green',
    soundEnabled: true,
    scanlinesEnabled: true,
    crtCurvatureEnabled: true,
    history: ['whoami', 'ls -l projects'],
    setCwd: () => {},
    setTheme: (t) => {
      calls.theme = t;
    },
    setSoundEnabled: (v) => {
      calls.sound = typeof v === 'function' ? v(true) : v;
    },
    setScanlinesEnabled: (v) => {
      calls.scanlines = typeof v === 'function' ? v(true) : v;
    },
    setCrtCurvatureEnabled: (v) => {
      calls.curvature = typeof v === 'function' ? v(true) : v;
    },
    clearHistory: () => {
      calls.cleared = true;
    },
    executeCommand: () => {},
    setMailMode: (draft) => {
      calls.mailOpened = draft !== null;
    },
    setManPage: () => {},
    setMatrixMode: (active) => {
      calls.matrix = active;
    },
    setDinoMode: (active) => {
      calls.dino = active;
    },
    powerOff: () => {
      calls.poweredOff = true;
    },
    triggerDegauss: () => {
      calls.degaussed = true;
    },
    ...overrides,
  };

  return { context, calls };
}

describe('Command Registry', () => {
  it('formats byte sizes across B, KB, and MB ranges', () => {
    assert.equal(formatBytes(512), '512 B');
    assert.equal(formatBytes(2048), '2.0 KB');
    assert.equal(formatBytes(2 * 1024 * 1024), '2.0 MB');
  });

  it('builds an ASCII directory tree for the VFS', () => {
    const configNode = getNodeAtPath('/config');
    assert.ok(configNode);
    const lines = buildAsciiTree(configNode);
    assert.ok(lines.some((line) => line.includes('profile.rc')));
    assert.ok(lines.some((line) => line.includes('motd.txt')));
  });

  it('handles directory navigation and file listing commands', () => {
    const { context } = createMockContext();

    const lsRes = executeTerminalCommand('ls -l projects', context);
    assert.equal(lsRes.type, 'table');
    assert.equal(lsRes.content.path, '/projects');
    assert.equal(lsRes.content.isLong, true);
    assert.ok(lsRes.content.items.length > 0);

    const cdRes = executeTerminalCommand('cd projects', context);
    assert.equal(cdRes.newCwd, '/projects');

    const cdFileErr = executeTerminalCommand('cd /about/whoami.md', context);
    assert.equal(cdFileErr.type, 'error');

    const pwdRes = executeTerminalCommand('pwd', { ...context, cwd: '/posts' });
    assert.equal(pwdRes.type, 'text');
    assert.equal(pwdRes.content, '/posts');
  });

  it('reads markdown files with cat and handles error paths cleanly', () => {
    const { context } = createMockContext();

    const catOk = executeTerminalCommand('cat about/resume.md', context);
    assert.equal(catOk.type, 'markdown');
    assert.equal(catOk.content.path, '/about/resume.md');

    const catMissing = executeTerminalCommand('cat', context);
    assert.equal(catMissing.type, 'error');

    const catDir = executeTerminalCommand('cat about', context);
    assert.equal(catDir.type, 'error');

    const catNotFound = executeTerminalCommand('cat missing.md', context);
    assert.equal(catNotFound.type, 'error');
  });

  it('supports tag filtering via cd #tag and content search via grep', () => {
    const { context } = createMockContext();
    const allTags = getAllTags();
    const singleWordTag = allTags.find((t) => !t.includes(' ')) ?? allTags[0];

    const tagRes = executeTerminalCommand(`cd "#${singleWordTag}"`, context);
    assert.equal(tagRes.type, 'grep');
    assert.ok(tagRes.content.results.length > 0);

    const grepHit = executeTerminalCommand('grep python', context);
    assert.equal(grepHit.type, 'grep');
    assert.ok(grepHit.content.results.length > 0);

    const grepMiss = executeTerminalCommand('grep zzz_nonexistent_token_999', context);
    assert.equal(grepMiss.type, 'text');
    assert.match(grepMiss.content, /not found/i);
  });

  it('invokes terminal state callbacks for theme, audio, crt, degauss, and exit', () => {
    const { context, calls } = createMockContext();

    const themeOk = executeTerminalCommand('theme amber', context);
    assert.equal(themeOk.type, 'success');
    assert.equal(calls.theme, 'amber');

    const themeBad = executeTerminalCommand('theme invalidtheme', context);
    assert.equal(themeBad.type, 'error');

    executeTerminalCommand('audio off', context);
    assert.equal(calls.sound, false);

    executeTerminalCommand('crt off', context);
    assert.equal(calls.scanlines, false);
    assert.equal(calls.curvature, false);

    executeTerminalCommand('degauss', context);
    assert.equal(calls.degaussed, true);

    executeTerminalCommand('dino', context);
    assert.equal(calls.dino, true);

    executeTerminalCommand('matrix', context);
    assert.equal(calls.matrix, true);

    executeTerminalCommand('mail', context);
    assert.equal(calls.mailOpened, true);

    executeTerminalCommand('clear', context);
    assert.equal(calls.cleared, true);

    executeTerminalCommand('exit', context);
    assert.equal(calls.poweredOff, true);
  });

  it('handles quoted arguments in echo and suggests close commands for typos', () => {
    const { context } = createMockContext();

    const echoRes = executeTerminalCommand('echo "hello crt world"', context);
    assert.equal(echoRes.type, 'text');
    assert.equal(echoRes.content, 'hello crt world');

    const typoRes = executeTerminalCommand('resum', context);
    assert.equal(typoRes.type, 'error');
    assert.match(typoRes.content, /Did you mean: 'resume'/);
  });
});
