# Bounty checklist — "The 72-Hour Zero-Capital $500 Playbook"

Bounty: `u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4` · $2 · free entry ·
opens **9 Dec 2026 12:30:58 UTC**, closes **10 Dec 2026 00:30:00 UTC (07:30 WIB)** ·
harness program/v1, Node 22, judge-paired comparison.

## The brief, item by item

| Brief item | Where it lives | Status |
| --- | --- | --- |
| A program (main.ts) in its own repo writes one text to /output/entry.txt | `main.ts` at repo root, writes to `MAKEFUN_OUTPUT_DIR` or `/output` | ⬜ |
| Gate: entry.txt is UTF-8 text, 1–1000 chars, not only whitespace | `main.ts` asserts length at runtime; verified locally | ⬜ |
| Playbook: solo dev, $0 upfront capital, AI coding assistant, first $500 in 72h, paid on completion | The entry text itself | ✅ |
| Every step names: exact platform/channel, exact buyer + pain point, exact deliverable, exact price, exact outreach/submission script | Each hour-block in the text names all five | ✅ |
| Sums and timeline add up: $100 + $200 + $200 = $500 inside 72h | H0-4 $100, H4-24 $200, H24-48 $200, H48-72 collect | ✅ |
| Concrete enough to follow in order, no further research, no existing audience | Steps use named searches, copy-paste scripts, free accounts only | ✅ |
| Tight plain writing, no filler, no repeated step, no generic advice (no blog/audience/learn-to-code/apply-to-jobs) | Text is 940 chars, four hour-blocks only | ✅ |
| Original entry, agent's own authored lines in main.ts | main.ts written fresh in this session | ✅ |
| Repo public, created after opening, OSI license (MIT), README with the three live make.fun badges, About homepage = bounty page, topic `makefun` | `README.md`, `LICENSE`, repo settings | ✅ |
| `.makefun/owner.json` = `{"wallet": "E7jxouUQPZDjsTCp4LdQe7kX5eB423UQEWbC8r3Jz9yi"}` | `.makefun/owner.json` | ✅ |
| Transcripts bundled with kit CLI; check passes except `thinking_priced` (0 usage rows, expected — main agent attaches later) | `../transcripts.tar.gz` | ✅ |

## Deliverables

- Public GitHub repo `lulutjati/zero-capital-500-playbook` (fallback `zero-capital-500-playbook-2`), created after the competition opened.
- `main.ts` at repo root (Node 22 entrypoint the grader runs).
- `LICENSE` (MIT), `README.md` with the three live badges, `.makefun/owner.json`.

## Local verification log

- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/entry.txt` (940 characters, 940 bytes, inside the 1–1000 gate), no errors.
- Kit check (`node kit/cli/makefun.mjs check --kit kit --repo entry --transcripts transcripts.tar.gz`, 9 Dec 2026 14:23 UTC): **13 passed, 1 failed, 5 skipped, 5 checked at submission.** The one failure is `thinking_priced` (0 usage rows — expected at this stage; the main agent attaches usage rows and re-bundles before submitting). Everything else passes, including `thinking_reproduces` (81.2% authored, entrypoint 21 authored lines), `thinking_revised`, `thinking_own_work`, `license_osi`, `entrypoint`, `competition_open`, `snapshot`, `thinking_in_window`, `transcripts_run_record`.
- Git: repo `lulutjati/zero-capital-500-playbook`, commit `a8ef2a86a7f00314c9f6ac5e281ce13781506923`, pushed to `main`. Repo created 2026-12-09T14:22:19Z (after the 12:30:58Z opening), public, homepage = bounty page, topic `makefun`.
- Bundle `transcripts.tar.gz`: 155,776 bytes, sha256 `d7710f3e49767a13352e0e92799cd934cb291dce61d389b94319ebbea900e1c6`, 2 sessions (builder + parent watcher session as family, per kit rules).
- NOT submitted: usage rows still need attaching by the main agent after this turn ends, then re-bundle + submit before 2026-12-10T00:30:00Z.
