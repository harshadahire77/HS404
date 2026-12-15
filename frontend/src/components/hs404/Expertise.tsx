
import Link from "next/link";
import {
  Globe,
  BrainCircuit,
  Code2,
  Palette,
  Cloud,
  GraduationCap,
  ArrowUpRight,
  Check,
} from "lucide-react";

// ==========================================
// HS404 CORE CAPABILITIES
// ==========================================

const capabilities = [
  {
    title: "Web & Application Development",
    icon: Globe,
    color: "blue",
    services: [
      "Website Development",
      "E-Commerce Development",
      "Mobile App Development",
    ],
  },

  {
    title: "AI, Data & Automation",
    icon: BrainCircuit,
    color: "purple",
    services: [
      "AI & Machine Learning",
      "Business Automation",
      "Chatbot Development",
      "Data Analytics & Dashboards",
    ],
  },

  {
    title: "Software Engineering",
    icon: Code2,
    color: "green",
    services: [
      "Custom Software Development",
      "API Development & Integration",
      "Database Solutions",
      "MVP Development",
      "Game Development",
    ],
  },

  {
    title: "Design & Branding",
    icon: Palette,
    color: "pink",
    services: [
      "UI/UX Design",
      "Branding & Graphic Design",
      "Website Redesign",
    ],
  },

  {
    title: "Cloud, Quality & Support",
    icon: Cloud,
    color: "orange",
    services: [
      "Cloud & Deployment",
      "Software Testing & QA",
      "Maintenance & Technical Support",
    ],
  },

  {
    title: "Education & Consulting",
    icon: GraduationCap,
    color: "cyan",
    services: [
      "Student Project Guidance",
      "Technology Consulting",
    ],
  },
];

// ==========================================
// COMPACT EXPERTISE SECTION
// ==========================================

export default function Expertise() {
  return (
    <section
      id="services"
      className="h-cc-section"
      aria-labelledby="h-cc-heading"
    >
      <div
        className="h-cc-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-cc-inner">

        {/* Section Heading */}

        <header className="h-cc-header">

          <span className="h-cc-label">
            OUR CORE CAPABILITIES
          </span>

          <h2 id="h-cc-heading">
            Engineering Ideas.
            <em> Delivering Possibilities.</em>
          </h2>

          <p>
            Modern digital solutions built around
            your requirements, powered by creativity
            and purposeful engineering.
          </p>

        </header>

        {/* Capability Cards */}

        <div className="h-cc-grid">

          {capabilities.map(
            ({
              title,
              icon: Icon,
              color,
              services,
            }) => (
              <article
                key={title}
                className={`h-cc-card h-cc-${color}`}
              >

                <div
                  className="h-cc-glow"
                  aria-hidden="true"
                />

                {/* Icon and Category */}

                <div className="h-cc-card-header">

                  <div className="h-cc-icon">

                    <Icon
                      size={21}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{title}</h3>

                </div>

                {/* Services */}

                <ul className="h-cc-services">

                  {services.map((service) => (
                    <li key={service}>

                      <Check
                        size={13}
                        strokeWidth={2}
                        aria-hidden="true"
                      />

                      <span>{service}</span>

                    </li>
                  ))}

                </ul>

              </article>
            )
          )}

        </div>

        {/* Common CTA */}

        <div className="h-cc-footer">

          <Link
            href="/services"
            className="h-cc-button"
          >
            Explore all services

            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>
    </section>
  );
}
