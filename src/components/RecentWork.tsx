import { useId } from "react";
import "./RecentWork.css";

type StudioProject = {
  id: "heist" | "empire" | "merge";
  title: string;
  category: string;
  status: string;
  description: string;
  tags: readonly string[];
  imageLabel: string;
  links: ReadonlyArray<{ label: string; href: string; primary?: boolean }>;
};

const work: readonly StudioProject[] = [
  {
    id: "heist",
    title: "The Grand Heist",
    category: "3D browser story game",
    status: "Development playtest",
    description:
      "An original, continuous twelve-chapter browser adventure. Switch crew perspectives, explore the world and pick up from browser checkpoints; mobile play uses virtual controls.",
    tags: ["Three.js", "Rapier", "Browser-first"],
    imageLabel: "Story structure / chapter sequence",
    links: [
      { label: "Open playtest", href: "https://money-heist-nu.vercel.app/", primary: true },
      { label: "Source", href: "https://github.com/GlitchedPhoenix38/money-heist" },
    ],
  },
  {
    id: "empire",
    title: "Empire Exchange",
    category: "Fictional 3D office tycoon",
    status: "In development",
    description:
      "A simulated trading workplace with in-game market news, a fictional portfolio and workstation progression. No real-money trading.",
    tags: ["3D simulation", "Tycoon"],
    imageLabel: "Workstation / simulated market",
    links: [
      {
        label: "Source",
        href: "https://github.com/GlitchedPhoenix38/empire_exchange",
        primary: true,
      },
    ],
  },
  {
    id: "merge",
    title: "Merge Defend",
    category: "Browser tower defense",
    status: "Game & public showcase",
    description:
      "Merge towers and defend campaign paths in a Canvas 2D game built for desktop and mobile. Its public showcase includes a campaign atlas and an interactive tour.",
    tags: ["TypeScript", "Canvas 2D", "Vite"],
    imageLabel: "Battlefield / tower merge",
    links: [
      { label: "Browser game", href: "https://merge-defend-game.vercel.app/", primary: true },
      { label: "Website", href: "https://merge-and-defend-website.vercel.app/" },
    ],
  },
];

function HeistArt() {
  const points = [
    [69, 177],
    [103, 177],
    [143, 143],
    [177, 143],
    [216, 112],
    [250, 112],
    [291, 144],
    [329, 144],
    [363, 109],
    [398, 109],
    [437, 78],
    [468, 78],
  ] as const;
  return (
    <svg viewBox="0 0 520 246" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#a4f4d5" strokeOpacity=".18" strokeWidth="1">
        <path d="M32 212H488M32 204V36M488 204V36" />
        <path d="M51 204V104a55 55 0 0 1 110 0v100M205 204V91a55 55 0 0 1 110 0v113M359 204V67a55 55 0 0 1 110 0v137" />
        <path d="M66 204V104a40 40 0 0 1 80 0v100M220 204V91a40 40 0 0 1 80 0v113M374 204V67a40 40 0 0 1 80 0v137" />
        <path d="M32 212l18 15h420l18-15M183 39v173M337 39v173" />
      </g>
      <g fill="#101b1b" stroke="#7bbca8" strokeOpacity=".68" strokeWidth="1.2">
        <path d="M59 199h94v7H59zM213 199h94v7h-94zM367 199h94v7h-94z" />
        <circle cx="106" cy="103" r="19" />
        <circle cx="260" cy="88" r="19" />
        <circle cx="414" cy="65" r="19" />
        <path d="m100 102 6-7 6 7-6 7zM254 87l6-7 6 7-6 7zM408 64l6-7 6 7-6 7z" />
      </g>
      <polyline
        points={points.map(([x, y]) => x + "," + y).join(" ")}
        fill="none"
        stroke="#a4f4d5"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {points.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={index === 0 || index === 11 ? 5 : 3.5}
          fill={index === 0 || index === 11 ? "#a4f4d5" : "#101b1b"}
          stroke="#a4f4d5"
          strokeWidth="1.5"
        />
      ))}
      <g fill="#a4f4d5" fontFamily="monospace" fontSize="11" letterSpacing="1">
        <text x="57" y="194">
          01
        </text>
        <text x="457" y="65">
          12
        </text>
      </g>
      <g fill="#78998e" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
        <text x="73" y="223">
          EXPLORATION
        </text>
        <text x="229" y="223">
          CREW
        </text>
        <text x="372" y="223">
          CONTINUITY
        </text>
      </g>
    </svg>
  );
}

