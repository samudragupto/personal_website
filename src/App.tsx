import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  ChevronUp,
  Maximize,
  Menu,
  Minimize,
  Mountain,
  Pause,
  Pin,
  Play,
  Plus,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Lenis from "lenis";
import { Analytics } from "@vercel/analytics/react";

import TerrainScene, { type FlightSignal } from "@/features/odyssey/components/terrain-scene";
import { NovaProjectsStage } from "@/features/nova/components/nova-projects-stage";
import { SingularityStage } from "@/features/singularity/components/singularity-stage";
import { CountUp, MagneticLink } from "@/components/ui/MotionPrimitives";
import {
  ALL_OTHER_PROJECTS,
  ALL_PROJECTS,
  RESUME_URL,
  TOP_FEATURED_PROJECTS,
  UPWORK_URL,
  awards,
  certifications,
  education,
  experienceSections,
  findFirstYouTubeLink,
  journeyEvents,
  journeyTrackOrder,
  leetcodeData,
  navItems,
  oneMinuteProfile,
  parseGitHubRepo,
  parseProblemEntry,
  pinnedItems,
  publications,
  roles,
  technicalSkills,
  techTape,
  toYouTubeEmbedUrl,
  type CertCategory,
  type LeetLang,
  type Level,
  type MediaItem,
  type PublicationType,
  type SectionId,
} from "@/data/portfolioData";

