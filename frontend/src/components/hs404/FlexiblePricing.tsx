
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import Link from "next/link";

import {
  Layers,
  Zap,
  Boxes,
  Check,
  ArrowUpRight,
  Calculator,
  ShieldCheck,
  IndianRupee,
  SlidersHorizontal,
  Info,
} from "lucide-react";

// ==========================================
// PRICING PACKAGE CONFIGURATION
// ==========================================

const packages = [
  {
    name: "Starter",

    icon: Layers,

    description:
      "For individuals, students and small projects looking for a focused digital solution.",

    price: "₹4,000",

    priceLabel: "Starting from",

    billing: "One-time project",

    color: "blue",

    featured: false,

    budget: "₹4,000 onwards",

    features: [
      "Responsive website or interface",
      "Essential project functionality",
      "Clearly defined project scope",
      "Basic functionality testing",
      "Agreed revisions",
      "Structured project handover",
    ],

    button: "Get started",
  },

  {
    name: "Professional",

    icon: Zap,

    description:
      "For startups and growing businesses that need more functionality and customization.",

    price: "₹10,000",

    priceLabel: "Starting from",

    billing: "One-time project",

    color: "green",

    featured: true,

    budget: "₹10,000 onwards",

    features: [
      "Custom digital development",
      "Advanced responsive interfaces",
      "Database and API integrations by scope",
      "Performance optimization",
      "Structured development milestones",
      "Testing and quality assurance",
      "Documentation and project handover",
      "Agreed post-delivery support",
    ],

    button: "Start your project",
  },

  {
    name: "Custom",

    icon: Boxes,

    description:
      "For ambitious ideas, complex systems and projects with specialized technical requirements.",

    price: "Let's talk",

    priceLabel: "Personalized quotation",

    billing: "Scope-based pricing",

    color: "purple",

    featured: false,

    budget: "",

    features: [
      "Tailored software architecture",
      "AI and automation solutions",
      "Custom application development",
      "Advanced system integrations",
      "Scalable database solutions",
      "Cloud deployment by agreement",
      "Custom development roadmap",
      "Flexible maintenance and support",
    ],

    button: "Discuss your project",
  },
];

// ==========================================
// FLEXIBLE PRICING COMPONENT
// ==========================================

