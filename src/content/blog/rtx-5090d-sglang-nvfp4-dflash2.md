---
title: "Tuning SGLang on RTX 5090 D (SM120): 5,919 tok/s Verbatim Edit with NVFP4 + DFlash2"
description: "Combining SM120 PRs, custom low-M CUTLASS MoE kernels, and Wide ContextCopy for Qwen4-35B-A3B-NVFP4 serving."
pubDate: 2026-12-17
tags: ["NVIDIA SM120", "RTX 5090 D", "SGLang", "NVFP4", "CUTLASS"]
repoName: "sglang-rtx5090-opt"
repoUrl: "https://github.com/siloar/sglang-rtx5090-opt"
readingTime: "4 min read"
---

Blackwell consumer silicon (SM120) paired with NVFP4 quantization unlocks dramatic single-GPU throughput for sparse MoE models — provided the low-batch kernels and speculative decoding path are tuned for the architecture.

`sglang-rtx5090-opt` builds on `sgl-project/sglang` (incorporating PR `#55182` and SM120 PRs) with custom low-M CUTLASS MoE kernels and Wide ContextCopy for `Qwen4-35B-A3B-NVFP4 + DFlash2`.

## Headline Numbers on RTX 5090 D (SM120)

| Benchmark | Measured Throughput |
| :--- | :--- |
| Verbatim Edit (DFlash2) | **5,919 tok/s** |
| 4K Prompt Prefill | **28.6K tok/s** |
| Concurrent Decode (`c=8`) | **1,520 tok/s** |

## Why Low-M MoE & Wide ContextCopy Matter

In interactive coding and multi-turn agent serving, batch sizes are frequently small (`c=1` to `c=8`), where generic high-M GEMM schedules underutilize SM120 tensor cores. Pairing low-M CUTLASS MoE dispatch with Wide ContextCopy keeps speculative verification saturated without stalling on memory movement.

Full commits and build instructions live in `siloar/sglang-rtx5090-opt`.
