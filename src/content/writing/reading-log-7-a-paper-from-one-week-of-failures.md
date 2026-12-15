---
title: "Reading Log #7 — A paper from one week of failures."
date: 2026-12-07
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-7-a-paper-from-one-week-of-failures-j5p"
tags: ["machinelearning","ai","datascience","opensource"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
On the night of the 95.89 result, something else got committed: draft v0 of a research paper, built entirely from the project’s own record — the ledger, the commit log, the pre-registered contracts. Its one-line arc: **from coin-flip to 95.89 via three measured failure modes.**
Not a paper about a model. A paper about the failures that produced it:
- **Mode 1 — reads but cannot judge.** The system found 98.3% of printed dates yet rejected only 20% of false claims. Reading and judging are different abilities, and benchmarks that only measure reading will hide the difference.- **Mode 2 — balance is not judgment.** Rebalancing answers flipped the yes-habit into a no-habit with the separation score unchanged to three decimals. The failure lived deeper than the answer distribution.- **Mode 3 — the eyes were raised on synthetic paper.** The domain gap between my renderer and real scanners was the actual blocker — and closing it under contract moved accuracy 44 points in a day.## The method is the contribution
Models age. The method in this paper is the part built to last: every number dated and signed with its commit; the falsification published, not buried; the adaptation contract pre-registered so success could not be negotiated; the coin flip published before the win existed.
It also caught its own exam: two model versions scoring **0.174 identical to three decimal places** on one metric was too perfect — the coincidence exposed a flaw in how that exam was scored, now documented with citations to the generative-wall literature.
The paper is not a victory document. Its claim is narrow and defensible: the failures were measured and published as carefully as the success, and that discipline — not the 96 — is what a stranger can reuse. Whether the result generalizes beyond receipts is exactly what the sealed test split will say, when it is finally opened.
Tomorrow, the series closes with the full scoreboard of week one.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
