---
title: "Tie-breaking in nearest neighbors"
summary: "A short note on why equal distances can still produce surprising neighbor orderings."
publishedDate: 2026-06-18
tags:
  - scikit-learn
  - Determinism
  - Debugging
---

When distances tie, the sorting path matters. A useful reproduction makes the data, metric, algorithm, and expected ordering explicit.
