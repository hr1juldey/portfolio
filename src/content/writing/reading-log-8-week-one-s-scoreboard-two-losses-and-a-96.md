---
title: "Reading Log #8 — Week one's scoreboard: two losses and a 96."
date: 2026-12-08
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-8-week-ones-scoreboard-two-losses-and-a-96-167p"
tags: ["machinelearning","ai","datascience","beginners"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
This series followed one week: coin flip published, falsification published, near-miss recorded, contract pre-registered, 95.89 measured, weights published, paper drafted. Here is the standing scoreboard it left behind:
- **Conversational documents: 39.8** — behind the public leader’s 58.4, printed as such. Not yet my battlefield, and the ledger says which parts are weak.- **Phone photos: 34.1** — measured, closed with written reasoning, revisit conditions noted.- **Real scanned receipts: 51.2 → 95.89** — the week’s work, now the project’s strongest line, weights public.- **Deferred, on the record:** the confidence recalibration, attempted twice, failed twice, reasons written into the model card.## The pattern that made the week work
Every step was the same move at different scale: **measure before hoping, publish before winning, sign everything, let the bars decide.** The coin flip was published before the fix existed — which is exactly why the fix, when it came, was believable.
What is still wrong, plainly: the model remains 19 points behind the leader on conversational documents; the confidence recalibration has failed twice and is deferred, not solved; and every number in this series comes from development and verification data — the truly unseen external test split is still sealed, untouched through all eight episodes, waiting to be scored exactly once with nothing left to tune. That will be the honest exam. If it comes back ugly, it goes in the ledger the same way the coin flip did.
The repo carries all of it: ledger, decisions, reports, the paper draft. Read the failures first — they are the reproducible part.
End of Reading Log, week one. The next week of research is already running — the log will resume when it has something measured to say.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
