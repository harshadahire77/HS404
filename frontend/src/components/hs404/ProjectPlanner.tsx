
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  Calculator,
  SlidersHorizontal,
  Sparkles,
  Layers,
  Zap,
  Puzzle,
  RotateCcw,
  ShieldCheck,
  Info,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

type Service = {
  name: string;
  base: number | null;
  unit?: string;
};

type ServiceCategory = {
  title: string;
  services: Service[];
};

// ==========================================
// ALL 20 HS404 SERVICES
// ==========================================

const categories: ServiceCategory[] = [
  {
    title: "Web & Application Development",
    services: [
      {
        name: "Website Development",
        base: 4000,
        unit: "Pages",
      },
      {
        name: "E-Commerce Development",
        base: null,
      },
      {
        name: "Mobile App Development",
        base: 10000,
        unit: "Screens",
      },
    ],
  },

  {
    title: "AI, Data & Automation",
    services: [
      {
        name: "AI & Machine Learning",
        base: 6000,
        unit: "Features",
      },
      {
        name: "Business Automation",
        base: null,
      },
      {
        name: "Chatbot Development",
        base: null,
      },
      {
        name: "Data Analytics & Dashboards",
        base: 5000,
        unit: "Dashboard views",
      },
    ],
  },

  {
    title: "Software Engineering",
    services: [
      {
        name: "Custom Software Development",
        base: 8000,
        unit: "Modules",
      },
      {
        name: "API Development & Integration",
        base: null,
      },
      {
        name: "Database Solutions",
        base: null,
      },
      {
        name: "MVP Development",
        base: null,
      },
      {
        name: "Game Development",
        base: null,
      },
    ],
  },

  {
    title: "Design & Branding",
    services: [
      {
        name: "UI/UX Design",
        base: 3000,
        unit: "Screens",
      },
      {
        name: "Branding & Graphic Design",
        base: null,
      },
      {
        name: "Website Redesign",
        base: null,
      },
    ],
  },

  {
    title: "Cloud, Quality & Support",
    services: [
      {
        name: "Cloud & Deployment",
        base: null,
      },
      {
        name: "Software Testing & QA",
        base: null,
      },
      {
        name: "Maintenance & Technical Support",
        base: null,
      },
    ],
  },

  {
    title: "Education & Consulting",
    services: [
      {
        name: "Student Project Guidance",
        base: 2000,
        unit: "Modules",
      },
      {
        name: "Technology Consulting",
        base: null,
      },
    ],
  },
];

const allServices = categories.flatMap(
  (category) => category.services
);

// ==========================================
// COMPLEXITY CONFIGURATION
// ==========================================

const complexityOptions = [
  {
    name: "Basic",
    multiplier: 1,
    icon: Layers,
    description: "Essential requirements",
  },
  {
    name: "Standard",
    multiplier: 1.75,
    icon: Sparkles,
    description: "Additional functionality",
  },
  {
    name: "Advanced",
    multiplier: 2.75,
    icon: Zap,
    description: "Complex requirements",
  },
];

// ==========================================
// INTEGRATION OPTIONS
// ==========================================

const integrationOptions = [
  {
    name: "No additional integration",
    description: "Core project functionality",
    price: 0,
  },
  {
    name: "One integration",
    description: "An additional API or service",
    price: 2500,
  },
  {
    name: "Multiple integrations",
    description: "Multiple APIs or services",
    price: 5000,
  },
];

// ==========================================
// PRICE FORMATTERS
// ==========================================

const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const roundPrice = (amount: number) =>
  Math.round(amount / 100) * 100;

// ==========================================
// SMART BUDGET ESTIMATOR
// ==========================================

