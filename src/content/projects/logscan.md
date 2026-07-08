---
title: "Logscan"
summary: "An end-to-end log analysis and anomaly detection system combining ETL pipelines, machine learning, automated retraining, and Streamlit dashboards."
year: 2026
order: 1
featured: true
stack:
  - Airflow
  - Docker
  - Streamlit
  - Optuna
  - ML
  - MLOps
impact:
  - "Built an end-to-end path from raw logs to anomaly review."
  - "Automated retraining hooks so model updates can be repeated safely."
  - "Designed dashboards around triage, not chart decoration."
links: []
---

## Problem

Operational logs contain useful signals, but they are noisy, inconsistent, and difficult to review manually. The goal was to turn repeated log inspection into a measured workflow: ingest data, detect unusual patterns, surface the evidence, and make model updates repeatable.

## Approach

Logscan treats anomaly detection as a pipeline problem first and a model problem second. The system extracts and normalizes log events, builds features, trains candidate models, evaluates thresholds, and publishes results into a Streamlit dashboard for review.

## Architecture

- Airflow orchestrates ingestion, feature generation, training, and refresh jobs.
- Docker keeps local and deployment environments aligned.
- Optuna runs structured model and threshold experiments.
- Streamlit presents anomalies with enough context for review and prioritization.

## Technical decisions

The implementation favors explainable intermediate artifacts over a single opaque score. Pipeline stages write reviewable outputs, the dashboard separates severity from confidence, and retraining is automated only after the evaluation path is reproducible.

## Results or impact

The project reduces repeated manual scanning and creates a stronger feedback loop between data quality, modeling, and operational review.

## Lessons learned

Useful anomaly systems need more than model accuracy. They need stable data contracts, visible failure modes, and dashboards that help a user decide what to inspect next.
