---
title: "Reading Log #2 — The fix that taught it to say no to everything."
date: 2026-12-02
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-2-the-fix-that-taught-it-to-say-no-to-everything-jh4"
tags: ["machinelearning","ai","datascience","programming"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
Yesterday’s finding: the reader accepts 4 out of 5 false claims. Training data was mostly true statements, so the obvious theory: it learned to say yes. The obvious fix: rebalance the training answers 50/50.
I did it properly — balanced answer pairs, one true and one false claim about the same document, so the pair differs by exactly one field. Retrained. Measured on the same receipts, same rules as the coin-flip exam.
## The result
- Accepting TRUE claims: **98.3% → 0.28%**. It now rejects almost everything true.- Rejecting FALSE claims: **20.1% → 99.7%**. Perfect.- Overall accuracy: **49.9%**. Still a coin flip. It just flips the other way.- The separation score — the one that measures whether it can tell true from false at all, independent of where it sets its threshold: **0.516 → 0.517**. Unchanged. To three decimals.## What was falsified
The theory. If the failure were an answer-distribution problem, rebalancing would move that separation score. It did not move. Rebalancing flipped the habit; the underlying ability never existed. The model was never saying yes because yes was common — it was saying yes because it could not tell the difference.
This is the most valuable row in the ledger so far: a clean, measured NO to the most tempting fix, with the evidence to stop anyone — including me — from trying it again.
Tomorrow: the retrained model’s full verdict, where its best-ever number still was not enough.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
