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

export const pinnedItems = [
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
];

export const experienceSections = [
  {
    key: "hackathon",
    title: "Hackathon",
    entries: [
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
    entries: [],
  },
] as const;

export const projects = [
  {
    title: "GENESIS: GPU-Accelerated Planetary Evolution & Ecosystem Simulator",
    period: "Mar 2026 - Present",
    summary:
      "Architected and developed a massive-scale artificial life and planetary simulator written entirely in C++ and CUDA. Offloaded 100% of computational workload to the GPU to remove CPU-GPU bottlenecks and simulate millions of interacting entities in real-time.",
    highlights: [
      "Engineered a custom CUDA neural AI engine to evaluate 200,000+ unique MLPs in parallel with agent-specific weights decoded directly from VRAM.",
      "Implemented NVIDIA Thrust radix sorting and spatial hashing for O(1) neighbor lookups and high-density collision handling.",
      "Built GPU-native evolution loops: crossover, distance-based speciation, and cuRAND mutation across 256-float genomes.",
      "Sustained approximately 0.35ms macro-ticks (~2,850 TPS) on RTX 4060 using multi-stream overlap of physics, AI, and ecosystem updates.",
    ],
    skills: ["C++", "CUDA", "GPU Kernels", "Neural Simulation", "Performance Engineering"],
    link: "https://github.com/samudragupto/GENESIS-CUDA",
    demoVideo: "https://youtu.be/ok9CsE8X-0I?si=5GSwlLlNeaHT0giB",
    evidence: {
      problem:
        "Simulate massive artificial-life ecosystems without CPU-GPU bottlenecks while preserving real-time interactivity.",
      approach: [
        "Built a full CUDA-first architecture with custom GEMM kernels evaluating 200,000+ unique agent MLPs in parallel.",
        "Used Thrust radix sorting + spatial hashing for O(1) neighborhood queries and high-density collision handling.",
        "Implemented on-device genetic evolution with cuRAND mutation and distance-based speciation across 256-float genomes.",
      ],
      result: "Sustained ~0.35ms per macro-tick (~2,850 TPS) on RTX 4060 with multi-stream overlap of physics, AI, and ecosystem updates.",
    },
  },
  {
    title: "Vector Forth Kernel",
    period: "Jan 2026 - Present",
    summary:
      "Vector Forth Kernel is a custom bare-metal x86-64 operating system built from scratch in C and x86-64 Assembly for deep systems-level understanding.",
    highlights: [
      "Implemented two-stage MBR bootloader with real-mode to long-mode transition and higher-half kernel mapping.",
      "Built physical and virtual memory managers, IDT/PIC interrupts, keyboard/timer/VGA/serial drivers, and PCI enumeration.",
      "Integrated a threaded-code Forth VM with runtime compilation and a persistent block filesystem with built-in visual editor.",
      "Added SIMD-accelerated vector stack operations using 128-bit XMM registers.",
    ],
    skills: ["Operating Systems", "x86-64", "Assembly", "C", "SIMD"],
    link: "https://github.com/samudragupto/vector-forth-kernel",
    demoVideo: "https://youtu.be/89slxI0GuRA?si=agu9WRPFdG-2w2tL",
    evidence: {
      problem:
        "Build a bare-metal x86-64 OS and language runtime from scratch to deeply understand boot, memory, interrupts, and execution model internals.",
      approach: [
        "Implemented two-stage MBR bootloader and full 16-bit real mode to 64-bit long mode transition with higher-half mapping.",
        "Developed physical/virtual memory managers, IDT/PIC handling, PS/2/PIT/VGA/serial drivers, and PCI enumeration.",
        "Integrated a threaded-code Forth VM with runtime compilation and SIMD vector stack operations using XMM registers.",
      ],
      result: "Delivered a working custom kernel stack with persistent block filesystem and runtime-compiled Forth execution on bare metal.",
    },
  },
  {
    title: "Custom TinyLlama CUDA Inference Runtime",
    period: "2026",
    summary:
      "Built an end-to-end LLM inference runtime from HTTP request to tokenized input, CUDA decode, paged KV-cache management, and JSON response serving.",
    highlights: [
      "Implemented custom CUDA kernels with FP16/INT8 mixed precision for practical inference acceleration.",
      "Designed paged KV-cache memory handling for autoregressive decode efficiency and lower memory churn.",
      "Integrated tokenizer encode/decode and OpenAI-compatible chat completion HTTP API.",
      "Validated TinyLlama-style weight loading and full GPU-backed text generation flow.",
    ],
    skills: ["CUDA", "C++", "LLM Infra", "KV Cache", "Inference Serving"],
    link: "https://github.com/samudragupto/llm-cuda-engine-stable",
    demoVideo: "https://youtu.be/7X0L90IBKgY?si=P44lYAcI4HOMIlq5",
    evidence: {
      problem:
        "Understand and implement LLM inference internals beyond framework wrappers, from request handling to GPU decode and response serving.",
      approach: [
        "Implemented custom CUDA kernels with FP16/INT8 mixed precision and paged KV-cache for efficient autoregressive decoding.",
        "Built tokenizer encode/decode path and integrated OpenAI-compatible HTTP API serving.",
        "Designed end-to-end runtime path: HTTP request -> tokenizer -> CUDA decode -> KV cache -> generated JSON response.",
      ],
      result: "Produced a functional GPU-backed TinyLlama-style inference runtime with practical memory-aware serving behavior.",
    },
  },
  {
    title: "Firmware Implant Detector (x86 Assembly)",
    period: "Jan 2026 - Feb 2026",
    summary:
      "Designed a bootable forensic security tool written fully in x86 Assembly (NASM) that audits firmware integrity directly from USB without relying on an operating system.",
    highlights: [
      "Implemented a multi-stage MBR bootloader and manual CPU mode switching between 16-bit real mode and 32-bit protected mode.",
      "Configured GDT and memory handling for low-level forensic scan execution.",
      "Added CRC32 baseline checks, implant signatures (LoJax, MosaicRegressor, HackingTeam), and entropy heuristics for packed payload detection.",
      "Interacted directly with IVT, Option ROMs, BIOS Data Area, and raw disk sectors for persistence and integrity baselining.",
    ],
    skills: ["x86 Assembly", "NASM", "Firmware Security", "Forensics", "QEMU"],
    link: "https://github.com/samudragupto/Firmware-Detector",
    evidence: {
      problem:
        "Detect firmware-level persistence and implants from a trusted execution path that does not depend on the host operating system.",
      approach: [
        "Built a multi-stage USB boot flow in NASM with explicit mode switching between 16-bit real mode and 32-bit protected mode.",
        "Implemented CRC32 integrity checks, implant signature scanning, and entropy heuristics for suspicious payload detection.",
        "Interfaced directly with IVT, Option ROMs, BIOS Data Area, and raw disk sectors for baseline persistence and anomaly comparison.",
      ],
      result: "Validated bootable bare-metal forensic scanning in QEMU with repeatable firmware integrity baseline generation.",
    },
  },
  {
    title: "AI-Powered Predictive Maintenance System for Fleet Vehicles",
    period: "Feb 2026 - Mar 2026",
    summary:
      "Developed an AI-powered predictive maintenance platform for connected fleet telemetry that predicts component failures and automates maintenance planning.",
    highlights: [
      "Implemented real-time telemetry ingestion and ML-driven failure prediction.",
      "Built event-driven orchestration with Kafka and service-level diagnosis/cost/scheduling workflows.",
      "Delivered fleet dashboarding and driver behavior analytics including UEBA-style monitoring.",
    ],
    skills: ["Python", "FastAPI", "Kafka", "PostgreSQL", "XGBoost", "React"],
    link: "https://github.com/samudragupto/predictive-maintenance-system",
  },
  {
    title: "GPU-Powered Real Time Universe Simulation",
    period: "Mar 2026",
    summary:
      "Built a real-time universe simulation engine using C++, CUDA, OpenGL, and Barnes-Hut N-body gravity to visualize large particle systems interactively.",
    highlights: [
      "Integrated CUDA force computation with OpenGL rendering pipeline for real-time simulation.",
      "Implemented runtime controls for bloom, trails, overlays, and camera modes.",
      "Created performance-oriented branches to scale particle counts for stress scenarios.",
    ],
    skills: ["C++", "CUDA", "OpenGL", "Barnes-Hut", "Rendering"],
    link: "https://github.com/samudragupto/universe-sim",
    demoVideo: "https://youtu.be/KP0aLJnDQw4?si=ZcamAWxmvSh0aYo9",
  },
  {
    title: "NutriScan: AI-Powered Grocery Analytics Platform",
    period: "Jan 2026",
    summary:
      "Designed and deployed a full-stack SaaS application that audits grocery receipts for nutritional quality and spending efficiency using GenAI and computer vision.",
    highlights: [
      "Integrated Gemini workflows for context-aware dietary recommendations.",
      "Built OCR pipeline converting receipts into structured JSON for analytics.",
      "Shipped CI/CD with GitHub Actions and Docker-based environment consistency.",
      "Combined OpenFoodFacts/USDA APIs with local SQLite for app-state and user flows.",
    ],
    skills: ["Python", "Gemini", "Streamlit", "OCR", "Docker", "CI/CD"],
    link: "https://github.com/samudragupto/grocery_health_analyzer",
  },
  {
    title: "Defence Portal",
    period: "Nov 2025",
    summary:
      "AI-enabled defence cyber incident and safety portal focused on rapid triage, role-based intelligence views, and high-assurance security controls.",
    highlights: [
      "Designed multi-input threat detection flow across messages, URLs, docs, and media.",
      "Specified defense-grade MFA stack (smart card, biometric, TOTP) and secure architecture layers.",
      "Added emergency escalation workflow alignment for CERT-style response queues.",
    ],
    skills: ["Cybersecurity", "AI/ML", "React", "Node.js", "MongoDB", "Threat Intelligence"],
    link: "https://github.com/samudragupto/Defence-Portal",
  },
  {
    title: "Forest Rights Act - Decision Support System V1",
    period: "Sep 2025 - Oct 2025",
    summary:
      "Built a fraud detection decision-support dashboard to streamline insurance and financial claim verification with ML-assisted risk prioritization.",
    highlights: [
      "Integrated REST APIs and WebSocket updates for real-time claim state synchronization.",
      "Delivered interactive analyst workflows with filtering, action controls, and risk visibility.",
      "Reduced manual review overhead through structured triage and model-backed recommendations.",
    ],
    skills: ["JavaScript", "REST APIs", "WebSocket", "Node.js", "Fraud Detection"],
    link: "https://github.com/samudragupto/FRA-IMPLEMENTATION",
  },
  {
    title: "Water Quality Intelligence System V3",
    period: "Sep 2025 - Oct 2025",
    summary:
      "Developed a real-time water quality monitoring system that combines IoT ingestion, Flask dashboarding, and AI risk insights.",
    highlights: [
      "Implemented live sensor visualization and contamination risk alerting.",
      "Added outbreak prediction workflows and trend-aware decision views.",
      "Designed modular architecture for scaling and future integration.",
    ],
    skills: ["Python", "Flask", "IoT", "AI/ML", "Dashboard Engineering"],
    link: "https://github.com/samudragupto/Water-Quality-Intelligence-System",
  },
  {
    title: "Environmental Analysis Bot",
    period: "University Project",
    summary:
      "Built a sensor-driven environmental monitoring bot using ESP8266/ESP32 ecosystem and embedded programming workflows.",
    highlights: [
      "Worked with NodeMCU ESP8266, ESP32-CAM, DHT11, MQ7, and motor driver modules.",
      "Applied Arduino IDE-based control logic and embedded C programming practices.",
      "Strengthened fundamentals in robotics integration and hardware-software interfacing.",
    ],
    skills: ["Embedded C", "Arduino", "ESP8266", "ESP32", "Sensors", "Robotics"],
    link: "https://github.com/samudragupto",
  },
];

export const projectArtifacts: Record<string, string[]> = {
  "GENESIS: GPU-Accelerated Planetary Evolution & Ecosystem Simulator": [
    "YouTube Walkthrough",
    "GitHub Repository",
    "Benchmark",
    "System Architecture",
  ],
  "Vector Forth Kernel": ["Kernel Walkthrough", "Boot Sequence", "System Information", "Operations"],
  "Custom TinyLlama CUDA Inference Runtime": ["Architecture Deep Dive", "CUDA Kernel Notes", "Serving API Flow"],
  "AI-Powered Predictive Maintenance System for Fleet Vehicles": ["Dashboard", "Vehicle Details", "Cost Generator", "System Flow"],
  "GPU-Powered Real Time Universe Simulation": ["YouTube Demo", "GitHub Repository", "Simulation Scenarios"],
  "Firmware Implant Detector (x86 Assembly)": ["GitHub Repository", "Boot Flow", "Forensic Scan Output"],
  "NutriScan: AI-Powered Grocery Analytics Platform": ["Source Code", "Live Demo", "Dashboard", "OCR Pipeline"],
  "Defence Portal": ["Threat Dashboard", "Incident Workflow", "Security Architecture"],
  "Forest Rights Act - Decision Support System V1": ["GitHub Repository", "Dashboard UI", "Realtime Monitoring"],
  "Water Quality Intelligence System V3": ["GitHub Repository", "Alert Dashboard", "Trend Analytics"],
  "Environmental Analysis Bot": ["Certificate", "Circuit Diagram", "Team Build"],
};

export const topProjectRoleContribution: Record<string, { role: string; contribution: string }> = {
  "GENESIS: GPU-Accelerated Planetary Evolution & Ecosystem Simulator": {
    role: "Role: System Architect + CUDA Runtime Engineer",
    contribution: "Contribution: Built the full GPU-first simulation core and performance path.",
  },
  "Vector Forth Kernel": {
    role: "Role: Kernel + Runtime Developer",
    contribution: "Contribution: Implemented boot, memory, drivers, and Forth VM stack.",
  },
  "Custom TinyLlama CUDA Inference Runtime": {
    role: "Role: Inference Systems Engineer",
    contribution: "Contribution: Built CUDA decode path, KV-cache, tokenizer, and API serving.",
  },
  "GPU-Powered Real Time Universe Simulation": {
    role: "Role: GPU Simulation Engineer",
    contribution: "Contribution: Integrated CUDA N-body compute with OpenGL render pipeline.",
  },
};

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
  languages: ["Python", "C++", "JavaScript", "C", "x86 Assembly (NASM)", "SQL", "HTML/CSS", "Embedded C", "PowerShell"],
  frameworks: [
    "Flask",
    "React.js",
    "Node.js",
    "Socket.IO",
    "Streamlit",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Seaborn",
    "Plotly",
    "scikit-learn",
    "TensorFlow",
    "PyTorch",
    "XGBoost",
    "Chart.js",
    "bcrypt",
  ],
  tools: ["Git", "GitHub Actions", "Docker", "VS Code", "QEMU", "MongoDB Atlas", "PostgreSQL", "SQLite", "Arduino IDE", "npm"],
  domains: [
    "REST APIs",
    "WebSocket",
    "CI/CD",
    "GenAI (Gemini)",
    "Computer Vision",
    "OCR",
    "IoT",
    "Systems Programming",
    "Firmware Security",
    "Malware Analysis",
    "Low-Level Programming",
    "Embedded Systems",
    "DS & Algorithms",
  ],
};

export const journeyEvents = [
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
  {
    id: "stpi-chennai",
    track: "Industrial Visit",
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
];

export const journeyTrackOrder = ["International", "National", "Industrial Visit"] as const;

export const awards = [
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

export const featuredProjectTitles = [
  "GENESIS: GPU-Accelerated Planetary Evolution & Ecosystem Simulator",
  "Vector Forth Kernel",
  "Custom TinyLlama CUDA Inference Runtime",
  "GPU-Powered Real Time Universe Simulation",
];