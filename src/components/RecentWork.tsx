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
    imageLabel: "Illustration of a crew facing a bank vault",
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
    imageLabel: "Illustration of a skyscraper above the financial district",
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
    imageLabel: "Illustration of a fortress on a small island",
    links: [
      { label: "Browser game", href: "https://merge-defend-game.vercel.app/", primary: true },
      { label: "Website", href: "https://merge-and-defend-website.vercel.app/" },
    ],
  },
];

export function RecentWork() {
  const sectionId = useId();
  return (
    <section className="recent-work" aria-labelledby={sectionId}>
      <h3 className="sr-only" id={sectionId}>
        In the studio now.
      </h3>
      <div className="recent-work__grid">
        {work.map((project) => (
          <article
            className={`recent-work__project recent-work__project--${project.id}`}
            key={project.id}
          >
            <figure className={`recent-work__media recent-work__media--${project.id}`}>
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}${project.id}.webp`}
                alt={project.imageLabel}
              />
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
