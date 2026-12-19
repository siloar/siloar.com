---
title: "Pushing Apple M5 Max to 2,119 tok/s Agentic Decode in oMLX"
description: "How 26 gated commits on top of jundot/omlx delivered a 26.4x M=128 verify speedup, 8.6x agentic decode, and 100% lossless parity across 2,109 tests."
pubDate: 2026-12-16
tags: ["Apple Silicon", "M5 Max", "oMLX", "Speculative Decoding"]
repoName: "omlx-m5max-opt"
repoUrl: "https://github.com/siloar/omlx-m5max-opt"
readingTime: "4 min read"
---

Local coding agents behave very differently from chat benchmarks. Instead of generating free-form prose from scratch, agentic loops spend most of their time verifying long stretches of structured edits, tool payloads, and near-verbatim code diffs.

In `omlx-m5max-opt`, I forked `jundot/omlx` at upstream commit `7ddbe4b` (including PR `#6026`) and systematically targeted the real bottlenecks on Apple M5 Max 8-bit serving.

## Measured Results vs. Upstream (`7ddbe4b`)

| Workload | Result | Speedup |
| :--- | :--- | :--- |
| M=128 Verify | 26.4x upstream | **26.4x** |
| Agentic Decode | **2,119 tok/s** | **8.6x** |
| Batched Decode (`c=4`) | 3.9x upstream | **3.9x** |
| Cold Load | 2.2x faster | **2.2x** |
| Prefill | **6.6k tok/s** | — |

## Engineering Discipline: Zero-Drift Parity

Every optimization in the fork was landed as a gated commit (26 commits total, `+15.8k / -1.1k` LOC across 45 files) backed by:

- **2,109 / 2,109** passing unit and integration tests.
- **100% lossless greedy & speculative rollback parity** against upstream outputs.

If you are running local agent loops on Apple Silicon, the full diff and reproducible test suite are open in `siloar/omlx-m5max-opt`.
