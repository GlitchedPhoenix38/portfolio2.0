import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { projects } from "@/lib/portfolio-content";
import "./ProjectDepth.css";

type Icon = "signal" | "document" | "engine" | "branch" | "result" | "storage";
type Layer = {
  title: string;
  label: string;
  detail: string;
  icon: Icon;
};
type Study = {
  layers: readonly [Layer, Layer, Layer, Layer];
};

// These are simplified diagrams of the documented workflows, not simulated
// products or live telemetry. The projects' identity and repository URLs
// remain owned by portfolio-content.ts.
const studies: Record<string, Study> = {
  zayro: {
    layers: [
      {
        title: "Listen",
        label: "Microphone · wake word",
        icon: "signal",
        detail:
          "openWakeWord detects the wake phrase on the machine, before the assistant starts interpreting speech.",
      },
      {
        title: "Transcribe",
        label: "Local speech-to-text",
        icon: "engine",
        detail:
          "faster-whisper processes the spoken request locally; the speech recognition step does not depend on a hosted API.",
      },
      {
        title: "Reason & route",
        label: "Provider or local fallback",
        icon: "branch",
        detail:
          "A configured OpenAI-compatible endpoint or offline rule-based fallback handles reasoning. Structured tools enforce confirmations and access boundaries rather than exposing raw shell commands.",
      },
      {
        title: "Respond",
        label: "Local spoken reply",
        icon: "result",
        detail:
          "piper-tts synthesises the reply on-device, then the assistant returns to listening.",
      },
    ],
  },
  transcription: {
    layers: [
      {
        title: "Open media",
        label: "Audio or video file",
        icon: "document",
        detail:
          "Select the local recording to transcribe. The workflow starts with a file on the machine, not a cloud upload.",
      },
      {
        title: "Choose processing",
        label: "Model · device selection",
        icon: "engine",
        detail:
          "faster-whisper performs transcription locally, with model choices and a CPU fallback when GPU processing is unavailable.",
      },
      {
        title: "Review timing",
        label: "Timestamped text",
        icon: "branch",
        detail:
          "The interface presents timestamped transcription results for review before export.",
      },
      {
        title: "Export",
        label: "Text · subtitle files",
        icon: "result",
        detail:
          "Export the transcript as text or timed subtitles. The transcription history and files remain local.",
      },
    ],
  },
  tta: {
    layers: [
      {
        title: "Write",
        label: "Script · voice · speed",
        icon: "document",
        detail:
          "The local narration interface accepts a script and voice settings, with a plain web frontend and FastAPI service.",
      },
      {
        title: "Chunk",
        label: "Preserve sentence order",
        icon: "branch",
        detail:
          "A deterministic chunker splits paragraphs, sentences and clauses into engine-sized pieces without losing the original order.",
      },
      {
        title: "Synthesise",
        label: "Queued Kokoro jobs",
        icon: "engine",
        detail:
          "The job manager serialises synthesis work on the GPU. Requests queue rather than colliding with one another.",
      },
      {
        title: "Assemble WAV",
        label: "Streaming PCM output",
        icon: "result",
        detail:
          "The chunks are stitched in order into a single WAV file; streaming concatenation avoids retaining the entire long waveform in memory.",
      },
    ],
  },
  localmind: {
    layers: [
      {
        title: "Set intent",
        label: "Image · prompt · settings",
        icon: "document",
        detail:
          "The React interface collects the image, editing prompt and settings once, using the same workflow for both local and online modes.",
      },
      {
        title: "Select runtime",
        label: "Local or hosted provider",
        icon: "branch",
        detail:
          "Separate FastAPI routers choose a local Stable Diffusion instance or a configured cloud provider, behind a shared image-processing service.",
      },
      {
        title: "Process",
        label: "Selected image engine",
        icon: "engine",
        detail:
          "Local mode sends requests to the instance on localhost. Online mode uses a configured provider; API keys remain in the browser.",
      },
      {
        title: "Preview",
        label: "Edited image",
        icon: "result",
        detail:
          "The interface displays the generated result. The project documentation explains the privacy and performance trade-offs between the two modes.",
      },
    ],
  },
  peronalai: {
    layers: [
      {
        title: "Compose",
        label: "Message · provider choice",
        icon: "document",
        detail:
          "The workspace exposes a multi-provider chat interface with provider configuration and responsive desktop/mobile views.",
      },
      {
        title: "Validate",
        label: "App Router API boundary",
        icon: "branch",
        detail:
          "API routes handle validation and rate limiting. The browser UI does not call providers directly.",
      },
      {
        title: "Adapt",
        label: "Typed provider adapters",
        icon: "engine",
        detail:
          "A catalogue, typed adapters and a routing service normalise the different provider request and response shapes.",
      },
      {
        title: "Present",
        label: "Chat · usage · history",
        icon: "storage",
        detail:
          "The UI presents normalised responses and usage information; SQLite supports workspace data. The repository is still in development.",
      },
    ],
  },
  dualspace: {
    layers: [
      {
        title: "Choose app",
        label: "Compose interface",
        icon: "document",
        detail:
          "The Android project uses Material 3 Compose screens for the interface. It is an active development project, not a released app.",
      },
      {
        title: "Domain",
        label: "Repository contracts",
        icon: "branch",
        detail:
          "Clean-architecture repository interfaces separate domain logic from the concrete data and user interface layers.",
      },
      {
        title: "Data & services",
        label: "Room · Hilt · app manager",
        icon: "storage",
        detail:
          "The documented data layer contains Room persistence, cloner implementations and dependency injection through Hilt.",
      },
      {
        title: "Manage",
        label: "Privileged boundary",
        icon: "engine",
        detail:
          "The virtual-app manager and ShizukuManager wrap privileged operations behind a dedicated boundary.",
      },
    ],
  },
};

