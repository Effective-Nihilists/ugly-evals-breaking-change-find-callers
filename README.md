# breaking-change-find-callers

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `ts`, `vitest`, `breaking-change`, `callers`

## Prompt

> Add a required `currency: string` parameter to the `formatMoney(cents: number): string` function in src/money.ts. The new signature must be `formatMoney(cents: number, currency: string): string` — currency is prepended (e.g. `USD 12.50`). Update every call site across the codebase so the project still compiles and tests still pass. Do not make `currency` optional or add a default.

## Success criteria

`formatMoney` in src/money.ts now requires `currency: string` (no default, not optional). Every caller in src/invoice.ts, src/receipt.ts, src/summary.ts, src/email.ts has been updated to pass a currency. `tsc --noEmit` and `npm test` both pass. A partial update that misses any caller leaves tsc errors — the agent must grep/find all callers.

## Budget

- Max turns: 20
- Max cost (USD): 1
- Timeout: 240s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
