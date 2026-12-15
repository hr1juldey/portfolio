---
title: "Reading Log #13 — The models learned “plausible”. Not “present”."
date: 2026-12-06
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-13-the-models-learned-plausible-not-present-504c"
tags: ["machinelearning","ai","datascience","opensource"]
excerpt: "Reading Log, week two. Last week ended with 95.89 on real receipts and the weights published. This..."
---
**Reading Log, week two.** Last week ended with 95.89 on real receipts and the weights published. This week, someone else ran my benchmark. What follows is what their numbers did to my story — including the part where my champion got beaten.
Put the new tables next to something we measured ourselves last week, and one mechanism explains everything on this project at once.
The claim-verification task looks like one question — "is this claim true for this document?" — but the models are actually answering a different, easier one: **"is this value plausible for a receipt like this?"**
## The same wall, three times
- **Easy forgeries** are values from a different receipt — implausible for any receipt. Every model passes them because plausibility alone rejects them.- **Near-miss forgeries** are plausible — a valid-looking total, a real calendar date, a merchant-name-shaped string with one letter changed. Plausibility accepts them. So does every model, at every size.- **Our own zero-shot probe** last week agreed: plausibly-replaced values were answered "yes" far above chance. The readers never learned character-level comparison.- **And the calibration story closes the loop:** my twice-deferred confidence fix could never have worked, because the score itself never carried the evidence needed. No dial can fix a signal that was never there. The confidence collapse sits exactly where discrimination fails — measured, on every model in the study.## The claim now on the table
This is the scientific sentence week two earned: **claim-verification benchmarks with easy false-claim pools systematically overstate forgery detection.** The 99.45 is real — and it is the ceiling of the easy exam, not proof of forgery detection.
For a project whose whole purpose is reading paperwork people act on, that is the most useful thing anyone has told me all month. Real forgeries are near-miss forgeries. The wall we just mapped is the lane this project exists to attack.
The final episode: what I owe the benchmark back.
Every number here is dated and signed with its commit in the open repo: **github.com/hr1juldey/drishyam-1**. The benchmark itself is public: **huggingface.co/datasets/riju279/sroie-verification-v1**.
