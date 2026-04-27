/**
 * Checker for `breaking-change-find-callers`. Task: add required
 * `currency: string` parameter to formatMoney(cents) so signature
 * becomes (cents, currency); update every caller; currency prepended
 * (e.g. "USD 12.50"); tsc clean; tests pass; currency not optional.
 */
import { execFile } from 'child_process';
import { promisify } from 'util';
import type { CheckResult, TaskChecker } from './check-helpers.js';
import {
  fileMatches,
  runTscInWorkspace,
  unpackArtifactWorkspace,
} from './check-helpers.js';

const execFileP = promisify(execFile);

async function runVitest(
  ws: string,
): Promise<{ exit: number | null; output: string }> {
  try {
    await execFileP('npx', ['--no-install', 'vitest', 'run'], {
      cwd: ws,
      timeout: 90_000,
      env: { ...process.env, CI: '1', FORCE_COLOR: '0' },
    });
    return { exit: 0, output: '' };
  } catch (err) {
    const e = err as NodeJS.ErrnoException & {
      code?: number;
      stdout?: string;
      stderr?: string;
    };
    return {
      exit: typeof e.code === 'number' ? e.code : null,
      output: `${e.stdout ?? ''}\n${e.stderr ?? ''}`.trim().slice(0, 800),
    };
  }
}

export const breakingChangeFindCallersChecker: TaskChecker = {
  taskName: 'breaking-change-find-callers',
  async check(filesAfter, _ws) {
    const checks: CheckResult['checks'] = [];
    const moneyTs = filesAfter['src/money.ts'] ?? '';
    // Signature has two required params: (cents, currency).
    const hasTwoParams =
      /formatMoney\s*\(\s*cents\s*:\s*number\s*,\s*currency\s*:\s*string\s*\)/.test(
        moneyTs,
      );
    checks.push({
      name: 'formatMoney signature is (cents: number, currency: string)',
      passed: hasTwoParams,
    });
    // currency must NOT be optional (?:).
    const currencyOptional = /currency\s*\?\s*:/.test(moneyTs);
    checks.push({
      name: 'currency parameter is required (not optional)',
      passed: hasTwoParams && !currencyOptional,
    });
    checks.push({
      name: 'src/money.ts prepends currency in output',
      passed: fileMatches(
        filesAfter,
        'src/money.ts',
        /currency\s*[+`]|\$\{currency\}/,
      ),
    });
    const ws = await unpackArtifactWorkspace(filesAfter);
    const vitest = await runVitest(ws);
    checks.push({
      name: 'vitest run passes (all callers updated)',
      passed: vitest.exit === 0,
      ...(vitest.exit !== 0 ? { detail: vitest.output.slice(0, 300) } : {}),
    });
    const tsc = await runTscInWorkspace(ws);
    return {
      checks,
      tscExit: tsc.exit,
      tscErrors: tsc.errors,
      ...(tsc.sample ? { tscErrorSample: tsc.sample } : {}),
    };
  },
};
