
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  Search,
  SearchX,
  X,
  Plus,
  ArrowUpRight,
  HelpCircle,
  MessageCircle,
  SlidersHorizontal,
  ChevronRight,
} from "lucide-react";

// ==========================================
// FAQ CATEGORIES
// ==========================================

const categories = [
  "All",
  "General",
  "Pricing",
  "Development",
  "Payments",
  "Support",
  "Ownership",
] as const;

type Category = (typeof categories)[number];

type FAQItem = {
  id: string;
  category: Exclude<Category, "All">;
  question: string;
  answer: string;
  keywords: string;
};

// ==========================================
// COMPLETE FAQ DATABASE
// ==========================================

const faqItems: FAQItem[] = [

  // GENERAL

  {
    id: "about-hs404",
    category: "General",
    question: "What is HS404?",
    answer:
      "HS404 is an independent student-led digital studio focused on building practical, affordable and modern digital solutions. We combine creativity, technology and engineering to bring ideas to life.",
    keywords:
      "company studio founders business introduction",
  },

  {
    id: "services",
    category: "General",
    question: "What services does HS404 offer?",
    answer:
      "We offer 20 services across six categories: Web & Application Development, AI, Data & Automation, Software Engineering, Design & Branding, Cloud, Quality & Support, and Education & Consulting. Explore our Services page for the complete offering.",
    keywords:
      "website mobile app software ai design cloud services",
  },

  {
    id: "clients",
    category: "General",
    question: "Who can work with HS404?",
    answer:
      "We welcome project enquiries from individuals, students, startups, entrepreneurs and businesses looking for practical digital solutions. Each enquiry is reviewed based on its requirements, feasibility and our availability.",
    keywords:
      "students startups businesses individuals eligibility",
  },

  {
    id: "start-project",
    category: "General",
    question: "How do I start a project with HS404?",
    answer:
      "Visit our Start a Project page, select your required service and share your project details and preferred budget. We will review your enquiry and discuss the requirements, timeline and quotation before development begins.",
    keywords:
      "contact enquiry consultation booking get started",
  },

  // PRICING

  {
    id: "project-cost",
    category: "Pricing",
    question: "How much does a project cost?",
    answer:
      "Project pricing depends on the service, complexity, functionality, integrations and overall development scope. Our Smart Budget Estimator provides preliminary pricing for selected services. The final quotation is prepared after reviewing your requirements.",
    keywords:
      "price cost budget calculator estimator charges rates",
  },

  {
    id: "packages",
    category: "Pricing",
    question: "What pricing packages are available?",
    answer:
      "Our Flexible Pricing section includes Starter, Professional and Custom packages. These packages provide indicative starting points. The final price and included features depend on the agreed project scope.",
    keywords:
      "starter professional custom packages plans",
  },

  {
    id: "budget-estimate",
    category: "Pricing",
    question: "Is the budget estimator a final quotation?",
    answer:
      "No. The estimator provides an indicative development budget based on selected requirements. It is not a binding quotation. Final pricing is confirmed after reviewing your complete project scope.",
    keywords:
      "estimate quotation calculator final price",
  },

  {
    id: "additional-costs",
    category: "Pricing",
    question: "Are there any additional costs?",
    answer:
      "Domain registration, hosting, paid APIs, third-party subscriptions, applicable taxes, additional revisions and ongoing maintenance may incur separate charges. Applicable costs will be discussed and documented in your quotation.",
    keywords:
      "hidden charges domain hosting api subscription tax gst",
  },

  // DEVELOPMENT

  {
    id: "timeline",
    category: "Development",
    question: "How long will my project take?",
    answer:
      "Development time depends on project complexity, scope, integrations, feedback and technical requirements. A preliminary timeline is discussed during discovery and finalized before development begins.",
    keywords:
      "duration deadline days weeks delivery timeline",
  },

  {
    id: "development-process",
    category: "Development",
    question: "What is your development process?",
    answer:
      "Our development process follows five stages: Discover, Design, Develop, Test and Deliver. Each stage has a defined purpose, and project milestones are agreed according to the specific requirements.",
    keywords:
      "workflow discover design develop test deliver",
  },

  {
    id: "revisions",
    category: "Development",
    question: "Can I request changes or design revisions?",
    answer:
      "Yes. You can request revisions according to the agreed project scope. The number of included revisions, feedback process and any additional charges will be specified in your project quotation.",
    keywords:
      "changes revision redesign feedback modifications",
  },

  {
    id: "project-updates",
    category: "Development",
    question: "How will I receive project progress updates?",
    answer:
      "Project progress can be communicated through agreed milestones and direct updates. Where the client workspace is available for your project, it can also be used to review project status, tasks, quotations and shared information.",
    keywords:
      "dashboard tracking progress tasks communication workspace",
  },

  {
    id: "existing-project",
    category: "Development",
    question: "Can you improve my existing website or application?",
    answer:
      "Yes. We accept enquiries for website redesign, software upgrades, performance improvements, new features and technical maintenance. We first review the existing application and available source code to determine feasibility and scope.",
    keywords:
      "existing website redesign upgrade bug fixes application",
  },

  {
    id: "responsive-design",
    category: "Development",
    question: "Will my website work on mobile devices?",
    answer:
      "Responsive design is considered during website development. Supported screen sizes, browsers, accessibility requirements and device testing are defined according to the agreed project scope.",
    keywords:
      "mobile tablet desktop responsive browser accessibility",
  },

  // PAYMENTS

  {
    id: "enquiry-payment",
    category: "Payments",
    question: "Do I need to pay before submitting an enquiry?",
    answer:
      "No. Submitting a project enquiry does not require payment. Payment terms are discussed after the project requirements and quotation have been reviewed.",
    keywords:
      "free enquiry advance consultation payment",
  },

  {
    id: "payment-methods",
    category: "Payments",
    question: "What payment methods do you accept?",
    answer:
      "Available payment methods and payment instructions will be communicated through your approved project quotation or invoice. Please use only the officially provided payment details.",
    keywords:
      "upi card bank transfer razorpay online payment",
  },

  {
    id: "payment-milestones",
    category: "Payments",
    question: "Can I pay in project milestones?",
    answer:
      "Milestone-based payment arrangements may be available depending on the project scope and duration. The payment schedule, advance amount and remaining balance are mutually agreed before development begins.",
    keywords:
      "advance installment part payment milestones deposit",
  },

  {
    id: "cancellation",
    category: "Payments",
    question: "What happens if I cancel my project?",
    answer:
      "Cancellation and refund conditions depend on the agreed project terms, work already completed and expenses incurred. These conditions should be reviewed and agreed before project commencement.",
    keywords:
      "cancel cancellation refund reimbursement termination",
  },

  // SUPPORT

  {
    id: "maintenance",
    category: "Support",
    question: "Do you provide maintenance after delivery?",
    answer:
      "Yes. Technical maintenance and ongoing support can be arranged separately based on your requirements. The support duration, covered services and applicable charges are specified in the project agreement.",
    keywords:
      "maintenance support updates after delivery annual monthly",
  },

  {
    id: "bugs",
    category: "Support",
    question: "What if I find a bug after delivery?",
    answer:
      "Report the issue with relevant details and screenshots where possible. Bugs covered by the agreed post-delivery support terms will be reviewed accordingly. New requirements or issues outside the agreed scope may require a separate quotation.",
    keywords:
      "bug error issue fix troubleshooting warranty",
  },

  {
    id: "hosting",
    category: "Support",
    question: "Can you help with hosting and deployment?",
    answer:
      "Yes. We offer cloud and deployment services, subject to the project requirements. Hosting providers, deployment environments, domain configuration and recurring costs are discussed before implementation.",
    keywords:
      "hosting deployment server vercel render domain cloud",
  },

  {
    id: "future-upgrades",
    category: "Support",
    question: "Can I request new features after project delivery?",
    answer:
      "Yes. Additional functionality, integrations and software upgrades can be reviewed as separate development requests. Pricing and timelines will depend on the new requirements and existing application architecture.",
    keywords:
      "upgrade new feature scalability expansion future",
  },

  // OWNERSHIP

  {
    id: "source-code",
    category: "Ownership",
    question: "Will I receive the source code of my project?",
    answer:
      "Source code handover, intellectual property rights, licensing and ownership conditions are defined in the project agreement. Third-party frameworks, libraries and services remain subject to their respective licenses.",
    keywords:
      "source code github repository intellectual property rights",
  },

  {
    id: "privacy",
    category: "Ownership",
    question: "Will my project information remain private?",
    answer:
      "Project information is handled according to agreed privacy and confidentiality requirements. If your project requires additional confidentiality arrangements or an NDA, please discuss them before sharing sensitive information.",
    keywords:
      "privacy security confidentiality nda data protection",
  },

  {
    id: "portfolio-consent",
    category: "Ownership",
    question: "Will my project appear in your portfolio?",
    answer:
      "Client project details should only be included in our public portfolio according to the agreed publishing permissions. Any confidential information and restricted project material must remain private.",
    keywords:
      "portfolio showcase permission consent public project",
  },

  {
    id: "academic-guidance",
    category: "Ownership",
    question: "Do you provide student project guidance?",
    answer:
      "Yes. We provide technical guidance, architecture discussions, debugging assistance and learning-oriented project support. Students are expected to understand their work and follow their institution's academic integrity requirements.",
    keywords:
      "student college mini project final year academic guidance",
  },
];

