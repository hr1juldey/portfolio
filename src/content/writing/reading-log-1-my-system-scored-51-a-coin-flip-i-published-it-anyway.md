---
title: "Reading Log #1 — My system scored 51%. A coin flip. I published it anyway."
date: 2026-12-01
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-1-my-system-scored-51-a-coin-flip-i-published-it-anyway-3d0l"
tags: ["machinelearning","ai","datascience","programming"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
I am building a system that reads Indian paperwork — bills, statements, receipts — and makes the calls a person would: accept, refuse, rate the urgency. Everything it trains on, I generate myself, so every pixel is reproducible and every label is exact.
That control has a cost: eventually you have to face exams you did not write. This week I did — three public benchmarks in one day, each with its test data fully quarantined from my training set, and that quarantine proven before scoring: the data snapshot I pinned was traced, receipt by receipt, to be free of the official test pool. Zero overlap, recorded.
## The scores, unedited
- Conversational document tasks: **39.8%**. The public leader sits at 58.4. I am behind, and the ledger says so.- Phone-photo documents: **34.1%**. Weak spots measured and printed: visual reading 24.6, confidence scores 0 out of 7.- Real scanned receipts — the official public exam, 361 receipts, 2,166 questions, answers split exactly 50/50 true and false: **51.2%**. Coin flip.- That last one is the hardest to write. The system finds 98.3% of printed dates — it reads real paper fine. But it rejects only **20.1% of false claims**. Strip the reading fluency away and the truth is blunt: as a decision tool, it did not work. It believed almost everything it read. The coin-flip score was not bad luck; it was the honest measurement of a real defect.## Why publish the coin flip
Because the first thing I had to accept was that my own design produced this: every image it had ever learned from came out of my pipeline. The defect was not an accident of data — it was inherited from my choices. The ledger is where that gets written down, dated, without softening. Every benchmark result goes in dated, signed with its commit hash, protocol recorded — pass or fail, flattery not considered. Three rows went in that night, including two that hurt.
A scoreboard you can only add wins to is a diary, not a scoreboard.
Tomorrow: the fix everyone would try for a yes-bias — and the spectacular way it failed.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