const exhibits = projects.flatMap((project) => {
  // The transcription project has been independently replaced in newer
  // content; select by the documented workflow kind rather than a retired ID.
  const key = project.kind.toLowerCase().includes("transcription") ? "transcription" : project.id;
  const study = studies[key];
  return study ? [{ project, study }] : [];
});

function LayerIcon({ icon }: { icon: Icon }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon === "signal" ? (
        <path d="M2 16h4l3-7 4 14 4-19 4 23 4-11h5" />
      ) : icon === "document" ? (
        <>
          <path d="M8 4h11l5 5v19H8zM19 4v6h5M12 15h8M12 19h8M12 23h5" />
        </>
      ) : icon === "engine" ? (
        <>
          <rect x="7" y="7" width="18" height="18" rx="2" />
          <rect x="12" y="12" width="8" height="8" />
          <path d="M11 3v4m10-4v4M11 25v4m10-4v4M3 11h4m-4 10h4m18-10h4m-4 10h4" />
        </>
      ) : icon === "branch" ? (
        <>
          <path d="M4 16h7m10 0h7M16 5v6m0 10v6" />
          <rect x="11" y="11" width="10" height="10" transform="rotate(45 16 16)" />
          <path d="m25 13 3 3-3 3" />
        </>
      ) : icon === "storage" ? (
        <>
          <ellipse cx="16" cy="7" rx="10" ry="4" />
          <path d="M6 7v17c0 2 4 4 10 4s10-2 10-4V7M6 15c0 2 4 4 10 4s10-2 10-4" />
        </>
      ) : (
        <>
          <rect x="4" y="5" width="24" height="19" rx="2" />
          <path d="m11 12 4 4 7-7M12 28h8M16 24v4" />
        </>
      )}
    </svg>
  );
}

