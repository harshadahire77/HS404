
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { Waves } from "lucide-react";

import {
  siNextdotjs,
  siReact,
  siTypescript,
  siPython,
  siTailwindcss,
  siClerk,
  siSupabase,
  siGithub,
} from "simple-icons";

// ==========================================
// HS404 DEVELOPMENT TECHNOLOGIES
// ==========================================

type Technology = {
  name: string;
  path?: string;
  color: string;
  neutral?: boolean;
};

const technologies: Technology[] = [
  {
    name: "Next.js",
    path: siNextdotjs.path,
    color: "#FFFFFF",
    neutral: true,
  },
  {
    name: "React",
    path: siReact.path,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    path: siTypescript.path,
    color: "#3178C6",
  },
  {
    name: "Python",
    path: siPython.path,
    color: "#3776AB",
  },
  {
    name: "Tailwind CSS",
    path: siTailwindcss.path,
    color: "#38BDF8",
  },
  {
    name: "Motion",
    color: "#E8D84E",
  },
  {
    name: "Clerk",
    path: siClerk.path,
    color: "#9475FF",
  },
  {
    name: "Supabase",
    path: siSupabase.path,
    color: "#3ECF8E",
  },
  {
    name: "GitHub",
    path: siGithub.path,
    color: "#FFFFFF",
    neutral: true,
  },
];

// ==========================================
// TECHNOLOGY GROUP
// ==========================================

function TechnologyGroup({
  duplicate = false,
}: {
  duplicate?: boolean;
}) {
  return (
    <ul
      className="h-tkv3-group"
      aria-hidden={duplicate || undefined}
      data-duplicate={duplicate ? "true" : undefined}
    >
      {technologies.map((tech) => (
        <li
          key={tech.name}
          className="h-tkv3-item"
          style={
            {
              "--tech-color": tech.neutral
                ? "var(--h-text)"
                : tech.color,
            } as CSSProperties
          }
        >
          <span
            className="h-tkv3-icon"
            aria-hidden="true"
          >
            {tech.path ? (
              <svg
                viewBox="0 0 24 24"
                width="23"
                height="23"
                fill="currentColor"
                focusable="false"
              >
                <path d={tech.path} />
              </svg>
            ) : (
              <Waves
                size={23}
                strokeWidth={1.8}
              />
            )}
          </span>

          <span className="h-tkv3-name">
            {tech.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ==========================================
// ADVANCED INFINITE MARQUEE
// ==========================================

export default function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let inView =
      !("IntersectionObserver" in window);

    function updateAnimation() {
      section?.setAttribute(
        "data-running",
        String(inView && !document.hidden)
      );
    }

    // Pause automatically outside the viewport

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              updateAnimation();
            },
            {
              threshold: 0.01,
            }
          )
        : null;

    observer?.observe(section);

    // Pause when browser tab is inactive

    document.addEventListener(
      "visibilitychange",
      updateAnimation
    );

    updateAnimation();

    return () => {
      observer?.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updateAnimation
      );
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      className="h-tkv3-section"
      aria-labelledby="h-tkv3-heading"
    >
      {/* Subtle Background Lighting */}

      <div
        className="h-tkv3-ambient"
        aria-hidden="true"
      />

      <div className="h-wrap h-tkv3-inner">

        {/* Minimal Section Label */}

        <h2
          id="h-tkv3-heading"
          className="h-tkv3-heading"
        >
          OUR DEVELOPMENT TOOLKIT
        </h2>

        {/* Infinite Sliding Technologies */}

        <div
          className="h-tkv3-marquee"
          tabIndex={0}
          role="group"
          aria-label="Development technologies. Keyboard focus pauses scrolling."
        >
          <div className="h-tkv3-track">

            {/* Original Group */}

            <TechnologyGroup />

            {/* Seamless Duplicate */}

            <TechnologyGroup duplicate />

          </div>
        </div>

        {/* Supporting Description */}

        <p className="h-tkv3-caption">
          Tools and technologies behind our
          digital development workflow.
        </p>

      </div>
    </section>
  );
}