export default function FlexiblePricing() {
  const sectionRef = useRef<HTMLElement>(null);

  // ========================================
  // SCROLL-TRIGGERED ANIMATION
  // ========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements = section.querySelectorAll(
      "[data-price-reveal]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute(
              "data-price-visible",
              "true"
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // ========================================
  // PRICING SECTION
  // ========================================

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="h-pr-section"
      aria-labelledby="h-pr-heading"
    >

      {/* Ambient Background */}

      <div
        className="h-pr-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-pr-inner">

        {/* Section Header */}

        <header
          className="h-pr-header"
          data-price-reveal
        >

          <span className="h-pr-label">

            <IndianRupee
              size={14}
              aria-hidden="true"
            />

            FLEXIBLE PRICING

          </span>

          <h2 id="h-pr-heading">
            Big Ideas.
            <br />
            <em>Flexible Investments.</em>
          </h2>

          <p>
            Practical pricing designed around your
            vision, requirements and budget.
            Choose a starting point and let&apos;s
            shape the right solution together.
          </p>

        </header>

        {/* Pricing Cards */}

        <div className="h-pr-grid">

          {packages.map(
            (
              {
                name,
                icon: Icon,
                description,
                price,
                priceLabel,
                billing,
                color,
                featured,
                budget,
                features,
                button,
              },
              index
            ) => {
              const params = new URLSearchParams();

              if (budget) {
                params.set("budget", budget);
              }

              const enquiryUrl = params.size
                ? `/start-project?${params.toString()}`
                : "/start-project";

              return (
                <article
                  key={name}
                  className={
                    `h-pr-card h-pr-${color}` +
                    (featured
                      ? " h-pr-featured"
                      : "")
                  }
                  data-price-reveal
                  style={
                    {
                      "--pr-delay":
                        `${index * 120}ms`,
                    } as CSSProperties
                  }
                >

                  {/* Animated Border */}

                  <div
                    className="h-pr-border"
                    aria-hidden="true"
                  />

                  {/* Decorative Glow */}

                  <div
                    className="h-pr-glow"
                    aria-hidden="true"
                  />

                  {/* Technical Pattern */}

                  <div
                    className="h-pr-pattern"
                    aria-hidden="true"
                  />

                  <div className="h-pr-card-content">

                    {/* Package Header */}

                    <div className="h-pr-card-top">

                      <div className="h-pr-icon">

                        <Icon
                          size={27}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />

                      </div>

                      {featured && (
                        <span className="h-pr-recommended">
                          Recommended for growth
                        </span>
                      )}

                    </div>

                    <div className="h-pr-package">

                      <h3>{name}</h3>

                      <p>{description}</p>

                    </div>

                    {/* Package Pricing */}

                    <div className="h-pr-price-area">

                      <span className="h-pr-price-label">
                        {priceLabel}
                      </span>

                      <strong className="h-pr-price">
                        {price}
                      </strong>

                      <span className="h-pr-billing">
                        {billing}
                      </span>

                    </div>

                    {/* Package Divider */}

                    <div
                      className="h-pr-divider"
                      aria-hidden="true"
                    >
                      <span />
                    </div>

                    {/* Included Features */}

                    <div className="h-pr-features">

                      <h4>Typical project scope</h4>

                      <ul>

                        {features.map(
                          (feature, featureIndex) => (
                            <li
                              key={feature}
                              style={
                                {
                                  "--feature-delay":
                                    `${
                                      featureIndex * 55
                                    }ms`,
                                } as CSSProperties
                              }
                            >

                              <span className="h-pr-check">

                                <Check
                                  size={13}
                                  strokeWidth={2.5}
                                  aria-hidden="true"
                                />

                              </span>

                              <span>{feature}</span>

                            </li>
                          )
                        )}

                      </ul>

                    </div>

                    {/* Project Enquiry CTA */}

                    <Link
                      href={enquiryUrl}
                      className="h-pr-button"
                    >
                      {button}

                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                      />
                    </Link>

                    <small className="h-pr-card-note">
                      No payment required to enquire.
                    </small>

                  </div>

                </article>
              );
            }
          )}

        </div>

        {/* Budget Estimator CTA */}

        <div
          className="h-pr-estimator"
          data-price-reveal
        >

          <div
            className="h-pr-estimator-orbit"
            aria-hidden="true"
          />

          <div className="h-pr-estimator-icon">

            <Calculator
              size={29}
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </div>

          <div className="h-pr-estimator-copy">

            <h3>
              Not sure which package fits your idea?
            </h3>

            <p>
              Calculate a preliminary budget based
              on your service, complexity and
              project requirements.
            </p>

          </div>

          <Link
            href="#estimate"
            className="h-pr-estimator-button"
          >
            Try budget estimator

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </Link>

        </div>

        {/* Pricing Principles */}

        <div className="h-pr-principles">

          <span>

            <ShieldCheck
              size={17}
              aria-hidden="true"
            />

            Transparent quotations

          </span>

          <span>

            <IndianRupee
              size={17}
              aria-hidden="true"
            />

            Budget-conscious development

          </span>

          <span>

            <SlidersHorizontal
              size={17}
              aria-hidden="true"
            />

            Flexible project scope

          </span>

        </div>

        {/* Pricing Disclaimer */}

        <div className="h-pr-disclaimer">

          <Info
            size={16}
            aria-hidden="true"
          />

          <p>
            Prices are indicative starting estimates,
            not fixed quotations. Features depend on
            the agreed scope. Hosting, domains,
            third-party subscriptions, applicable
            taxes and ongoing maintenance may be
            charged separately.
          </p>

        </div>

      </div>

    </section>
  );
}
