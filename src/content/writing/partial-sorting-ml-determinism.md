---
title: "When partial sorting affects ML determinism"
summary: "How top-k operations and partial sorting can change the apparent stability of model behavior."
publishedDate: 2026-06-02
tags:
  - ML
  - Sorting
  - Reproducibility
---

Partial sorting is often faster, but deterministic expectations need to account for how ties and candidate windows are handled.
