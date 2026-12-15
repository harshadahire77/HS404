
"use client";

import { useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  BrainCircuit,
  Sparkles,
} from "lucide-react";

// ==================================================
// FOUNDER TYPES
// ==================================================

type Founder = {
  id: string;
  name: string;
  initials: string;
  specialization: string;
  education: string;
  year: string;
  university: string;
  description: string;
  image: string;
  portfolio: string;
  skills: string[];
  accent: string;
  accentRgb: string;
  icon: typeof Code2;
};

// ==================================================
// FOUNDER INFORMATION
// ==================================================

const founders: Founder[] = [
  {
    id: "harshad",
    name: "Harshad Ahire",
    initials: "HA",

    specialization: "Full-Stack Development",

    education: "B.Tech in AI & DS",
    year: "2nd Year",
    university: "Sanjivani University",

    description:
      "Passionate about building intelligent digital applications through full-stack engineering, artificial intelligence, automation and practical problem-solving.",

    image: "/images/team/harshad.webp",

    portfolio: "https://harshadahire.vercel.app/",

    skills: [
      "React",
      "Next.js",
      "Python",
      "FastAPI",
      "AI & ML",
      "LangChain",
      "LangGraph",
      "Database Systems",
      "Git & GitHub",
    ],

    accent: "#ff7959",
    accentRgb: "255,121,89",

    icon: Code2,
  },

  {
    id: "siddhi",
    name: "Siddhi Shirke",
    initials: "SS",

    specialization: "AI/ML Engineer",

    education: "MCS Student",
    year: "1st Year",
    university: "Sanjivani University",

    description:
      "Passionate about artificial intelligence, machine learning, intelligent automation and developing innovative digital solutions to real-world problems.",

    image: "/images/team/siddhi.webp",

    portfolio:
      "https://portfolio-website-gray-two-39.vercel.app/",

    skills: [
      "Python",
      "NLP",
      "Flask",
      "React",
      "JavaScript",
      "HTML & CSS",
      "PHP",
      "UI/UX Design",
    ],

    accent: "#b49af4",
    accentRgb: "180, 154, 244",

    icon: BrainCircuit,
  },
];

// ==================================================
// FOUNDER CARD
// ==================================================