function EmpireArt() {
  return (
    <svg viewBox="0 0 240 156" aria-hidden="true" focusable="false">
      <path d="M27 25 192 12l21 99-165 13z" fill="#182a27" stroke="#a4f4d5" strokeOpacity=".5" />
      <path d="m34 30 151-12 17 86-151 12z" fill="#0b1415" stroke="#a4f4d5" strokeOpacity=".22" />
      <g fill="none" stroke="#a4f4d5" strokeOpacity=".14">
        <path d="m48 47 137-11M51 61l137-11M54 75l137-11M57 89l137-11M75 31l14 72M104 28l14 72M133 26l14 72M162 23l14 72" />
      </g>
      <path
        d="m50 81 21-15 20 5 21-12 21 4 18-17 22 4 12-12"
        fill="none"
        stroke="#a4f4d5"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <g fill="#7ab29e">
        <circle cx="71" cy="66" r="2.5" />
        <circle cx="112" cy="59" r="2.5" />
        <circle cx="151" cy="46" r="2.5" />
      </g>
      <path
        d="m109 124 22-2 4 10 26 4-70 5-5-4 22-6z"
        fill="#223c35"
        stroke="#a4f4d5"
        strokeOpacity=".45"
      />
      <path d="m26 141 73-5 27 12-78 6z" fill="#182a27" stroke="#a4f4d5" strokeOpacity=".35" />
      <g stroke="#7ab29e" strokeOpacity=".45">
        <path d="m39 143 58-4M46 146l58-4M54 149l58-4" />
      </g>
      <text x="152" y="143" fill="#a4f4d5" fontFamily="monospace" fontSize="10" letterSpacing="1">
        SIM
      </text>
    </svg>
  );
}

function MergeArt() {
  const towers = [
    [47, 53],
    [85, 70],
    [153, 93],
    [185, 49],
  ] as const;
  return (
    <svg viewBox="0 0 240 156" aria-hidden="true" focusable="false">
      <path d="m15 42 173-24 37 99-174 23z" fill="#182a27" stroke="#99d5be" strokeOpacity=".64" />
      <g fill="none" stroke="#a4f4d5" strokeOpacity=".15">
        <path d="m24 64 173-24M32 86l173-24M41 108l173-24M49 130l173-24M46 38l36 98M80 33l36 98M114 28l36 98M148 23l36 98" />
      </g>
      <path
        d="m27 82 37-5 20 30 42-6-18-40 44-6 19 30 40-7"
        fill="none"
        stroke="#b6a56f"
        strokeOpacity=".38"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="m27 82 37-5 20 30 42-6-18-40 44-6 19 30 40-7"
        fill="none"
        stroke="#d0be81"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      {towers.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="m-10 5 20-3 0 8-20 3z" fill="#142322" stroke="#92d2bc" strokeOpacity=".55" />
          <path d="m-7 4v-17l14-2v17z" fill="#2b6556" stroke="#a4f4d5" strokeWidth="1" />
          <path d="m-10-12 0-5 6-1v3l6-1v-3l7-1v5z" fill="#a4f4d5" />
        </g>
      ))}
      <g
        fill="none"
        stroke="#a4f4d5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M113 127h14m-7-7v14M137 127h16m-5-5 5 5-5 5" />
      </g>
      <path
        d="m165 137v-19l15-2v19zM162 118v-5l6-1v3l6-1v-3l9-2v6z"
        fill="#9edfc8"
        stroke="#a4f4d5"
      />
    </svg>
  );
}

function StudioArt({ id }: { id: StudioProject["id"] }) {
  return id === "heist" ? <HeistArt /> : id === "empire" ? <EmpireArt /> : <MergeArt />;
}

export function RecentWork() {
  const sectionId = useId();
  return (
    <section className="recent-work" aria-labelledby={sectionId}>
      <header className="recent-work__header">
        <div>
          <p className="recent-work__eyebrow">Current projects</p>
          <h3 id={sectionId}>In the studio now.</h3>
        </div>
        <p>
          Three recent independent game projects, spanning story, simulated markets and tower
          defense.
        </p>
      </header>
      <div className="recent-work__grid">
        {work.map((project) => (
          <article
            className={`recent-work__project recent-work__project--${project.id}`}
            key={project.id}
          >
            <figure className={`recent-work__media recent-work__media--${project.id}`}>
              <StudioArt id={project.id} />
              <figcaption>{project.imageLabel}</figcaption>
            </figure>
            <div className="recent-work__body">
              <div className="recent-work__meta">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <ul
                className="recent-work__tags"
                aria-label={`${project.title} technology and focus`}
              >
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="recent-work__links">
                {project.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={link.primary ? "recent-work__primary" : undefined}
                    aria-label={`${project.title}: ${link.label}`}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
