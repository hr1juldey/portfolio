---
title: "The textbook said: combine them. The scoreboard said: don't."
date: 2026-12-01
minutes: 2
canonical: "https://dev.to/hr1juldey/the-textbook-said-combine-them-the-scoreboard-said-dont-32lc"
tags: ["machinelearning","ai","datascience","programming"]
excerpt: "The textbook move: two strong models, average their answers, accuracy goes up. Committees beat..."
---
The textbook move: two strong models, average their answers, accuracy goes up. Committees beat individuals. Everyone says so.
I had two — my shipping model, and the strong older one from before the color fix. I did the homework first, properly:

- Their mistakes barely overlapped — good, committees need members who err differently.- The averaging tricks were safe for this data.- There was measurable signal in the patches where the two disagreed.- Then the exam: combined, **97.24%** on the standard benchmark. The bar to ship: 97.5%. FAIL.- On real scanner images, the older member dragged the pair to **95.51%** — worse than the shipping model alone.- Expert grading landed between the two members. A compromise average.
## Why the committee lost
The members were not peers. One had learned cleaned-up colors; one had learned real scanner colors, the physics way.
Where the older one was confidently wrong about color, it out-voted the one that had learned the truth.
A committee is only as good as its members' independence — and "independent" has to mean **trained on the same reality**, not merely trained separately.
## What shipped instead
The single physics-trained model stayed. The failed committee went into the results file with the same rigor as a pass — numbers, artifacts, commit history.
And I shipped the piece I trust most: an honest "not sure". When the model answers, it is **99.24% correct**, with that guarantee measured on data it never saw, at **90% coverage** — and when it is unsure, it hands back a short list of possibilities it is 90% certain contains the truth, and says that is what it is doing.
Negative results deserve artifacts. Otherwise every team quietly re-runs the same bad idea and pays the same two days I paid.
You just read why. It cost me two days. It costs you two minutes.
Live demo (runs on my own GPU): **histogate.vercel.app** · Weights and full measured results are public: **huggingface.co/riju279/histogate** · Everything else: **github.com/hr1juldey/histogate**
