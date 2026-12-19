export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: 'Inference & Kernels' | 'Agent & MCP' | 'Multimodal Systems';
  repoUrl: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  stack: string[];
  summary: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: 'omlx-m5max-opt',
    name: 'omlx-m5max-opt',
    tagline: 'Apple M5 Max 8-bit inference fork of oMLX with lossless speculative & agentic decode speedups.',
    category: 'Inference & Kernels',
    repoUrl: 'https://github.com/siloar/omlx-m5max-opt',
    featured: true,
    metrics: [
      { label: 'Agentic Decode', value: '2,119 tok/s (8.6x)' },
      { label: 'M=128 Verify', value: '26.4x vs upstream' },
      { label: 'Prefill', value: '6.6k tok/s' },
      { label: 'Test Parity', value: '2,109 / 2,109' },
    ],
    stack: ['Python', 'MLX', 'Apple Silicon M5 Max', 'Speculative Decoding', 'KV Cache'],
    summary:
      'An independent Apple M5 Max performance-engineering fork of jundot/omlx (branched from upstream 7ddbe4b). Across 26 gated commits (+15.8k / -1.1k LOC across 45 files), every optimization is validated by 2,109/2,109 tests and 100% lossless greedy & speculative rollback parity.',
    highlights: [
      '26.4x speedup on M=128 verification throughput compared against upstream 7ddbe4b.',
      '8.6x faster agentic decode reaching 2,119 tok/s, plus 3.9x speedup on c=4 batched serving.',
      '2.2x faster cold load and 6.6k tok/s prefill on Apple M5 Max 8-bit workloads.',
      'Strict regression gating with full lossless greedy and speculative rollback parity.',
    ],
  },
  {
    slug: 'sglang-rtx5090-opt',
    name: 'sglang-rtx5090-opt',
    tagline: 'RTX 5090 D (SM120) fork of SGLang tuned for Qwen4-35B-A3B-NVFP4 + DFlash2.',
    category: 'Inference & Kernels',
    repoUrl: 'https://github.com/siloar/sglang-rtx5090-opt',
    featured: true,
    metrics: [
      { label: 'Verbatim Edit', value: '5,919 tok/s' },
      { label: '4K Prefill', value: '28.6K tok/s' },
      { label: 'Batched (c=8)', value: '1,520 tok/s' },
      { label: 'Target Arch', value: 'SM120 / NVFP4' },
    ],
    stack: ['Python', 'CUDA', 'CUTLASS MoE', 'SGLang', 'NVFP4', 'DFlash2'],
    summary:
      'High-throughput NVIDIA RTX 5090 D (SM120) fork of sgl-project/sglang combining PR #55182, SM120 kernel optimizations, custom low-M CUTLASS MoE kernels, and Wide ContextCopy for Qwen4-35B-A3B-NVFP4 + DFlash2 serving.',
    highlights: [
      '5,919 tok/s verbatim edit throughput powered by DFlash2 speculative decoding.',
      '28.6K tok/s 4K prefill throughput and 1,520 tok/s aggregate decode at concurrency c=8.',
      'Custom low-M CUTLASS MoE and Wide ContextCopy kernels tailored to SM120.',
    ],
  },
  {
    slug: 'fast-host-mcp',
    name: 'fast-host-mcp',
    tagline: 'Ultra-low-latency macOS local host, browser, and desktop automation MCP server suite.',
    category: 'Agent & MCP',
    repoUrl: 'https://github.com/siloar/fast-host-mcp',
    featured: true,
    metrics: [
      { label: 'Transport', value: '0-hop loopback' },
      { label: 'Platform', value: 'macOS native' },
      { label: 'Capabilities', value: 'FS · SH · PY · Ego' },
      { label: 'Gateway', value: 'Optional OAuth' },
    ],
    stack: ['Python', 'MCP', 'macOS', 'Chromium / Ego', 'FastAPI', 'OAuth'],
    summary:
      'A local-first MCP server suite engineered for zero-hop macOS execution: file system transactions with checkpointing, sandboxed shell and persistent Python SDK sessions, Space-isolated Chromium automation, and an optional OAuth cloud gateway.',
    highlights: [
      '0-hop loopback execution eliminates cloud proxy latency and cross-site egress bottlenecks.',
      'Project-isolated workspace model with automatic snapshots, diff checkpoints, and concurrent-edit detection.',
      'Unified tool surface spanning filesystem, shell, persistent Python runtime, Vision OCR, and isolated browser automation.',
    ],
  },
  {
    slug: 'tapread',
    name: 'TapRead',
    tagline: 'Offline + streaming AI English textbook point-and-read pipeline with zero-drift SVG reader.',
    category: 'Multimodal Systems',
    repoUrl: 'https://github.com/siloar/TapRead',
    featured: false,
    metrics: [
      { label: 'Layout + OCR', value: 'PP-DocLayoutV3 + OCRv6' },
      { label: 'Reading Order', value: 'XY-Cut++ + LLM veto' },
      { label: 'Voice Engine', value: 'Kokoro-82M Opus' },
      { label: 'Frontend', value: 'Vue 3 SVG' },
    ],
    stack: ['Python', 'PP-DocLayoutV3', 'PP-OCRv6', 'Kokoro-82M', 'Vue 3', 'SVG'],
    summary:
      'An AI-powered English textbook point-and-read system combining document layout analysis, OCR, XY-Cut++ reading order with an LLM veto gate, dual-accent Kokoro-82M Opus audio sprites, and a pixel-accurate Vue 3 SVG reader.',
    highlights: [
      'End-to-end document understanding using PP-DocLayoutV3, PP-OCRv6, and XY-Cut++ reading order.',
      'LLM veto gate filters layout anomalies before audio sprite generation.',
      'Zero-drift Vue 3 SVG overlay synchronized with Kokoro-82M dual-accent Opus audio.',
    ],
  },
  {
    slug: 'harmonize3d',
    name: 'Harmonize3D',
    tagline: 'Local 3D-to-image AI rendering agent & workbench with deterministic structure channels.',
    category: 'Multimodal Systems',
    repoUrl: 'https://github.com/siloar/Harmonize3D',
    featured: false,
    metrics: [
      { label: 'Channels', value: 'RGB/Depth/Normal/Edge/Mask' },
      { label: '3D Model', value: 'Hunyuan3D 2.1' },
      { label: 'Verification', value: 'Position-lock check' },
    ],
    stack: ['Python', 'Blender', 'Hunyuan3D 2.1', 'Computer Vision', 'AI Agents'],
    summary:
      'A local 3D-to-image AI rendering workbench combining deterministic Blender white-model structure channels (RGB, depth, normal, edge, mask), Hunyuan3D 2.1, and automated position-lock verification.',
    highlights: [
      'Exports aligned multi-channel geometry buffers directly from Blender white models.',
      'Integrates Hunyuan3D 2.1 for local 3D asset generation and look-dev.',
      'Automated position-lock verification catches geometric drift across rendered iterations.',
    ],
  },
  {
    slug: 'palcraft-fusion',
    name: 'PalCraft Fusion',
    tagline: 'Experimental Palworld × Minecraft bridge with AI base management and MCP tooling.',
    category: 'Agent & MCP',
    repoUrl: 'https://github.com/siloar/palcraft-fusion',
    featured: false,
    metrics: [
      { label: 'Primary Lang', value: 'Lua + Tooling' },
      { label: 'Integration', value: 'MCP + Live Storage' },
    ],
    stack: ['Lua', 'MCP', 'Game Modding', 'AI Agents'],
    summary:
      'Experimental cross-game bridge exploring AI-driven base management, live inventory synchronization, native rendering hooks, and MCP tooling between Palworld and Minecraft.',
    highlights: [
      'Exposes live game-world storage and base state to AI agents via MCP tools.',
      'Portable experimental architecture for game-loop automation and native hooks.',
    ],
  },
];
