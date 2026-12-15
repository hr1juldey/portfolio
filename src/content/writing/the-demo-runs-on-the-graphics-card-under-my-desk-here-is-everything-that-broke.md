---
title: "The demo runs on the graphics card under my desk. Here is everything that broke."
date: 2026-12-02
minutes: 2
canonical: "https://dev.to/hr1juldey/the-demo-runs-on-the-graphics-card-under-my-desk-here-is-everything-that-broke-2nca"
tags: ["ai","opensource","python","productivity"]
excerpt: "The live demo lets anyone upload a tissue image and watch the analysis work — in the browser, on a..."
---
The live demo lets anyone upload a tissue image and watch the analysis work — in the browser, on a phone. The cloud bill for the analysis part: **zero**.
Because it runs on the gaming GPU under my desk. The website lives on free hosting; when a visitor uploads something new, a small router on my machine wakes the GPU, answers, and lets it sleep again. Cold start to first answer: **75 seconds**. It shuts down after 20 minutes alone.
Here is everything that broke on the way. Each one was found by reading the request path — none by guessing.
## 1. The security handshake ate itself
Before a browser sends a request to another machine, it first asks "may I?" — and that permission question never carries login credentials. My public gate demanded credentials on every request, including the "may I?". So the browser was refused permission to ask permission. Every browser call blocked. The backend was healthy the whole time.
Fix: leave the permission question alone; demand credentials only for real work.
## 2. Images that arrived as text
The router forwarded image files by describing them: {"_bytes": 15234}. The browser received a description of an image. Fetched successfully. Rendered nothing.
Fix: binary data passes through untouched. Descriptions are not pixels.
## 3. Every page load woke the GPU
The website tried to fetch live data from the sleeping backend on every visit — a 4-minute wait, then an error page.
Fix, and this became the doctrine: everything known — the slide map, its tiles, every verdict — is pre-computed and served as plain files. **Only your uploaded, unknown image wakes the GPU.** The site got faster and cheaper at the same time.
## 4. The 65-gigabyte mistake
To show a whole microscope slide, the code decoded the image at full original resolution: a 65-gigabyte request on a 62-gigabyte machine. The fix was one level down the slide's own pyramid: the same view, 56 megabytes.
## 5. The refuse-on-purpose feature
Point the demo at tissue from an organ it never studied and it **refuses** — visibly, with reasons. Red means "confidently wrong". Amber means "declined, safe". Green means "match".
In this domain, a confident wrong answer is the expensive kind. Refusal is a feature.
## The ledger
175 commits. Six days. One GPU. Zero cloud bill.
The series, in order: small and specific beat big and general · the gate caught what exams missed · physics fixed the colors · a forbidden model taught legally · the committee lost and shipped anyway · and it all serves from under my desk.
Every number in every post traces to a re-runnable artifact. No half-data. That is the whole method.
Live demo (runs on my own GPU): **histogate.vercel.app** · Weights and full measured results are public: **huggingface.co/riju279/histogate** · Everything else: **github.com/hr1juldey/histogate**
