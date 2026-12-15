---
title: "Reading Log #4 — The last lever: teach it real paper, under contract."
date: 2026-12-04
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-4-the-last-lever-teach-it-real-paper-under-contract-6im"
tags: ["machinelearning","ai","python","programming"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
Week’s evidence, assembled: it reads real scans well, cannot judge true from false (episode 1), rebalancing does not create judgment (episode 2), and the rebalanced model cannot be promoted (episode 3). One suspect remains untested: **every image it has ever trained on was printed by my own pipeline.** Different scanners, different fonts, different compression — the real world’s paper looks different from my paper, and no amount of answer-balancing fixes what the eyes were raised on.
So: domain adaptation. In plain words — let it practice on real receipts, but under a contract written before the run.
## The preparation, in four locks
- **Real data, quarantined.** 625 real scanned receipts from a public dataset’s training side — hand-verified to have zero overlap with the official test pool I will be judged on.- **Parity proven.** Each receipt re-rendered through my synthetic pipeline and checked against its real layout per template. If my renderer cannot faithfully reproduce real paper, the adaptation would teach lies.- **The mix, frozen first.** 3,150 real rows plus 600 synthetic, answers exactly 50/50, fixed seeds — decided before training, not after seeing results.- **The contract.** Adaptation may gain the real world only if every internal bar from the previous verdict still passes afterward. Gains that cost home turf are rejected by rule, not by mood.The run went overnight. The verdict is tomorrow’s post, and it is the reason for this entire series.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
