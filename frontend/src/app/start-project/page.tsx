
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowUpRight,
  Calculator,
  ChevronRight,
  ClipboardList,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/hs404/Navbar";
import PremiumFooter from "@/components/hs404/PremiumFooter";
import ProjectEnquiry from "./ProjectEnquiry";

import "../hs404-homepage.css";
import "./start-project.css";

export const metadata: Metadata = {
  title: "Start a Project | HS404",
  description:
    "Share your project requirements with HS404. Explore development services, discuss your budget and request a custom quotation.",
};

const process = [
  {
    icon: ClipboardList,
    title: "Share your requirements",
    description:
      "Tell us about your idea, features and expected outcome.",
  },
  {
    icon: MessageSquare,
    title: "Discuss your project",
    description:
      "We review your requirements and discuss a suitable approach.",
  },
  {
    icon: Calculator,
    title: "Receive a custom quotation",
    description:
      "We propose a scope, timeline and project-specific budget.",
  },
];

export default function StartProjectPage() {
  return (
    <div className="hs404-site hs-start-project">

      <a className="h-skip" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="h-wrap stp-main">

        <nav
          className="stp-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <span aria-current="page">
            Start a project
          </span>
        </nav>

        <div className="stp-grid">

          {/* PROJECT INTRODUCTION */}

          <aside className="stp-intro">

            <span className="stp-kicker">
              <Sparkles size={14} aria-hidden="true" />
              PROJECT ENQUIRY
            </span>

            <h1>
              Every great project starts with{" "}
              <em>a conversation.</em>
            </h1>

            <p className="stp-lead">
              Whether you have a complete project plan
              or just an initial idea, we are here to
              help turn your vision into a purposeful
              digital solution.
            </p>

            <div className="stp-trust">
              <span>
                <ShieldCheck size={16} />
                No account required
              </span>

              <span>
                <ShieldCheck size={16} />
                Custom quotation
              </span>
            </div>

            {/* WHAT HAPPENS NEXT */}

            <div className="stp-process">

              <h2>What happens next?</h2>

              <div className="stp-process-list">

                {process.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      className="stp-process-item"
                      key={item.title}
                    >
                      <div className="stp-process-icon">
                        <Icon
                          size={20}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <small>
                          STEP 0{index + 1}
                        </small>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* BUDGET ESTIMATOR */}

            <div className="stp-estimator">

              <div className="stp-estimator-icon">
                <Calculator
                  size={23}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3>Not sure about the budget?</h3>

                <p>
                  Explore an indicative estimate
                  before submitting your enquiry.
                </p>

                <Link href="/#estimate">
                  Estimate your budget
                  <ArrowUpRight size={15} />
                </Link>
              </div>

            </div>

            <p className="stp-tagline">
              Ideas Without Expensive Exceptions.
            </p>

          </aside>

          {/* MULTI-STEP ENQUIRY FORM */}

          <ProjectEnquiry />

        </div>

      </main>

      <PremiumFooter />

    </div>
  );
}