function FounderCard({
  founder,
}: {
  founder: Founder;
}) {
  const [imageError, setImageError] =
    useState(false);

  const Icon = founder.icon;

  const cardStyle = {
    "--mf-accent": founder.accent,
    "--mf-rgb": founder.accentRgb,
    "--mf-mouse-x": "50%",
    "--mf-mouse-y": "50%",
  } as CSSProperties;

  // ========================================
  // INTERACTIVE CARD SPOTLIGHT
  // ========================================

  function handlePointerMove(
    event: PointerEvent<HTMLElement>
  ) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x =
      ((event.clientX - rect.left) / rect.width) *
      100;

    const y =
      ((event.clientY - rect.top) / rect.height) *
      100;

    card.style.setProperty(
      "--mf-mouse-x",
      `${x}%`
    );

    card.style.setProperty(
      "--mf-mouse-y",
      `${y}%`
    );
  }

  function resetPointer(
    event: PointerEvent<HTMLElement>
  ) {
    event.currentTarget.style.setProperty(
      "--mf-mouse-x",
      "50%"
    );

    event.currentTarget.style.setProperty(
      "--mf-mouse-y",
      "50%"
    );
  }

  return (
    <article
      className={`mf4-card mf4-${founder.id}`}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >

      {/* DECORATIVE BACKGROUND */}

      <div
        className="mf4-glow"
        aria-hidden="true"
      />

      <div
        className="mf4-card-line"
        aria-hidden="true"
      />

      {/* FOUNDER PORTRAIT */}

      <div className="mf4-card-top">

        <div className="mf4-avatar">

          <div
            className="mf4-avatar-ring"
            aria-hidden="true"
          />

          <div className="mf4-avatar-inner">

            <span className="mf4-initials">
              {founder.initials}
            </span>

            {!imageError && (
              <Image
                src={founder.image}
                alt=""
                fill
                sizes="112px"
                className="mf4-photo"
                onError={() =>
                  setImageError(true)
                }
              />
            )}

          </div>

        </div>

      </div>

      {/* FOUNDER NAME */}

      <h3 className="mf4-name">
        {founder.name}
      </h3>

      {/* SPECIALIZATION */}

      <p className="mf4-specialization">
        {founder.specialization}
      </p>

      {/* EDUCATION INFORMATION */}

      <div className="mf4-education">

        <div className="mf4-education-icon">

          <GraduationCap
            size={24}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div className="mf4-education-info">

          <strong>
            {founder.education}

            <span className="mf4-year">
              · {founder.year}
            </span>
          </strong>

          <p>
            {founder.university}
          </p>

        </div>

      </div>

      {/* DESCRIPTION */}

      <p className="mf4-description">
        {founder.description}
      </p>

      {/* TECHNICAL EXPERTISE */}

      <div className="mf4-skills-section">

        <div className="mf4-skills-heading">

          <Icon
            size={17}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          <span>
            Technical Expertise
          </span>

        </div>

        <div className="mf4-skills">

          {founder.skills.map((skill) => (

            <span
              key={skill}
              className="mf4-skill"
            >
              {skill}
            </span>

          ))}

        </div>

      </div>

      {/* PORTFOLIO LINK */}

      <div className="mf4-card-footer">

        <Link
          href={founder.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="mf4-portfolio"
          aria-label={`View ${founder.name}'s portfolio (opens in a new tab)`}
        >

          View Portfolio

          <ArrowUpRight
            size={17}
            strokeWidth={1.8}
            aria-hidden="true"
          />

        </Link>

      </div>

    </article>
  );
}

// ==================================================
// MEET THE FOUNDERS SECTION
// ==================================================

