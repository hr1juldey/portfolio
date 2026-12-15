---
title: "Reading Log #3 — Its best lie-detector ever. Still didn't ship."
date: 2026-12-03
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-3-its-best-lie-detector-ever-still-didnt-ship-4j1a"
tags: ["machinelearning","ai","programming","tutorial"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
The rebalanced model went through its full internal verdict — the same pre-registered bars every version must clear. The results were a genuine mixed bag, which is exactly why pre-registration matters:
- **False-claim flip rate: 0.3868 — PASS, best ever measured.** On paired documents that differ by one field, it now flips its answer correctly far more often than the previous champion.- **Exact invariance: 0.0000 — PASS.** Answering five questions after one read still costs precisely the same as answering one. The core architectural promise, intact.- **Jitter: 0.0063 — PASS.** Same input, same answer, stable.- **Confidence honesty: 0.0894 — FAIL.** The bar is 0.08. When it says 80% sure, that number still cannot be trusted to that precision.- **Unseen separation: 0.3938 — FAIL.** The bar is 0.75. It doubled the previous champion’s 0.1747 — doubled! — and still fails, because the bar is the bar.- Blank-document behavior dropped from 0.65 to 0.50 — a coin flip on empty pages.## The verdict: no promotion
I wanted to promote this version. The flip number was the best I had ever measured, and the unseen score had doubled. Two bars said no anyway. The rules were written before the results precisely for this moment — and I will admit the temptation existed, because admitting it is the only proof the pre-registration did its job.
This is the whole point of bars set before the results: they convert "it got better in the ways I hoped" into a decision you do not have to defend, because you decided it weeks ago.
The near-miss is recorded in the ledger with every number. What the near miss actually proved — that the reader’s failure was never about balance — pointed at one remaining lever. That lever is tomorrow’s post.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