function BudgetEstimator() {
  const [service, setService] = useState(
    allServices[0].name
  );

  const [level, setLevel] = useState(1);

  const [units, setUnits] = useState(3);

  const [integration, setIntegration] =
    useState(0);

  const [customBudget, setCustomBudget] =
    useState("");

  // Selected service

  const selectedService =
    allServices.find(
      (item) => item.name === service
    ) ?? allServices[0];

  const isCustom =
    selectedService.base === null;

  const base = selectedService.base ?? 0;

  // ========================================
  // LIVE PRICE CALCULATION
  // ========================================

  const complexityCost =
    base * (level - 1);

  const scopeCost =
    Math.max(0, units - 3) * 500;

  const subtotal =
    base +
    complexityCost +
    scopeCost +
    integration;

  const lowerEstimate = isCustom
    ? 0
    : roundPrice(subtotal);

  const upperEstimate = isCustom
    ? 0
    : roundPrice(lowerEstimate * 1.4);

  const estimate = isCustom
    ? customBudget.trim()
    : `${money(lowerEstimate)} – ${money(
        upperEstimate
      )}`;

  // ========================================
  // PRICE DISTRIBUTION
  // ========================================

  const distribution = [
    {
      name: "Development",
      amount: base + complexityCost,
      color: "development",
    },
    {
      name: "Additional scope",
      amount: scopeCost,
      color: "scope",
    },
    {
      name: "Integrations",
      amount: integration,
      color: "integration",
    },
  ];

  // ========================================
  // AUTOMATIC ENQUIRY FORM PREFILL
  // ========================================

  const params = new URLSearchParams({
    service: selectedService.name,
    budget: estimate,
  });

  const enquiryUrl =
    `/start-project?${params.toString()}`;

  // ========================================
  // RESET CONTROLS
  // ========================================

  function changeService(value: string) {
    setService(value);
    setLevel(1);
    setUnits(3);
    setIntegration(0);
    setCustomBudget("");
  }

  function resetEstimator() {
    changeService(allServices[0].name);
  }

  // ========================================
  // SECTION UI
  // ========================================

  return (
    <section
      id="estimate"
      className="h-be-section"
      aria-labelledby="h-be-heading"
    >
      <div
        className="h-be-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-be-inner">

        {/* Section Header */}

        <header className="h-be-header">

          <span className="h-be-label">
            <Calculator
              size={14}
              aria-hidden="true"
            />
            SMART BUDGET ESTIMATOR
          </span>

          <h2 id="h-be-heading">
            Great ideas.
            <br />
            <em>Smarter budgets.</em>
          </h2>

          <p>
            Plan your next digital project with a
            transparent preliminary estimate.
            Configure your requirements and explore
            a budget that works for your vision.
          </p>

        </header>

        {/* Main Calculator */}

        <div className="h-be-grid">

          {/* ==================================
              LEFT — PROJECT CONFIGURATION
          ================================== */}

          <div className="h-be-config">

            <div className="h-be-panel-header">

              <div className="h-be-panel-title">

                <div className="h-be-panel-icon">
                  <SlidersHorizontal
                    size={22}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3>Configure your project</h3>
                  <p>Tell us what you need.</p>
                </div>

              </div>

              <button
                type="button"
                onClick={resetEstimator}
                className="h-be-reset"
              >
                <RotateCcw
                  size={16}
                  aria-hidden="true"
                />
                Reset
              </button>

            </div>

            {/* Service Selection */}

            <div className="h-be-field">

              <label
                className="h-be-field-label"
                htmlFor="h-be-service"
              >
                Choose your service
              </label>

              <select
                id="h-be-service"
                className="h-be-select"
                value={service}
                onChange={(event) =>
                  changeService(event.target.value)
                }
              >
                {categories.map((category) => (
                  <optgroup
                    key={category.title}
                    label={category.title}
                  >
                    {category.services.map(
                      (item) => (
                        <option
                          key={item.name}
                          value={item.name}
                        >
                          {item.name}
                        </option>
                      )
                    )}
                  </optgroup>
                ))}
              </select>

              <small>
                Explore all 20 digital services.
              </small>

            </div>

            {/* STANDARD ESTIMATE MODE */}

            {!isCustom ? (
              <>

                {/* Project Complexity */}

                <fieldset className="h-be-field">

                  <legend className="h-be-field-label">
                    Project complexity
                  </legend>

                  <div className="h-be-complexity">

                    {complexityOptions.map(
                      ({
                        name,
                        multiplier,
                        icon: Icon,
                        description,
                      }) => (
                        <label
                          key={name}
                          className={`h-be-option ${
                            level === multiplier
                              ? "is-selected"
                              : ""
                          }`}
                        >

                          <input
                            type="radio"
                            name="hs404-budget-complexity"
                            value={multiplier}
                            checked={
                              level === multiplier
                            }
                            onChange={() =>
                              setLevel(multiplier)
                            }
                          />

                          <Icon
                            size={23}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />

                          <strong>{name}</strong>

                          <small>
                            {description}
                          </small>

                          {level === multiplier && (
                            <CheckCircle2
                              size={15}
                              className="h-be-selected-check"
                              aria-hidden="true"
                            />
                          )}

                        </label>
                      )
                    )}

                  </div>

                </fieldset>

                {/* Scope Slider */}

                <div className="h-be-field">

                  <div className="h-be-range-header">

                    <label
                      className="h-be-field-label"
                      htmlFor="h-be-units"
                    >
                      {selectedService.unit ??
                        "Requirements"}
                    </label>

                    <output
                      className="h-be-range-value"
                      htmlFor="h-be-units"
                    >
                      {units}
                    </output>

                  </div>

                  <input
                    id="h-be-units"
                    className="h-be-range"
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={units}
                    onChange={(event) =>
                      setUnits(
                        Number(event.target.value)
                      )
                    }
                    style={{
                      background:
                        `linear-gradient(
                          to right,
                          var(--be-accent) 0%,
                          var(--be-accent) ${
                            ((units - 1) / 19) * 100
                          }%,
                          var(--h-line) ${
                            ((units - 1) / 19) * 100
                          }%,
                          var(--h-line) 100%
                        )`,
                    }}
                  />

                  <div className="h-be-range-labels">
                    <span>1</span>
                    <span>10</span>
                    <span>20</span>
                  </div>

                  <small>
                    Up to 3 units included in the
                    demo base rate. Additional units
                    are estimated at ₹500 each.
                  </small>

                </div>

                {/* Additional Integrations */}

                <fieldset className="h-be-field">

                  <legend className="h-be-field-label">
                    Additional integrations
                  </legend>

                  <div className="h-be-integrations">

                    {integrationOptions.map(
                      (option) => (
                        <label
                          key={option.name}
                          className={`h-be-integration ${
                            integration === option.price
                              ? "is-selected"
                              : ""
                          }`}
                        >

                          <input
                            type="radio"
                            name="hs404-budget-integration"
                            checked={
                              integration === option.price
                            }
                            onChange={() =>
                              setIntegration(
                                option.price
                              )
                            }
                          />

                          <div className="h-be-integration-copy">

                            <strong>
                              {option.name}
                            </strong>

                            <small>
                              {option.description}
                            </small>

                          </div>

                          <span className="h-be-integration-price">
                            {option.price === 0
                              ? "Included"
                              : `+${money(option.price)}`}
                          </span>

                        </label>
                      )
                    )}

                  </div>

                </fieldset>

              </>
            ) : (

              /* CUSTOM QUOTATION MODE */

              <div className="h-be-custom">

                <div className="h-be-custom-icon">
                  <Puzzle
                    size={30}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <h3>
                  Built around your requirements.
                </h3>

                <p>
                  This service requires a custom
                  quotation. Final pricing depends
                  on scope, functionality and
                  technical requirements.
                </p>

                <div className="h-be-field">

                  <label
                    className="h-be-field-label"
                    htmlFor="h-be-custom-budget"
                  >
                    Your preferred budget (optional)
                  </label>

                  <input
                    id="h-be-custom-budget"
                    className="h-be-input"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. ₹15,000 – ₹25,000"
                    value={customBudget}
                    onChange={(event) =>
                      setCustomBudget(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>
            )}

          </div>

          {/* ==================================
              RIGHT — LIVE ESTIMATE
          ================================== */}

          <aside className="h-be-result">

            <div
              className="h-be-result-glow"
              aria-hidden="true"
            />

            <div
              className="h-be-result-pattern"
              aria-hidden="true"
            />

            <div className="h-be-result-header">

              <span className="h-be-live">

                <span aria-hidden="true" />

                {isCustom
                  ? "CUSTOM QUOTATION"
                  : "LIVE ESTIMATE"}

              </span>

              <Calculator
                size={26}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </div>

            <div className="h-be-price-heading">

              <span>
                Estimated investment
              </span>

              <div
                aria-live="polite"
                aria-atomic="true"
              >
                <strong
                  key={
                    isCustom
                      ? "custom"
                      : `${lowerEstimate}-${upperEstimate}`
                  }
                  className="h-be-price"
                >
                  {isCustom
                    ? "Custom pricing"
                    : estimate}
                </strong>
              </div>

              <p>
                {isCustom
                  ? "Personalized quotation after scope review."
                  : "Preliminary one-time development estimate."}
              </p>

            </div>

            {!isCustom ? (
              <>

                {/* Price Breakdown */}

                <div className="h-be-breakdown">

                  <h4>Cost breakdown</h4>

                  <div className="h-be-cost-row">
                    <span>Base service</span>
                    <strong>{money(base)}</strong>
                  </div>

                  <div className="h-be-cost-row">
                    <span>Complexity adjustment</span>
                    <strong>
                      {money(complexityCost)}
                    </strong>
                  </div>

                  <div className="h-be-cost-row">
                    <span>Additional scope</span>
                    <strong>
                      {money(scopeCost)}
                    </strong>
                  </div>

                  <div className="h-be-cost-row">
                    <span>Integrations</span>
                    <strong>
                      {money(integration)}
                    </strong>
                  </div>

                  <div className="h-be-cost-row h-be-subtotal">

                    <span>Calculated subtotal</span>

                    <strong>
                      {money(subtotal)}
                    </strong>

                  </div>

                </div>

                {/* Animated Cost Distribution */}

                <div className="h-be-chart">

                  <div
                    className="h-be-chart-track"
                    aria-hidden="true"
                  >
                    {distribution.map((item) => (
                      <div
                        key={item.name}
                        className={`h-be-chart-segment h-be-chart-${item.color}`}
                        style={{
                          width:
                            subtotal > 0
                              ? `${
                                  (item.amount /
                                    subtotal) *
                                  100
                                }%`
                              : "0%",
                        }}
                      />
                    ))}
                  </div>

                  <div className="h-be-chart-legend">

                    {distribution.map((item) => (
                      <span key={item.name}>

                        <i
                          className={`h-be-dot-${item.color}`}
                          aria-hidden="true"
                        />

                        {item.name}

                      </span>
                    ))}

                  </div>

                </div>

              </>
            ) : (

              <div className="h-be-custom-summary">

                <span>Selected service</span>

                <strong>
                  {selectedService.name}
                </strong>

                <p>
                  {customBudget.trim()
                    ? `Preferred budget: ${customBudget.trim()}`
                    : "Share your requirements to receive a personalized quotation."}
                </p>

              </div>

            )}

            {/* Transfer Estimate to Contact Form */}

            <Link
              href={enquiryUrl}
              className="h-be-button"
            >
              {isCustom
                ? "Request a quotation"
                : "Use this estimate"}

              <ArrowUpRight
                size={20}
                aria-hidden="true"
              />
            </Link>

            <p className="h-be-prefill">

              <CheckCircle2
                size={15}
                aria-hidden="true"
              />

              Service and budget will be
              automatically transferred to your
              project enquiry form.

            </p>

            <div className="h-be-disclaimer">

              <Info
                size={17}
                aria-hidden="true"
              />

              <p>
                Indicative demo rates only.
                Final pricing depends on agreed
                scope, taxes and third-party
                service costs.
              </p>

            </div>

          </aside>

        </div>

        {/* Trust Indicators */}

        <div className="h-be-trust">

          <span>
            <ShieldCheck
              size={17}
              aria-hidden="true"
            />
            Transparent preliminary pricing
          </span>

          <span>
            <CheckCircle2
              size={17}
              aria-hidden="true"
            />
            No payment required to enquire
          </span>

          <span>
            <SlidersHorizontal
              size={17}
              aria-hidden="true"
            />
            Flexible project requirements
          </span>

        </div>

      </div>
    </section>
  );
}

// ==========================================
// EXISTING HOMEPAGE INTEGRATION
// ==========================================

export default function useProjectPlanner() {
  return {
    estimateSection: <BudgetEstimator />,
  };
}
