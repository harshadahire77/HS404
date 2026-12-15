
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ProjectKind = "voice" | "data" | "code";

const featuredProjects = [
  {
    id: "HS404-961",
    name: "AETHRIX",
    subtitle: "Voice for the Field",
    kind: "voice" as ProjectKind,

    description:
      "A multilingual voice AI platform built at HackOdisha 6.0 to help farmers report crop issues and generate structured agricultural reports.",

    stack: [
      "React",
      "Vite",
      "FastAPI",
      "Gnani AI",
      "Supabase",
      "Clerk",
      "Vercel",
      "Render",
    ],
  },

  {
    id: "HS404-886",
    name: "DataFix AI",
    subtitle: "Intelligent Data Engineering",
    kind: "data" as ProjectKind,

    description:
      "Harshad's individual agentic AI project for intelligent CSV profiling, human-approved data repair, verification and interactive analytics.",

    stack: [
      "Python",
      "Gemini",
      "LangChain",
      "LangGraph",
      "Pandas",
      "SQLite",
      "Streamlit",
      "Plotly",
    ],
  },

  {
    id: "HS404-469",
    name: "CodeGuard",
    subtitle: "AI-Powered Code Analysis",
    kind: "code" as ProjectKind,

    description:
      "An AI-powered VS Code extension that provides real-time code analysis, debugging assistance and intelligent explanations.",

    stack: [
      "Python",
      "OpenAI APIs",
      "VS Code",
      "Static Analysis",
    ],
  },
];

// ==========================================
// PROJECT ANIMATIONS
// ==========================================

function ProjectVisual({
  kind,
}: {
  kind: ProjectKind;
}) {
  return (
    <svg
      className="h-fp-visual"
      viewBox="0 0 360 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {/* Background Grid */}

      <g opacity="0.08">
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 18} 0V200`}
          />
        ))}

        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${i * 18}H360`}
          />
        ))}
      </g>

      {/* Application Window */}

      <rect
        x="40"
        y="24"
        width="280"
        height="152"
        rx="12"
        className="h-fp-window"
      />

      <path
        d="M40 47H320"
        opacity="0.4"
      />

      {[53, 63, 73].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="35"
          r="2.5"
          fill="currentColor"
          stroke="none"
          opacity="0.65"
        />
      ))}

      {/* AETHRIX VOICE ANIMATION */}

      {kind === "voice" && (
        <>

          <circle
            cx="110"
            cy="107"
            r="42"
            opacity="0.15"
            className="h-fp-pulse"
          />

          <circle
            cx="110"
            cy="107"
            r="32"
            className="h-fp-surface"
          />

          <g className="h-fp-float">

            <rect
              x="102"
              y="85"
              width="16"
              height="30"
              rx="8"
              strokeWidth="2"
            />

            <path
              d="M96 105a14 14 0 0 0 28 0M110 119v12m-10 0h20"
              strokeWidth="2"
            />

          </g>

          {[
            15, 32, 48, 25,
            42, 60, 32, 49,
            20, 38, 15,
          ].map((height, index) => (
            <path
              key={index}
              d={`M${165 + index * 12}
                ${105 - height / 2}
                v${height}`}
              strokeWidth="3"
              className="h-fp-wave"
              style={{
                animationDelay:
                  `${index * -0.12}s`,
              }}
            />
          ))}

          <path
            d="M163 148h130M163 156h80"
            opacity="0.3"
          />

        </>
      )}

      {/* DATAFIX AI ANIMATION */}

      {kind === "data" && (
        <>

          <rect
            x="57"
            y="65"
            width="105"
            height="90"
            rx="7"
            className="h-fp-surface"
          />

          {[80, 96, 112, 128, 144].map(
            (y) => (
              <path
                key={y}
                d={`M65 ${y}h89`}
                opacity="0.45"
              />
            )
          )}

          <path
            d="M92 65v90M125 65v90"
            opacity="0.35"
          />

          {[80, 112, 144].map((y, index) => (
            <circle
              key={y}
              cx="108"
              cy={y}
              r="3"
              fill="currentColor"
              className="h-fp-blink"
              style={{
                animationDelay:
                  `${index * 0.3}s`,
              }}
            />
          ))}

          <path
            d="M174 110h37m-8-8 8 8-8 8"
            strokeWidth="2.5"
            className="h-fp-draw"
            pathLength="1"
          />

          <g className="h-fp-float">

            <rect
              x="224"
              y="74"
              width="78"
              height="72"
              rx="10"
              className="h-fp-surface"
            />

            <path
              d="m240 108 15 15 30-34"
              strokeWidth="3.5"
              className="h-fp-draw"
              pathLength="1"
            />

          </g>

        </>
      )}

      {/* CODEGUARD ANIMATION */}

      {kind === "code" && (
        <>

          <rect
            x="56"
            y="60"
            width="153"
            height="100"
            rx="7"
            className="h-fp-surface"
          />

          <path
            d="m83 73-10 10 10 10m22-20 10 10-10 10M101 70L89 96"
            strokeWidth="2"
          />

          {[109, 121, 133, 145].map(
            (y, index) => (
              <path
                key={y}
                d={`M72 ${y}h${115 - index * 15}`}
                className="h-fp-draw"
                pathLength="1"
                style={{
                  animationDelay:
                    `${index * 0.2}s`,
                }}
              />
            )
          )}

          <g className="h-fp-float">

            <path
              d="M263 64
                 l38 14
                 v28
                 c0 23-17 39-38 51
                 -21-12-38-28-38-51
                 V78Z"
              className="h-fp-surface"
              strokeWidth="2"
            />

            <path
              d="m245 109 13 13 25-30"
              strokeWidth="3.5"
              className="h-fp-draw"
              pathLength="1"
            />

          </g>

          <path
            d="M215 109h12"
            className="h-fp-draw"
            pathLength="1"
          />

        </>
      )}

    </svg>
  );
}

// ==========================================
// FEATURED PROJECTS SECTION
// ==========================================

export default function Portfolio() {
  return (
    <section
      id="work"
      className="h-fp-section"
      aria-labelledby="h-fp-heading"
    >

      <div
        className="h-fp-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-fp-inner">

        {/* Section Header */}

        <div className="h-fp-header">

          <span className="h-fp-label">
            FEATURED PROJECTS
          </span>

          <h2 id="h-fp-heading">
            Different Minds.
            <br />
            <em>One Creative Mission.</em>
          </h2>

          <p>
            Exploring real-world challenges
            through creative thinking and
            intelligent engineering.
          </p>

        </div>

        {/* Projects Grid */}

        <div className="h-fp-grid">

          {featuredProjects.map((project) => (
            <article
              className="h-fp-card"
              key={project.id}
            >

              {/* Animated Illustration */}

              <div className="h-fp-art">

                <span className="h-fp-project-id">
                  {project.id}
                </span>

                <ProjectVisual
                  kind={project.kind}
                />

                <div
                  className="h-fp-scanner"
                  aria-hidden="true"
                />

              </div>

              {/* Project Details */}

              <div className="h-fp-body">

                <h3>{project.name}</h3>

                <span className="h-fp-subtitle">
                  {project.subtitle}
                </span>

                <p>{project.description}</p>

                {/* Technology Stack */}

                <div
                  className="h-fp-stack"
                  aria-label="Technology stack"
                >

                  {project.stack.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Common CTA */}

        <div className="h-fp-footer">

          <p>
            Selected personal and hackathon
            projects from our founders&apos;
            portfolios.
          </p>

          <Link
            href="/projects"
            className="h-fp-button"
          >
            Explore all projects

            <ArrowUpRight
              size={19}
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>

    </section>
  );
}