// ==========================================
// FAQ COMPONENT
// ==========================================

export default function FrequentlyAskedQuestions() {
  const [category, setCategory] =
    useState<Category>("All");

  const [search, setSearch] = useState("");

  const [openId, setOpenId] =
    useState<string | null>("about-hs404");

  // ========================================
  // LIVE SEARCH AND CATEGORY FILTER
  // ========================================

  const filteredQuestions = useMemo(() => {
    const terms = search
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return faqItems.filter((item) => {
      const matchesCategory =
        category === "All" ||
        item.category === category;

      const searchableText = [
        item.question,
        item.answer,
        item.category,
        item.keywords,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = terms.every(
        (term) => searchableText.includes(term)
      );

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  // ========================================
  // ACCORDION CONTROLS
  // ========================================

  function toggleQuestion(id: string) {
    setOpenId((current) =>
      current === id ? null : id
    );
  }

  function changeCategory(value: Category) {
    setCategory(value);
    setOpenId(null);
  }

  function clearFilters() {
    setCategory("All");
    setSearch("");
    setOpenId(null);
  }

  // ========================================
  // SECTION UI
  // ========================================

  return (
    <section
      id="faq"
      className="h-faqx-section"
      aria-labelledby="h-faqx-heading"
    >

      {/* Ambient Background */}

      <div
        className="h-faqx-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-faqx-inner">

        {/* Section Header */}

        <header className="h-faqx-header">

          <span className="h-faqx-label">

            <HelpCircle
              size={15}
              aria-hidden="true"
            />

            FREQUENTLY ASKED QUESTIONS

          </span>

          <h2 id="h-faqx-heading">
            Good Questions.
            <br />
            <em>Clear Answers.</em>
          </h2>

          <p>
            Everything you need to know before
            starting your next digital project
            with HS404. Find answers about our
            services, pricing and development
            process.
          </p>

        </header>

        <div className="h-faqx-layout">

          {/* ==================================
              LEFT — SEARCH AND CATEGORIES
          ================================== */}

          <aside className="h-faqx-sidebar">

            <div className="h-faqx-filter-panel">

              <div className="h-faqx-filter-title">

                <SlidersHorizontal
                  size={19}
                  aria-hidden="true"
                />

                <h3>Explore questions</h3>

              </div>

              {/* Live Search */}

              <div className="h-faqx-search">

                <Search
                  size={19}
                  aria-hidden="true"
                />

                <input
                  type="search"
                  aria-label="Search frequently asked questions"
                  placeholder="Search questions..."
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setOpenId(null);
                  }}
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearch("");
                      setOpenId(null);
                    }}
                  >
                    <X
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                )}

              </div>

              <span className="h-faqx-filter-label">
                Categories
              </span>

              {/* Category Filters */}

              <div
                className="h-faqx-categories"
                role="group"
                aria-label="Filter FAQ categories"
              >

                {categories.map((item) => {
                  const count =
                    item === "All"
                      ? faqItems.length
                      : faqItems.filter(
                          (faq) =>
                            faq.category === item
                        ).length;

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={
                        category === item
                      }
                      onClick={() =>
                        changeCategory(item)
                      }
                      className={`h-faqx-category ${
                        category === item
                          ? "is-active"
                          : ""
                      }`}
                    >

                      <span>{item}</span>

                      <small>{count}</small>

                      <ChevronRight
                        size={15}
                        className="h-faqx-category-arrow"
                        aria-hidden="true"
                      />

                    </button>
                  );
                })}

              </div>

              {/* Reset Filters */}

              {(category !== "All" ||
                search.trim()) && (
                <button
                  type="button"
                  className="h-faqx-reset"
                  onClick={clearFilters}
                >
                  <X
                    size={14}
                    aria-hidden="true"
                  />
                  Clear all filters
                </button>
              )}

            </div>

            {/* Contact Support */}

            <div className="h-faqx-support">

              <div
                className="h-faqx-support-orbit"
                aria-hidden="true"
              />

              <div className="h-faqx-support-icon">

                <MessageCircle
                  size={28}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />

              </div>

              <h3>
                Still have questions?
              </h3>

              <p>
                Every project is different.
                Let&apos;s discuss your ideas
                and requirements directly.
              </p>

              <Link
                href="/start-project"
                className="h-faqx-contact"
              >
                Talk to us

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

            </div>

          </aside>

          {/* ==================================
              RIGHT — FAQ ACCORDION
          ================================== */}

          <div className="h-faqx-content">

            {/* Search Result Summary */}

            <div className="h-faqx-result-header">

              <div>

                <h3>
                  {category === "All"
                    ? "All questions"
                    : category}
                </h3>

                <p
                  role="status"
                  aria-live="polite"
                >
                  {filteredQuestions.length}
                  {" "}
                  {filteredQuestions.length === 1
                    ? "question"
                    : "questions"}{" "}
                  found
                </p>

              </div>

              <span className="h-faqx-result-icon">

                <HelpCircle
                  size={21}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </span>

            </div>

            {/* Questions List */}

            {filteredQuestions.length > 0 ? (

              <div className="h-faqx-list">

                {filteredQuestions.map(
                  (item, index) => {
                    const isOpen =
                      openId === item.id;

                    const buttonId =
                      `faq-question-${item.id}`;

                    const answerId =
                      `faq-answer-${item.id}`;

                    return (
                      <article
                        key={item.id}
                        className={`h-faqx-item ${
                          isOpen
                            ? "is-open"
                            : ""
                        }`}
                        style={{
                          animationDelay:
                            `${Math.min(index, 8) * 45}ms`,
                        }}
                      >

                        <h4 className="h-faqx-question">

                          <button
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={answerId}
                            onClick={() =>
                              toggleQuestion(item.id)
                            }
                            className="h-faqx-trigger"
                          >

                            <span className="h-faqx-question-copy">

                              <small>
                                {item.category}
                              </small>

                              <strong>
                                {item.question}
                              </strong>

                            </span>

                            <span
                              className="h-faqx-toggle"
                              aria-hidden="true"
                            >

                              <Plus
                                size={20}
                                strokeWidth={1.8}
                              />

                            </span>

                          </button>

                        </h4>

                        {/* Smooth Expand / Collapse */}

                        <div
                          id={answerId}
                          className="h-faqx-answer"
                          role="region"
                          aria-labelledby={buttonId}
                          aria-hidden={!isOpen}
                          inert={!isOpen}
                        >

                          <div className="h-faqx-answer-inner">

                            <div className="h-faqx-answer-content">

                              <p>{item.answer}</p>

                            </div>

                          </div>

                        </div>

                      </article>
                    );
                  }
                )}

              </div>

            ) : (

              /* No Results */

              <div className="h-faqx-empty">

                <div className="h-faqx-empty-icon">

                  <SearchX
                    size={35}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                <h3>
                  No matching questions
                </h3>

                <p>
                  Try another keyword, select
                  a different category or clear
                  your current filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="h-faqx-empty-button"
                >
                  Clear filters
                </button>

              </div>

            )}

          </div>

        </div>

        {/* Helpful Quick Links */}

        <div className="h-faqx-quick-links">

          <span>Helpful links</span>

          <Link href="/services">
            Explore services
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <Link href="/#estimate">
            Budget estimator
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <Link href="/#pricing">
            Pricing packages
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <Link href="/start-project">
            Start a project
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

        </div>

      </div>

    </section>
  );
}
