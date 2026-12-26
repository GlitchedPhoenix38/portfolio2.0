import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Github,
  Menu,
  X,
  GraduationCap,
  Music2,
  FolderOpen,
  Clapperboard,
  Users,
  MessageSquare,
  Lightbulb,
  FlaskConical,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, about, principles, stack, labs } from "@/lib/portfolio-content";

import { ProjectDepth } from "@/components/ProjectDepth";
import { RecentWork } from "@/components/RecentWork";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abdullah Ansari — Independent Developer & Cyber Security Student" },
      {
        name: "description",
        content:
          "Explore my work in interactive browser games, local-first AI, privacy-minded software and audio tooling.",
      },
      { property: "og:title", content: "Abdullah Ansari — Developer & Cyber Security Student" },
      {
        property: "og:description",
        content:
          "A portfolio of local-first AI, audio tooling, Android and web development by Abdullah Ansari.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en" }, body: {} } },
  component: Portfolio,
});

const github = "https://github.com/GlitchedPhoenix38";
const navigation: [string, string][] = [
  ["top", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["stack", "Stack"],
  ["lab", "Lab"],
  ["contact", "Contact"],
];
const labIcons = [Music2, FolderOpen, Clapperboard, Users, MessageSquare, Lightbulb];
const projectCaptions = [
  "Wake word → speech → reply",
  "Audio → segments → text & subtitles",
  "Script → chunks → WAV",
  "One editor, local and cloud",
  "Typed adapters → provider",
  "Original & separate app space",
];
type Project = (typeof projects)[number];

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <ArrowUpRight aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SectionHeading({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="section-heading reveal">
      <div className="section-lead">
        <span className="eyebrow">
          <span className="chapter-index">{number}</span> / 05
        </span>
        <h2 id={id}>
          {title}
          <span className="heading-dot">.</span>
        </h2>
      </div>
      {children && <p className="section-intro">{children}</p>}
    </header>
  );
}

// Small, hand-authored architecture illustrations, not fabricated product screenshots.
function ProjectArt({ index, parallax = false }: { index: number; parallax?: boolean }) {
  return (
    <figure className={`project-art art-${index}`} data-parallax={parallax ? "" : undefined}>
      <div className="art-stage">
        <svg viewBox="0 0 420 248" className="project-diagram" fill="none" aria-hidden="true">
          {index === 0 && (
            <>
              <rect x="22" y="23" width="376" height="203" rx="6" className="diagram-frame" />
              <path d="M22 57h376" className="diagram-soft" />
              {[39, 51, 63].map((x) => (
                <circle key={x} cx={x} cy="40" r="2.5" className="diagram-dot" />
              ))}
              <text x="79" y="44" className="diagram-small">
                ZAYRO / LOCAL SPEECH
              </text>
              <text x="43" y="83" className="diagram-mono">
                $ listen
              </text>
              <g className="diagram-flow">
                <rect x="43" y="103" width="92" height="65" rx="3" className="diagram-node" />
                <rect x="164" y="103" width="92" height="65" rx="3" className="diagram-node" />
                <rect
                  x="285"
                  y="103"
                  width="92"
                  height="65"
                  rx="3"
                  className="diagram-node-accent"
                />
                <path
                  d="M135 135h29m-6-5 6 5-6 5M256 135h29m-6-5 6 5-6 5"
                  className="diagram-accent"
                />
                <path
                  d="M78 120v19a11 11 0 0 0 22 0v-19M84 146v7m-7 0h14"
                  className="diagram-accent"
                />
                <path
                  d="M181 128h8m0-9v23m8-28v26m8-20v15m8-25v31m8-19v12m8-14v16m8-19v21"
                  className="diagram-accent"
                />
                <path
                  d="M305 126h8l11-8v27l-11-8h-8zM330 125q9 8 0 16m8-21q13 13 0 26"
                  className="diagram-accent"
                />
                <text x="89" y="161" textAnchor="middle" className="diagram-small">
                  WAKE
                </text>
                <text x="210" y="161" textAnchor="middle" className="diagram-small">
                  TRANSCRIBE
                </text>
                <text x="331" y="161" textAnchor="middle" className="diagram-small">
                  SPEAK
                </text>
              </g>
              <path d="M43 191h48m7 0h21m10 0h82m8 0h37" className="diagram-soft" />
              <text x="43" y="211" className="diagram-small">
                OFFLINE FALLBACK / CONFIGURABLE REASONING
              </text>
            </>
          )}
          {index === 1 && (
            <>
              <rect x="23" y="28" width="374" height="190" rx="5" className="diagram-frame" />
              <text x="40" y="52" className="diagram-small">
                SOURCE AUDIO
              </text>
              <path d="M40 100h340" className="diagram-soft" />
              {Array.from({ length: 38 }, (_, i) => {
                // Rounded integer dimensions make the server-rendered and client SVG identical.
                const height = Math.round(12 + Math.abs(Math.sin(i * 0.76)) * ((i % 7) + 19));
                return (
                  <rect
                    key={i}
                    x={Math.round((40 + i * 8.9) * 10) / 10}
                    y={100 - height}
                    width="3"
                    height={height * 2}
                    rx="1.5"
                    className={i % 3 ? "diagram-wave" : "diagram-wave-strong"}
                  />
                );
              })}
              {[40, 150, 260, 380].map((x) => (
                <path key={x} d={`M${x} 139v7`} className="diagram-soft" />
              ))}
              <path d="M40 145h340" className="diagram-soft" />
              <rect x="40" y="156" width="104" height="17" rx="2" className="diagram-node-accent" />
              <rect x="150" y="156" width="104" height="17" rx="2" className="diagram-node" />
              <rect x="260" y="156" width="120" height="17" rx="2" className="diagram-node" />
              <text x="40" y="194" className="diagram-small">
                TIMESTAMPS / LOCAL TRANSCRIPTION
              </text>
              <text x="380" y="194" textAnchor="end" className="diagram-small">
                TXT · SRT
              </text>
            </>
          )}
          {index === 2 && (
            <>
              <rect x="35" y="43" width="119" height="163" rx="4" className="diagram-frame" />
              <text x="49" y="64" className="diagram-small">
                SCRIPT
              </text>
              {[82, 98, 114, 145, 161, 177].map((y, i) => (
                <path key={y} d={`M49 ${y}h${i % 3 === 2 ? 56 : 91}`} className="diagram-soft" />
              ))}
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect
                    x="184"
                    y={57 + i * 48}
                    width="83"
                    height="30"
                    rx="3"
                    className="diagram-node"
                  />
                  <path d={`M194 ${72 + i * 48}h61`} className="diagram-accent" />
                </g>
              ))}
              <path
                d="M154 125h19m-5-5 5 5-5 5M267 125h19m-5-5 5 5-5 5"
                className="diagram-accent"
              />
              <rect x="290" y="76" width="95" height="97" rx="4" className="diagram-node-accent" />
              <path
                d="M303 124h4m3-8v16m6-24v32m6-21v10m6-26v42m6-30v18m6-28v38m6-19v8m6-27v34m6-24v14m6-14v14m6-12v10"
                className="diagram-accent"
              />
              <text x="225" y="207" textAnchor="middle" className="diagram-small">
                CHUNKS
              </text>
              <text x="337" y="192" textAnchor="middle" className="diagram-small">
                WAV
              </text>
            </>
          )}
          {index === 3 && (
            <>
              <rect x="24" y="35" width="170" height="177" rx="4" className="diagram-frame" />
              <text x="40" y="58" className="diagram-small">
                IMAGE WORKFLOW
              </text>
              <rect x="40" y="73" width="138" height="101" rx="2" className="diagram-node" />
              <circle cx="143" cy="104" r="15" className="diagram-soft" />
              <path d="m43 170 40-49 27 30 20-18 35 37" className="diagram-accent" />
              <path d="M40 188h90m-90 12h59" className="diagram-soft" />
              <path d="M194 123h26V74h39m-39 49v49h39" className="diagram-accent" />
              <rect x="259" y="41" width="135" height="65" rx="4" className="diagram-node-accent" />
              <text x="276" y="67" className="diagram-small">
                LOCAL
              </text>
              <text x="276" y="84" className="diagram-mono">
                localhost
              </text>
              <rect x="259" y="139" width="135" height="65" rx="4" className="diagram-node" />
              <text x="276" y="165" className="diagram-small">
                CLOUD
              </text>
              <text x="276" y="182" className="diagram-mono">
                API provider
              </text>
              <circle cx="220" cy="123" r="4" className="diagram-dot" />
            </>
          )}
          {index === 4 && (
            <>
              <rect x="25" y="36" width="370" height="175" rx="4" className="diagram-frame" />
              <text x="42" y="60" className="diagram-small">
                PROVIDER-AGNOSTIC ROUTING
              </text>
              <rect x="42" y="86" width="95" height="100" rx="3" className="diagram-node" />
              <text x="89" y="107" textAnchor="middle" className="diagram-small">
                REQUEST
              </text>
              {[120, 134, 148].map((y) => (
                <path key={y} d={`M58 ${y}h63`} className="diagram-soft" />
              ))}
              <rect x="167" y="108" width="88" height="54" rx="3" className="diagram-node-accent" />
              <text x="211" y="134" textAnchor="middle" className="diagram-small">
                ADAPTER
              </text>
              <path
                d="M137 135h30m88 0h16V93h20m-20 42h20m-20 0v42h20"
                className="diagram-accent"
              />
              {[78, 120, 162].map((y, i) => (
                <g key={y}>
                  <rect x="291" y={y} width="87" height="28" rx="3" className="diagram-node" />
                  <text x="334" y={y + 18} textAnchor="middle" className="diagram-small">
                    PROVIDER {i + 1}
                  </text>
                </g>
              ))}
            </>
          )}
          {index === 5 && (
            <>
              <g transform="translate(41 16)">
                <rect x="31" y="7" width="120" height="209" rx="17" className="diagram-frame" />
                <rect x="46" y="36" width="90" height="160" rx="6" className="diagram-node" />
                <path d="M77 22h29" className="diagram-soft" />
                <text x="91" y="56" textAnchor="middle" className="diagram-small">
                  ORIGINAL
                </text>
                <rect x="75" y="89" width="34" height="34" rx="7" className="diagram-node-accent" />
                <path d="M80 106h24m-12-12v24" className="diagram-soft" />
              </g>
              <g className="diagram-depth" transform="translate(208 28)">
                <rect
                  x="23"
                  y="9"
                  width="120"
                  height="209"
                  rx="17"
                  className="diagram-node-accent"
                />
                <rect x="38" y="38" width="90" height="160" rx="6" className="diagram-frame" />
                <path d="M69 24h29" className="diagram-soft" />
                <text x="83" y="58" textAnchor="middle" className="diagram-small">
                  SECOND SPACE
                </text>
                <rect x="67" y="91" width="34" height="34" rx="7" className="diagram-node-accent" />
                <path d="M72 108h24m-12-12v24" className="diagram-accent" />
              </g>
              <path d="M192 122h32m-6-6 6 6-6 6" className="diagram-accent" />
            </>
          )}
        </svg>
      </div>
      <figcaption className="art-caption">
        <span>Architecture sketch</span>
        <span>{projectCaptions[index]}</span>
      </figcaption>
    </figure>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [selected, setSelected] = useState<Project | null>(null);
  const [layout, setLayout] = useState<"Gallery" | "Index">("Index");
  const [stackCategory, setStackCategory] = useState(-1);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contactVideoRef = useRef<HTMLVideoElement>(null);
  const contactMotionEnabled = useRef(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const depthQuery = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const depthVisible = new Set<HTMLElement>();
    const reveals = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    const depthElements = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    const sections = navigation.map(([id]) => [id, document.getElementById(id)] as const);
    let frame = 0;

    const reveal =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  reveal?.unobserve(entry.target);
                }
              }
            },
            { threshold: 0.06, rootMargin: "0px 0px -16px 0px" },
          )
        : null;
    const depth =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const element = entry.target as HTMLElement;
                if (entry.isIntersecting) depthVisible.add(element);
                else {
                  depthVisible.delete(element);
                  element.style.removeProperty("--art-shift");
                }
              }
              schedule();
            },
            { rootMargin: "60px 0px" },
          )
        : null;

    function sync() {
      frame = 0;
      if (!root) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.toggleAttribute("data-scrolled", window.scrollY > 24);
      root.style.setProperty(
        "--page-progress",
        String(Math.max(0, Math.min(1, window.scrollY / maxScroll))),
      );
      let current = "top";
      for (const [id, element] of sections) {
        if (element && element.getBoundingClientRect().top < window.innerHeight * 0.36)
          current = id;
      }
      if (window.scrollY >= maxScroll - 2) current = "contact";
      setActive((value) => (value === current ? value : current));
      if (!motion.matches && depthQuery.matches) {
        // Only visible illustrations move, by at most 17px. Text and hit areas stay fixed.
        for (const element of depthVisible) {
          const rect = element.getBoundingClientRect();
          const delta =
            (window.innerHeight / 2 - (rect.top + rect.height / 2)) /
            (window.innerHeight + rect.height);
          const offset = Math.max(-17, Math.min(17, delta * 42));
          element.style.setProperty("--art-shift", `${offset.toFixed(1)}px`);
        }
      }
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(sync);
    }
    function syncMotion() {
      root?.classList.toggle("motion-ready", !!reveal && !motion.matches);
      if (motion.matches || !depthQuery.matches) {
        for (const element of depthElements) element.style.removeProperty("--art-shift");
      }
      schedule();
    }
    reveals.forEach((element) => reveal?.observe(element));
    depthElements.forEach((element) => depth?.observe(element));
    syncMotion();
    motion.addEventListener("change", syncMotion);
    depthQuery.addEventListener("change", syncMotion);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      reveal?.disconnect();
      depth?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", syncMotion);
      depthQuery.removeEventListener("change", syncMotion);
      root.classList.remove("motion-ready");
      depthElements.forEach((element) => element.style.removeProperty("--art-shift"));
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  useEffect(() => {
    const video = contactVideoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !motion.matches && contactMotionEnabled.current) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry?.isIntersecting ?? false;
              update();
            },
            { threshold: 0.12 },
          )
        : null;
    observer?.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);

  const toggleVideo = () => {
    const video = contactVideoRef.current;
    if (!video) return;
    if (video.paused) {
      contactMotionEnabled.current = true;
      void video.play().catch(() => {});
    } else {
      contactMotionEnabled.current = false;
      video.pause();
    }
  };
  const openProject = (project: Project, event: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setSelected(project);
  };
  const presentation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (presentation.current) presentation.current.scrollTop = 0;
  }, [selected]);
  const selectedIndex = selected ? projects.indexOf(selected) : -1;

  return (
    <div className="portfolio" ref={rootRef}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="progress-line" aria-hidden="true" />
      <header className="floating-header">
        <div className="nav-shell">
          <a className="brand" href="#top" aria-label="Abdullah Ansari home">
            <svg viewBox="0 0 72 40" width="64" height="36" aria-hidden="true">
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M0 38 17 2h10l9 19 9-19h10l17 36H60l-3-7H43l-3 7H32l-3-7H15l-3 7zm18-15h8l-4-10zm28 0h8l-4-10z"
              />
            </svg>
          </a>
          <span className="availability">Available for work</span>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.slice(1).map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                {label}
                {id === "contact" && <ArrowUpRight size={17} aria-hidden="true" />}
              </a>
            ))}
          </nav>
          <Button
            ref={menuRef}
            variant="glass"
            className="phone-toggle icon-action"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="phone-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="phone-nav" id="phone-navigation" aria-label="Phone navigation">
            {navigation.map(([id, label]) => (
              <Button variant="navigation" asChild key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ))}
            <Button variant="navigation" asChild>
              <ExternalLink href={github}>GitHub</ExternalLink>
            </Button>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="top" className="summit" aria-labelledby="hero-title">
          <img
            className="landscape"
            alt=""
            src={`${import.meta.env.BASE_URL}summit.webp`}
            fetchPriority="high"
          />
          <h1 id="hero-title">
            Abdullah Ansari<span>.</span>
          </h1>
          <div className="introduction">
            <p>
              Independent developer
              <br /> &amp; <em>cybersecurity student.</em>
            </p>
            <div className="intro-actions">
              <a href="#work">
                View work <ArrowDown size={17} aria-hidden="true" />
              </a>
              <ExternalLink href={github}>GitHub</ExternalLink>
            </div>
          </div>
          <div className="summit-foot">
            <a href="#work">
              <ArrowDown aria-hidden="true" size={16} />
              Scroll to explore
            </a>
            <Dialog.Root>
              <Dialog.Trigger className="watch">
                <span>
                  <Play fill="currentColor" size={13} />
                </span>
                Motion study
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="project-overlay" />
                <Dialog.Content className="project-dialog cinema" aria-describedby={undefined}>
                  <div className="dialog-top">
                    <Dialog.Title>Motion study</Dialog.Title>
                    <Dialog.Close className="icon-action" aria-label="Close motion study">
                      <X />
                    </Dialog.Close>
                  </div>
                  <video
                    controls
                    autoPlay
                    muted
                    playsInline
                    aria-label="Animation of an emerald core suspended in rotating metal rings"
                    src={`${import.meta.env.BASE_URL}motion-study.mp4`}
                  />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </section>

        <section
          className="section container work-section"
          id="work"
          aria-labelledby="work-heading"
        >
          <SectionHeading id="work-heading" number="01" title="Selected work">
            I build browser games and tools for speech, audio and AI that keep private data on your
            device.
          </SectionHeading>
          <RecentWork />
          <div className="software-head">
            <h3>Software</h3>
            <div role="group" aria-label="Software view">
              {(["Gallery", "Index"] as const).map((view) => (
                <button key={view} aria-pressed={layout === view} onClick={() => setLayout(view)}>
                  {view}
                </button>
              ))}
            </div>
          </div>
          <div className="work-index" data-layout={layout}>
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`work-card reveal ${index === 0 || index === 3 ? "work-featured" : ""}`}
              >
                <div className="card-top">
                  <span className="section-number">
                    {String(index + 1).padStart(2, "0")} / {project.kind}
                  </span>
                  <span
                    className={`status ${project.status === "in development" ? "development" : ""}`}
                  >
                    {project.status}
                  </span>
                </div>
                <ProjectArt index={index} parallax />
                <div className="card-body">
                  <h3>
                    <Button
                      variant="ghost"
                      className="project-title-link"
                      onClick={(event) => openProject(project, event)}
                      aria-label={`Explore ${project.name}`}
                    >
                      {project.name}
                      <ArrowUpRight aria-hidden="true" />
                    </Button>
                  </h3>
                  <p className="card-description">{project.description}</p>
                  <div className="tags" aria-label="Technology">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="card-actions">
                    <ExternalLink className="text-link" href={project.href}>
                      Repository
                    </ExternalLink>
                    <Button
                      variant="ghost"
                      className="notes-button"
                      onClick={(event) => openProject(project, event)}
                      aria-label={`Engineering notes for ${project.name}`}
                    >
                      Engineering notes <ArrowRight aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <ProjectDepth />
          <div className="work-foot">
            <span>Open engineering notes for build details and project status.</span>
            <ExternalLink href={`${github}?tab=repositories`} className="text-link">
              All repositories
            </ExternalLink>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-heading">
          <div className="container">
            <SectionHeading id="about-heading" number="02" title="About" />
            <div className="about-layout">
              <div className="about-profile reveal">
                <p className="about-statement">
                  Your data should stay <em>yours.</em>
                </p>
                <div className="education-row">
                  <GraduationCap aria-hidden="true" />
                  <div>
                    Second-year B.Tech Computer Science<span>Cyber Security specialisation</span>
                  </div>
                </div>
              </div>
              <div className="about-copy reveal">
                {about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="principles">
              <div className="principles-label">
                <span className="eyebrow">FIELD NOTES</span>
                <h3>How I build</h3>
              </div>
              <div className="principles-list">
                {principles.map((principle, index) => (
                  <div className="principle reveal" key={principle.title}>
                    <span className="section-number">{String(index + 1).padStart(2, "0")}</span>
                    <h4>{principle.title}</h4>
                    <p>{principle.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="section container stack-section"
          id="stack"
          aria-labelledby="stack-heading"
        >
          <SectionHeading id="stack-heading" number="03" title="Toolkit">
            Technologies that appear across my repositories, organised by use rather than a
            proficiency score.
          </SectionHeading>
          <div className="stack-tabs" role="tablist" aria-label="Technology categories">
            {[
              "All tools",
              ...stack.map((group) =>
                group.name === "Languages"
                  ? "Programming languages"
                  : group.name === "Platform"
                    ? "Platforms & tools"
                    : group.name,
              ),
            ].map((name, index) => (
              <Button
                variant="ghost"
                className="stack-tab"
                role="tab"
                id={`stack-tab-${index}`}
                key={name}
                aria-selected={stackCategory === index - 1}
                aria-controls="technology-panel"
                tabIndex={stackCategory === index - 1 ? 0 : -1}
                onKeyDown={(event) => {
                  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  const next =
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? stack.length
                        : (index + (event.key === "ArrowRight" ? 1 : -1) + stack.length + 1) %
                          (stack.length + 1);
                  setStackCategory(next - 1);
                  document.getElementById(`stack-tab-${next}`)?.focus();
                }}
                onClick={() => setStackCategory(index - 1)}
              >
                {name}
              </Button>
            ))}
          </div>
          <div
            id="technology-panel"
            role="tabpanel"
            aria-labelledby={`stack-tab-${stackCategory + 1}`}
            className="technology-grid"
          >
            {stack.map(
              (group, index) =>
                (stackCategory === -1 || stackCategory === index) && (
                  <div className="technology-group" key={group.name}>
                    <div className="technology-group-title">
                      <span className="section-number">{String(index + 1).padStart(2, "0")}</span>
                      <h3>{group.name}</h3>
                    </div>
                    <ul>
                      {group.items.map((name) => (
                        <li className="technology" key={name}>
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
            )}
          </div>
        </section>

        <section className="section container lab-section" id="lab" aria-labelledby="lab-heading">
          <SectionHeading id="lab-heading" number="04" title="The lab">
            Smaller projects, app prototypes, and experiments in progress.
          </SectionHeading>
          <div className="lab-grid">
            {labs.map((lab, index) => {
              const Icon = labIcons[index] ?? FlaskConical;
              return (
                <a
                  className="lab-card reveal"
                  href={lab.href}
                  key={lab.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="lab-top">
                    <Icon className="lab-symbol" aria-hidden="true" />
                  </span>
                  <h3 className="lab-title">{lab.name}</h3>
                  <p>{lab.description}</p>
                  <span
                    className={`status ${lab.status === "in development" ? "development" : ""}`}
                  >
                    {lab.status}
                  </span>
                  <ArrowUpRight className="lab-arrow" aria-hidden="true" />
                  <span className="sr-only">Repository, opens in a new tab</span>
                </a>
              );
            })}
          </div>
          <div className="lab-bottom">
            <ExternalLink href={`${github}?tab=repositories`} className="text-link">
              Browse all repositories
            </ExternalLink>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
          <video
            ref={contactVideoRef}
            className="contact-background-video"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
          >
            <source src={`${import.meta.env.BASE_URL}contact-background.mp4`} type="video/mp4" />
          </video>
          <div className="container contact-inner reveal">
            <span className="eyebrow">
              <span className="chapter-index">05</span> / 05
            </span>
            <h2 id="contact-heading">
              Let’s talk about
              <br />
              <em>what you’re building.</em>
            </h2>
            <p className="contact-copy">
              I’m open to freelance inquiries, collaborations and conversations about software, AI
              and security. GitHub is the best place to reach me.
            </p>
            <div className="contact-actions">
              <Button variant="studio" asChild>
                <ExternalLink href={github}>
                  <Github aria-hidden="true" />
                  Connect on GitHub
                </ExternalLink>
              </Button>
              <Button variant="glass" asChild>
                <ExternalLink href={`${github}?tab=repositories`}>Browse repositories</ExternalLink>
              </Button>
            </div>
          </div>
          <button
            type="button"
            className="video-toggle"
            onClick={toggleVideo}
            aria-label={videoPlaying ? "Pause background animation" : "Play background animation"}
          >
            {videoPlaying ? (
              <Pause size={15} aria-hidden="true" />
            ) : (
              <Play size={15} aria-hidden="true" />
            )}
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#top" className="footer-name">
            Abdullah Ansari<span>.</span>
          </a>
          <span>© 2026 Abdullah Ansari</span>
          <a href="#top" className="back-top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="project-overlay" />
          <Dialog.Content
            className="project-dialog"
            ref={presentation}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              triggerRef.current?.focus();
            }}
          >
            {selected && (
              <>
                <div className="dialog-top">
                  <span className="eyebrow">
                    PROJECT / {String(selectedIndex + 1).padStart(2, "0")}
                  </span>
                  <Dialog.Close asChild>
                    <Button variant="glass" className="icon-action" aria-label="Close project">
                      <X />
                    </Button>
                  </Dialog.Close>
                </div>
                <div className="dialog-body">
                  <p className="card-kind">{selected.kind}</p>
                  <Dialog.Title>{selected.name}</Dialog.Title>
                  <Dialog.Description className="dialog-description">
                    {selected.description}
                  </Dialog.Description>
                  <ProjectArt index={selectedIndex} />
                  <div className="tags">
                    {selected.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="dialog-notes">
                    <h3>Engineering notes / How it is built</h3>
                    <ol>
                      {selected.notes.map((note, index) => (
                        <li key={index}>
                          <span className="note-index">{String(index + 1).padStart(2, "0")}</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="dialog-bottom">
                    <Button variant="studio" asChild>
                      <ExternalLink href={selected.href}>
                        <Github aria-hidden="true" />
                        View repository
                      </ExternalLink>
                    </Button>
                    <span className="status">{selected.status}</span>
                    <div className="dialog-nav">
                      <Button
                        variant="glass"
                        className="icon-action"
                        aria-label="Previous project"
                        onClick={() =>
                          setSelected(
                            projects[(selectedIndex + projects.length - 1) % projects.length] ??
                              null,
                          )
                        }
                      >
                        <ArrowLeft />
                      </Button>
                      <Button
                        variant="glass"
                        className="icon-action"
                        aria-label="Next project"
                        onClick={() =>
                          setSelected(projects[(selectedIndex + 1) % projects.length] ?? null)
                        }
                      >
                        <ArrowRight />
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
