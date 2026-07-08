---
title: "Efficient LLM Training / ParameterGolf"
summary: "Experiments in distributed multi-GPU training, custom Triton kernels, Mamba-based architectures, quantization, and parameter-efficient deployment."
year: 2026
order: 3
featured: true
stack:
  - PyTorch
  - Triton
  - LLMs
  - Mamba
  - Quantization
  - Multi-GPU
impact:
  - "Explored parameter-efficient training and deployment constraints."
  - "Tested distributed training patterns across multiple GPUs."
  - "Compared architecture and kernel decisions against practical throughput goals."
links: []
---

## Problem

Large language model work can become expensive before it becomes useful. The project explores how far careful engineering can push training and deployment efficiency without losing sight of practical constraints.

## Approach

ParameterGolf is an experimental workspace for comparing model architecture choices, training setups, quantization strategies, and custom kernels. The emphasis is on measuring tradeoffs rather than chasing model size for its own sake.

## Architecture

- PyTorch provides the training and experimentation backbone.
- Triton kernels support targeted low-level performance experiments.
- Mamba-based architectures provide an alternative sequence-modeling direction.
- Quantization and PEFT/LoRA-style methods reduce deployment and adaptation cost.
- Multi-GPU runs test scaling assumptions under real hardware constraints.

## Technical decisions

The work separates throughput, memory footprint, model quality, and deployment complexity. That separation makes it easier to see whether a decision improves the full system or only one benchmark.

## Results or impact

The experiments create a practical map of efficient training choices and the operational constraints that matter when moving from notebooks to deployable systems.

## Lessons learned

Efficiency is a systems property. Kernels, architecture, data movement, quantization, and evaluation all interact, and the best decision depends on the deployment target as much as the training run.
