// Windows: a lowercase drive letter (d:\ vs D:\) in the cwd or module paths makes Vitest
// load two copies of itself and fail with "failed to find the current suite".
// Normalise both before launching it, so `npm test` works from any shell.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const upperDrive = (p) => p.replace(/^[a-z]:/, (d) => d.toUpperCase());
const pkg = createRequire(import.meta.url).resolve('vitest/package.json');
const bin = upperDrive(path.join(path.dirname(pkg), 'vitest.mjs'));
const { status } = spawnSync(process.execPath, [bin, ...process.argv.slice(2)], {
  cwd: upperDrive(process.cwd()),
  stdio: 'inherit',
});
process.exit(status ?? 1);
