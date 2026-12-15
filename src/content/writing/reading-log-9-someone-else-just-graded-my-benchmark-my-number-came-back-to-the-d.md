---
title: "Reading Log #9 — Someone else just graded my benchmark. My number came back to the decimal."
date: 2026-12-02
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-9-someone-else-just-graded-my-benchmark-my-number-came-back-to-the-decimal-18h"
tags: ["machinelearning","ai","opensource","programming"]
excerpt: "Reading Log, week two. Last week ended with 95.89 on real receipts and the weights published. This..."
---
**Reading Log, week two.** Last week ended with 95.89 on real receipts and the weights published. This week, someone else ran my benchmark. What follows is what their numbers did to my story — including the part where my champion got beaten.
Last week ended with my model at 95.89% on real receipts and the weights published. I also published the exam itself: 361 receipts, 2,166 true/false claims, rules frozen, contamination checked, scorer released. Partly because that is how benchmarks should work. Partly because I had been the only person ever to run it.
This week a collaborator took me up on it. And I will admit what I felt watching the first commits land: relief mixed with a low-grade fear. If their number had come back different, the entire week-two story would have reopened.
## They rebuilt the exam before touching the model
They did not just download and run. They re-implemented the scoring pipeline from my protocol, then checked their reading component against mine before scoring anything: maximum difference between their copy and mine — **0.000**. Identical to the last bit.
Then they scored my published weights on the same 361 receipts, same 2,166 questions, same frozen rules.
Their three meters: **95.89 / 0.988 / 0.020**. My published numbers: **95.89 / 0.988 / 0.020**. To two decimals. Identical.
## Why this is the best thing that happened to the project
Until this week, "95.89" was a number I reported. Someone trusted me. Now it is a number another pipeline lands on independently — and that difference is the entire difference between a self-graded exam and a benchmark.
The exam survived independent reproduction. Everything that happens to it from now on — including the episode where my champion gets beaten on it — happens on solid ground.
Every number here is dated and signed with its commit in the open repo: **github.com/hr1juldey/drishyam-1**. The benchmark itself is public: **huggingface.co/datasets/riju279/sroie-verification-v1**.
A note on order: episodes #10 and #11 are already live — my scheduling tripped and they jumped the line this morning. This one is their opening chapter; read them right after it. I left the mistake visible because hiding it would be the only real failure here.
