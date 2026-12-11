export type CertCategory = "all" | "ibm" | "upskillist" | "cognitive";
export type LeetLang = "python" | "cpp";
export type PublicationType = "patent" | "journal" | "conference" | "article";
export type Level = "hard" | "medium" | "easy";
export type SectionId = "home" | "about" | "featured" | "experience" | "projects" | "education" | "certifications" | "journey" | "awards" | "publications" | "leetcode" | "contact";

export type MediaItem = {
  type: "image" | "video";
  src: string;
};

export type AmbientParticle = {
  id: number;
  size: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
};

export type DemoWindowProps = {
  title: string;
  demoVideo: string;
  enableBackdrop: boolean;
};

export const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export const RESUME_URL = "https://drive.google.com/drive/folders/1kal17Oslo4xXaKa7F97Hug0hpRGmilsP?usp=sharing";
export const UPWORK_URL = "https://www.upwork.com/freelancers/~01416572567f057850";

export const navItems: Array<{ label: string; id: SectionId }> = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Featured", id: "featured" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Journey", id: "journey" },
  { label: "Awards", id: "awards" },
  { label: "Publications", id: "publications" },
  { label: "Problem Solving", id: "leetcode" },
  { label: "Contact", id: "contact" },
];

export const roles = ["Systems programmer focused on CUDA, AI infrastructure, and low-level security", "GPU Engineer", "AI Infrastructure Builder", "Firmware Security Researcher"];

export const oneMinuteProfile = [
  "Identity: Systems programmer focused on CUDA, AI infrastructure, and low-level security.",
  "Current status: BTech CSE (DS&AI), 2024-2028.",
  "Objective: Research internship / systems-AI engineering roles.",
];

export const techTape = [
  "CUDA",
  "C++",
  "Systems Programming",
  "AI Infrastructure",
  "Security Research",
  "x86 Assembly",
  "LLM Runtime",
  "Performance Engineering",
];

export const certifications = [
  {
    title: "Certificate of Participation IBM TechXchange Dev Day: Open Source LLMs",
    date: "Apr 2025",
    issuer: "BeMyApp",
    credentialId: "d2f3b9d7-ab33-42bf-84fb-a4ae3f9b4175",
    category: "ibm" as const,
    link: "https://www.virtualbadge.io/certificate-validator?credential=d2f3b9d7-ab33-42bf-84fb-a4ae3f9b4175",
  },
  {
    title: "Python Programming",
    date: "Apr 2025",
    issuer: "Upskillist",
    credentialId: "hr4yknf5r3j90hr4yknvof3vog4fz0ev",
    expiry: "Apr 2030",
    category: "upskillist" as const,
    link: "https://www.upskillist.com/certificate/en/xUJHa4cH/hr4yknf5r3j90hr4yknvof3vog4fz0ev",
  },
  {
    title: "Certificate of Completion - I built a virtual agent at IBM TechXchange Dev Day: Virtual Agents",
    date: "Jan 2025",
    issuer: "BeMyApp",
    credentialId: "05a22f34-8ed5-470c-a622-3dadf595b0d1",
    category: "ibm" as const,
    link: "https://www.virtualbadge.io/certificate-validator?credential=05a22f34-8ed5-470c-a622-3dadf595b0d1",
  },
  {
    title: "Certificate of Participation IBM TechXchange Dev Day: Virtual Agents",
    date: "Jan 2025",
    issuer: "BeMyApp",
    credentialId: "caf6871f-2a59-4917-b885-8cd9f1d7f244",
    category: "ibm" as const,
    link: "https://www.virtualbadge.io/certificate-validator?credential=caf6871f-2a59-4917-b885-8cd9f1d7f244",
  },
  {
    title: "HR Employee Management",
    date: "Dec 2024",
    issuer: "Upskillist",
    credentialId: "h7yfn8gjv95ug3h7yfn8ghsvcc2hhn06",
    category: "upskillist" as const,
    link: "https://www.upskillist.com/certificate/en/Y9OtG03u/h7yfn8gjv95ug3h7yfn8ghsvcc2hhn06",
  },
  {
    title: "Python Programming",
    date: "Nov 2024",
    issuer: "Upskillist",
    credentialId: "tztkmxu7rrpy15l3rmp4tztkmvb5zm1p",
    category: "upskillist" as const,
    link: "https://www.upskillist.com/certificate/en/O4cfI79Y/tztkmxu7rrpy15l3rmp4tztkmvb5zm1p",
  },
  {
    title: "Python Programming",
    date: "Nov 2024",
    issuer: "Upskillist",
    credentialId: "qp2mv6b9u56fxnrbqp2mv88xb56cb51r",
    category: "upskillist" as const,
    link: "https://www.upskillist.com/certificate/en/aYIhzb33/qp2mv6b9u56fxnrbqp2mv88xb56cb51r",
  },
  {
    title: "Prompt Engineering for Everyone",
    date: "Nov 2024",
    issuer: "Cognitive Class",
    credentialId: "0f6d92b1f2914b37b84376196d1d1cf7",
    category: "cognitive" as const,
    link: "https://courses.cognitiveclass.ai/certificates/0f6d92b1f2914b37b84376196d1d1cf7",
  },
  {
    title: "Python 101 for Data Science",
    date: "Nov 2024",
    issuer: "Cognitive Class",
    credentialId: "c1b9df1d0bcd441591445a981b28e75c",
    category: "cognitive" as const,
    link: "https://courses.cognitiveclass.ai/certificates/c1b9df1d0bcd441591445a981b28e75c",
  },
];

export type PinnedItem = {
  title: string;
  period: string;
  image?: string;
  fullWidth?: boolean;
  summary: string;
  details: string[];
  links: Array<{ label: string; href: string }>;
};

