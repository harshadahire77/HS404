
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import {
  Search,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  Workflow,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// DEVELOPMENT WORKFLOW DATA
// ==========================================

const processSteps = [
  {
    icon: Search,
    title: "Discover",
    subtitle: "Understand the vision",

    description:
      "We explore your ideas, requirements, audience and budget to establish a clear project direction.",

    outcome: "Project brief",
    color: "blue",
  },

  {
    icon: PenTool,
    title: "Design",
    subtitle: "Shape the experience",

    description:
      "We create thoughtful interfaces, define the technical approach and refine the experience with your feedback.",

    outcome: "Design direction",
    color: "purple",
  },

  {
    icon: Code2,
    title: "Develop",
    subtitle: "Build the solution",

    description:
      "We turn the approved concept into a functional digital product through structured development milestones.",

    outcome: "Working product",
    color: "green",
  },

  {
    icon: ShieldCheck,
    title: "Test",
    subtitle: "Validate the quality",

    description:
      "We review functionality, responsiveness, performance and usability before preparing the product for delivery.",

    outcome: "Tested solution",
    color: "orange",
  },

  {
    icon: Rocket,
    title: "Deliver",
    subtitle: "Bring it to life",

    description:
      "We complete the agreed deployment, documentation and project handover, with support according to the agreed scope.",

    outcome: "Final handover",
    color: "pink",
  },
];

// ==========================================
// DEVELOPMENT PROCESS COMPONENT
// ==========================================

export default function DevelopmentProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-triggered animations

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(
      "[data-dp-reveal]"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute(
              "data-dp-visible",
              "true"
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="h-dp-section"
      aria-labelledby="h-dp-heading"
    >

      {/* Ambient Background */}

      <div
        className="h-dp-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-dp-inner">

        {/* Section Header */}

        <header
          className="h-dp-header"
          data-dp-reveal
        >

          <span className="h-dp-label">
            HOW WE WORK
          </span>

          <h2 id="h-dp-heading">
            From Vision to Reality.
          </h2>

          <h3>
            A clear process.
            A purposeful outcome.
          </h3>

          <p>
            A structured development journey
            designed around your goals, with
            transparency at every milestone.
          </p>

        </header>

        {/* Connected Workflow */}

        <ol className="h-dp-workflow">

          {processSteps.map(
            (
              {
                icon: Icon,
                title,
                subtitle,
                description,
                outcome,
                color,
              },
              index
            ) => (
              <li
                key={title}
                className={`h-dp-step h-dp-${color}`}
                data-dp-reveal
                style={
                  {
                    "--dp-delay":
                      `${index * 100}ms`,
                  } as CSSProperties
                }
              >

                {/* Animated Workflow Node */}

                <div className="h-dp-node">

                  <span
                    className="h-dp-ring"
                    aria-hidden="true"
                  />

                  <div className="h-dp-icon">

                    <Icon
                      size={28}
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                {/* Stage Content */}

                <article className="h-dp-card">

                  <div
                    className="h-dp-card-glow"
                    aria-hidden="true"
                  />

                  <span className="h-dp-subtitle">
                    {subtitle}
                  </span>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  {/* Stage Outcome */}

                  <div className="h-dp-outcome">

                    <CheckCircle2
                      size={16}
                      aria-hidden="true"
                    />

                    <div>

                      <span>
                        Expected outcome
                      </span>

                      <strong>{outcome}</strong>

                    </div>

                  </div>

                </article>

              </li>
            )
          )}

        </ol>

        {/* Process Philosophy */}

        <div
          className="h-dp-summary"
          data-dp-reveal
        >

          <div className="h-dp-summary-icon">

            <Workflow
              size={27}
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </div>

          <div className="h-dp-summary-copy">

            <h3>
              Transparency at every milestone.
            </h3>

            <p>
              Clear communication from the initial
              discussion to final delivery.
            </p>

          </div>

          <div className="h-dp-summary-status">

            <span aria-hidden="true" />

            Collaborative by design

          </div>

        </div>

      </div>

    </section>
  );
}