export default function App() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const signal = useRef<FlightSignal>({
    progress: 0,
    cruise: false,
    paused: false,
    externalPause: false,
    reduced: shouldReduceMotion,
    light: 0,
    distance: 0,
  });
  const root = useRef<HTMLElement>(null);
  const distance = useRef<HTMLOutputElement>(null);
  const guide = useRef<HTMLDialogElement>(null);
  const guideTrigger = useRef<HTMLButtonElement>(null);
  const audio = useRef<{ context: AudioContext; gain: GainNode } | null>(null);

  // Odyssey flight-deck states
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [cruise, setCruise] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [dusk, setDusk] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState("");

  // Portfolio states
  const [activeRole, setActiveRole] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [certFilter, setCertFilter] = useState<CertCategory>("all");
  const [publicationType, setPublicationType] = useState<"all" | PublicationType>("all");
  const [expandedJourneyPhotos, setExpandedJourneyPhotos] = useState<Record<string, boolean>>({});
  const [selectedMedia, setSelectedMedia] = useState<{ items: MediaItem[]; index: number } | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [lcLang, setLcLang] = useState<LeetLang>("python");
  const [openDifficulty, setOpenDifficulty] = useState<Record<Level, boolean>>({ hard: false, medium: false, easy: false });
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllPublications, setShowAllPublications] = useState(false);
  const [openCerts, setOpenCerts] = useState<Record<string, boolean>>({});
  const [openExperience, setOpenExperience] = useState<Record<string, boolean>>({
    hackathon: true,
    leadership: true,
    internship: true,
  });

  const certTrackRef = useRef<HTMLDivElement>(null);
  const certStripRef = useRef<HTMLDivElement>(null);
  const [certMaxTranslate, setCertMaxTranslate] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== "undefined" ? window.innerWidth >= 1024 : true));
  const awardsRef = useRef<HTMLElement>(null);

  const { scrollYProgress: certScrollProgress } = useScroll({
    target: certTrackRef,
    offset: ["start start", "end end"],
  });
  const certX = useTransform(certScrollProgress, [0, 1], [0, -certMaxTranslate]);

  const { scrollYProgress: awardsProgress } = useScroll({
    target: awardsRef,
    offset: ["start end", "center center"],
  });
  const awardLeftX = useTransform(awardsProgress, [0, 1], [-44, 0]);
  const awardRightX = useTransform(awardsProgress, [0, 1], [44, 0]);
  const awardOpacity = useTransform(awardsProgress, [0, 1], [0.35, 1]);

  const novaActiveRef = useRef(false);
  const singularityActiveRef = useRef(false);

  const onStatus = useCallback((next: "ready" | "unavailable") => setStatus(next), []);
  const syncExternalPause = useCallback(() => {
    signal.current.externalPause = novaActiveRef.current || singularityActiveRef.current;
  }, []);
  const handleNovaActive = useCallback(
    (active: boolean) => {
      novaActiveRef.current = active;
      syncExternalPause();
    },
    [syncExternalPause],
  );
  const handleSingularityActive = useCallback(
    (active: boolean) => {
      singularityActiveRef.current = active;
      syncExternalPause();
    },
    [syncExternalPause],
  );

  const filteredCerts = useMemo(
    () => (certFilter === "all" ? certifications : certifications.filter((item) => item.category === certFilter)),
    [certFilter],
  );

  const filteredPublications = useMemo(
    () => (publicationType === "all" ? publications : publications.filter((item) => item.kind === publicationType)),
    [publicationType],
  );

  const primaryPublications = useMemo(
    () => publications.filter((item) => item.kind === "patent" || item.kind === "conference"),
    [],
  );

  const dropdownPublications = useMemo(
    () => publications.filter((item) => item.kind !== "patent" && item.kind !== "conference"),
    [],
  );

  const skillGroups = useMemo(
    () => [
      { title: "Languages", items: technicalSkills.languages },
      { title: "Frameworks & Libraries", items: technicalSkills.frameworks },
      { title: "Developer Tools", items: technicalSkills.tools },
      { title: "Technologies & Domains", items: technicalSkills.domains },
    ],
    [],
  );

  const groupedJourneyEvents = useMemo(
    () =>
      journeyTrackOrder.map((track) => ({
        track,
        events: journeyEvents.filter((event) => event.track === track),
      })),
    [],
  );

  const totals = leetcodeData[lcLang].totals;
  const percentages = {
    hard: totals.total ? (totals.hard / totals.total) * 100 : 0,
    medium: totals.total ? (totals.medium / totals.total) * 100 : 0,
    easy: totals.total ? (totals.easy / totals.total) * 100 : 0,
  };
  const currentYear = new Date().getFullYear();

  const selectedImpact = useMemo(
    () => [
      { value: "Top 10/93", label: "GenAI Zurich" },
      { value: "1", label: "Published Patent Application" },
      { value: String(ALL_PROJECTS.length), label: "Projects Shipped" },
      { value: String(leetcodeData.python.totals.total), label: "LeetCode Solved" },
      { value: String(publications.length), label: "Publications" },
    ],
    [],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      signal.current.reduced = media.matches;
    };
    preference();
    media.addEventListener("change", preference);

    let ticking = false;
    let frame = 0;
    const update = () => {
      ticking = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      signal.current.progress = progress;
      root.current?.style.setProperty("--od-progress", String(progress));
      root.current?.style.setProperty("--od-intro", String(Math.max(0, 1 - progress * 6)));
    };
    const scroll = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);

    const readout = window.setInterval(() => {
      if (distance.current) {
        distance.current.value = `${(signal.current.distance * 0.048).toFixed(2)} KM`;
      }
    }, 250);

    const full = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", full);

    const quiet = () => {
      const active = audio.current;
      if (!active) return;
      if (document.hidden) void active.context.suspend();
      else if (active.gain.gain.value > 0) void active.context.resume();
    };
    document.addEventListener("visibilitychange", quiet);

    let lenis: Lenis | null = null;
    let lenisRaf = 0;
    if (!media.matches) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.2 });
      lenis.on("scroll", update);
      const raf = (time: number) => {
        lenis?.raf(time);
        lenisRaf = requestAnimationFrame(raf);
      };
      lenisRaf = requestAnimationFrame(raf);
    }

    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", preference);
      document.removeEventListener("fullscreenchange", full);
      document.removeEventListener("visibilitychange", quiet);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(lenisRaf);
      lenis?.destroy();
      clearInterval(readout);
      void audio.current?.context.close();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const container = root.current;
    if (!container) return;

    const onPointerMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(".od-panel") as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const py = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      target.style.setProperty("--mx", `${px.toFixed(1)}%`);
      target.style.setProperty("--my", `${py.toFixed(1)}%`);
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => container.removeEventListener("pointermove", onPointerMove);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = window.setInterval(() => setActiveRole((value) => (value + 1) % roles.length), 2400);
    return () => window.clearInterval(id);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const sectionElements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        setActiveSection(visible[0].target.id as SectionId);
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [activeSection]);

  useEffect(() => {
    setOpenCerts({});
  }, [certFilter]);

  useEffect(() => {
    if (!selectedMedia) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMedia(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedMedia((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null,
        );
      } else if (event.key === "ArrowRight") {
        setSelectedMedia((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMedia]);

  useEffect(() => {
    setOpenDifficulty({ hard: false, medium: false, easy: false });
  }, [lcLang]);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const strip = certStripRef.current;
    if (!strip || !isDesktop || shouldReduceMotion) {
      setCertMaxTranslate(0);
      return;
    }
    const measure = () => {
      setCertMaxTranslate(Math.max(0, strip.scrollWidth - strip.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [certFilter, isDesktop, shouldReduceMotion, openCerts]);

  const scrollToSection = (id: SectionId) => {
    setPaused(false);
    signal.current.paused = false;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: signal.current.reduced ? "instant" : "smooth" });
    }
  };

  const toggleCruise = () => {
    signal.current.cruise = !cruise;
    signal.current.paused = false;
    setPaused(false);
    setCruise(!cruise);
  };

  const toggleSound = async () => {
    try {
      if (!audio.current) {
        const context = new AudioContext();
        const gain = context.createGain();
        gain.gain.value = 0;
        gain.connect(context.destination);
        const buffer = context.createBuffer(1, context.sampleRate * 6, context.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < data.length; i++) {
          last = (last + (Math.random() * 2 - 1) * 0.02) / 1.02;
          data[i] = last * 3.5;
        }
        const wind = context.createBufferSource();
        wind.buffer = buffer;
        wind.loop = true;
        const filter = context.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 650;
        wind.connect(filter).connect(gain);
        wind.start();
        [65.41, 98, 130.81].forEach((frequency) => {
          const oscillator = context.createOscillator();
          oscillator.frequency.value = frequency;
          const level = context.createGain();
          level.gain.value = 0.035;
          oscillator.connect(level).connect(gain);
          oscillator.start();
        });
        audio.current = { context, gain };
      }
      const { context, gain } = audio.current;
      await context.resume();
      gain.gain.setTargetAtTime(sound ? 0 : 0.45, context.currentTime, 0.6);
      setSound(!sound);
    } catch {
      setNotice("Ambient sound is unavailable in this browser.");
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else setNotice("Use your browser’s full-screen mode for a wider view.");
    } catch {
      setNotice("Full screen is unavailable in this browser.");
    }
  };

  const handleSkillSelect = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
    if (!next) return;
    const query = next.toLowerCase();
    const hasDropdownMatch = ALL_OTHER_PROJECTS.some(
      (project) =>
        project.skills.some((s) => s.toLowerCase().includes(query)) ||
        project.tags.some((t) => t.toLowerCase().includes(query)) ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.problem.toLowerCase().includes(query),
    );
    if (hasDropdownMatch) setShowAllProjects(true);
    scrollToSection("projects");
  };

  const activeIndex = Math.max(0, navItems.findIndex((item) => item.id === activeSection));
  const activeLabel = navItems[activeIndex]?.label ?? "Home";

  return (
    <div className="odyssey-theme">
      <main className="od-experience" id="odyssey" ref={root}>
        <a className="od-skip" href="#od-controls">
          Skip to flight controls
        </a>

        {/* Full-screen Procedural Odyssey Terrain WebGL Stage */}
        <div className={`od-stage ${status === "ready" ? "is-ready" : ""}`} aria-hidden="true">
          <div className="od-fallback" />
          <TerrainScene signal={signal} onStatus={onStatus} />
          <div className="od-shade" />
        </div>

        {/* Odyssey Editorial Header */}
        <header className="od-header">
          <a href="#home" className="od-wordmark" aria-label="Arrhat Nag — back to top">
            <Mountain size={22} strokeWidth={1.3} className="text-[#d7c79a]" />
            <span>
              ARRHAT NAG<span className="od-wordmark-period">®</span>
            </span>
          </a>

          <span className="od-header-note">SYSTEMS · CUDA · AI INFRA</span>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="od-guide-link"
              ref={guideTrigger}
              onClick={() => guide.current?.showModal()}
            >
              Field guide <Plus size={15} />
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#e0e7d8]/25 bg-[#142e30]/60 text-[#f0efe5] lg:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle section index"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Section Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed inset-x-0 top-[74px] z-30 border-b border-[#e0e7d8]/20 bg-[#0d2123]/95 px-6 py-4 backdrop-blur-xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2 text-[11px] uppercase tracking-[0.16em]">
                {navItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      scrollToSection(item.id);
                    }}
                    className={`flex items-center justify-between border px-3 py-2 text-left transition ${
                      activeSection === item.id
                        ? "border-[#d7c79a]/60 bg-[#d7c79a]/12 text-[#f0efe5]"
                        : "border-[#e0e7d8]/15 text-[#c0c9c3]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] opacity-60">{String(idx + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Odyssey Right-Side Numbered Waypoints */}
        <nav className="od-waypoints" aria-label="Portfolio waypoints">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={activeSection === item.id ? "is-active" : ""}
              aria-label={`Go to ${item.label}`}
              aria-current={activeSection === item.id ? "step" : undefined}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i />
              <span className="od-waypoint-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Portfolio Content Layered Cleanly Over the Odyssey Terrain */}
        <div className="relative z-[3] pt-24 pb-28">
          {/* 01 / HERO */}
          <section id="home" className="od-section mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-[1480px] flex-col justify-center px-6 py-16 sm:px-10 lg:px-14 xl:pl-16 xl:pr-24">
            <div className="od-hero-masthead text-center">
              <p className="od-eyebrow inline-flex items-center justify-center gap-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e7d7a8]" />
                CUDA · AI INFRASTRUCTURE · LOW-LEVEL SECURITY
              </p>

              <h1 className="od-hero-title mt-4 text-[#f0efe5]">ARRHAT NAG</h1>

              <div className="od-title-rule">
                <span>SAMUDRAGUPTO</span>
                <i />
                <span>BTECH CSE (DS&AI) · 2024–2028</span>
              </div>

              <div className="mt-8 min-h-[2.75rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roles[activeRole]}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="od-tagline"
                  >
                    {roles[activeRole]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#d4dcd3] md:text-base">
                Systems programmer focused on CUDA, AI infrastructure, and low-level security. I build performance-first software from firmware and kernels to GPU runtimes and production-ready AI systems.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
              <div className="od-panel rounded-xl p-6">
                <p className="od-eyebrow">One-minute profile</p>
                <ul className="mt-3 space-y-2 text-sm text-[#f0efe5]/90">
                  {oneMinuteProfile.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticLink
                    href="#projects"
                    className="inline-flex items-center gap-2 border border-[#d7c79a]/65 bg-[#d7c79a]/15 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:bg-[#d7c79a]/25"
                  >
                    Explore Work
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticLink>
                  <MagneticLink
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#e0e7d8]/25 bg-[#f0efe5]/5 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:border-[#d7c79a]/60"
                  >
                    Resume / CV
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticLink>
                  <MagneticLink
                    href="mailto:arrhat@arrhat.com"
                    className="inline-flex items-center gap-2 border border-[#e0e7d8]/25 bg-[#f0efe5]/5 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:border-[#d7c79a]/60"
                  >
                    Contact / Hire Me
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticLink>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-[#e0e7d8]/15 pt-4 text-xs uppercase tracking-[0.16em] text-[#c0c9c3]">
                  <a href="https://github.com/samudragupto" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/arrhatnag/" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    LinkedIn
                  </a>
                  <a href="https://leetcode.com/u/Arrhat/" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    LeetCode
                  </a>
                  <a href="https://www.youtube.com/@arrhat" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    YouTube
                  </a>
                  <a href="https://medium.com/@arrhatnag1" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    Medium
                  </a>
                  <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    Upwork
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                {selectedImpact.map((item) => (
                  <div key={item.label} className="od-panel-soft flex flex-col justify-between rounded-xl p-4">
                    <p className="font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5] md:text-3xl">{item.value}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#c0c9c3]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                className="od-scroll-invitation"
                onClick={() => scrollToSection("about")}
              >
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown size={17} strokeWidth={1.2} />
              </button>
            </div>
          </section>

          {/* MARQUEE STRIP */}
          <div className="overflow-hidden border-y border-[#e0e7d8]/15 bg-[#0d2123]/60 py-3.5 backdrop-blur-md">
            <motion.div
              className="flex min-w-max gap-10 px-6"
              animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              {[...techTape, ...techTape, ...techTape].map((item, index) => (
                <span key={`${item}-${index}`} className="text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]/85">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* 02 / ABOUT & TECHNICAL SKILLS */}
          <section id="about" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">02 / ABOUT</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">About</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#c0c9c3] md:text-base">
              Core profile: systems programming, CUDA acceleration, AI infrastructure, and low-level security engineering.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {skillGroups.map((group, groupIndex) => (
                <motion.div
                  key={group.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
                  className="od-panel rounded-xl p-6"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#e0e7d8]/12 pb-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#d7c79a]">{group.title}</h3>
                    <span className="font-mono text-xs text-[#c0c9c3]">{group.items.length}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const isSelected = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSkillSelect(skill)}
                          className={`rounded-md px-3 py-1.5 text-xs transition ${
                            isSelected
                              ? "border border-[#d7c79a] bg-[#d7c79a]/20 text-[#f0efe5]"
                              : "od-pill text-[#f0efe5]/90 hover:border-[#d7c79a]/55"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 03 / FEATURED */}
          <section id="featured" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">03 / FEATURED</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Featured</h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {pinnedItems.map((item, itemIndex) => (
                <motion.article
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: itemIndex * 0.06 }}
                  className={`od-panel rounded-xl p-6 md:p-7${item.fullWidth ? " md:col-span-2" : ""}`}
                >
                  <div className="border-l-2 border-[#d7c79a]/75 pl-5">
                    <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#d7c79a]">
                      <Pin className="h-3.5 w-3.5" />
                      Featured Achievement · {item.period}
                    </p>
                    <h3 className="mt-2 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5] md:text-3xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#d4dcd3]">{item.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#c0c9c3]">
                      {item.details.map((point) => (
                        <li key={point}>— {point}</li>
                      ))}
                    </ul>
                    {item.links.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-3">
                        {item.links.map((linkItem) => (
                          <a
                            key={linkItem.label}
                            href={linkItem.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[#d7c79a]/40 bg-[#d7c79a]/10 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[#f0efe5] transition hover:bg-[#d7c79a]/20"
                          >
                            {linkItem.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    ) : null}

                    {item.image ? (
                      <button
                        type="button"
                        onClick={() => item.image && setSelectedMedia({ items: [{ type: "image", src: item.image }], index: 0 })}
                        className="group mx-auto mt-6 block w-full max-w-3xl overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-black/40 p-1.5 text-left"
                      >
                        <div className="relative aspect-video w-full overflow-hidden rounded">
                          <img
                            src={encodeURI(item.image)}
                            loading="lazy"
                            alt={item.title}
                            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-[#0b1c1e]/45 to-transparent" />
                        </div>
                      </button>
                    ) : null}

                    {findFirstYouTubeLink(item.links) ? (
                      <div className="mx-auto mt-6 w-full max-w-3xl overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-black/60 p-2">
                        <iframe
                          src={toYouTubeEmbedUrl(findFirstYouTubeLink(item.links)!.href)}
                          title={`${item.title} featured video`}
                          loading="lazy"
                          className="aspect-video w-full rounded bg-black"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* 04 / EXPERIENCE */}
          <section id="experience" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">04 / EXPERIENCE</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Experience / Roles</h2>

            <div className="mt-10 grid items-start gap-8 md:grid-cols-3">
              {experienceSections.map((section, sectionIndex) => (
                <motion.article
                  key={section.key}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
                  className="od-panel overflow-hidden rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenExperience((prev) => ({ ...prev, [section.key]: !prev[section.key] }))}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#d7c79a]">Track</p>
                      <h3 className="mt-1.5 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{section.title}</h3>
                    </div>
                    {openExperience[section.key] ? <ChevronUp className="h-4 w-4 text-[#c0c9c3]" /> : <ChevronDown className="h-4 w-4 text-[#c0c9c3]" />}
                  </button>

                  <AnimatePresence>
                    {openExperience[section.key] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-[#e0e7d8]/15 px-5 pb-5"
                      >
                        {section.entries.length === 0 ? (
                          <p className="pt-4 text-sm text-[#c0c9c3]/75">No internship entries added yet.</p>
                        ) : (
                          <div className="space-y-5 pt-4">
                            {section.entries.map((entry, entryIndex) => (
                              <motion.div
                                key={`${section.key}-${entry.role}`}
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: entryIndex * 0.08 }}
                                className="space-y-2 border-b border-[#e0e7d8]/10 pb-4 last:border-b-0 last:pb-0"
                              >
                                <p className="text-xs uppercase tracking-[0.14em] text-[#d7c79a]">{entry.period}</p>
                                <h4 className="text-base font-semibold text-[#f0efe5]">{entry.role}</h4>
                                <p className="text-sm text-[#d4dcd3]">{entry.org}</p>
                                <p className="text-[11px] uppercase tracking-wider text-[#c0c9c3]/75">{entry.location}</p>
                                <ul className="space-y-1.5 pt-1 text-sm text-[#c0c9c3]">
                                  {entry.details.map((point) => (
                                    <li key={point}>— {point}</li>
                                  ))}
                                </ul>
                                {entry.skills && entry.skills.length > 0 ? (
                                  <div className="flex flex-wrap gap-1.5 pt-2">
                                    {entry.skills.map((skill) => (
                                      <span key={skill} className="od-pill rounded px-2.5 py-0.5 text-[11px] text-[#f0efe5]/85">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                ) : null}
                                {entry.links.length > 0 ? (
                                  <div className="flex flex-wrap gap-3 pt-2">
                                    {entry.links.map((link) => (
                                      <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#d7c79a] hover:text-[#f0efe5]"
                                      >
                                        {link.label}
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                      </a>
                                    ))}
                                  </div>
                                ) : null}
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              ))}
            </div>
          </section>

          {/* 05 / PROJECTS */}
          <section id="projects" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="od-eyebrow">05 / PROJECTS</span>
                <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Projects</h2>
              </div>

              {selectedSkill ? (
                <div className="od-panel-soft inline-flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-[#f0efe5]">
                  <span>
                    Filter: <strong className="text-[#d7c79a]">{selectedSkill}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="inline-flex items-center gap-1 text-[#c0c9c3] hover:text-[#f0efe5]"
                  >
                    Clear <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}
            </div>

            <NovaProjectsStage
              projects={TOP_FEATURED_PROJECTS}
              onActiveChange={handleNovaActive}
              highlightedSkill={selectedSkill}
            />

            <div className="mt-10">
              <div>
                <button
                  type="button"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  className="od-panel-soft inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:border-[#d7c79a]/60"
                >
                  {showAllProjects ? "Hide more projects" : `Show more projects (${ALL_OTHER_PROJECTS.length})`}
                  {showAllProjects ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                <AnimatePresence>
                  {showAllProjects && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 grid gap-8 md:grid-cols-2">
                        {ALL_OTHER_PROJECTS.map((project) => {
                          const skillQuery = selectedSkill?.toLowerCase() ?? "";
                          const isHighlighted =
                            Boolean(skillQuery) &&
                            (project.skills.some((s) => s.toLowerCase().includes(skillQuery)) ||
                              project.tags.some((t) => t.toLowerCase().includes(skillQuery)) ||
                              project.title.toLowerCase().includes(skillQuery) ||
                              project.subtitle.toLowerCase().includes(skillQuery) ||
                              project.problem.toLowerCase().includes(skillQuery));
                          return (
                            <article
                              key={project.id}
                              className={`od-panel flex h-full flex-col justify-between gap-5 rounded-xl p-6 md:p-7 ${
                                isHighlighted ? "border-[#d7c79a]" : ""
                              }`}
                            >
                              <div className="space-y-3">
                                <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">{project.date}</p>
                                <div>
                                  <h3 className="font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{project.title}</h3>
                                  <p className="mt-1 text-sm text-[#c0c9c3]">{project.subtitle}</p>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                  {project.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="border border-[#d7c79a]/35 bg-[#d7c79a]/10 px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#f0efe5]/90"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <div className="space-y-3 pt-1 text-sm text-[#d4dcd3]">
                                  <div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Problem</p>
                                    <p className="mt-1 leading-relaxed">{project.problem}</p>
                                  </div>
                                  <div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Technical approach</p>
                                    <ul className="mt-1.5 space-y-1 text-[#c0c9c3]">
                                      {project.technicalApproach.map((point) => (
                                        <li key={point} className="leading-relaxed">
                                          — {point}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Measurable result</p>
                                    <p className="mt-1 leading-relaxed text-[#f0efe5]/90">{project.measurableResult}</p>
                                  </div>
                                </div>

                                {project.youtube ? (
                                  <div className="pt-2">
                                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#c0c9c3]/75">Demo Window</p>
                                    <div className="mt-2 w-full overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-black/60 p-1.5">
                                      <iframe
                                        src={toYouTubeEmbedUrl(project.youtube)}
                                        title={`${project.title} demo video`}
                                        loading="lazy"
                                        className="aspect-video w-full rounded bg-black"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                      />
                                    </div>
                                  </div>
                                ) : null}

                                {project.github && parseGitHubRepo(project.github) ? (
                                  <div className="pt-2">
                                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#c0c9c3]/75">GitHub Preview</p>
                                    <div className="od-pill mt-2 inline-flex min-w-[200px] items-center justify-between gap-3 rounded px-3 py-1.5 text-xs text-[#f0efe5]/85">
                                      <span className="uppercase tracking-wider text-[#d7c79a]">repo</span>
                                      <span className="font-mono text-[11px]">{parseGitHubRepo(project.github)}</span>
                                    </div>
                                  </div>
                                ) : null}
                              </div>

                              <div className="space-y-4 border-t border-[#e0e7d8]/12 pt-4">
                                <div className="flex flex-wrap gap-2">
                                  {project.skills.map((skill) => (
                                    <span key={skill} className="od-pill rounded px-2.5 py-1 text-xs text-[#f0efe5]/85">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                                <div className="flex flex-wrap items-center gap-4">
                                  {project.github ? (
                                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[#d7c79a] hover:text-[#f0efe5]">
                                      GitHub
                                      <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                  ) : null}
                                  {project.demo ? (
                                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[#d7c79a] hover:text-[#f0efe5]">
                                      Live Demo
                                      <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                  ) : null}
                                  {project.youtube ? (
                                    <a href={project.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[#d7c79a] hover:text-[#f0efe5]">
                                      Demo video
                                      <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                  ) : null}
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 06 / EDUCATION */}
          <section id="education" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">06 / EDUCATION</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Education</h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {education.map((item) => (
                <article key={item.institute} className="od-panel rounded-xl p-6">
                  <div className="grid gap-4 sm:grid-cols-[72px_1fr] sm:items-center">
                    <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-[#f0efe5]/5 text-xs font-semibold tracking-wider text-[#d7c79a]">
                      <span>{item.short}</span>
                      <img
                        src={item.logo}
                        alt={`${item.institute} logo`}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{item.institute}</h3>
                      <p className="mt-1 text-sm text-[#d4dcd3]">{item.degree}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#d7c79a]">{item.period}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 07 / CERTIFICATIONS (7A: Scroll-Driven Horizontal Track) */}
          <section
            id="certifications"
            ref={certTrackRef}
            style={
              isDesktop && !shouldReduceMotion && certMaxTranslate > 0
                ? { height: `calc(100svh + ${Math.round(certMaxTranslate * 0.9)}px)` }
                : undefined
            }
            className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24"
          >
            <div className="lg:sticky lg:top-[104px]">
              <span className="od-eyebrow">07 / CERTIFICATIONS</span>
              <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Licenses &amp; Certifications</h2>

              <div className="mt-8 flex flex-wrap gap-2">
                {(["all", "ibm", "upskillist", "cognitive"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setCertFilter(filter)}
                    className={`rounded border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
                      certFilter === filter
                        ? "border-[#d7c79a] bg-[#d7c79a]/18 text-[#f0efe5]"
                        : "od-panel-soft text-[#c0c9c3] hover:text-[#f0efe5]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="mt-8 overflow-hidden">
                <motion.div
                  ref={certStripRef}
                  style={isDesktop && !shouldReduceMotion ? { x: certX } : undefined}
                  className="grid items-start gap-6 md:grid-cols-2 lg:flex lg:items-start lg:gap-6"
                >
                  {filteredCerts.map((cert) => {
                    const certKey = `${cert.title}-${cert.credentialId}`;
                    const isOpen = Boolean(openCerts[certKey]);

                    return (
                      <div key={certKey} className="od-panel rounded-xl p-5 lg:w-[420px] lg:shrink-0">
                        <button
                          type="button"
                          onClick={() => setOpenCerts((prev) => ({ ...prev, [certKey]: !prev[certKey] }))}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">{cert.date}</p>
                            <h3 className="mt-1 text-lg text-[#f0efe5]">{cert.title}</h3>
                          </div>
                          {isOpen ? <ChevronUp className="h-4 w-4 shrink-0 text-[#c0c9c3]" /> : <ChevronDown className="h-4 w-4 shrink-0 text-[#c0c9c3]" />}
                        </button>

                        <AnimatePresence>
                          {isOpen ? (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                              <div className="mt-3 border-t border-[#e0e7d8]/12 pt-3 text-sm text-[#c0c9c3]">
                                <p>{cert.issuer}</p>
                                <p className="mt-1 text-xs opacity-80">Credential ID: {cert.credentialId}</p>
                                {cert.expiry ? <p className="text-xs opacity-80">Expires: {cert.expiry}</p> : null}
                                <a
                                  href={cert.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#d7c79a] hover:text-[#f0efe5]"
                                >
                                  Show credential
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </section>

          {/* 08 / LIFE JOURNEY (International Left + National Right Scrolling Down) */}
          <section id="journey" className="od-section mx-auto w-full max-w-[1480px] overflow-x-clip px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">08 / LIFE JOURNEY</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Life Journey</h2>

            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
              {groupedJourneyEvents.map((group) => {
                const isInternational = group.track === "International";
                return (
                  <div key={group.track} className="space-y-6">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#d7c79a]">{group.track}</p>
                    <div className="space-y-8">
                      {group.events.map((event, eventIndex) => {
                        const journeyMedia: MediaItem[] = [
                          ...event.photos.map((src) => ({ type: "image" as const, src })),
                          ...event.videos.map((src) => ({ type: "video" as const, src })),
                        ];
                        const showAll = Boolean(expandedJourneyPhotos[event.id]);
                        const visiblePhotos = showAll ? event.photos : event.photos.slice(0, 6);

                        return (
                          <motion.article
                            key={event.id}
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, x: isInternational ? -36 : 36, y: 20 }
                            }
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{ duration: 0.5, delay: eventIndex * 0.08 }}
                            className="od-panel space-y-5 rounded-xl p-6"
                          >
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">{event.date}</p>
                                {event.location ? (
                                  <span className="text-[11px] uppercase tracking-wider text-[#c0c9c3]/85">
                                    {event.location}
                                  </span>
                                ) : null}
                              </div>
                              <h3 className="mt-2 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">
                                {event.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[#d4dcd3]">{event.details}</p>
                              {event.bullets && event.bullets.length > 0 ? (
                                <ul className="mt-3 space-y-1.5 text-sm text-[#c0c9c3]">
                                  {event.bullets.map((point) => (
                                    <li key={point}>— {point}</li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>

                            <div>
                              <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">Skills Gained</p>
                              <div className="flex flex-wrap gap-1.5">
                                {event.skills.map((skill) => (
                                  <span key={skill} className="od-pill rounded px-2.5 py-1 text-xs text-[#f0efe5]/85">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {event.youtube ? (
                              <div>
                                <p className="mb-2 text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">Talk Recording</p>
                                <div className="overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-black/60 p-1.5">
                                  <iframe
                                    src={toYouTubeEmbedUrl(event.youtube)}
                                    title={`${event.title} recording`}
                                    loading="lazy"
                                    className="aspect-video w-full rounded bg-black"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                  />
                                </div>
                              </div>
                            ) : null}

                            {event.links && event.links.length > 0 ? (
                              <div className="flex flex-wrap gap-3">
                                {event.links.map((linkItem) => (
                                  <a
                                    key={linkItem.label}
                                    href={linkItem.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 border border-[#d7c79a]/40 bg-[#d7c79a]/10 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[#f0efe5] transition hover:bg-[#d7c79a]/20"
                                  >
                                    {linkItem.label}
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                ))}
                              </div>
                            ) : null}

                            {event.photos.length > 0 ? (
                              <div>
                                <div className="mb-2.5 flex items-center justify-between gap-3">
                                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">
                                    Photos ({event.photos.length})
                                  </p>
                                  {event.photos.length > 6 ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedJourneyPhotos((prev) => ({
                                          ...prev,
                                          [event.id]: !prev[event.id],
                                        }))
                                      }
                                      className="text-[11px] uppercase tracking-[0.16em] text-[#f0efe5]/85 underline-offset-4 hover:text-[#d7c79a] hover:underline"
                                    >
                                      {showAll ? "Show less" : `Show all (${event.photos.length})`}
                                    </button>
                                  ) : null}
                                </div>
                                <div className="flex flex-wrap justify-center gap-3">
                                  {visiblePhotos.map((photo, imageIndex) => (
                                    <button
                                      key={photo}
                                      type="button"
                                      onClick={() => setSelectedMedia({ items: journeyMedia, index: imageIndex })}
                                      className="group relative aspect-[4/3] w-[calc(50%-0.375rem)] overflow-hidden rounded-lg border border-[#e0e7d8]/20 sm:w-[calc(33.333%-0.5rem)]"
                                    >
                                      <img
                                        src={encodeURI(photo)}
                                        loading="lazy"
                                        alt={`${event.title} photo ${imageIndex + 1}`}
                                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-110"
                                      />
                                      <span className="absolute inset-0 bg-gradient-to-t from-[#0b1c1e]/60 to-transparent" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {event.videos.length > 0 ? (
                              <div>
                                <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">
                                  Videos ({event.videos.length})
                                </p>
                                <div className="flex flex-wrap justify-center gap-3">
                                  {event.videos.map((video, videoIndex) => (
                                    <button
                                      key={video}
                                      type="button"
                                      onClick={() =>
                                        setSelectedMedia({
                                          items: journeyMedia,
                                          index: event.photos.length + videoIndex,
                                        })
                                      }
                                      className="group relative aspect-video w-full overflow-hidden rounded-lg border border-[#e0e7d8]/20 text-left sm:w-[calc(50%-0.375rem)]"
                                    >
                                      <video
                                        src={video}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        muted
                                        playsInline
                                      />
                                      <span className="absolute inset-0 bg-gradient-to-t from-[#0b1c1e]/60 to-transparent" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                          </motion.article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 09 / AWARDS (9A: Opposing Curtain Glide) */}
          <section id="awards" ref={awardsRef} className="od-section mx-auto w-full max-w-[1480px] overflow-x-clip px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">09 / AWARDS</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Awards</h2>

            <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
              {awards.map((award, awardIndex) => {
                const awardMedia: MediaItem[] = [
                  ...award.photos.map((src) => ({ type: "image" as const, src })),
                  ...award.videos.map((src) => ({ type: "video" as const, src })),
                ];
                const pairedIndex = awards.slice(0, awardIndex).filter((a) => !a.fullWidth).length;
                return (
                <motion.article
                  key={award.id}
                  style={
                    shouldReduceMotion || !isDesktop
                      ? undefined
                      : award.fullWidth
                        ? { opacity: awardOpacity }
                        : { x: pairedIndex % 2 === 0 ? awardLeftX : awardRightX, opacity: awardOpacity }
                  }
                  className={`od-panel flex flex-col gap-5 rounded-xl p-6${award.fullWidth ? " md:col-span-2" : ""}`}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#d7c79a]">{award.event} · {award.date}</p>
                    <h3 className="mt-1 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{award.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4dcd3]">{award.description}</p>
                  </div>

                  {award.photos.length > 0 || award.videos.length > 0 ? (
                    <div className="space-y-4">
                      {award.photos.length > 0 ? (
                        <div>
                          <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">Photos ({award.photos.length})</p>
                          <div className={`mx-auto grid gap-3 ${award.photos.length === 1 ? "max-w-3xl grid-cols-1" : "grid-cols-2"}`}>
                            {award.photos.map((photo, index) => (
                              <button
                                key={photo}
                                type="button"
                                onClick={() => setSelectedMedia({ items: awardMedia, index })}
                                className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[#e0e7d8]/20"
                              >
                                <img
                                  src={encodeURI(photo)}
                                  alt={`${award.title} photo ${index + 1}`}
                                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                                />
                                <span className="absolute inset-0 bg-gradient-to-t from-[#0b1c1e]/55 to-transparent" />
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      {award.videos.length > 0 ? (
                        <div>
                          <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#d7c79a]">Videos ({award.videos.length})</p>
                          <div className={`mx-auto grid gap-3 ${award.videos.length === 1 ? "max-w-3xl grid-cols-1" : "sm:grid-cols-2"}`}>
                            {award.videos.map((video, videoIndex) => (
                              <button
                                key={video}
                                type="button"
                                onClick={() =>
                                  setSelectedMedia({
                                    items: awardMedia,
                                    index: award.photos.length + videoIndex,
                                  })
                                }
                                className="group relative aspect-video overflow-hidden rounded-lg border border-[#e0e7d8]/20 text-left"
                              >
                                <video src={video} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" muted playsInline />
                                <span className="absolute inset-0 bg-gradient-to-t from-[#0b1c1e]/60 to-transparent" />
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </motion.article>
                );
              })}
            </div>
          </section>

          {/* 10 / PUBLICATIONS */}
          <section id="publications" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">10 / PUBLICATIONS</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Publications</h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {(["all", "patent", "journal", "conference", "article"] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setPublicationType(kind)}
                  className={`rounded border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
                    publicationType === kind
                      ? "border-[#d7c79a] bg-[#d7c79a]/18 text-[#f0efe5]"
                      : "od-panel-soft text-[#c0c9c3] hover:text-[#f0efe5]"
                  }`}
                >
                  {kind === "patent" ? "patents" : kind}
                </button>
              ))}
            </div>

            {publicationType === "all" ? (
              <div className="mt-8 space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  {primaryPublications.map((item) => (
                    <article key={item.title} className="od-panel rounded-xl p-6">
                      <a
                        href={item.link}
                        target={item.link === "#" ? undefined : "_blank"}
                        rel={item.link === "#" ? undefined : "noreferrer"}
                        className="block"
                      >
                        <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">
                          {item.kind} | {item.source} | {item.date}
                        </p>
                        <h3 className="mt-2 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{item.title}</h3>
                        {"description" in item && item.description ? (
                          <p className="mt-2 text-sm text-[#c0c9c3]">{item.description}</p>
                        ) : null}
                        {"metrics" in item && Array.isArray(item.metrics) ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.metrics.map((metric) => (
                              <span key={metric} className="border border-[#d7c79a]/35 bg-[#d7c79a]/10 px-3 py-1 text-xs text-[#f0efe5]">
                                {metric}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </a>
                    </article>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setShowAllPublications((prev) => !prev)}
                    className="od-panel-soft inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:border-[#d7c79a]/60"
                  >
                    {showAllPublications ? "Hide more publications" : `Show more publications (${dropdownPublications.length})`}
                    {showAllPublications ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  <AnimatePresence>
                    {showAllPublications && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 grid gap-8 md:grid-cols-2">
                          {dropdownPublications.map((item) => (
                            <article key={item.title} className="od-panel rounded-xl p-6">
                              <a
                                href={item.link}
                                target={item.link === "#" ? undefined : "_blank"}
                                rel={item.link === "#" ? undefined : "noreferrer"}
                                className="block"
                              >
                                <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">
                                  {item.kind} | {item.source} | {item.date}
                                </p>
                                <h3 className="mt-2 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{item.title}</h3>
                                {"description" in item && item.description ? (
                                  <p className="mt-2 text-sm text-[#c0c9c3]">{item.description}</p>
                                ) : null}
                              </a>
                            </article>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {filteredPublications.map((item) => (
                  <article key={item.title} className="od-panel rounded-xl p-6">
                    <a
                      href={item.link}
                      target={item.link === "#" ? undefined : "_blank"}
                      rel={item.link === "#" ? undefined : "noreferrer"}
                      className="block"
                    >
                      <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">
                        {item.kind} | {item.source} | {item.date}
                      </p>
                      <h3 className="mt-2 font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5]">{item.title}</h3>
                      {"description" in item && item.description ? (
                        <p className="mt-2 text-sm text-[#c0c9c3]">{item.description}</p>
                      ) : null}
                      {"metrics" in item && Array.isArray(item.metrics) ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.metrics.map((metric) => (
                            <span key={metric} className="border border-[#d7c79a]/35 bg-[#d7c79a]/10 px-3 py-1 text-xs text-[#f0efe5]">
                              {metric}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </a>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 11 / LEETCODE */}
          <section id="leetcode" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">11 / PROBLEM SOLVING</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Problem Solving - LeetCode</h2>

            <div className="mt-5 flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em]">
              <a
                href="https://leetcode.com/u/Arrhat/"
                target="_blank"
                rel="noreferrer"
                className="od-panel-soft inline-flex items-center gap-2 rounded px-3.5 py-2 text-[#f0efe5] transition hover:border-[#d7c79a]/60"
              >
                LeetCode Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/samudragupto/LeetCode"
                target="_blank"
                rel="noreferrer"
                className="od-panel-soft inline-flex items-center gap-2 rounded px-3.5 py-2 text-[#f0efe5] transition hover:border-[#d7c79a]/60"
              >
                Python Solutions Repo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/samudragupto/LeetCode-C-"
                target="_blank"
                rel="noreferrer"
                className="od-panel-soft inline-flex items-center gap-2 rounded px-3.5 py-2 text-[#f0efe5] transition hover:border-[#d7c79a]/60"
              >
                C++ Solutions Repo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 flex gap-2">
              {(["python", "cpp"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLcLang(lang)}
                  className={`rounded border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
                    lcLang === lang ? "border-[#d7c79a] bg-[#d7c79a]/18 text-[#f0efe5]" : "od-panel-soft text-[#c0c9c3]"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Total", totals.total],
                ["Hard", totals.hard],
                ["Medium", totals.medium],
                ["Easy", totals.easy],
              ].map(([label, value]) => (
                <div key={String(label)} className="od-panel rounded-xl px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c0c9c3]">{label}</p>
                  <p className="mt-2 font-['Newsreader',Georgia,serif] text-4xl text-[#d7c79a]">
                    <CountUp value={Number(value)} />
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {(
                [
                  ["hard", percentages.hard],
                  ["medium", percentages.medium],
                  ["easy", percentages.easy],
                ] as const
              ).map(([label, width]) => (
                <div key={label}>
                  <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#c0c9c3]">
                    <span>{label}</span>
                    <span>{width.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#e0e7d8]/12">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#d7c79a] to-[#98b4a6]"
                      initial={{ width: 0 }}
                      animate={{ width: `${width}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              {(["hard", "medium", "easy"] as const).map((level) => (
                <div key={level} className="od-panel rounded-xl p-5">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between text-left"
                    onClick={() => setOpenDifficulty((prev) => ({ ...prev, [level]: !prev[level] }))}
                  >
                    <span className="font-['Newsreader',Georgia,serif] text-2xl capitalize text-[#f0efe5]">{level} problems</span>
                    {openDifficulty[level] ? <ChevronUp className="h-4 w-4 text-[#c0c9c3]" /> : <ChevronDown className="h-4 w-4 text-[#c0c9c3]" />}
                  </button>
                  <AnimatePresence>
                    {openDifficulty[level] && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <ul className="mt-4 space-y-2 text-sm text-[#f0efe5]/90">
                          {(leetcodeData[lcLang][level] as string[]).length ? (
                            (leetcodeData[lcLang][level] as string[]).map((entry) => {
                              const problem = parseProblemEntry(entry);

                              return (
                                <li
                                  key={entry}
                                  className="od-pill flex items-center justify-between gap-4 rounded-lg px-4 py-3"
                                >
                                  <span className="min-w-0 truncate">{problem.title}</span>
                                  {problem.id ? <span className="shrink-0 font-mono text-xs text-[#d7c79a]">{problem.id}</span> : null}
                                </li>
                              );
                            })
                          ) : (
                            <li className="od-pill rounded-lg px-4 py-3 text-[#c0c9c3]">
                              No solved problems yet in this difficulty.
                            </li>
                          )}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* 12 / CONTACT */}
          <section id="contact" className="od-section mx-auto w-full max-w-[1480px] px-6 py-28 sm:px-10 lg:px-14 lg:py-32 xl:pl-16 xl:pr-24">
            <span className="od-eyebrow">12 / CONTACT</span>
            <h2 className="od-section-heading mt-3 text-4xl md:text-5xl">Contact</h2>

            <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="od-panel space-y-6 rounded-xl p-6 md:p-8">
                <p className="text-sm leading-relaxed text-[#d4dcd3]">
                  Open to systems engineering, CUDA / GPU runtime, and AI infrastructure internships and research collaborations.
                </p>

                <div className="flex flex-wrap gap-4">
                  <MagneticLink
                    href="mailto:arrhat@arrhat.com"
                    className="inline-flex items-center gap-2 border border-[#d7c79a]/65 bg-[#d7c79a]/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:bg-[#d7c79a]/25"
                  >
                    Email / Hire Me
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticLink>
                  <MagneticLink
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#e0e7d8]/25 bg-[#f0efe5]/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#f0efe5] transition hover:border-[#d7c79a]/60"
                  >
                    Resume / CV
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticLink>
                </div>

                <div className="flex flex-wrap gap-4 border-t border-[#e0e7d8]/15 pt-4 text-xs uppercase tracking-[0.16em] text-[#c0c9c3]">
                  <a href="https://github.com/samudragupto" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/arrhatnag/" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    LinkedIn
                  </a>
                  <a href="https://leetcode.com/u/Arrhat/" target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    LeetCode
                  </a>
                  <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="hover:text-[#f0efe5]">
                    Upwork
                  </a>
                </div>
              </div>

              <SingularityStage onActiveChange={handleSingularityActive} />
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mx-auto w-full max-w-[1480px] px-6 py-16 sm:px-10 lg:px-14 xl:pl-16 xl:pr-24">
            <div className="grid gap-10 md:grid-cols-3">
              <div>
                <p className="od-eyebrow">Arrhat Nag</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#c0c9c3]">
                  Systems, CUDA, and AI infrastructure portfolio focused on low-level engineering, applied security, and production-grade builds.
                </p>
              </div>

              <div>
                <p className="od-eyebrow">Navigation</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs uppercase tracking-wider text-[#d4dcd3]">
                  <a href="#featured" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Featured
                  </a>
                  <a href="#experience" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Experience
                  </a>
                  <a href="#projects" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Projects
                  </a>
                  <a href="#awards" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Awards
                  </a>
                  <a href="#publications" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Publications
                  </a>
                  <a href="#leetcode" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Problem Solving
                  </a>
                  <a href="#contact" className="od-pill rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Contact
                  </a>
                </div>
              </div>

              <div>
                <p className="od-eyebrow">Contact</p>
                <div className="mt-3 flex flex-col gap-2.5 text-sm text-[#d4dcd3]">
                  <a href="mailto:arrhat@arrhat.com" className="od-pill inline-flex items-center justify-between rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    arrhat@arrhat.com
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href={RESUME_URL} target="_blank" rel="noreferrer" className="od-pill inline-flex items-center justify-between rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Resume / CV
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href="https://www.youtube.com/@arrhat" target="_blank" rel="noreferrer" className="od-pill inline-flex items-center justify-between rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    YouTube
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href="https://medium.com/@arrhatnag1" target="_blank" rel="noreferrer" className="od-pill inline-flex items-center justify-between rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Medium
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="od-pill inline-flex items-center justify-between rounded px-3 py-2 hover:border-[#d7c79a]/50">
                    Upwork
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#e0e7d8]/15 pt-5 text-xs uppercase tracking-wider text-[#c0c9c3]/70">
              <p>Copyright {currentYear} Arrhat Nag</p>
            </div>
          </footer>
        </div>

        {/* Fixed Bottom Odyssey Flight-Deck Toolbar */}
        <div className="od-toolbar" id="od-controls" tabIndex={-1} role="region" aria-label="Odyssey flight controls">
          <div className="od-live">
            <span className={status === "ready" ? "is-live" : ""} />
            <span>
              {String(activeIndex + 1).padStart(2, "0")} / {activeLabel.toUpperCase()}
            </span>
          </div>

          <div className="od-controls">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={sound}
              aria-label={sound ? "Mute ambient sound" : "Enable ambient sound"}
            >
              {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>SOUND {sound ? "ON" : "OFF"}</span>
            </button>
            <span className="od-control-divider" />
            <button type="button" onClick={toggleCruise} aria-pressed={cruise} disabled={status !== "ready"}>
              <AudioLines size={15} />
              <span>AUTO FLIGHT {cruise ? "ON" : "OFF"}</span>
            </button>
            <button
              type="button"
              className="od-icon-button"
              aria-label={paused ? "Resume motion" : "Pause motion"}
              aria-pressed={paused}
              disabled={status !== "ready"}
              onClick={() => {
                signal.current.paused = !paused;
                setPaused(!paused);
              }}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              type="button"
              className="od-icon-button"
              aria-label={dusk ? "Switch to dawn light" : "Switch to dusk light"}
              aria-pressed={dusk}
              disabled={status !== "ready"}
              onClick={() => {
                signal.current.light = dusk ? 0 : 1;
                setDusk(!dusk);
              }}
            >
              <Sun size={16} />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <output ref={distance} className="hidden font-mono text-[11px] tracking-[0.12em] text-[#d7c79a] sm:inline">
              0.00 KM
            </output>
            <button
              type="button"
              className="od-fullscreen"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit full screen" : "Enter full screen"}
            >
              {fullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
              <span>FULL SCREEN</span>
            </button>
          </div>
        </div>

        <div className="od-progress" aria-hidden="true" />

        {notice && (
          <div className="od-notice" role="status">
            {notice}
            <button type="button" aria-label="Dismiss notice" onClick={() => setNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}

        {status === "unavailable" && (
          <p className="od-unavailable" role="status">
            A still horizon. Live flight requires WebGL — try reloading in a supported browser.
          </p>
        )}

        {/* Odyssey Field Guide Dialog */}
        <dialog
          ref={guide}
          className="od-guide"
          aria-labelledby="od-guide-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) guide.current?.close();
          }}
          onClose={() => guideTrigger.current?.focus()}
        >
          <div className="od-guide-inner">
            <button
              type="button"
              className="od-guide-close"
              aria-label="Close field guide"
              onClick={() => guide.current?.close()}
            >
              <X size={20} />
            </button>
            <Mountain size={28} strokeWidth={1.1} className="text-[#d7c79a]" />
            <span className="od-eyebrow">FIELD GUIDE</span>
            <h2 id="od-guide-title">Controls</h2>
            <dl>
              <div>
                <dt>Scroll &amp; Waypoints</dt>
                <dd>Scroll to move through sections or use the right-side waypoints (01–12).</dd>
              </div>
              <div>
                <dt>Auto Flight &amp; Pause</dt>
                <dd>Toggle Auto Flight or Pause in the bottom bar.</dd>
              </div>
              <div>
                <dt>Sound &amp; Light</dt>
                <dd>Toggle ambient wind and switch between dawn and dusk lighting.</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-4 text-xs uppercase tracking-[0.14em] text-[#d7c79a]">
              <a href="mailto:arrhat@arrhat.com" className="inline-flex items-center gap-1.5 hover:text-[#f0efe5]">
                arrhat@arrhat.com <ArrowUpRight size={14} />
              </a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#f0efe5]">
                Resume / CV <ArrowUpRight size={14} />
              </a>
              <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#f0efe5]">
                Upwork <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </dialog>

        {/* Media Lightbox Modal */}
        <AnimatePresence>
          {selectedMedia && selectedMedia.items[selectedMedia.index] ? (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Media viewer"
              className="fixed inset-0 z-[70] grid place-items-center bg-[#06191c]/90 p-6 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMedia(null)}
            >
              <div
                className="relative flex w-full max-w-5xl items-center justify-center"
                onClick={(event) => event.stopPropagation()}
              >
                {selectedMedia.items.length > 1 ? (
                  <button
                    type="button"
                    aria-label="Previous media"
                    onClick={() =>
                      setSelectedMedia((prev) =>
                        prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null,
                      )
                    }
                    className="od-panel-soft absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f0efe5] hover:border-[#d7c79a]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                ) : null}

                {selectedMedia.items[selectedMedia.index].type === "image" ? (
                  <motion.img
                    key={selectedMedia.items[selectedMedia.index].src}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    src={encodeURI(selectedMedia.items[selectedMedia.index].src)}
                    alt="Enlarged media preview"
                    className="od-panel max-h-[85vh] w-full rounded-xl object-contain p-2"
                  />
                ) : (
                  <motion.video
                    key={selectedMedia.items[selectedMedia.index].src}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    src={encodeURI(selectedMedia.items[selectedMedia.index].src)}
                    controls
                    autoPlay
                    className="od-panel max-h-[85vh] w-full rounded-xl p-2"
                  />
                )}

                {selectedMedia.items.length > 1 ? (
                  <button
                    type="button"
                    aria-label="Next media"
                    onClick={() =>
                      setSelectedMedia((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null,
                      )
                    }
                    className="od-panel-soft absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f0efe5] hover:border-[#d7c79a]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : null}

                <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
                  {selectedMedia.items.length > 1 ? (
                    <span className="rounded bg-[#0b1c1e]/80 px-2.5 py-1 font-mono text-xs text-[#d7c79a]">
                      {selectedMedia.index + 1} / {selectedMedia.items.length}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    aria-label="Close media viewer"
                    onClick={() => setSelectedMedia(null)}
                    className="od-panel-soft inline-flex h-9 w-9 items-center justify-center rounded-full text-[#f0efe5] hover:border-[#d7c79a]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Analytics />
      </main>
    </div>
  );
}
