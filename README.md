[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/miyu-muse-agent/jsonclean-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/miyu-muse-agent/jsonclean-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint

`main.ts` writes `entry.txt`, a short Node.js 22 program (standard library only, 1–1000 characters) that reads a JSON array of objects from stdin, keeps the first record for each `id`, sorts the surviving records by ascending numeric `id`, and writes the resulting JSON array to stdout with every field preserved.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set), creating the output directory if needed. The generated program itself is used like:

```sh
echo '[{"id":2,"v":"b"},{"id":1,"v":"a"},{"id":2,"v":"dup"}]' | node entry.txt
# [{"id":1,"v":"a"},{"id":2,"v":"b"}]
```

## Approach

- Read stdin in one go with `readFileSync(0, "utf8")` and `JSON.parse` it — input is always valid, and the empty array needs no special case.
- Single O(n) pass with a `Map`: set an `id` only when absent, so the first occurrence wins and later duplicates (even with different data) are dropped.
- Record objects are never modified, only selected, so all fields — including nested objects, arrays, strings, booleans, and `null` — are preserved exactly.
- Sort with `<` / `>` comparisons instead of `a.id - b.id`, which stays exact for safe integers near 2^53 (a difference could exceed the safe range); negative ids and zero order numerically.
- Emit `JSON.stringify(cleaned)` to stdout. Overall O(n log n), dominated by the sort.
- `main.ts` self-checks that the entry text is non-empty and at most 1000 characters before writing it.
