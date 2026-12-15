---
title: "Reading Log #12 — Then they built a harder exam. Everyone failed it, even the 4-billion model."
date: 2026-12-04
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-12-then-they-built-a-harder-exam-everyone-failed-it-even-the-4-billion-model-igl"
tags: ["machinelearning","ai","datascience","programming"]
excerpt: "Reading Log, week two. Last week ended with 95.89 on real receipts and the weights published. This..."
---
**Reading Log, week two.** Last week ended with 95.89 on real receipts and the weights published. This week, someone else ran my benchmark. What follows is what their numbers did to my story — including the part where my champion got beaten.
Every number so far in this series came from the same false-claim pool: values lifted from a different receipt. A total that belongs to somebody else’s bill. Wrong, but implausibly wrong — and every model, from my 270M to the 4B, catches those easily.
So the collaborators built the exam those numbers were flattering us all away from. **Near-miss forgeries:** a total off by 1–3 on a non-leading digit. A date shifted, but calendar-valid. A merchant name with one character swapped. Machine-validated dates, format-preserving totals — the way real forgeries actually look.
## The results, model by model, size by size
- Accuracy drops to **66–73%** — at every scale, including 4B.- Confidence error rises to ~0.26 for all of them: **confidently wrong, together**. Not a calibration problem — a seeing problem.- Accepting true claims stays easy (99.6%). Catching forgeries collapses to **35–46%**.- The breaker is merchant names: one swapped letter, and even the 4B sits at a coin flip (separation 0.67) — while totals and dates stay strong (0.977 / 0.969).## What this does to the 99.45
Nothing mechanical. The number is real. But 99.45 was the ceiling of an exam whose fakes were easy to spot, and the near-miss tier shows what was hiding under it: **nothing at any scale tested is actually reading character by character.**
My own benchmark, one week old, just learned its first lesson about itself: the first exam was honest about what it measured and silent about what it didn’t. That is fixable — and fixing it is my job, not theirs. What I owe back is the next episode.
Every number here is dated and signed with its commit in the open repo: **github.com/hr1juldey/drishyam-1**. The benchmark itself is public: **huggingface.co/datasets/riju279/sroie-verification-v1**.
