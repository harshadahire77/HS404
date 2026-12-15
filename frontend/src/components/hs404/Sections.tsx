
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Globe,
  Smartphone,
  BrainCircuit,
  PenTool,
  Code2,
  ChartNoAxesCombined,
  GraduationCap,
  Wallet,
  MessageCircle,
  Sparkles,
  SlidersHorizontal,
  Headphones,
  Check,
} from "lucide-react";

import { services, faqs } from "@/data/hs404";
import Reveal from "./Reveal";

export { default as TechMarquee } from "./TechMarquee";

// ==========================================
// SERVICE ICONS
// ==========================================

const icons = {
  globe: Globe,
  smartphone: Smartphone,
  brain: BrainCircuit,
  design: PenTool,
  code: Code2,
  chart: ChartNoAxesCombined,
  study: GraduationCap,
};

// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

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
        <span className="h-kicker">{label}</span>
        <h2>{title}</h2>
      </div>

      {description && <p>{description}</p>}
    </div>
  );
}

// ==========================================
// HERO SECTION
// ==========================================

export function Hero() {
  return (
    <section id="home" className="h-hero">
      <div className="h-wrap h-hero-grid">
        <Reveal hero>
          <div className="h-pill">
            <span />
            Independent student-led digital studio
          </div>

          <h1>
            Your imagination.
            <br />
            <em>Our implementation.</em>
          </h1>

          <p className="h-lead">
            From your first idea to your final product.
            We create digital solutions around your
            vision, your requirements and your budget.
          </p>

          <div className="h-actions">
            <a href="#contact" className="h-btn">
              Start a project
              <ArrowUpRight size={19} />
            </a>

            <a
              href="#work"
              className="h-btn h-secondary"
            >
              Explore our work
              <ArrowRight size={18} />
            </a>
          </div>

          <p className="h-tagline">
            Ideas Without Expensive Exceptions.
          </p>
        </Reveal>

        <Reveal
          hero
          delay={0.12}
          className="h-hero-visual"
        >
          <div className="h-visual-top">
            <span>STUDIO / 404</span>
            <span>H × S</span>
          </div>

          <div className="h-logo-orbit">
            <Image
              src="/images/logo/hs404-logo.webp"
              alt="HS404 serpent monogram with vertical 404"
              width={220}
              height={220}
              priority
            />
          </div>

          <div className="h-visual-bottom">
            <div>
              <small>DEGREES PENDING.</small>
              <strong>Skills ready.</strong>
            </div>

            <span className="h-orbit-icon">
              <Code2 size={26} />
            </span>
          </div>
        </Reveal>

        <div className="h-metrics">
          {[
            ["02", "Engineering students"],
            ["01", "Shared vision"],
            ["∞", "Possibilities"],
          ].map(([value, title]) => (
            <div key={title}>
              <strong>{value}</strong>
              <span>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// BENTO GRID SERVICES
// ==========================================

export function Services() {
  return (
    <section id="services" className="h-section">
      <div className="h-wrap">
        <Reveal>
          <Heading
            label="Our expertise"
            title="Everything you need to build."
            description="Flexible digital services, tailored to your scope and budget."
          />
        </Reveal>

        <div className="h-bento">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <Reveal
                key={service.name}
                className={`h-card h-service ${
                  index === 0
                    ? "h-service-feature"
                    : ""
                }`}
              >
                <div className="h-card-top">
                  <span className="h-symbol">
                    <Icon size={26} />
                  </span>

                  <span className="h-kicker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{service.name}</h3>
                <p>{service.desc}</p>

                {index === 0 && (
                  <div
                    className="h-browser-art"
                    aria-hidden="true"
                  >
                    <div className="h-browser-bar">
                      ● ● ●
                    </div>

                    <div className="h-browser-content">
                      <div>
                        <b>
                          Build something
                          <br />
                          meaningful.
                        </b>
                        <i />
                        <i />
                      </div>

                      <div className="h-browser-shape">
                        <Globe size={42} />
                      </div>
                    </div>
                  </div>
                )}

                <a
                  href="#contact"
                  className="h-text-link"
                >
                  Discuss a project
                  <ArrowUpRight size={16} />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// WHY CHOOSE HS404
// ==========================================

const benefits = [
  {
    icon: Wallet,
    title: "Budget-friendly",
    description:
      "Prioritize what matters and agree on a clear scope.",
  },
  {
    icon: Sparkles,
    title: "Fresh perspectives",
    description:
      "Creative engineering minds exploring practical solutions.",
  },
  {
    icon: MessageCircle,
    title: "Direct communication",
    description:
      "Talk directly with the people working on your project.",
  },
  {
    icon: Code2,
    title: "Modern technology",
    description:
      "Choose suitable frameworks and tools for each project.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom solutions",
    description:
      "A development plan based on your actual requirements.",
  },
  {
    icon: Headphones,
    title: "Defined support",
    description:
      "Agree on handover, maintenance and support up front.",
  },
];

export function WhyChoose() {
  return (
    <section id="why" className="h-section h-alt">
      <div className="h-wrap">
        <Reveal>
          <Heading
            label="The difference"
            title="Big ideas. Fair budgets."
            description="A small independent team with a straightforward approach to digital work."
          />
        </Reveal>

        <div className="h-three">
          {benefits.map(
            ({ icon: Icon, title, description }) => (
              <Reveal
                key={title}
                className="h-card h-benefit"
              >
                <Icon size={25} />

                <h3>{title}</h3>

                <p>{description}</p>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// DEVELOPMENT PROCESS
// ==========================================

const steps = [
  {
    title: "Discover",
    description:
      "Understand the requirements and budget.",
  },
  {
    title: "Design",
    description:
      "Agree on a design and development plan.",
  },
  {
    title: "Develop",
    description:
      "Build the approved solution in milestones.",
  },
  {
    title: "Test",
    description:
      "Review functionality and responsiveness.",
  },
  {
    title: "Deliver",
    description:
      "Handover and provide agreed support.",
  },
];

export function Process() {
  return (
    <section id="process" className="h-section">
      <div className="h-wrap">
        <Reveal>
          <Heading
            label="Our process"
            title="From idea to launch."
            description="A transparent five-stage process, with clear checkpoints along the way."
          />
        </Reveal>

        <div className="h-steps">
          {steps.map((step, index) => (
            <Reveal
              className="h-step"
              key={step.title}
            >
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// PRICING & PACKAGES
// ==========================================

const packages = [
  {
    name: "Starter",
    price: "₹4,000",
    description: "A focused first version",
    items: [
      "Basic responsive website",
      "Defined scope and pages",
      "Agreed handover",
    ],
  },
  {
    name: "Growth",
    price: "₹10,000",
    description: "More room to expand",
    items: [
      "Custom layout and features",
      "Integrations by agreement",
      "Milestone-based development",
    ],
  },
  {
    name: "Advanced",
    price: "Custom",
    description: "Complex requirements",
    items: [
      "Tailored technical solution",
      "Scope and architecture review",
      "Custom delivery plan",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="h-section">
      <div className="h-wrap">
        <Reveal>
          <Heading
            label="Flexible pricing"
            title="A plan for every idea."
            description="Illustrative starting prices, not fixed offers. Final pricing follows a scope review."
          />
        </Reveal>

        <div className="h-three">
          {packages.map((plan, index) => (
            <Reveal
              key={plan.name}
              className={`h-card h-price ${
                index === 1
                  ? "h-price-feature"
                  : ""
              }`}
            >
              <span className="h-kicker">
                {plan.name}
              </span>

              <h3>{plan.price}</h3>
              <p>{plan.description}</p>

              <ul>
                {plan.items.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="h-btn h-secondary"
              >
                Request a quote
                <ArrowUpRight size={16} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// MEET THE FOUNDERS
// ==========================================

export function Founders() {
  return (
    <section id="about" className="h-section h-alt">
      <div className="h-wrap h-founder-grid">
        <Reveal>
          <Heading
            label="Behind HS404"
            title="Degrees pending. Skills ready."
          />

          <p className="h-lead">
            We&apos;re Harshad and Siddhi, engineering
            students at Sanjivani University.
            We started HS404 as an independent
            freelancing team with one idea:
            technology should be accessible.
          </p>

          <p className="h-tagline">
            Two Minds. Infinite Possibilities.
          </p>
        </Reveal>

        <div className="h-founders">
          {["Harshad", "Siddhi"].map((name) => (
            <Reveal
              key={name}
              className="h-card h-founder"
            >
              <div className="h-avatar">
                {name[0]}
              </div>

              <h3>{name}</h3>

              <p>Co-Founder · Engineering Student</p>

              <small>Sanjivani University</small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// FREQUENTLY ASKED QUESTIONS
// ==========================================

export function FAQ() {
  return (
    <section id="faq" className="h-section">
      <div className="h-wrap h-faq-grid">
        <Reveal>
          <Heading
            label="FAQ"
            title="Good questions."
            description="A few things to know before starting a project."
          />
        </Reveal>

        <div>
          {faqs.map(([question, answer]) => (
            <details
              className="h-faq"
              key={question}
            >
              <summary>
                {question}

                <span aria-hidden="true">+</span>
              </summary>

              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// FINAL CALL TO ACTION
// ==========================================


export function FinalCTA() {
  return (
    <section className="h-section">
      <div className="h-wrap">
        <Reveal className="h-cta">
          <span className="h-kicker">
            YOUR NEXT IDEA STARTS HERE
          </span>

          <h2>
            Let&apos;s build something
            <br />
            worth building.
          </h2>

          <p>
            Tell us what you have in mind.
            We&apos;ll discuss the possibilities together.
          </p>

          <Link
            className="h-btn"
            href="/start-project"
          >
            Start the conversation
            <ArrowUpRight size={19} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}


// ==========================================
// PROFESSIONAL FOOTER
// ==========================================

export function Footer() {
  return (
    <footer className="h-footer">
      <div className="h-wrap">
        <div className="h-footer-grid">
          <div>
            <Link
              className="h-brand"
              href="/#home"
            >
              <Image
                src="/images/logo/hs404-logo.webp"
                alt=""
                width={40}
                height={40}
              />

              <span>
                HS<b>404</b>
              </span>
            </Link>

            <p>
              Ideas Without Expensive Exceptions.
            </p>

            <small>
              Independent student-led digital studio.
            </small>
          </div>

          <div>
            <h3>Explore</h3>

            <a href="#services">Services</a>
            <a href="#work">Projects</a>
            <a href="#about">Founders</a>
          </div>

          <div>
            <h3>Get started</h3>

            <a href="#estimate">
              Budget estimator
            </a>

            <a href="#contact">
              Project enquiry
            </a>

            <Link href="/sign-in">
              Client sign in
            </Link>
          </div>
        </div>

        <div className="h-footer-bottom">
          <span>
            © HS404. All rights reserved.
          </span>

          <span>
            Harshad × Siddhi · Independent initiative
          </span>

          <a href="#home">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
