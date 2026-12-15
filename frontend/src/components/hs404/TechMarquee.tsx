
import type { CSSProperties } from "react";
import { Activity } from "lucide-react";

import {
  siNextdotjs,
  siReact,
  siTypescript,
  siPython,
  siNodedotjs,
  siGithub,
  siTailwindcss,
  siSupabase,
  siClerk,
} from "simple-icons";

const technologies = [
  {
    name: "Next.js",
    icon: siNextdotjs,
    color: "var(--h-text)",
  },
  {
    name: "TypeScript",
    icon: siTypescript,
    color: "#3178C6",
  },
  {
    name: "Python",
    icon: siPython,
    color: "#3776AB",
  },
  {
    name: "Node.js",
    icon: siNodedotjs,
    color: "#5FA04E",
  },
  {
    name: "GitHub",
    icon: siGithub,
    color: "var(--h-text)",
  },
  {
    name: "React",
    icon: siReact,
    color: "#61DAFB",
  },
  {
    name: "Tailwind CSS",
    icon: siTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Supabase",
    icon: siSupabase,
    color: "#3ECF8E",
  },
  {
    name: "Clerk",
    icon: siClerk,
    color: "#6C47FF",
  },
  {
    name: "Motion",
    icon: null,
    color: "#F5D90A",
  },
];

export default function TechMarquee() {
  return (
    <section
      className="h-toolkit"
      aria-label="Our development toolkit"
    >
      <h2 className="h-toolkit-title">
        OUR DEVELOPMENT TOOLKIT
      </h2>

      <div
        className="h-toolkit-viewport"
        tabIndex={0}
        aria-label="Technology logos"
      >
        <div className="h-toolkit-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="h-toolkit-group"
              aria-hidden={group === 1}
            >
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="h-toolkit-item"
                  style={
                    {
                      "--toolkit-brand": tech.color,
                    } as CSSProperties
                  }
                >
                  {tech.icon ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-toolkit-logo"
                      aria-hidden="true"
                    >
                      <path d={tech.icon.path} />
                    </svg>
                  ) : (
                    <Activity
                      className="h-toolkit-logo"
                      aria-hidden="true"
                    />
                  )}

                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
