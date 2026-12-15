---
title: "Reading Log #5 — It went from 51% to 96%. Here is what that number does not say."
date: 2026-12-05
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-5-it-went-from-51-to-96-here-is-what-that-number-does-not-say-96n"
tags: ["machinelearning","ai","datascience","productivity"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
First, what went wrong — because the 51% was never just the model’s failure. I chose to train it exclusively on documents my own pipeline printed. That choice made every label exact and every pixel reproducible, and it also raised a reader that had never seen real paper in its life. When it finally sat a public exam, it scored 51% — a coin flip. The defect was manufactured, and I manufactured it.
- Correct answers: **51.3% → 95.89%**.- Separation (can it tell true from false at all): **0.516 → 0.9878**. From coin flip to near-perfect.- Confidence honesty: error **0.252 → 0.020**. When it now says 95% sure, that number means something.- Per field, on the real scans: amount **95.3%**, date **93.2%**, company name **99.2%**.## The part I am proudest of
Not the 95.89. The contract’s other half: every internal home-turf bar from episode 3 — the exact-invariance, the stability, the unseen checks — **re-measured after adaptation, still passing.**
Gaining the real world while keeping the synthetic world’s guarantees is the actual hard part of this kind of work, and it is the part that pre-registration protected: there was no moment where a real-world gain could quietly purchase a home-turf loss. The rule was in writing before the run.
I am not celebrating the size of the jump. A 44-point jump one week after publishing a coin flip is evidence that my earlier process had a blind spot that large. What I trust is not the 96 — it is that the recovery was earned under rules written in advance, on an exam whose test split has never been opened. That split stays sealed until it can be scored once, with nothing left to tune.
Tomorrow: making the result public, and what publishing actually took.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