export const pinnedItems: PinnedItem[] = [
  {
    title: "ETHGlobal 2.0 Mumbai — DarkTrace",
    period: "Nov 2026",
    image: "/images/journey/ethglobal-mumbai/WhatsApp Image 2026-12-11 at 00.25.47 (1).jpeg",
    summary:
      "Built DarkTrace in 36 hours at ETHGlobal 2.0 in Mumbai: a post-trade MEV forensics and automated restitution engine that pays sandwich-attack victims back in native USDC.",
    details: [
      "Uniswap Foundation: Built custom Uniswap v4 hooks on Base Sepolia using EIP-1153 block-scoped transient storage to passively track intra-block tick movements without taxing normal swaps.",
      "Arkiv: Integrated @arkiv-network/sdk to seal every extraction receipt as a tamper-evident proof on the Arkiv Rabdi ledger with live provenance.",
      "Arc: Used Arc Studio to deploy SimulationRegistry and RebateVault on the Arc Testnet for beneficiary-gated native USDC restitution.",
    ],
    links: [
      { label: "Live App", href: "https://darktrace-lovat.vercel.app/" },
      { label: "GitHub", href: "https://github.com/samudragupto/darktrace" },
      { label: "ETHGlobal Showcase", href: "https://ethglobal.com/showcase/darktrace-2d5jk" },
    ],
  },
  {
    title: "Speaker — PyCon Africa 2026 (Kampala, Uganda)",
    period: "Oct 2026",
    summary:
      "Delivered a main-track talk on Detecting Firmware Implants with Python-Assisted Bare-Metal Forensics, demonstrating workflows to catch implants that evade OS-resident security tools.",
    details: [
      "Delivered a main-track talk on identifying firmware-level implants that evade conventional OS-resident security tools.",
      "Demonstrated Python-assisted workflows for firmware-image acquisition, binary comparison, and analysis of low-level persistence mechanisms.",
    ],
    links: [{ label: "Talk Recording", href: "https://youtu.be/sXrHpbm8WFg?si=FR6eVCOiSHJNLZw_" }],
  },
  {
    title: "RegPilot - Top 10 Finalist, GenAI Zurich Hackathon 2026",
    period: "2026",
    summary:
      "Selected in the final rounds from 93 submissions. Participation and final pitch were remote, not onsite in Switzerland. RegPilot is a GenAI-powered compliance analysis system for Swiss finance with privacy-first and local-first design principles.",
    details: [
      "Designed the solution for regulatory interpretation workflows where sensitive financial context cannot leave controlled environments.",
      "Focused on practical analysis flow: policy parsing, requirement mapping, and actionable compliance guidance for teams.",
      "Built and presented as Team RegPilot during the final rounds against top projects from the global submission pool.",
    ],
    links: [
      { label: "GitHub", href: "https://lnkd.in/g2hNyVW9" },
      { label: "Devpost", href: "https://lnkd.in/g37AGqY3" },
      { label: "Pitch Video", href: "https://youtu.be/Ppa2-2N4lgE" },
      { label: "Remote Final Pitch", href: "https://youtu.be/EPoxws-Iv0o" },
    ],
  },
  {
    title: "AAIMB 2026 Conference Presentation - S.A. Engineering College",
    period: "2026",
    summary:
      "Presented research on a hybrid deep-learning framework for sentiment analysis and pattern recognition in social media. Shared methodology, ablation findings, and deployment metrics in a peer research setting.",
    details: [
      "Paper: A Hybrid Deep Learning Framework for Sentiment Analysis and Pattern Recognition in Social Media (BiLSTM + CNN + attention).",
      "Reported Sentiment140 performance: 94.2% accuracy, 93.8% precision, 94.4% recall, 94.1% F1, with 4-6% improvement over prior baselines.",
      "Efficiency findings highlighted 2.2ms inference latency, 450 samples/sec throughput, and a smaller/faster profile than larger transformer baselines.",
    ],
    links: [
      { label: "Conference Video", href: "https://www.youtube.com/watch?v=0dUQILDT_Cg" },
      {
        label: "Presentation Slides",
        href: "https://github.com/samudragupto/Hybrid-Sentiment-Analysis-Presentation/tree/main/presentation",
      },
    ],
  },
  {
    title: "PROMPTWARS X HACKARENA 2026 — 1st Place Winner (₹10,000)",
    period: "1 Oct 2026",
    image: "/images/awards/promptwarsdrmgr/igexport-Dd-MOv6EtFT-6.webp",
    fullWidth: true,
    summary:
      "Secured 1st Place (₹10,000) out of 242 participants, 172 project submissions, and 10 shortlisted finalist teams in a 4-hour AI product sprint organized by the Department of Data Science, Dr. M.G.R. Educational and Research Institute alongside Google for Developers and Hack2Skill.",
    details: [
      "Built and shipped a working AI product in under 240 minutes with zero room for hallucinations, razor-sharp prompt architecture, and ruthless prioritization.",
      "Vibe Coding with Engineering Rigor: paired fast AI-assisted development with defensive prompt design and strict edge-case handling.",
      "Speed is a Feature: translated raw ideas into complete working user journeys in under 4 hours through clear system design.",
    ],
    links: [],
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  location: string;
  details: string[];
  skills?: string[];
  links: Array<{ label: string; href: string }>;
};

export const experienceSections: Array<{
  key: "hackathon" | "leadership" | "internship";
  title: string;
  entries: ExperienceEntry[];
}> = [
  {
    key: "hackathon",
    title: "Hackathon",
    entries: [
      {
        role: "ETHGlobal 2.0 Mumbai (36-Hour Build) — DarkTrace",
        org: "ETHGlobal Mumbai",
        period: "5-7 Nov 2026",
        location: "Mumbai, Maharashtra, India",
        details: [
          "Built DarkTrace, a post-trade MEV forensics and automated restitution engine that pays sandwich-attack victims back.",
          "Implemented custom Uniswap v4 hooks on Base Sepolia using EIP-1153 block-scoped transient storage, @arkiv-network/sdk proofs on the Arkiv Rabdi ledger, and Arc Studio SimulationRegistry + RebateVault on Arc Testnet for native USDC restitution.",
        ],
        skills: ["Solidity", "Uniswap v4", "EIP-1153", "Arkiv SDK", "Arc Studio", "Web3"],
        links: [
          { label: "Live App", href: "https://darktrace-lovat.vercel.app/" },
          { label: "GitHub", href: "https://github.com/samudragupto/darktrace" },
          { label: "ETHGlobal Showcase", href: "https://ethglobal.com/showcase/darktrace-2d5jk" },
        ],
      },
      {
        role: "1st Place Winner (₹10,000) — PROMPTWARS X HACKARENA 2026",
        org: "Dept. of Data Science, Dr. M.G.R. Educational and Research Institute · Google for Developers · Hack2Skill",
        period: "1 Oct 2026",
        location: "Chennai, Tamil Nadu, India",
        details: [
          "Secured 1st Place (₹10,000) out of 242 participants across 172 project submissions and 10 shortlisted finalist teams in a 4-hour AI build.",
          "Combined rapid AI-assisted prototyping with defensive prompt architecture, edge-case handling, and clear system design under a 240-minute deadline.",
        ],
        skills: ["Prompt Architecture", "AI Systems", "Rapid Prototyping", "Edge-Case Engineering"],
        links: [],
      },
      {
        role: "Top 10 Finalist - GenAI Zurich Hackathon 2026 (Remote)",
        org: "RegPilot",
        period: "2026",
        location: "Remote participation",
        details: [
          "Reached the final rounds from 93 submissions with a privacy-first compliance analysis platform for Swiss finance.",
          "Focused on local-first architecture, regulatory mapping workflows, and actionable compliance guidance using GenAI.",
          "Presented in remote final rounds; participation was fully remote and not onsite in Switzerland.",
        ],
        links: [
          { label: "GitHub", href: "https://lnkd.in/g2hNyVW9" },
          { label: "Devpost", href: "https://lnkd.in/g37AGqY3" },
          { label: "Pitch Video", href: "https://youtu.be/Ppa2-2N4lgE" },
          { label: "Remote Final Pitch", href: "https://youtu.be/EPoxws-Iv0o" },
        ],
      },
    ],
  },
  {
    key: "leadership",
    title: "Leadership",
    entries: [
      {
        role: "Joint Secretary Elect",
        org: "The Institution of Engineers (India)",
        period: "Apr 2025 - Present",
        location: "Chennai, Tamil Nadu, India",
        details: [
          "Elected as Joint Secretary for IEI activities at Dr. M.G.R. Educational and Research Institute.",
          "Supporting student engineering initiatives, chapter coordination, and technical engagement programs.",
        ],
        links: [],
      },
    ],
  },
  {
    key: "internship",
    title: "Internship",
    entries: [
      {
        role: "Research Intern",
        org: "Indian Institute of Technology, Madras",
        period: "Nov 2026 - Present",
        location: "Chennai, Tamil Nadu, India · On-site",
        details: [
          "Research internship focused on CUDA, Python, cuBLAS, Artificial Intelligence (AI), Machine Learning, and cuTile Python.",
        ],
        skills: [
          "CUDA",
          "Python (Programming Language)",
          "cuBlas",
          "Artificial Intelligence (AI)",
          "Machine Learning",
          "cuTile Python",
        ],
        links: [],
      },
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  featured: boolean;
  shapePhase?: 0 | 1 | 2 | 3; // Top 4 mapped to Nova particle geometries
  problem: string;
  technicalApproach: string[];
  measurableResult: string;
  tags: string[];
  skills: string[];
  github?: string;
  demo?: string;
  youtube?: string;
}

export const TOP_FEATURED_PROJECTS: ProjectItem[] = [
  // ---------------------------------------------------------------------------
  // 01 / TileMPPI (Phase 0: Particle Sphere)
  // ---------------------------------------------------------------------------
  {
    id: "tilemppi-robotics-engine",
    title: "TileMPPI: 16,384-Parallel-Universe Real-Time Robotics Control Engine",
    subtitle: "L2-Cache-Resident Trajectory Optimization for Multi-Robot Systems",
    date: "Nov 2026",
    featured: true,
    shapePhase: 0,
    problem:
      "Real-time non-convex trajectory optimization under uncertainty across high-dimensional robot dynamics suffers severe GPU memory bus thrashing and falls off L2 cache during large-scale stochastic rollouts.",
    technicalApproach: [
      "Fused stateless Philox+OU noise synthesis, SO(3) RK4 integration, 3D SDF collision barriers, and CVaR tail-risk cost into tiled kernels (TILE_K = 128), eliminating global roundtrips.",
      "Engineered 5 interchangeable execution backends: canonical NVIDIA cuda.tile (@ct.kernel), custom AST + SRAM verifier/emulator (cutile_sim), OpenAI Triton, CUDA-Graph PyTorch (FP32/FP16/FP8), and deterministic NumPy.",
      "Paired CPU 3D voxel A* global guidance with GPU MPPI across 3 kinematics platforms (6-DoF Quadrotor, 12-DoF Quadruped, 4-Drone Swarm) streamed over binary FastAPI WebSockets (TMPI) to a 120 FPS React/Three.js WebGL2 frontend.",
      "Constructed strict multi-platform CI/CD pipelines (Ubuntu, Windows, Python 3.11/3.12, Node 20, ruff, mypy --strict, bandit, pytest, Docker)."
    ],
    measurableResult:
      "Maintained total working set between 0.18 MB and 8.57 MB (fitting entirely inside RTX 4060's 32 MB L2 cache), slashed global memory traffic by 104.8x, and executed 16,384 parallel rollouts per step at real-time control frequencies.",
    tags: ["Robotics", "CUDA", "Low-Level Systems", "L2-Cache", "Three.js"],
    skills: ["CUDA", "Python", "C++", "cuda.tile", "Triton", "FastAPI", "Three.js", "Docker"],
    github: "https://github.com/samudragupto/tilemppi"
  },

  // ---------------------------------------------------------------------------
  // 02 / GENESIS (Phase 1: 4-Arm Galaxy)
  // ---------------------------------------------------------------------------
  {
    id: "genesis-gpu-ecosystem",
    title: "GENESIS: GPU-Accelerated Planetary Evolution & Ecosystem Simulator",
    subtitle: "Massive-Scale Artificial Life & Environmental Physics in Pure CUDA",
    date: "Mar 2026 – Apr 2026",
    featured: true,
    shapePhase: 1,
    problem:
      "Simulating massive artificial-life ecosystems without CPU-GPU bus bottlenecks while preserving real-time physical dynamics and neural decision-making interactivity.",
    technicalApproach: [
      "Built a full CUDA-first architecture with custom GEMM kernels evaluating 200,000+ unique agent MLPs in parallel directly from genome VRAM, bypassing cuBLAS limitations.",
      "Implemented NVIDIA Thrust parallel radix sorting and spatial hashing for O(1) neighborhood queries, dynamic clustering, and high-density collision handling.",
      "Simulated coupled environmental cellular automata: procedural Perlin noise terrain, thermal/hydraulic erosion, 2D heat diffusion, wind advection, and moisture transport over a 65k+ cell grid.",
      "Engineered on-device genetic evolution with cuRAND mutation, crossover, and distance-based speciation across 256-float genomes without host interaction."
    ],
    measurableResult:
      "Sustained ~0.35ms per macro-tick (~2,850 TPS) on an RTX 4060 with multi-stream overlap of physics, AI evaluation, and ecosystem updates with zero CPU readback.",
    tags: ["CUDA", "Simulation", "A-Life", "Neural Networks", "C++"],
    skills: ["CUDA", "C++", "NVIDIA Thrust", "Parallel Algorithms", "cuRAND", "Cellular Automata"],
    github: "https://github.com/samudragupto/genesis"
  },

  // ---------------------------------------------------------------------------
  // 03 / LLM Inference Engine (Phase 2: Torus Knot)
  // ---------------------------------------------------------------------------
  {
    id: "cuda-llm-inference-runtime",
    title: "LLM Inference Engine (CUDA/C++ Systems-Level Runtime)",
    subtitle: "Framework-Free Bare-Metal Transformer Serving Stack",
    date: "Mar 2026 – Apr 2026",
    featured: true,
    shapePhase: 2,
    problem:
      "Dynamic memory allocation overhead, KV-cache memory fragmentation, and unoptimized memory-bandwidth bottlenecks restrict autoregressive LLM decoding throughput in general-purpose deep learning frameworks.",
    technicalApproach: [
      "Engineered block-indexed paged attention with a virtualized KV-cache manager to eliminate internal memory fragmentation during variable-length continuous batching.",
      "Authored custom mixed-precision GEMM and GEMV compute kernels (FP16 + INT8) fused with RMSNorm and rotary position embedding (RoPE) forward passes.",
      "Designed a custom slab GPU memory pool allocator to completely eradicate runtime cudaMalloc latency and virtual address space fragmentation.",
      "Implemented an end-to-end token-by-token decode loop, custom BPE binary tokenizer, direct weight loader for TinyLlama, and an OpenAI-compatible non-blocking C++ HTTP server."
    ],
    measurableResult:
      "Achieved up to ~131 tokens/sec on local consumer hardware with zero runtime memory fragmentation and sub-millisecond per-token kernel dispatch overhead.",
    tags: ["LLM", "CUDA", "C++", "Paged Attention", "Inference Runtime"],
    skills: ["CUDA", "C++", "Transformer Architecture", "PagedAttention", "Memory Management", "REST APIs"],
    github: "https://github.com/samudragupto/cuda-llm-engine"
  },

  // ---------------------------------------------------------------------------
  // 04 / Vector Forth Kernel (Phase 3: Wave Field)
  // ---------------------------------------------------------------------------
  {
    id: "vector-forth-kernel",
    title: "Vector Forth Kernel: Bare-Metal x86-64 Operating System",
    subtitle: "Custom OS with SIMD-Accelerated Forth Virtual Machine",
    date: "Jan 2026 – Mar 2026",
    featured: true,
    shapePhase: 3,
    problem:
      "Modern operating system abstractions decouple developers from bare-metal hardware execution, preventing zero-overhead SIMD vector processing and low-level interrupt handling.",
    technicalApproach: [
      "Wrote a two-stage MBR bootloader transitioning execution from 16-bit Real Mode into 32-bit Protected Mode and ultimately 64-bit Long Mode.",
      "Developed higher-half 4-level paging virtual memory managers, physical frame allocators, and IDT/PIC interrupt dispatchers from scratch in C and NASM.",
      "Engineered a direct-threaded Forth virtual machine with an interactive runtime compiler, persistent disk-backed block filesystem, and visual terminal editor.",
      "Implemented SIMD-accelerated vector stack operations leveraging 128-bit XMM registers alongside PCI bus enumeration and Intel E1000 NIC MMIO drivers."
    ],
    measurableResult:
      "Cold boots to an interactive SIMD-capable Forth environment in sub-second execution times within minimal bare-metal footprint under pure QEMU and physical x86-64 hardware.",
    tags: ["OS Dev", "x86-64 Assembly", "C", "Forth", "SIMD"],
    skills: ["x86-64 Assembly", "C", "Operating Systems", "Memory Paging", "Bootloaders", "Hardware Drivers"],
    github: "https://github.com/samudragupto/vector-forth-kernel"
  }
];

export const ALL_OTHER_PROJECTS: ProjectItem[] = [
  // ---------------------------------------------------------------------------
  // 05 / DarkTrace (ETHGlobal 2.0 Mumbai)
  // ---------------------------------------------------------------------------
  {
    id: "darktrace-mev-restitution",
    title: "DarkTrace — Post-Trade MEV Forensics & Automated Restitution Engine",
    subtitle: "Uniswap v4 Hooks (EIP-1153) + Arkiv Proofs + Arc USDC Restitution (ETHGlobal Mumbai)",
    date: "Nov 2026",
    featured: false,
    problem:
      "Liquidity providers and everyday swappers lose over $1B annually to MEV sandwich attacks, while existing defenses either add heavy gas overhead to every trade or only show analytics without returning funds.",
    technicalApproach: [
      "Built custom Uniswap v4 hooks deployed on Base Sepolia using block-scoped EIP-1153 transient storage to passively track intra-block tick movements without delaying normal swaps.",
      "Integrated @arkiv-network/sdk to seal every extraction receipt as a tamper-evident proof on the Arkiv Rabdi ledger with live provenance.",
      "Used Arc Studio to generate, test, and deploy SimulationRegistry and RebateVault on the Arc Testnet, powering a beneficiary-gated native USDC restitution system."
    ],
    measurableResult:
      "Shipped end-to-end post-trade MEV detection, cryptographic proof sealing, and automated USDC victim restitution in 36 hours at ETHGlobal 2.0 Mumbai.",
    tags: ["Web3", "DeFi", "Uniswap v4", "EIP-1153", "MEV Forensics"],
    skills: ["Solidity", "Uniswap v4", "EIP-1153", "Arkiv SDK", "Arc Studio", "Base Sepolia", "USDC"],
    github: "https://github.com/samudragupto/darktrace",
    demo: "https://darktrace-lovat.vercel.app/"
  },

  // ---------------------------------------------------------------------------
  // 06 / GPU Universe Simulation
  // ---------------------------------------------------------------------------
  {
    id: "gpu-universe-sim",
    title: "GPU-Powered Real Time Universe Simulation",
    subtitle: "Barnes-Hut N-Body Gravitational Engine with CUDA/OpenGL Interop",
    date: "Mar 2026",
    featured: false,
    problem:
      "O(N²) direct gravitational force evaluations degrade performance to unplayable levels when scaling particle counts to simulate large-scale galactic collisions.",
    technicalApproach: [
      "Implemented a parallel Barnes-Hut octree spatial decomposition algorithm directly on CUDA, reducing force evaluation complexity to O(N log N).",
      "Interleaved CUDA compute with OpenGL shared Pixel and Vertex Buffer Objects (PBO/VBO) for direct zero-copy GPU memory rendering.",
      "Authored custom GLSL post-processing pipelines supporting screen-space bloom, dynamic particle velocity trails, and free-fly camera modes."
    ],
    measurableResult:
      "Maintained 60+ FPS interactive simulation and visual rendering across 100,000+ gravitational bodies on a single GPU.",
    tags: ["CUDA", "OpenGL", "C++", "Astrophysics", "Graphics"],
    skills: ["CUDA", "C++", "OpenGL", "Barnes-Hut Algorithm", "GLSL Shaders"],
    github: "https://github.com/samudragupto/universe-sim",
    youtube: "https://youtu.be/KP0aLJnDQw4"
  },

  // ---------------------------------------------------------------------------
  // 06 / PatchPilot
  // ---------------------------------------------------------------------------
  {
    id: "patchpilot-ai-copilot",
    title: "PatchPilot — AI-Powered Incident-to-PR Copilot",
    subtitle: "Automated Root-Cause Analysis and Reviewer-Ready PR Generation",
    date: "May 2026",
    featured: false,
    problem:
      "Production outage response requires tedious log correlation, manual root-cause investigations, and slow patch drafting, causing prolonged system downtime.",
    technicalApproach: [
      "Integrated IBM watsonx Granite models with Graphify-driven AST dependency graphs for multi-hypothesis debugging across large codebases.",
      "Engineered graph-traversal BFS algorithms calculating blast-radius heatmaps and module impact scores to quantify patch scope.",
      "Built a full-stack Next.js real-time event streaming pipeline using Server-Sent Events (SSE) to display explainable reasoning traces.",
      "Automated end-to-end pull request packaging, synthesizing code patches, regression unit tests, and rollback mitigation plans."
    ],
    measurableResult:
      "Slashed Mean Time to Investigate (MTTI) and PR drafting latency from hours to under 90 seconds while generating verifiable, explainable blast-radius reports.",
    tags: ["LLM", "Next.js", "watsonx", "DevOps", "Graph Analysis"],
    skills: ["TypeScript", "Next.js", "IBM watsonx", "Graph Algorithms", "SSE", "Python"],
    github: "https://github.com/samudragupto/patchpilot"
  },

  // ---------------------------------------------------------------------------
  // 07 / Q-GUARD
  // ---------------------------------------------------------------------------
  {
    id: "q-guard-ids",
    title: "Q-GUARD — AI-Powered GPU-Accelerated Intrusion Detection System",
    subtitle: "Real-Time Deep Learning Traffic Inspection with TensorRT & SHAP",
    date: "May 2026",
    featured: false,
    problem:
      "High-throughput multi-gigabit network interfaces drop packets when conventional CPU-based intrusion detection software performs deep packet analysis.",
    technicalApproach: [
      "Engineered a deep neural network packet classification pipeline accelerated on CUDA GPUs with automated threshold tuning.",
      "Exported PyTorch weights to ONNX models and built an optimized FP16 TensorRT inference pipeline via the ONNX Runtime GPU provider.",
      "Implemented automated TreeSHAP/KernelSHAP explanation pipelines providing explainable AI (XAI) feature importance plots per alert.",
      "Built an enterprise-ready containerized microservice architecture for continuous live traffic ingestion and threat isolation."
    ],
    measurableResult:
      "Achieved sub-millisecond inference latency per packet burst with ultra-low false-positive rates running on FP16 TensorRT engines.",
    tags: ["Cybersecurity", "TensorRT", "CUDA", "XAI", "ONNX"],
    skills: ["Artificial Intelligence", "CUDA", "TensorRT", "Python", "ONNX", "SHAP", "Docker"],
    github: "https://github.com/samudragupto/q-guard"
  },

  // ---------------------------------------------------------------------------
  // 08 / Fraud Investigation OpenEnv
  // ---------------------------------------------------------------------------
  {
    id: "fraud-investigation-openenv",
    title: "Fraud Investigation OpenEnv — RL Benchmark for Financial Fraud",
    subtitle: "Sequential Multi-Step Reasoning Gym for Evaluating LLM Agents",
    date: "Apr 2026",
    featured: false,
    problem:
      "Standard static classification benchmarks fail to measure an autonomous AI agent's ability to navigate complex, multi-hop financial fraud rings.",
    technicalApproach: [
      "Designed an OpenEnv-compatible reinforcement learning environment modeling fraud discovery as a sequential, evidence-driven investigation.",
      "Implemented dense reward shaping, deterministic grading baselines, and multi-account financial transaction ring generators.",
      "Integrated Meta Llama 3.1-8B-Instruct reasoning agents alongside a PyTorch temporal anomaly detection model.",
      "Packaged the entire environment into a Dockerized benchmarking suite deployed directly to Hugging Face Spaces."
    ],
    measurableResult:
      "Established a reproducible benchmark exposing structural multi-hop reasoning breakdown in baseline LLM agents versus reward-shaped policies.",
    tags: ["Reinforcement Learning", "LLM Agents", "PyTorch", "FinTech", "OpenEnv"],
    skills: ["Python", "PyTorch", "Reinforcement Learning", "Llama 3.1", "Docker", "Hugging Face"],
    github: "https://github.com/samudragupto/fraud-investigation-openenv"
  },

  // ---------------------------------------------------------------------------
  // 09 / RegPilot
  // ---------------------------------------------------------------------------
  {
    id: "regpilot-compliance-agent",
    title: "RegPilot — AI Compliance Agent for Swiss Finance",
    subtitle: "Air-Gapped On-Premise Regulatory Gap Analysis Engine",
    date: "Apr 2026",
    featured: false,
    problem:
      "Strict Swiss banking regulations (FINMA) ban external cloud API data transmission while auditing internal banking policies against large volumes of legal text.",
    technicalApproach: [
      "Built a 100% air-gapped, zero-leakage local RAG pipeline using local Meta Llama 3.1 runtimes served via Ollama.",
      "Integrated Qdrant vector database with dense semantic chunking optimized for complex bilingual Swiss legal statutes and internal PDFs.",
      "Engineered an automated semantic gap analyzer matching statutory rules to corporate policies and drafting remediation procedures.",
      "Shipped an interactive executive dashboard using Streamlit for compliance teams."
    ],
    measurableResult:
      "Successfully processed and cross-referenced dense FINMA regulatory frameworks with zero data transmission outside local memory at 0 API cost.",
    tags: ["Local AI", "RAG", "Privacy", "FinTech", "Qdrant"],
    skills: ["Python", "Meta AI (Llama)", "Qdrant", "Ollama", "RAG", "Streamlit"],
    github: "https://github.com/samudragupto/regpilot"
  },

  // ---------------------------------------------------------------------------
  // 10 / Firmware Implant Detector
  // ---------------------------------------------------------------------------
  {
    id: "firmware-implant-detector",
    title: "Firmware Implant Detector (Bare-Metal x86 Assembly)",
    subtitle: "OS-Independent Bare-Metal Bootable Firmware Forensic Tool",
    date: "Jan 2026 – Feb 2026",
    featured: false,
    problem:
      "Kernel-level rootkits and compromised operating systems intercept standard security APIs to evade forensic detection.",
    technicalApproach: [
      "Wrote a multi-stage MBR bootloader in raw NASM assembly to initialize hardware and execute directly on bare metal without an OS.",
      "Managed manual CPU mode switches between 16-bit Real Mode (BIOS interrupts) and 32-bit Protected Mode, configuring the GDT and A20 line.",
      "Implemented bare-metal CRC32 integrity verification and entropy analysis heuristics to detect encrypted and packed malicious code.",
      "Audited Interrupt Vector Tables (IVT), Option ROMs, and BIOS Data Areas (BDA) directly via memory-mapped I/O.",
      "Developed a raw disk I/O driver to write baseline cryptographic signatures to dedicated physical sectors on the USB storage drive."
    ],
    measurableResult:
      "Eliminated OS tampering risks, reliably detecting firmware implants (LoJax, MosaicRegressor) via independent physical sector verification.",
    tags: ["Cybersecurity", "Assembly", "Forensics", "x86", "Bare-Metal"],
    skills: ["x86 Assembly", "Systems Programming", "BIOS/MBR", "Reverse Engineering", "QEMU"],
    github: "https://github.com/samudragupto/firmware-implant-detector"
  },

  // ---------------------------------------------------------------------------
  // 11 / Fleet Predictive Maintenance
  // ---------------------------------------------------------------------------
  {
    id: "fleet-predictive-maintenance",
    title: "AI-Powered Predictive Maintenance System for Fleet Vehicles",
    subtitle: "Distributed Event-Driven IoT Telemetry & Fault Diagnosis Engine",
    date: "Feb 2026 – Mar 2026",
    featured: false,
    problem:
      "Unanticipated vehicle breakdowns in commercial logistics fleets result in high emergency repair expenses and fleet downtime.",
    technicalApproach: [
      "Built an event-driven telemetry ingestion engine using Apache Kafka to stream high-frequency sensor readings into FastAPI and Redis.",
      "Trained XGBoost and Scikit-Learn models to predict component degradation and detect mechanical anomalies before critical failures.",
      "Created an agentic orchestration layer automating diagnosis reporting, parts cost estimation, and service appointment scheduling.",
      "Integrated User and Entity Behavior Analytics (UEBA) to identify abusive driving patterns that accelerate mechanical wear."
    ],
    measurableResult:
      "Sub-second streaming telemetry evaluation across distributed fleets with high predictive accuracy on premature mechanical failures.",
    tags: ["Machine Learning", "Kafka", "Distributed Systems", "IoT", "FastAPI"],
    skills: ["Python", "Apache Kafka", "XGBoost", "FastAPI", "Redis", "PostgreSQL", "Docker"],
    github: "https://github.com/samudragupto/fleet-predictive-maintenance"
  },

  // ---------------------------------------------------------------------------
  // 12 / NutriScan
  // ---------------------------------------------------------------------------
  {
    id: "nutriscan-grocery-analytics",
    title: "NutriScan: AI-Powered Grocery Analytics Platform",
    subtitle: "Receipt OCR & Nutritional Optimization Platform",
    date: "Jan 2026",
    featured: false,
    problem:
      "Paper grocery receipts lack itemized nutritional breakdowns, making tracking grocery spending against health goals tedious and fragmented.",
    technicalApproach: [
      "Engineered a computer vision OCR pipeline converting unstructured, noisy receipt images into validated JSON schemas.",
      "Integrated Google Gemini Flash models to function as an automated dietary analyst proposing recipe and ingredient substitutes.",
      "Built a hybrid caching layer integrating SQLite with OpenFoodFacts and USDA REST APIs to reduce lookup latency.",
      "Deployed a Streamlit dashboard with custom CSS and interactive Plotly tracking charts inside Docker containers via GitHub Actions."
    ],
    measurableResult:
      "Extracted grocery receipt items with >95% accuracy and generated comprehensive dietary gap reports in under 2 seconds.",
    tags: ["Computer Vision", "Gemini", "Full-Stack", "OCR", "Docker"],
    skills: ["Python", "Google Gemini", "OCR", "Streamlit", "Docker", "SQLite", "Plotly"],
    github: "https://github.com/samudragupto/grocery_health_analyzer",
    demo: "https://groceryhealthanalyzer-znz9cycexnnrv9p8qcokc4.streamlit.app/"
  },

  // ---------------------------------------------------------------------------
  // 13 / Taming the LLM
  // ---------------------------------------------------------------------------
  {
    id: "taming-the-llm-testing-framework",
    title: "Taming the LLM — Testing Framework for AI Agents",
    subtitle: "Property-Based & Semantic Validation Suite for LLM Applications",
    date: "Jan 2026",
    featured: false,
    problem:
      "Non-deterministic stochastic responses from LLMs break traditional exact-match unit assertions in continuous integration pipelines.",
    technicalApproach: [
      "Authored a custom pytest plugin replacing exact-match assertions with semantic vector embedding cosine similarity metrics.",
      "Implemented property-based testing with Hypothesis to enforce schema invariance and structural boundary criteria across outputs.",
      "Constructed deterministic HTTP boundary mocking layers to isolate upstream model network variability during CI test runs.",
      "Integrated automated security validation checks detecting prompt injection attempts, harmful completions, and safety guardrail breaches."
    ],
    measurableResult:
      "Achieved 100% reproducible continuous integration pipelines for non-deterministic AI systems with automated prompt injection detection.",
    tags: ["Testing", "LLM", "Python", "Pytest", "CI/CD"],
    skills: ["Python", "pytest", "Hypothesis", "sentence-transformers", "CI/CD", "Security Guardrails"],
    github: "https://github.com/samudragupto/taming-the-llm"
  }
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...TOP_FEATURED_PROJECTS,
  ...ALL_OTHER_PROJECTS
];
export const education = [
  {
    institute: "Dr MGR Educational and Research Institute",
    degree: "Bachelor of Technology - BTech, CSE (DS&AI)",
    period: "2024 - 2028",
    logo: "/images/education/mgr-logo.png",
    short: "MGR",
  },
  {
    institute: "Delhi Public School, Siliguri",
    degree: "10+2",
    period: "2015 - 2024",
    logo: "/images/education/dps-logo.png",
    short: "DPS",
  },
];

export const technicalSkills = {
  languages: [
    "CUDA",
    "C++",
    "C",
    "Python",
    "x86-64 Assembly (NASM)",
    "TypeScript",
    "JavaScript",
    "Solidity",
    "GLSL",
    "SQL",
    "HTML/CSS",
    "Embedded C",
    "PowerShell",
  ],
  frameworks: [
    "PyTorch",
    "TensorRT",
    "ONNX Runtime",
    "OpenAI Triton",
    "cuda.tile (cuTile)",
    "NVIDIA Thrust",
    "cuBLAS",
    "cuRAND",
    "OpenGL",
    "Three.js",
    "React",
    "Next.js",
    "FastAPI",
    "Streamlit",
    "Apache Kafka",
    "XGBoost",
    "scikit-learn",
    "TensorFlow",
    "pytest",
    "Hypothesis",
    "SHAP",
    "NumPy",
    "Pandas",
    "Plotly",
    "Node.js",
  ],
  tools: [
    "Git",
    "GitHub Actions",
    "Docker",
    "QEMU",
    "Ollama",
    "Qdrant",
    "Redis",
    "PostgreSQL",
    "SQLite",
    "Arc Studio",
    "IBM watsonx",
    "Hugging Face",
    "VS Code",
    "ruff / mypy",
  ],
  domains: [
    "GPU Kernel Engineering",
    "L2-Cache Optimization",
    "LLM Inference & PagedAttention",
    "Operating Systems & Bootloaders",
    "SIMD (XMM)",
    "Bare-Metal Firmware Forensics",
    "Robotics Trajectory Optimization (MPPI)",
    "Reinforcement Learning (OpenEnv)",
    "Local RAG & AI Agents",
    "Uniswap v4 Hooks & EIP-1153",
    "MEV Forensics & Web3",
    "Distributed Systems & SSE",
    "Computer Vision & OCR",
    "Cybersecurity & IDS",
    "DS & Algorithms",
  ],
};

export interface JourneyEvent {
  id: string;
  track: "International" | "National";
  title: string;
  date: string;
  location?: string;
  summary: string;
  details: string;
  bullets?: string[];
  skills: string[];
  photos: string[];
  videos: string[];
  youtube?: string;
  links?: Array<{ label: string; href: string }>;
}

export const journeyEvents: JourneyEvent[] = [
  {
    id: "pycon-africa-2026",
    track: "International",
    title: "Speaker — PyCon Africa 2026",
    date: "Oct 2026",
    location: "Kampala, Uganda",
    summary: "Detecting Firmware Implants with Python-Assisted Bare-Metal Forensics.",
    details:
      "Main-track talk at PyCon Africa 2026 in Kampala, Uganda on identifying firmware-level implants that evade conventional OS-resident security tools.",
    bullets: [
      "Delivered a main-track talk on identifying firmware-level implants that evade conventional OS-resident security tools.",
      "Demonstrated Python-assisted workflows for firmware-image acquisition, binary comparison, and analysis of low-level persistence mechanisms.",
    ],
    skills: [
      "Technical Speaking",
      "Firmware Forensics",
      "Python",
      "Binary Analysis",
      "Bare-Metal Security",
      "PyCon Africa",
    ],
    // Drop photos in public/images/journey/pycon-africa/ and list paths below (e.g. "/images/journey/pycon-africa/1.jpg")
    photos: [
      "/images/journey/pycon-africa/1791598505392.jpg",
      "/images/journey/pycon-africa/1791997961750.jpg",
      "/images/journey/pycon-africa/1791997961790.jpg",
      "/images/journey/pycon-africa/1791997961854.jpg",
      "/images/journey/pycon-africa/1791997962153.jpg",
      "/images/journey/pycon-africa/1791997962233.jpg",
      "/images/journey/pycon-africa/1791997962380.jpg",
      "/images/journey/pycon-africa/1791997962438.jpg",
      "/images/journey/pycon-africa/1791997962496.jpg",
      "/images/journey/pycon-africa/1791997963301.jpg",
      "/images/journey/pycon-africa/1791997963343.jpg",
      "/images/journey/pycon-africa/1791997963501.jpg",
      "/images/journey/pycon-africa/1791997963837.jpg",
      "/images/journey/pycon-africa/1791997963918.jpg",
      "/images/journey/pycon-africa/IMG-20261012-WA0004.jpg",
      "/images/journey/pycon-africa/WhatsApp Image 2026-10-08 at 16.58.54 (1).jpeg",
      "/images/journey/pycon-africa/WhatsApp Image 2026-10-08 at 16.58.54.jpeg",
      "/images/journey/pycon-africa/WhatsApp Image 2026-10-17 at 16.52.00.jpeg",
    ],
    videos: [],
    youtube: "https://youtu.be/sXrHpbm8WFg?si=FR6eVCOiSHJNLZw_",
    links: [{ label: "Talk Recording", href: "https://youtu.be/sXrHpbm8WFg?si=FR6eVCOiSHJNLZw_" }],
  },
  {
    id: "malaysia",
    track: "International",
    title: "Malaysia - UCSI University & Kuala Lumpur",
    date: "3-7 Oct 2025",
    summary: "International tech exposure visit with workshops, industry interactions, and cultural learning.",
    details:
      "5-day academic exposure program with Dr. M.G.R. University. Sessions covered AI-driven cybersecurity and software development life cycle, along with CelcomDigi industry visit.",
    skills: [
      "International Collaboration",
      "AI & Cybersecurity",
      "Software Development Life Cycle",
      "Industry Exposure",
      "Cross-cultural Communication",
      "Presentation",
      "Teamwork",
      "Professional Networking",
    ],
    photos: [
      "/images/journey/malaysia/1.jpg",
      "/images/journey/malaysia/2.jpg",
      "/images/journey/malaysia/3.jpg",
      "/images/journey/malaysia/4.jpg",
      "/images/journey/malaysia/5.jpg",
      "/images/journey/malaysia/6.jpg",
    ],
    videos: ["/images/journey/malaysia/video1.mp4", "/images/journey/malaysia/video2.mp4"],
  },
  {
    id: "ethglobal-mumbai-darktrace",
    track: "National",
    title: "ETHGlobal 2.0 Mumbai — DarkTrace",
    date: "5-7 Nov 2026",
    location: "Mumbai, Maharashtra, India",
    summary: "Built DarkTrace in 36 hours: post-trade MEV forensics and automated USDC restitution engine.",
    details:
      "Built at ETHGlobal 2.0 in Mumbai (36 hours) to tackle the $1B+ annual loss from MEV sandwich attacks without taxing normal swaps. Combined Uniswap v4 hooks using EIP-1153 transient storage on Base Sepolia, @arkiv-network/sdk tamper-evident proofs on the Arkiv Rabdi ledger, and Arc Studio SimulationRegistry & RebateVault on Arc Testnet for beneficiary-gated native USDC restitution.",
    skills: [
      "Uniswap v4 Hooks",
      "EIP-1153 Transient Storage",
      "Arkiv SDK",
      "Arc Studio",
      "MEV Forensics",
      "Hackathon",
    ],
    // Drop photos in public/images/journey/ethglobal-mumbai/ and list paths below (e.g. "/images/journey/ethglobal-mumbai/1.jpg")
    photos: [
      "/images/journey/ethglobal-mumbai/WhatsApp Image 2026-12-11 at 00.25.47 (1).jpeg",
      "/images/journey/ethglobal-mumbai/WhatsApp Image 2026-12-11 at 00.25.47.jpeg",
      "/images/journey/ethglobal-mumbai/WhatsApp Image 2026-12-11 at 00.25.51.jpeg",
    ],
    videos: [],
    links: [
      { label: "Live App", href: "https://darktrace-lovat.vercel.app/" },
      { label: "GitHub", href: "https://github.com/samudragupto/darktrace" },
      { label: "ETHGlobal Showcase", href: "https://ethglobal.com/showcase/darktrace-2d5jk" },
    ],
  },
  {
    id: "stpi-chennai",
    track: "National",
    title: "STPI Chennai - Department of Data Science Industrial Visit",
    date: "08 Apr 2026",
    summary: "Industrial exposure visit to Software Technology Park of India (STPI), Taramani, Chennai.",
    details:
      "Department of Data Science organized this industrial visit for the 2024 batch at STPI, Taramani, Chennai. The visit covered STPI research initiatives, internship and placement opportunities, data center and networking infrastructure, startup incubation, and government IT-industry support programs. A technical seminar by Mr. Senthil and Mrs. Sangeetha from STPI helped students understand real IT work environments and practical career pathways.",
    skills: [
      "Industry Exposure",
      "Data Center Fundamentals",
      "Networking Infrastructure",
      "Startup Incubation Awareness",
      "Career Planning",
      "Technical Seminar Participation",
    ],
    photos: [
      "/images/journey/stpi/1.jpg",
      "/images/journey/stpi/2.jpg",
      "/images/journey/stpi/3.jpg",
      "/images/journey/stpi/4.jpg",
      "/images/journey/stpi/5.jpg",
    ],
    videos: [],
  },
  {
    id: "kerala",
    track: "National",
    title: "Kerala - IEI National Conference",
    date: "10-11 Jun 2025",
    summary: "National-level paper presentation on water sustainability and reduction strategies.",
    details:
      "Presented \"Water Footprint - Analysis & Reduction Strategies\" at IEI Kerala State Centre. Selected among national entries and published with DOI indexing.",
    skills: [
      "Research Writing",
      "Technical Presentation",
      "Conference Communication",
      "Environmental Engineering",
      "Academic Publishing",
      "Collaboration",
    ],
    photos: [
      "/images/journey/kerala/1.jpg",
      "/images/journey/kerala/2.jpg",
      "/images/journey/kerala/3.jpg",
      "/images/journey/kerala/4.jpg",
      "/images/journey/kerala/5.jpg",
      "/images/journey/kerala/6.jpg",
      "/images/journey/kerala/7.jpg",
      "/images/journey/kerala/8.jpg",
    ],
    videos: [],
  },
];

export const journeyTrackOrder = ["International", "National"] as const;

export type AwardItem = {
  id: string;
  event: string;
  title: string;
  date: string;
  fullWidth?: boolean;
  description: string;
  photos: string[];
  videos: string[];
};

export const awards: AwardItem[] = [
  {
    id: "promptwars-hackarena-2026",
    event: "PROMPTWARS X HACKARENA 2026",
    title: "1st Place (Winner — ₹10,000)",
    date: "1 Oct 2026",
    fullWidth: true,
    description:
      "Competed against 242 participants across 172 project submissions and 10 shortlisted finalist teams in a 4-hour AI product hackathon organized by the Department of Data Science, Dr. M.G.R. Educational and Research Institute alongside Google for Developers and Hack2Skill.",
    photos: ["/images/awards/promptwarsdrmgr/igexport-Dd-MOv6EtFT-6.webp"],
    videos: [],
  },
  {
    id: "audi-international-collab",
    event: "AUDI DEST 2026",
    title: "International Collaboration Excellence",
    date: "15 Apr 2026",
    description:
      "Awarded for international collaboration excellence during the academic year 2025-2026, recognizing global engagement and academic contribution.",
    photos: ["/images/awards/audi-dest/3.jpg", "/images/awards/audi-dest/4.jpg"],
    videos: ["/images/awards/audi-dest/video1.mp4"],
  },
  {
    id: "audi-student-research",
    event: "AUDI DEST 2026",
    title: "Student Research Achievement",
    date: "15 Apr 2026",
    description:
      "Recognized for student research achievement in the academic year 2025-2026, acknowledging research excellence and innovation for patent-oriented work.",
    photos: ["/images/awards/audi-dest/1.jpg", "/images/awards/audi-dest/2.jpg"],
    videos: [],
  },
];

export const publications = [
  {
    title: "System and Method of Portable Electromechanical Braille Display for Visually Impaired Users",
    kind: "patent" as const,
    source: "Patent (Published) | Application No: 202541107021",
    date: "2025",
    description:
      "Developed a portable electromechanical Braille display that converts digital text into tactile Braille output using a low-cost, energy-efficient solenoid-based 2x3 actuator array.",
    link: "#",
  },
  {
    title:
      "A Hybrid Deep Learning Framework for Sentiment Analysis and Pattern Recognition in Social Media: Advanced Neural Architecture with Attention Mechanisms for Enhanced Classification",
    kind: "conference" as const,
    source: "AAIMB 2026 | S.A. Engineering College",
    date: "2026",
    description:
      "Conference presentation by Arrhat Nag and M. Gayathri. The hybrid BiLSTM+CNN+attention model demonstrated strong sentiment classification and pattern-recognition performance on large-scale social data.",
    metrics: ["94.2% Accuracy", "2.2ms Inference", "450/s Throughput", "47.3M Parameters", "+4-6% SOTA Gain"],
    link: "https://www.youtube.com/watch?v=0dUQILDT_Cg",
  },
  {
    title: "Scopus-Indexed Journal Paper (Upcoming)",
    kind: "journal" as const,
    source: "Under Preparation",
    date: "Coming Soon",
    description:
      "Extended manuscript based on the hybrid sentiment-analysis research is being prepared for submission to a Scopus-indexed venue.",
    link: "#",
  },
  {
    title: "Water Footprint - Analysis and Reduction Strategies",
    kind: "journal" as const,
    source: "Zenodo / OpenAIRE Indexed",
    date: "Sep 2025",
    description: "Research work on water-footprint analysis methodologies and reduction strategies, published with DOI indexing.",
    link: "https://doi.org/10.5281/zenodo.17234737",
  },
  {
    title: "Paper Presentation - Blue Planet, Green Future (IEI Kerala)",
    kind: "conference" as const,
    source: "Institution of Engineers (India)",
    date: "Jun 2025",
    description: "National conference presentation at IEI Kerala State Centre on water sustainability and practical reduction strategy frameworks.",
    link: "https://explore.openaire.eu/search/result?pid=10.5281%2Fzenodo.17234737",
  },
  {
    title: "The Great Claude Code Leak: Investigation",
    kind: "article" as const,
    source: "Medium",
    date: "2026",
    link: "https://lnkd.in/gasNVpHh",
  },
];

export const leetcodeData = {
  python: {
    totals: { total: 292, hard: 139, medium: 105, easy: 48 },
    hard: [
      "#4 Median of Two Sorted Arrays",
      "#10 Regular Expression Matching",
      "#23 Merge k Sorted Lists",
      "#25 Reverse Nodes in k-Group",
      "#30 Substring with Concatenation of All Words",
      "#32 Longest Valid Parentheses",
      "#37 Sudoku Solver",
      "#41 First Missing Positive",
      "#42 Trapping Rain Water",
      "#44 Wildcard Matching",
      "#52 N-Queens II",
      "#60 Permutation Sequence",
      "#65 Valid Number",
      "#68 Text Justification",
      "#76 Minimum Window Substring",
      "#84 Largest Rectangle in Histogram",
      "#85 Maximal Rectangle",
      "#87 Scramble String",
      "#123 Best Time to Buy and Sell Stock III",
      "#126 Word Ladder II",
      "#127 Word Ladder",
      "#132 Palindrome Partitioning II",
      "#135 Candy",
      "#146 LRU Cache",
      "#149 Max Points on a Line",
      "#174 Dungeon Game",
      "#188 Best Time to Buy and Sell Stock IV",
      "#212 Word Search II",
      "#214 Shortest Palindrome",
      "#218 The Skyline Problem",
      "#224 Basic Calculator",
      "#233 Number of Digit One",
      "#239 Sliding Window Maximum",
      "#282 Expression Add Operators",
      "#295 IPO",
      "#301 Remove Invalid Parentheses",
      "#332 Reconstruct Itinerary",
      "#354 Russian Doll Envelopes",
      "#363 Max Sum of Rectangle No Larger Than K",
      "#381 Insert Delete GetRandom O(1) - Duplicates",
      "#391 Perfect Rectangle",
      "#407 Trapping Rain Water II",
      "#432 All O'one Data Structure",
      "#440 K-th Smallest in Lexicographical Order",
      "#446 Arithmetic Slices II - Subsequence",
      "#458 Poor Pigs",
      "#460 LFU Cache",
      "#466 Count The Repetitions",
      "#493 Reverse Pairs",
      "#552 Student Attendance Record II",
      "#679 24 Game",
      "#753 Cracking the Safe",
      "#770 Basic Calculator IV",
      "#782 Transform to Chessboard",
      "#992 Subarrays with K Different Integers",
      "#996 Number of Squareful Arrays",
      "#1157 Grid Illumination",
      "#1192 Critical Connections in a Network",
      "#1250 Check If It Is a Good Array",
      "#1301 Maximize Number of Nice Divisors",
      "#1453 Closest Prime Numbers in Range",
      "#1569 Number of Ways to Divide a Long Corridor",
      "#1579 Largest Component Size by Common Factor",
      "#1632 Replace Non-Coprime Numbers in Array",
      "#1691 Maximum Number of Events That Can Be Attended II",
      "#1713 Delete Duplicate Folders in System",
      "#1723 GCD Sort of an Array",
      "#1751 Maximum Number of Tasks You Can Assign",
      "#1787 Graph Connectivity With Threshold",
      "#1808 Maximize Score after N Operations",
      "#1916 Count Ways to Build Rooms in an Ant Colony",
      "#1970 Largest Color Value in a Directed Graph",
      "#2014 Longest Subsequence Repeated k Times",
      "#2025 Maximum Fruits Harvested After at Most K Steps",
      "#2029 Kth Smallest Product of Two Sorted Arrays",
      "#2045 Minimum Difference in Sums After Removal of Elements",
      "#2050 Count Ways to Build Rooms in an Ant Colony",
      "#2097 Valid Arrangement of Pairs",
      "#2122 Count Good Triplets in an Array",
      "#2157 Painting a Grid With Three Different Colors",
      "#2197 Sum of k-Mirror Numbers",
      "#2209 Minimum Cost to Change the Final Value of Expression",
      "#2234 Count Array Pairs Divisible by K",
      "#2258 Maximum Candies You Can Get from Boxes",
      "#2272 Count the Number of Ideal Arrays",
      "#2306 Tree of Coprimes",
      "#2386 Minimum Score After Removals on a Tree",
      "#2398 Count Ways to Make Array With Product",
      "#2407 The Earliest and Latest Rounds Where Players Compete",
      "#2444 Count Subarrays With Fixed Bounds",
      "#2448 Count Subarrays With Score Less Than K",
      "#2472 Design a Text Editor",
      "#2551 Count the Number of Powerful Integers",
      "#2577 Meeting Rooms III",
      "#2818 Maximum Product of Subsequences With Alternating Sum Equal to K",
      "#2901 Minimum Pair Removal to Sort Array II",
      "#2999 Fruits into Baskets III",
      "#3001 Find the Minimum Area to Cover All Ones II",
      "#3004 Find the Number of Ways to Place People II",
      "#3007 Find the Original Typed String II",
      "#3008 Find the K-th Character in String Game II",
      "#3010 Count Number of Trapezoids II",
      "#3012 Minimize Stability Factor of Array",
      "#3015 Smallest Divisible Digit Code II",
      "#3016 Find the Count of Monotonic Pairs I",
      "#3017 Count Number of Balanced Permutations",
      "#3018 Length of Longest V-Shaped Diagonal Segment",
      "#3020 Maximize Subarrays After Removing One Conflicting Pair",
      "#3022 Minimum Operations to Make Array Elements Zero",
      "#3025 Check If Digits Are Equal After Operations II",
      "#3030 Final Array After K Multiplication Operations II",
      "#3035 Find Minimum Time to Reach Last Room II",
      "#3040 Maximize the Number of Target Nodes After Connecting Trees II",
      "#3045 Total Characters in String After Transformations II",
      "#3050 The Dining Problem",
    ],
    medium: [
      "#2 Add Two Numbers",
      "#3 Longest Substring Without Repeating Characters",
      "#36 Valid Sudoku",
      "#153 Find Minimum in Rotated Sorted Array",
      "#430 Flatten a Multilevel Doubly Linked List",
      "#498 Diagonal Traverse",
      "#528 Random Pick with Weight",
      "#738 Monotone Increasing Digits",
      "#808 Soup Servings",
      "#837 New 21 Game",
      "#904 Fruit Into Baskets",
      "#1012 Smallest Integer Divisible by K",
      "#1094 Design Browser History",
      "#1432 Max Difference You Can Get From Changing an Integer",
      "#1448 Count Good Numbers",
      "#1679 Count Nice Pairs in an Array",
      "#1797 Design Authentication Manager",
      "#1814 Count the Number of Good Subarrays",
      "#2009 Sort Matrix by Diagonals",
      "#2055 Number of People Aware of a Secret",
      "#2101 Detonate the Maximum Bombs",
      "#2411 Smallest Subarrays With Maximum Bitwise OR",
      "#2416 Number of Subarrays with GCD Equal to K",
      "#2430 Minimize the Maximum Difference of Pairs",
      "#2439 Minimum Operations to Make the Integer Zero",
      "#2512 Longest Subarray With Maximum Bitwise AND",
      "#2523 Partition Array Such that Maximum Difference is K",
      "#2563 Find Minimum Time to Reach Last Room I",
      "#2564 Find the Minimum Area to Cover All Ones I",
      "#2597 The Number of Beautiful Subsets",
      "#2719 Partition Array for Maximum XOR and AND",
      "#2998 Fruits Into Baskets II",
      "#3002 Find the Count of Good Integers",
      "#3003 Find the Number of Ways to Place People I",
      "#3034 Find Minimum Time to Reach Last Room I",
      "#3039 Maximize the Number of Target Nodes After Connecting Trees I",
      "#3044 Total Characters in String After Transformation I",
    ],
    easy: ["#1 Two Sum", "#2900 Minimum Pair Removal to Sort Array I", "#3000 Separate Squares I"],
  },
  cpp: {
    totals: { total: 4, hard: 3, medium: 1, easy: 0 },
    hard: ["Minimum Number of Operations to Make String Sorted", "Count Number of Balanced Permutations", "Find the Number of Ways to Place People II"],
    medium: ["Maximum Product of Two Integers With No Common Bits"],
    easy: [],
  },
};

export function parseProblemEntry(entry: string) {
  const matched = entry.match(/^#\s?(\d+)\s+(.+)$/);
  if (!matched) {
    return { title: entry, id: "" };
  }

  return { id: `#${matched[1]}`, title: matched[2] };
}

export function toYouTubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "").trim();
      return id ? `https://www.youtube.com/embed/${id}` : "";
    }

    if (parsed.hostname.includes("youtube.com")) {
      const byQuery = parsed.searchParams.get("v");
      if (byQuery) return `https://www.youtube.com/embed/${byQuery}`;

      const pathParts = parsed.pathname.split("/").filter(Boolean);
      if (pathParts[0] === "shorts" && pathParts[1]) {
        return `https://www.youtube.com/embed/${pathParts[1]}`;
      }
    }

    return "";
  } catch {
    return "";
  }
}

export function parseGitHubRepo(url: string) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("github.com")) return "";
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return "";
    return `${parts[0]}/${parts[1]}`;
  } catch {
    return "";
  }
}

export function findFirstYouTubeLink(links: Array<{ label: string; href: string }>) {
  return links.find((link) => toYouTubeEmbedUrl(link.href));
}