export default function MeetFounders() {
  return (
    <section
      id="about"
      className="mf4-section"
      aria-labelledby="mf4-heading"
    >

      <div className="h-wrap">

        {/* SECTION HEADING */}

        <div className="mf4-header">

          <span className="mf4-kicker">

            <Sparkles
              size={13}
              aria-hidden="true"
            />

            MEET THE FOUNDERS

          </span>

          <h2 id="mf4-heading">

            Two Minds.{" "}

            <em>
              Infinite Possibilities.
            </em>

          </h2>

          <p>
            Different perspectives, shared ambition
            and a passion for building meaningful
            digital solutions.
          </p>

        </div>

        {/* FOUNDER CARDS */}

        <div className="mf4-grid">

          {founders.map((founder) => (

            <FounderCard
              key={founder.id}
              founder={founder}
            />

          ))}

        </div>

        {/* BOTTOM TAGLINE */}

        <div className="mf4-bottom">

          <span
            className="mf4-bottom-line"
            aria-hidden="true"
          />

          <div>

            <strong>
              Degrees Pending. Skills Ready.
            </strong>

            <p>
              Student-led. Independently built.
              Purposefully engineered.
            </p>

          </div>

          <span
            className="mf4-bottom-line"
            aria-hidden="true"
          />

        </div>

      </div>

      {/* ==========================================
          COMPLETE COMPONENT STYLING
      ========================================== */}

      <style>{`

        /* ========================================
           SECTION
        ======================================== */

        .mf4-section {
          --mf-text: #f5f5f5;
          --mf-muted: #a3a3a3;
          --mf-card: #1c1c1c;
          --mf-soft: #252525;
          --mf-line: #383838;
          --mf-green: #ff7959;

          position: relative;

          padding: 48px 0;

          scroll-margin-top: 100px;
        }

        /* ========================================
           LIGHT THEME
        ======================================== */

        :root[data-theme="light"] .mf4-section {
          --mf-text: #27211d;
          --mf-muted: #6b5e52;
          --mf-card: #ffffff;
          --mf-soft: #faf6ee;
          --mf-line: #d9cbb9;
          --mf-green: #b93820;
        }

        :root[data-theme="light"] .mf4-harshad {
          --mf-accent: #b93820 !important;
          --mf-rgb: 35, 122, 91 !important;
        }

        :root[data-theme="light"] .mf4-siddhi {
          --mf-accent: #7753ba !important;
          --mf-rgb: 119, 83, 186 !important;
        }

        /* ========================================
           SECTION HEADER
        ======================================== */

        .mf4-header {
          max-width: 850px;

          margin: 0 auto 32px;

          text-align: center;
        }

        .mf4-kicker {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          gap: 7px;

          margin-bottom: 12px;

          color: var(--mf-green);

          font-size: 11px;
          font-weight: 650;
          letter-spacing: 0.12em;
        }

        .mf4-header h2 {
          margin: 0;

          color: var(--mf-text);

          font-size: clamp(28px, 3.5vw, 43px);
          font-weight: 750;

          line-height: 1.2;
          letter-spacing: -0.045em;
        }

        .mf4-header h2 em {
          color: var(--mf-green);
          font-style: normal;
        }

        .mf4-header > p {
          margin: 12px auto 0;

          color: var(--mf-muted);

          font-size: 14px;
          line-height: 1.8;
        }

        /* ========================================
           FOUNDER GRID
        ======================================== */

        .mf4-grid {
          display: grid;

          grid-template-columns:
            repeat(2, minmax(0, 1fr));

          gap: 24px;

          align-items: stretch;
        }

        /* ========================================
           FOUNDER CARD
        ======================================== */

        .mf4-card {
          position: relative;

          display: flex;
          flex-direction: column;

          min-width: 0;

          padding: 32px;

          background: var(--mf-card);

          border: 1px solid var(--mf-line);
          border-radius: 20px;

          overflow: hidden;
          isolation: isolate;

          transition:
            border-color 300ms ease,
            box-shadow 300ms ease,
            transform 300ms ease;
        }

        .mf4-card:hover {
          border-color:
            rgba(var(--mf-rgb), 0.38);

          box-shadow:
            0 15px 45px
            rgba(var(--mf-rgb), 0.06);

          transform: translateY(-3px);
        }

        .mf4-card > :not(.mf4-glow):not(.mf4-card-line) {
          position: relative;

          z-index: 1;
        }

        /* ========================================
           INTERACTIVE SPOTLIGHT
        ======================================== */

        .mf4-glow {
          position: absolute;

          inset: 0;
          z-index: -1;

          background:
            radial-gradient(
              circle at
              var(--mf-mouse-x)
              var(--mf-mouse-y),
              rgba(var(--mf-rgb), 0.09),
              transparent 48%
            );

          opacity: 0;

          pointer-events: none;

          transition: opacity 300ms ease;
        }

        .mf4-card:hover .mf4-glow {
          opacity: 1;
        }

        .mf4-card-line {
          position: absolute;

          top: 0;
          left: 15%;
          right: 15%;

          height: 1px;

          background:
            linear-gradient(
              90deg,
              transparent,
              rgba(var(--mf-rgb), 0.6),
              transparent
            );
        }

        /* ========================================
           CARD HEADER
        ======================================== */

        .mf4-card-top {
          display: flex;
          align-items: center;
          justify-content: flex-start;

          margin-bottom: 24px;
        }

        /* ========================================
           FOUNDER PORTRAIT
        ======================================== */

        .mf4-avatar {
          position: relative;

          display: grid;
          place-items: center;

          width: 112px;
          height: 112px;

          flex-shrink: 0;
        }

        .mf4-avatar-ring {
          position: absolute;

          inset: 0;

          border: 1px dashed
            rgba(var(--mf-rgb), 0.45);

          border-radius: 50%;

          animation:
            mf4-ring-rotation
            20s linear infinite;
        }

        @keyframes mf4-ring-rotation {
          to {
            transform: rotate(360deg);
          }
        }

        .mf4-avatar-inner {
          position: relative;

          display: grid;
          place-items: center;

          width: 98px;
          height: 98px;

          border: 1px solid
            rgba(var(--mf-rgb), 0.24);

          border-radius: 50%;

          background:
            radial-gradient(
              circle at 30% 20%,
              rgba(var(--mf-rgb), 0.18),
              var(--mf-soft)
            );

          overflow: hidden;
        }

        .mf4-photo {
          object-fit: cover;
          object-position: center;

          transition: transform 400ms ease;
        }

        .mf4-card:hover .mf4-photo {
          transform: scale(1.05);
        }

        .mf4-initials {
          color: var(--mf-accent);

          font-size: 30px;
          font-weight: 750;

          letter-spacing: -0.05em;
        }

        /* ========================================
           NAME AND SPECIALIZATION
        ======================================== */

        .mf4-name {
          margin: 0;

          color: var(--mf-text);

          font-size: clamp(26px, 3vw, 38px);
          font-weight: 750;

          letter-spacing: -0.04em;
          line-height: 1.2;
        }

        .mf4-specialization {
          margin: 9px 0 24px;

          color: var(--mf-accent);

          font-size: 16px;
          font-weight: 650;

          line-height: 1.5;
        }

        /* ========================================
           EDUCATION BOX
        ======================================== */

        .mf4-education {
          display: flex;
          align-items: center;

          gap: 14px;

          padding: 15px;

          background: var(--mf-soft);

          border: 1px solid var(--mf-line);
          border-radius: 12px;
        }

        .mf4-education-icon {
          display: grid;
          place-items: center;

          width: 46px;
          height: 46px;

          flex-shrink: 0;

          color: var(--mf-accent);

          background:
            rgba(var(--mf-rgb), 0.08);

          border-radius: 11px;
        }

        .mf4-education-info {
          min-width: 0;
        }

        .mf4-education-info strong {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;

          gap: 5px;

          color: var(--mf-text);

          font-size: 14px;
          font-weight: 650;

          line-height: 1.6;
        }

        .mf4-year {
          color: var(--mf-accent);

          font-size: 12px;
          font-weight: 600;
        }

        .mf4-education-info p {
          margin: 5px 0 0;

          color: var(--mf-muted);

          font-size: 13px;
          line-height: 1.5;
        }

        /* ========================================
           DESCRIPTION
        ======================================== */

        .mf4-description {
          margin: 24px 0;

          color: var(--mf-muted);

          font-size: 15px;
          line-height: 1.9;
        }

        /* ========================================
           TECHNICAL SKILLS
        ======================================== */

        .mf4-skills-section {
          padding-top: 20px;

          border-top:
            1px solid var(--mf-line);
        }

        .mf4-skills-heading {
          display: flex;
          align-items: center;

          gap: 8px;

          margin-bottom: 14px;

          color: var(--mf-text);

          font-size: 12px;
          font-weight: 650;
        }

        .mf4-skills-heading svg {
          color: var(--mf-accent);
        }

        .mf4-skills {
          display: flex;
          flex-wrap: wrap;

          gap: 8px;
        }

        .mf4-skill {
          display: inline-flex;
          align-items: center;

          padding: 7px 11px;

          color: var(--mf-muted);

          background: var(--mf-soft);

          border: 1px solid var(--mf-line);
          border-radius: 7px;

          font-size: 11px;
          font-weight: 500;

          transition:
            color 220ms ease,
            background 220ms ease,
            border-color 220ms ease,
            transform 220ms ease;
        }

        .mf4-skill:hover {
          color: var(--mf-accent);

          background:
            rgba(var(--mf-rgb), 0.07);

          border-color:
            rgba(var(--mf-rgb), 0.3);

          transform: translateY(-2px);
        }

        /* ========================================
           PORTFOLIO BUTTON
        ======================================== */

        .mf4-card-footer {
          margin-top: auto;

          padding-top: 26px;
        }

        .mf4-portfolio {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          gap: 12px;

          padding: 11px 16px;

          color: var(--mf-accent);

          background:
            rgba(var(--mf-rgb), 0.06);

          border: 1px solid
            rgba(var(--mf-rgb), 0.23);

          border-radius: 8px;

          font-size: 12px;
          font-weight: 650;

          text-decoration: none;

          transition:
            background 250ms ease,
            border-color 250ms ease,
            box-shadow 250ms ease;
        }

        .mf4-portfolio:hover {
          background:
            rgba(var(--mf-rgb), 0.12);

          border-color:
            rgba(var(--mf-rgb), 0.5);

          box-shadow:
            0 0 20px
            rgba(var(--mf-rgb), 0.08);
        }

        .mf4-portfolio svg {
          transition: transform 250ms ease;
        }

        .mf4-portfolio:hover svg {
          transform: translate(2px, -2px);
        }

        .mf4-portfolio:focus-visible {
          outline: 2px solid var(--mf-accent);
          outline-offset: 4px;
        }

        /* ========================================
           BOTTOM TAGLINE
        ======================================== */

        .mf4-bottom {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 20px;

          margin-top: 32px;

          text-align: center;
        }

        .mf4-bottom strong {
          color: var(--mf-text);

          font-size: 15px;
          font-weight: 650;
        }

        .mf4-bottom p {
          margin: 6px 0 0;

          color: var(--mf-muted);

          font-size: 11px;
          line-height: 1.6;
        }

        .mf4-bottom-line {
          width: 65px;
          height: 1px;

          background:
            linear-gradient(
              90deg,
              transparent,
              var(--mf-green),
              transparent
            );

          opacity: 0.45;
        }

        /* ========================================
           TABLET
        ======================================== */

        @media (max-width: 1000px) {

          .mf4-section {
            padding: 36px 0;
          }

          .mf4-grid {
            gap: 16px;
          }

          .mf4-card {
            padding: 24px;
          }

          .mf4-name {
            font-size: 29px;
          }

          .mf4-description {
            font-size: 14px;
          }

          .mf4-education {
            gap: 10px;

            padding: 12px;
          }
        }

        /* ========================================
           MOBILE
        ======================================== */

        @media (max-width: 700px) {

          .mf4-section {
            padding: 30px 0;
          }

          .mf4-grid {
            grid-template-columns: 1fr;

            gap: 16px;
          }

          .mf4-header {
            margin-bottom: 24px;
          }

          .mf4-header h2 {
            font-size: 29px;
          }

          .mf4-header > p {
            font-size: 13px;
          }

          .mf4-card {
            padding: 22px;

            border-radius: 16px;
          }

          .mf4-card-top {
            margin-bottom: 18px;
          }

          .mf4-avatar {
            width: 94px;
            height: 94px;
          }

          .mf4-avatar-inner {
            width: 82px;
            height: 82px;
          }

          .mf4-name {
            font-size: 28px;
          }

          .mf4-specialization {
            margin-bottom: 18px;

            font-size: 14px;
          }

          .mf4-description {
            margin: 18px 0;

            font-size: 13px;
          }

          .mf4-education-info strong {
            font-size: 13px;
          }

          .mf4-education-info p {
            font-size: 12px;
          }

          .mf4-bottom {
            margin-top: 24px;

            gap: 12px;
          }

          .mf4-bottom-line {
            width: 24px;

            flex-shrink: 0;
          }
        }

        /* ========================================
           REDUCED MOTION ACCESSIBILITY
        ======================================== */

        @media (prefers-reduced-motion: reduce) {

          .mf4-section *,
          .mf4-section *::before,
          .mf4-section *::after {
            animation: none !important;
            transition: none !important;
          }

          .mf4-card:hover,
          .mf4-card:hover .mf4-photo,
          .mf4-skill:hover,
          .mf4-portfolio:hover svg {
            transform: none;
          }

          .mf4-glow {
            display: none;
          }
        }

      `}</style>

    </section>
  );
}