export function ProjectDepth() {
  const id = useId();
  const [projectIndex, setProjectIndex] = useState(0);
  const [layerIndex, setLayerIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const motionAllowed = useRef(false);
  const pointerFrame = useRef<number | null>(null);
  const pendingPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const board = boardRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      motionAllowed.current = fine.matches && !reduced.matches;
      if (!motionAllowed.current && board) {
        if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
        pointerFrame.current = null;
        board.style.removeProperty("--pd-rx");
        board.style.removeProperty("--pd-ry");
      }
    };
    sync();
    reduced.addEventListener("change", sync);
    fine.addEventListener("change", sync);
    // No hidden-by-default content; the observer only adds an entrance cue
    // after intersection. Without it, the content remains fully readable.
    let observer: IntersectionObserver | null = null;
    observer =
      typeof IntersectionObserver !== "undefined" && section
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                section.dataset["revealed"] = "true";
                observer?.disconnect();
              }
            },
            { threshold: 0.12 },
          )
        : null;
    if (observer && section) observer.observe(section);
    return () => {
      reduced.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
      observer?.disconnect();
      if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
    };
  }, []);

  const entry = exhibits[projectIndex] ?? exhibits[0];
  if (!entry) return null;
  const currentLayer = entry.study.layers[layerIndex] ?? entry.study.layers[0];
  const tabId = (index: number) => `${id}-project-${index}`;
  const panelId = `${id}-workflow`;
  const detailId = `${id}-detail`;

  function resetDepth() {
    if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = null;
    boardRef.current?.style.removeProperty("--pd-rx");
    boardRef.current?.style.removeProperty("--pd-ry");
  }
  function chooseProject(index: number) {
    setProjectIndex(index);
    setLayerIndex(0);
    resetDepth();
  }
  function handleTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % exhibits.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + exhibits.length) % exhibits.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = exhibits.length - 1;
    else return;
    event.preventDefault();
    chooseProject(next);
    tabsRef.current[next]?.focus();
  }
  function moveDepth(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !motionAllowed.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const clamp = (n: number) => Math.min(1, Math.max(-1, n));
    pendingPointer.current = {
      x: clamp(((event.clientX - bounds.left) / bounds.width) * 2 - 1),
      y: clamp(((event.clientY - bounds.top) / bounds.height) * 2 - 1),
    };
    if (pointerFrame.current !== null) return;
    pointerFrame.current = requestAnimationFrame(() => {
      pointerFrame.current = null;
      const board = boardRef.current;
      if (!board || !motionAllowed.current) return;
      board.style.setProperty("--pd-rx", `${pendingPointer.current.y * -2}deg`);
      board.style.setProperty("--pd-ry", `${pendingPointer.current.x * 3}deg`);
    });
  }

  return (
    <section className="project-depth" ref={sectionRef} aria-labelledby={`${id}-heading`}>
      <header className="project-depth__header">
        <div>
          <p className="project-depth__eyebrow">
            <span /> Under the hood
          </p>
          <h3 id={`${id}-heading`}>Follow the workflow.</h3>
        </div>
        <p>Choose a project, then inspect four stages of its documented workflow.</p>
      </header>
      <div className="project-depth__layout">
        <div
          className="project-depth__tabs"
          role="tablist"
          aria-label="Project workflows"
          aria-orientation="vertical"
        >
          {exhibits.map(({ project }, index) => (
            <button
              key={project.id}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              className="project-depth__tab"
              type="button"
              role="tab"
              id={tabId(index)}
              aria-controls={panelId}
              aria-selected={index === projectIndex}
              tabIndex={index === projectIndex ? 0 : -1}
              onClick={() => chooseProject(index)}
              onKeyDown={(event) => handleTabs(event, index)}
            >
              <span className="project-depth__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{project.name}</span>
              <span className="project-depth__tabMark" aria-hidden="true">
                ↗
              </span>
            </button>
          ))}
        </div>
        <div
          className="project-depth__panel"
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(projectIndex)}
        >
          <div className="project-depth__panelTop">
            <span className="project-depth__eyebrow">
              Architecture / {String(projectIndex + 1).padStart(2, "0")}
            </span>
            <span>{entry.project.kind}</span>
          </div>
          <div className="project-depth__study">
            <div
              className="project-depth__scene"
              onPointerMove={moveDepth}
              onPointerLeave={resetDepth}
              onPointerCancel={resetDepth}
            >
              <div className="project-depth__grid" aria-hidden="true" />
              <div
                className="project-depth__board"
                ref={boardRef}
                role="group"
                aria-label="Workflow stages"
              >
                {entry.study.layers.map((layer, index) => (
                  <button
                    type="button"
                    className="project-depth__plate"
                    key={index}
                    data-layer={index + 1}
                    aria-pressed={layerIndex === index}
                    aria-controls={detailId}
                    aria-label={`Stage ${index + 1}: ${layer.title}`}
                    onClick={() => setLayerIndex(index)}
                  >
                    <span className="project-depth__plateIcon">
                      <LayerIcon icon={layer.icon} />
                    </span>
                    <span className="project-depth__plateText">
                      <strong>{layer.title}</strong>
                      <span>{layer.label}</span>
                    </span>
                    <span className="project-depth__plateNumber" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                      <i />
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="project-depth__detail">
              <div className="project-depth__detailText" aria-live="polite" id={detailId}>
                <p className="project-depth__eyebrow">
                  Layer {String(layerIndex + 1).padStart(2, "0")} / 04
                </p>
                <h4>{currentLayer.title}</h4>
                <p>{currentLayer.detail}</p>
              </div>
              <div className="project-depth__source">
                <span>{entry.project.status}</span>
                <a href={entry.project.href} target="_blank" rel="noreferrer">
                  Read the source <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
