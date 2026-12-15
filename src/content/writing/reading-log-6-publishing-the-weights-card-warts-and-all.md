---
title: "Reading Log #6 — Publishing the weights: card, warts, and all."
date: 2026-12-06
minutes: 2
canonical: "https://dev.to/hr1juldey/reading-log-6-publishing-the-weights-card-warts-and-all-mo6"
tags: ["machinelearning","ai","opensource","beginners"]
excerpt: "Reading Log — a serialized research diary. One system, one gaming GPU, one week of public benchmarks:..."
---
**Reading Log** — a serialized research diary. One system, one gaming GPU, one week of public benchmarks: what broke, what was falsified, and the day it learned to read real paper. Eight episodes, one per day. All numbers are dated and signed with commits in the open repo.
The adapted model is now downloadable. Weights, result tables, and the model card are live on Hugging Face — and the publication itself was verified programmatically, the same way everything else in this project is: not declared, checked.
Publishing a model responsibly turned out to be its own checklist:
- **The card carries the warts.** Not just 95.89 on receipts — the two benchmarks where it loses (39.8 and 34.1), printed in the same card as the win. The coin-flip week is part of the artifact’s identity.- **The predecessor is preserved.** The pre-adaptation weights stay available, clearly versioned, so anyone can reproduce the entire 51-to-96 delta themselves. A result you cannot roll back to is a result you cannot verify.- **The chronology is contractual.** The write-up follows a no-dilution rule: what happened, in order, with its commit dates — failures first, exactly as they happened. The origin prompt that started the run is preserved verbatim in the repo.- **One honest deferral.** Recalibrating the confidence numbers was attempted twice externally and failed twice; the card says "deferred" with the reasons, not silence. A known weakness written down is worth more than a strength implied.## Why this matters
Most model releases show you the highlight reel. This release is a scoreboard: one large win, two printed losses, one deferred fix, and every number traceable to a commit. That is not modesty — it is the only kind of result a stranger can actually build on.
Tomorrow: the paper that came out of this week — three failure modes, one method, written from the record in a single night.
Everything cited here is dated and signed with its commit in the public repo: **github.com/hr1juldey/drishyam-1** — benchmark ledger in artifacts/, decision log in docs/.
