import { build } from 'esbuild';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const projectRoot = process.cwd();
const testsDir = resolve(projectRoot, 'tests');
const entryPoints = readdirSync(testsDir)
  .filter((file) => file.endsWith('.test.ts'))
  .sort()
  .map((file) => join(testsDir, file));

if (entryPoints.length === 0) {
  console.error('No test files matching tests/*.test.ts were found.');
  process.exit(1);
}

const outDir = mkdtempSync(join(tmpdir(), 'terminal-blog-tests-'));

try {
  await build({
    entryPoints,
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node22',
    packages: 'external',
    outdir: outDir,
    outExtension: { '.js': '.mjs' },
    sourcemap: 'inline',
  });

  const compiledFiles = readdirSync(outDir)
    .filter((file) => file.endsWith('.test.mjs'))
    .sort()
    .map((file) => join(outDir, file));

  const result = spawnSync(process.execPath, ['--test', ...compiledFiles], {
    stdio: 'inherit',
  });

  process.exit(result.status ?? 1);
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
