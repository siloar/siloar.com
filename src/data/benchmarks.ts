export interface BenchmarkRow {
  workload: string;
  metric: string;
  result: string;
  speedup: string;
  notes: string;
}

export const m5MaxBenchmarks: BenchmarkRow[] = [
  {
    workload: 'Speculative Verify (M=128)',
    metric: 'Verification Throughput',
    result: '26.4x baseline',
    speedup: '26.4x',
    notes: 'vs upstream jundot/omlx@7ddbe4b',
  },
  {
    workload: 'Agentic Decode',
    metric: 'Output Tokens / sec',
    result: '2,119 tok/s',
    speedup: '8.6x',
    notes: '8-bit quantized Apple M5 Max',
  },
  {
    workload: 'Batched Serving (c=4)',
    metric: 'Aggregate Decode',
    result: '3.9x baseline',
    speedup: '3.9x',
    notes: 'Continuous batching under load',
  },
  {
    workload: 'Prefill',
    metric: 'Prompt Tokens / sec',
    result: '6,600 tok/s',
    speedup: '—',
    notes: 'Apple M5 Max 8-bit fork',
  },
  {
    workload: 'Cold Model Load',
    metric: 'Time to Ready',
    result: '2.2x faster',
    speedup: '2.2x',
    notes: '2,109/2,109 tests · 100% lossless parity',
  },
];

export const rtx5090Benchmarks: BenchmarkRow[] = [
  {
    workload: 'Verbatim Edit (DFlash2)',
    metric: 'Effective Decode',
    result: '5,919 tok/s',
    speedup: 'SM120 + DFlash2',
    notes: 'Qwen4-35B-A3B-NVFP4 + Wide ContextCopy',
  },
  {
    workload: '4K Prompt Prefill',
    metric: 'Prefill Throughput',
    result: '28,600 tok/s',
    speedup: 'SM120 NVFP4',
    notes: 'RTX 5090 D (SM120) custom fork',
  },
  {
    workload: 'Concurrent Serving (c=8)',
    metric: 'Aggregate Decode',
    result: '1,520 tok/s',
    speedup: 'Low-M CUTLASS MoE',
    notes: 'PR #55182 + SM120 PRs + custom kernels',
  },
];
