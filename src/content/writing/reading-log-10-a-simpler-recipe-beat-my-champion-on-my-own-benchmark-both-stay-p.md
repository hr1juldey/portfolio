---
title: "Reading Log #10 — A simpler recipe beat my champion. On my own benchmark. Both stay published."
date: 2026-12-02
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-10-a-simpler-recipe-beat-my-champion-on-my-own-benchmark-both-stay-published-3k40"
tags: ["machinelearning","ai","datascience","programming"]
excerpt: "Reading Log, week two. Last week ended with 95.89 on real receipts and the weights published. This..."
---
**Reading Log, week two.** Last week ended with 95.89 on real receipts and the weights published. This week, someone else ran my benchmark. What follows is what their numbers did to my story — including the part where my champion got beaten.
Yesterday: my benchmark survived independent reproduction. Today: my champion did not survive my benchmark.
The collaborators asked the question I had not: **does the synthetic pre-training stage actually matter?** They trained the same-size model directly on real receipt rows — no synthetic stage at all, the stage my whole recovery arc in week one was built around.
## The numbers that stung for an evening
- My champion (synthetic stage, then real receipts): **95.89%**, confidence error 0.020.- Their direct recipe (real receipts only, same size): **97.09%**, confidence error 0.007.- The simpler path beat mine by 1.2 points and was better calibrated. And it passed the robustness bars my recipe passed — nothing traded away to win.- So the 90,000 synthetic images in my training story did not help the final model. At all.## What I am not going to do
I am not going to quietly update the story and hope nobody notices the old one. The honest sentence, which will also go in the paper: **the synthetic stage was sufficient, but not necessary.** It was how the project discovered that real scans were the lever — week one proved synthetic-only was blind on real scans, a published coin flip. The stage was the ladder. The ladder is not the destination.
Both recipes stay published, with the entire falsification path. A champion superseded by a simpler recipe on its own benchmark is not damage. It is the reason the benchmark exists.
Tomorrow: what happens when the models get bigger — and the strange thing one of them does.
Every number here is dated and signed with its commit in the open repo: **github.com/hr1juldey/drishyam-1**. The benchmark itself is public: **huggingface.co/datasets/riju279/sroie-verification-v1**.
