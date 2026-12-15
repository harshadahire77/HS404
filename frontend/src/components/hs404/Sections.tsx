
"use client";

import {
  Code2,
  Wallet,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
  Headphones,
} from "lucide-react";

// ==================================================
// UPDATED INDEPENDENT SECTION EXPORTS
// ==================================================

export { default as Hero } from "./Hero";

export { default as TechMarquee } from "./TechMarquee";

export { default as Services } from "./Expertise";

export { default as Process } from "./DevelopmentProcess";

export { default as Pricing } from "./FlexiblePricing";

export { default as Founders } from "./MeetFounders";

export { default as Testimonials } from "./ClientTestimonials";

export { default as FAQ } from "./FrequentlyAskedQuestions";

export { default as FinalCTA } from "./FinalCallToAction";

export { default as Footer } from "./PremiumFooter";

// ==================================================
// COMMON SECTION HEADING
// ==================================================

export function Heading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="h-section-head">
      <div>
        <span className="h-kicker">
          {label}
        </span>

        <h2>{title}</h2>
      </div>

      {description && (
        <p>{description}</p>
      )}
    </div>
  );
}

// ==================================================
// KEY FEATURES — WHY CHOOSE HS404
// ==================================================

const benefits = [
  {
    icon: Wallet,
    title: "Affordable Solutions",
    description:
      "Practical digital solutions tailored to your requirements and budget, without unnecessary expenses.",
    color: "blue",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    description:
      "Clear expectations, regular project updates and direct collaboration throughout your project journey.",
    color: "green",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "We use suitable modern frameworks and engineering practices to build reliable digital products.",
    color: "orange",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Development",
    description:
      "Purpose-built digital solutions that align with your unique vision, goals and business requirements.",
    color: "purple",
  },
  {
    icon: Sparkles,
    title: "Creative Innovation",
    description:
      "Fresh perspectives, thoughtful design and intelligent engineering to solve real-world challenges.",
    color: "pink",
  },
  {
    icon: Headphones,
    title: "Reliable Support",
    description:
      "Structured project handover, clear documentation and technical support based on the agreed scope.",
    color: "blue",
  },
];

// ==================================================
// KEY FEATURES COMPONENT
// ==================================================

export function WhyChoose() {
  return (
    <section
      id="why"
      className="h-kf-section"
      aria-labelledby="h-kf-heading"
    >
      <div className="h-wrap">

        {/* Section Header */}

        <div className="h-kf-header">

          <span className="h-kf-label">
            KEY FEATURES
          </span>

          <h2 id="h-kf-heading">
            Why Choose HS404?
          </h2>

          <p>
            The right blend of creative thinking,
            modern technology and cost-effective
            engineering to bring your ideas to life.
          </p>

        </div>

        {/* Features Grid */}

        <div className="h-kf-grid">

          {benefits.map(
            ({
              icon: Icon,
              title,
              description,
              color,
            }) => (
              <article
                key={title}
                className={`h-kf-card h-kf-${color}`}
              >

                <div
                  className="h-kf-glow"
                  aria-hidden="true"
                />

                <div className="h-kf-icon">

                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>

                <h3>{title}</h3>

                <p>{description}</p>

              </article>
            )
          )}

        </div>

      </div>
    </section>
  );
}
