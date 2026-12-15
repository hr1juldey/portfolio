---
title: "Reading Log #11 — What scale buys on my exam: not accuracy first, but balance."
date: 2026-12-02
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-11-what-scale-buys-on-my-exam-not-accuracy-first-but-balance-2fk8"
tags: ["machinelearning","ai","datascience","productivity"]
excerpt: "Reading Log, week two. Last week ended with 95.89 on real receipts and the weights published. This..."
---
**Reading Log, week two.** Last week ended with 95.89 on real receipts and the weights published. This week, someone else ran my benchmark. What follows is what their numbers did to my story — including the part where my champion got beaten.
The scaling study continued up the size ladder, and the interesting result is not the biggest number. It is the middle one.
- Same-size direct recipe: **97.09%** (yesterday’s post).- Ten times bigger (1B): **96.58%**. Worse than the small one.- Forty times bigger (4B, on a 24GB machine): **99.45%**, separation 0.9998, confidence error 0.004 — close to a perfectly honest verifier.## Why the 1B got worse — the internals say
The 1B did not get dumber. It got **suspicious**: it accepts true claims less often (93.7%) while rejecting false ones more (99.4%). It drifted toward rejecting everything, paying for extra skepticism with correct answers. The 4B fixes that asymmetry — it keeps the skepticism and the acceptance at the same time (99.63 / 99.26).
So scale bought **balance**, not just accuracy. That is a finding about what bigger training buys: not truth-detection first, but the stability to hold two thresholds at once.
## One more thing about the ladder
The 1B and 4B rows needed a 24GB-class machine. The 270M row — mine — is the only one reproducible on the gaming GPU under my desk. That is not nostalgia for small models; it is the difference between a result anyone with a consumer machine can check and a result that needs borrowed hardware to verify.
Tomorrow: the exam they built to break all of this. And it does.
Every number here is dated and signed with its commit in the open repo: **github.com/hr1juldey/drishyam-1**. The benchmark itself is public: **huggingface.co/datasets/riju279/sroie-verification-v1**.
