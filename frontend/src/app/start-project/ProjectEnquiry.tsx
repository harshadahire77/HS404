"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Download,
  Send,
  ShieldCheck,
  AlertCircle,
  Loader2,
  UserRound,
} from "lucide-react";

/* =====================================================
   SERVICES
===================================================== */

const services = [
  "Website Development",
  "E-Commerce Development",
  "Mobile App Development",
  "AI & Machine Learning",
  "Business Automation",
  "Chatbot Development",
  "Data Analytics & Dashboards",
  "Custom Software Development",
  "API Development & Integration",
  "Database Solutions",
  "MVP Development",
  "Game Development",
  "UI/UX Design",
  "Branding & Graphic Design",
  "Website Redesign",
  "Cloud & Deployment",
  "Software Testing & QA",
  "Maintenance & Technical Support",
  "Student Project Guidance",
  "Technology Consulting",
  "Other / Not sure yet",
];

const budgets = [
  "Under ₹5,000",
  "₹5,000 - ₹10,000",
  "₹10,000 - ₹15,000",
  "₹15,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 and above",
  "Flexible / Need consultation",
];

const aliases: Record<string, string> = {
  "App Development": "Mobile App Development",
  "AI & Automation": "AI & Machine Learning",
  "Custom Software": "Custom Software Development",
  "Data Analytics": "Data Analytics & Dashboards",
  "Project Guidance": "Student Project Guidance",
};

const steps = [
  "Project details",
  "Contact information",
  "Review & submit",
];

/* =====================================================
   TYPES
===================================================== */

type ProjectForm = {
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
};

type Status = {
  type: "success" | "error" | "info";
  message: string;
} | null;

const initialForm: ProjectForm = {
  name: "",
  email: "",
  service: "",
  budget: "",
  details: "",
};

/* =====================================================
   PDF GENERATOR
===================================================== */

async function generateProjectBriefPDF(
  data: ProjectForm
) {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  const margin = 18;
  const contentWidth = width - margin * 2;

  const reference =
    "HS404-BR-" +
    crypto
      .randomUUID()
      .replace(/-/g, "")
      .slice(0, 10)
      .toUpperCase();

  const date = new Date().toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  let y = 0;

  const cleanText = (value: string) =>
    String(value || "Not specified")
      .replace(/₹/g, "INR ")
      .replace(/[–—]/g, "-");

  doc.setProperties({
    title: `HS404 Project Brief - ${reference}`,
    author: "HS404",
    subject: "Project Enquiry",
    creator: "HS404 Project Enquiry System",
  });

  /* PDF Header */

  function drawHeader() {
    doc.setFillColor(18, 18, 18);

    doc.rect(
      0,
      0,
      width,
      48,
      "F"
    );

    doc.setFillColor(62, 180, 137);

    doc.rect(
      0,
      48,
      width,
      2,
      "F"
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);

    doc.setTextColor(255, 255, 255);
    doc.text("HS", margin, 19);

    const brandWidth = doc.getTextWidth("HS");

    doc.setTextColor(112, 219, 178);

    doc.text(
      "404",
      margin + brandWidth,
      19
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    doc.setTextColor(210, 210, 210);

    doc.text(
      "Different Minds. One Creative Mission.",
      margin,
      27
    );

    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);

    doc.text(
      "PROJECT BRIEF",
      margin,
      40
    );

    y = 63;
  }

  /* Automatic Page Break */

  function ensureSpace(
    requiredHeight: number
  ) {
    if (y + requiredHeight > height - 25) {
      doc.addPage();
      drawHeader();
    }
  }

  /* Section Heading */

  function sectionTitle(title: string) {
    ensureSpace(35);

    doc.setFillColor(232, 248, 241);

    doc.roundedRect(
      margin,
      y,
      contentWidth,
      11,
      2,
      2,
      "F"
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);

    doc.setTextColor(25, 110, 80);

    doc.text(
      title,
      margin + 4,
      y + 7
    );

    y += 19;
  }

  /* Information Field */

  function addField(
    label: string,
    value: string
  ) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines: string[] =
      doc.splitTextToSize(
        cleanText(value),
        contentWidth
      );

    ensureSpace(16);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);

    doc.setTextColor(105, 105, 105);

    doc.text(
      label.toUpperCase(),
      margin,
      y
    );

    y += 6;

    for (const line of lines) {
      ensureSpace(6);

      doc.setFont(
        "helvetica",
        "normal"
      );

      doc.setFontSize(11);

      doc.setTextColor(30, 30, 30);

      doc.text(line, margin, y);

      y += 6;
    }

    y += 7;
  }

  drawHeader();

  addField(
    "Brief reference",
    reference
  );

  addField(
    "Generated date",
    date
  );

  sectionTitle("01  Client Information");

  addField("Full name", data.name);
  addField("Email address", data.email);

  sectionTitle("02  Project Information");

  addField(
    "Selected service",
    data.service
  );

  addField(
    "Estimated budget",
    data.budget
  );

  sectionTitle("03  Project Requirements");

  addField(
    "Project description",
    data.details
  );

  sectionTitle("04  Additional Information");

  addField(
    "Important note",
    "This document is a preliminary project brief. " +
      "It does not confirm a project booking, payment, " +
      "final quotation or acceptance of the project."
  );

  addField(
    "Contact HS404",
    "hs404exe@gmail.com"
  );

  /* PDF Footer */

  const totalPages = doc.getNumberOfPages();

  for (
    let page = 1;
    page <= totalPages;
    page++
  ) {
    doc.setPage(page);

    doc.setDrawColor(62, 180, 137);
    doc.setLineWidth(0.4);

    doc.line(
      margin,
      height - 19,
      width - margin,
      height - 19
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);

    doc.setTextColor(115, 115, 115);

    doc.text(
      `HS404 | ${new Date().getFullYear()}`,
      margin,
      height - 12
    );

    doc.text(
      `Page ${page} of ${totalPages}`,
      width - margin,
      height - 12,
      {
        align: "right",
      }
    );
  }

  doc.save(
    `${reference}-Project-Brief.pdf`
  );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function ProjectEnquiry() {
  const [step, setStep] = useState(0);

  const [form, setForm] =
    useState<ProjectForm>(initialForm);

  const [status, setStatus] =
    useState<Status>(null);

  const [sending, setSending] =
    useState(false);

  const [downloading, setDownloading] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  const honeypotRef =
    useRef<HTMLInputElement>(null);

  const sendingRef = useRef(false);

  const downloadingRef = useRef(false);

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  /* =====================================================
     AUTOMATIC SERVICE AND BUDGET PREFILL
  ===================================================== */

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const requestedService =
      params.get("service") || "";

    const requestedBudget =
      params.get("budget") || "";

    const normalizedService =
      Object.prototype.hasOwnProperty.call(
        aliases,
        requestedService
      )
        ? aliases[requestedService]
        : requestedService;

    const matchedService = services.find(
      (service) =>
        service.toLowerCase() ===
        normalizedService.toLowerCase()
    );

    setForm((previous) => ({
      ...previous,

      service:
        matchedService || previous.service,

      budget:
        requestedBudget.slice(0, 100) ||
        previous.budget,
    }));
  }, []);

  /* =====================================================
     STATE MANAGEMENT
  ===================================================== */

  function updateField(
    field: keyof ProjectForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setStatus(null);
    setSubmitted(false);
  }

  function goToStep(nextStep: number) {
    setStatus(null);

    setStep(
      Math.min(
        Math.max(nextStep, 0),
        steps.length - 1
      )
    );

    requestAnimationFrame(() => {
      const heading = headingRef.current;

      if (!heading) return;

      heading.focus({
        preventScroll: true,
      });

      const rect =
        heading.getBoundingClientRect();

      if (
        rect.top < 120 ||
        rect.top > window.innerHeight - 80
      ) {
        heading.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }

  /* =====================================================
     VALIDATION
  ===================================================== */

  function validateProject() {
    if (!services.includes(form.service)) {
      return "Please select a service.";
    }

    if (!form.details.trim()) {
      return "Please enter your project requirements.";
    }

    if (form.details.length > 5000) {
      return "Project requirements must be under 5000 characters.";
    }

    return null;
  }

  function validateContact() {
    if (!form.name.trim()) {
      return "Please enter your full name.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email.trim()
      )
    ) {
      return "Please enter a valid email address.";
    }

    return null;
  }

  function validateAll() {
    const projectError = validateProject();

    if (projectError) {
      setStep(0);

      setStatus({
        type: "error",
        message: projectError,
      });

      return false;
    }

    const contactError = validateContact();

    if (contactError) {
      setStep(1);

      setStatus({
        type: "error",
        message: contactError,
      });

      return false;
    }

    return true;
  }

  /* =====================================================
     NEXT STEP
  ===================================================== */

  function nextStep() {
    const error =
      step === 0
        ? validateProject()
        : validateContact();

    if (error) {
      setStatus({
        type: "error",
        message: error,
      });

      return;
    }

    goToStep(step + 1);
  }

  /* =====================================================
     EMAIL SUBMISSION
  ===================================================== */

  async function submitEnquiry() {
    if (
      sendingRef.current ||
      submitted
    ) {
      return;
    }

    if (!validateAll()) return;

    sendingRef.current = true;

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            name: form.name.trim(),

            email: form.email.trim(),

            service: form.service,

            budget: form.budget.trim(),

            details: form.details.trim(),

            website:
              honeypotRef.current?.value ||
              "",
          }),
        }
      );

      const result = await response
        .json()
        .catch(() => null);

      if (
        !response.ok ||
        result?.success === false
      ) {
        throw new Error(
          result?.message ||
            "Unable to send your enquiry. You can download your project brief instead."
        );
      }

      setSubmitted(true);

      setStatus({
        type: "success",

        message:
          result?.message ||
          "Your project enquiry has been submitted successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",

        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);

      sendingRef.current = false;
    }
  }

  /* =====================================================
     DOWNLOAD PDF
  ===================================================== */

  async function downloadBrief() {
    if (downloadingRef.current) return;

    if (!validateAll()) return;

    downloadingRef.current = true;

    setDownloading(true);

    try {
      await generateProjectBriefPDF(form);

      setStatus({
        type: "success",

        message: submitted
          ? "Your project brief PDF download has been started."
          : "Your project brief PDF download has been started. Downloading the brief does not submit your enquiry.",
      });
    } catch {
      setStatus({
        type: "error",

        message:
          "Unable to generate the PDF. Please try again.",
      });
    } finally {
      setDownloading(false);

      downloadingRef.current = false;
    }
  }

  /* =====================================================
     FORM SUBMIT HANDLER
  ===================================================== */

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (step < 2) {
      nextStep();
    } else {
      void submitEnquiry();
    }
  }

  const busy = sending || downloading;

  /* =====================================================
     UI
  ===================================================== */

  return (
    <section
      className="pe-card"
      aria-labelledby="pe-heading"
    >
      {/* Progress Indicator */}

      <div className="pe-progress">
        <div className="pe-progress-top">
          <span>
            STEP {step + 1} OF {steps.length}
          </span>

          <span>
            {Math.round(
              ((step + 1) / steps.length) *
                100
            )}%
          </span>
        </div>

        <div className="pe-progress-track">
          <div
            className="pe-progress-fill"
            style={{
              width: `${
                ((step + 1) /
                  steps.length) *
                100
              }%`,
            }}
          />
        </div>
      </div>

      {/* Step Navigation */}

      <div className="pe-steps">
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            disabled={
              index > step || busy
            }
            aria-current={
              index === step
                ? "step"
                : undefined
            }
            className={`pe-step ${
              step === index
                ? "active"
                : ""
            } ${
              step > index
                ? "completed"
                : ""
            }`}
            onClick={() =>
              goToStep(index)
            }
          >
            <span className="pe-step-number">
              {index < step ? (
                <Check size={15} />
              ) : (
                index + 1
              )}
            </span>

            <span>{label}</span>
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Anti-spam Honeypot */}

        <div
          className="pe-honeypot"
          aria-hidden="true"
        >
          <label>
            Leave this field empty

            <input
              ref={honeypotRef}
              name="hs404_hp_extra"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        {/* STEP 1 */}

        {step === 0 && (
          <div
            className="pe-content"
            key="project"
          >
            <div className="pe-heading">
              <div className="pe-icon">
                <ClipboardList size={23} />
              </div>

              <div>
                <h2
                  id="pe-heading"
                  tabIndex={-1}
                  ref={headingRef}
                >
                  Project details
                </h2>

                <p>
                  Tell us what you want to
                  build.
                </p>
              </div>
            </div>

            <label className="pe-field">
              <span>
                Select a service *
              </span>

              <select
                required
                value={form.service}
                onChange={(event) =>
                  updateField(
                    "service",
                    event.target.value
                  )
                }
              >
                <option value="">
                  Choose a service
                </option>

                {services.map(
                  (service) => (
                    <option
                      key={service}
                      value={service}
                    >
                      {service}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="pe-field">
              <span>
                Estimated budget
              </span>

              <input
                list="pe-budget-options"
                placeholder="Select or enter your budget"
                maxLength={100}
                value={form.budget}
                onChange={(event) =>
                  updateField(
                    "budget",
                    event.target.value
                  )
                }
              />

              <datalist id="pe-budget-options">
                {budgets.map((budget) => (
                  <option
                    key={budget}
                    value={budget}
                  />
                ))}
              </datalist>
            </label>

            <label className="pe-field">
              <span>
                Project requirements *
              </span>

              <textarea
                required
                rows={6}
                maxLength={5000}
                placeholder="Describe your idea, required features, preferred technology and expected outcome..."
                value={form.details}
                onChange={(event) =>
                  updateField(
                    "details",
                    event.target.value
                  )
                }
              />

              <small className="pe-counter">
                {form.details.length}
                /5000 characters
              </small>
            </label>
          </div>
        )}

        {/* STEP 2 */}

        {step === 1 && (
          <div
            className="pe-content"
            key="contact"
          >
            <div className="pe-heading">
              <div className="pe-icon">
                <UserRound size={23} />
              </div>

              <div>
                <h2
                  id="pe-heading"
                  tabIndex={-1}
                  ref={headingRef}
                >
                  Contact information
                </h2>

                <p>
                  Let us know how to reach
                  you.
                </p>
              </div>
            </div>

            <label className="pe-field">
              <span>Full name *</span>

              <input
                required
                type="text"
                name="name"
                autoComplete="name"
                maxLength={100}
                placeholder="Enter your full name"
                value={form.name}
                onChange={(event) =>
                  updateField(
                    "name",
                    event.target.value
                  )
                }
              />
            </label>

            <label className="pe-field">
              <span>Email address *</span>

              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) =>
                  updateField(
                    "email",
                    event.target.value
                  )
                }
              />
            </label>

            <div className="pe-info">
              <ShieldCheck size={21} />

              <p>
                Your contact details will
                be used to respond to your
                project enquiry.
              </p>
            </div>
          </div>
        )}

        {/* STEP 3 */}

        {step === 2 && (
          <div
            className="pe-content"
            key="review"
          >
            <div className="pe-heading">
              <div className="pe-icon">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <h2
                  id="pe-heading"
                  tabIndex={-1}
                  ref={headingRef}
                >
                  Review your enquiry
                </h2>

                <p>
                  Verify your information
                  before submitting.
                </p>
              </div>
            </div>

            <div className="pe-review">
              <div className="pe-review-header">
                <span>
                  <ClipboardList size={18} />
                  Project information
                </span>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    goToStep(0)
                  }
                >
                  Edit
                </button>
              </div>

              <div className="pe-review-item">
                <small>
                  Selected service
                </small>

                <p>{form.service}</p>
              </div>

              <div className="pe-review-item">
                <small>
                  Estimated budget
                </small>

                <p>
                  {form.budget ||
                    "Not specified"}
                </p>
              </div>

              <div className="pe-review-item">
                <small>
                  Project requirements
                </small>

                <p>{form.details}</p>
              </div>
            </div>

            <div className="pe-review">
              <div className="pe-review-header">
                <span>
                  <UserRound size={18} />
                  Contact information
                </span>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    goToStep(1)
                  }
                >
                  Edit
                </button>
              </div>

              <div className="pe-review-item">
                <small>Full name</small>

                <p>{form.name}</p>
              </div>

              <div className="pe-review-item">
                <small>
                  Email address
                </small>

                <p>{form.email}</p>
              </div>
            </div>

            <p className="pe-disclaimer">
              Submitting this enquiry does
              not confirm a project booking,
              payment or final quotation.
            </p>
          </div>
        )}

        {/* Status */}

        {status && (
          <div
            className={`pe-status ${status.type}`}
            role={
              status.type === "error"
                ? "alert"
                : "status"
            }
            aria-live="polite"
          >
            {status.type === "success" ? (
              <CheckCircle2 size={21} />
            ) : (
              <AlertCircle size={21} />
            )}

            <span>
              {status.message}
            </span>
          </div>
        )}

        {/* Actions */}

        <div className="pe-actions">
          {step > 0 ? (
            <button
              type="button"
              className="pe-secondary"
              disabled={busy}
              onClick={() =>
                goToStep(step - 1)
              }
            >
              <ArrowLeft size={19} />
              Back
            </button>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="pe-primary"
            disabled={
              busy ||
              (step === 2 && submitted)
            }
          >
            {step < 2 ? (
              <>
                Continue
                <ArrowRight size={19} />
              </>
            ) : sending ? (
              <>
                <Loader2
                  size={19}
                  className="pe-spinner"
                />

                Sending enquiry...
              </>
            ) : submitted ? (
              <>
                <CheckCircle2 size={19} />
                Enquiry submitted
              </>
            ) : (
              <>
                Send enquiry
                <Send size={19} />
              </>
            )}
          </button>
        </div>

        {/* Download PDF Button */}

        {step === 2 && (
          <button
            type="button"
            className="pe-download"
            disabled={busy}
            onClick={() =>
              void downloadBrief()
            }
          >
            {downloading ? (
              <>
                <Loader2
                  size={19}
                  className="pe-spinner"
                />

                Generating PDF...
              </>
            ) : (
              <>
                <Download size={19} />

                Download Project Brief (PDF)
              </>
            )}
          </button>
        )}

        {/* Security Note */}

        <div className="pe-footer">
          <ShieldCheck size={18} />

          <span>
            No account or payment required
            to submit an enquiry.
          </span>
        </div>
      </form>

      {/* =====================================================
          COMPONENT STYLING
      ===================================================== */}

      <style jsx>{`
        .pe-card {
          --pe-bg: #1b1d1c;
          --pe-surface: #141615;
          --pe-input: #151716;
          --pe-text: #f1f4f2;
          --pe-muted: #b7aa99;
          --pe-line: #343a36;
          --pe-accent: #ff7959;
          --pe-soft: rgba(255, 121, 89, 0.08);
          --pe-button-text: #21140e;

          width: 100%;
          min-width: 0;
          padding: clamp(22px, 4vw, 42px);
          background: var(--pe-bg);
          color: var(--pe-text);
          border: 1px solid var(--pe-line);
          border-radius: 28px;
          box-shadow: 0 20px 65px
            rgba(0, 0, 0, 0.08);
          box-sizing: border-box;
        }

        :global(html[data-theme="light"])
          .pe-card,
        :global(html.light) .pe-card {
          --pe-bg: #ffffff;
          --pe-surface: #faf6ee;
          --pe-input: #fffdf8;
          --pe-text: #302019;
          --pe-muted: #817568;
          --pe-line: #d9cbb9;
          --pe-accent: #b93820;
          --pe-soft: #ede3d2;
          --pe-button-text: #ffffff;
        }

        .pe-progress {
          margin-bottom: 26px;
        }

        .pe-progress-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          color: var(--pe-accent);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.1px;
        }

        .pe-progress-track {
          width: 100%;
          height: 5px;
          border-radius: 20px;
          background: var(--pe-line);
          overflow: hidden;
        }

        .pe-progress-fill {
          height: 100%;
          background: linear-gradient(
            90deg,
            #ee4929,
            var(--pe-accent)
          );
          border-radius: 20px;
          transition: width 0.55s
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pe-steps {
          display: grid;
          grid-template-columns: repeat(
            3,
            minmax(0, 1fr)
          );
          gap: 10px;
          padding-bottom: 25px;
          margin-bottom: 28px;
          border-bottom: 1px solid
            var(--pe-line);
        }

        .pe-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: none;
          background: transparent;
          color: var(--pe-muted);
          font: inherit;
          font-size: 12px;
          text-align: center;
          cursor: pointer;
        }

        .pe-step:disabled {
          cursor: default;
        }

        .pe-step-number {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid var(--pe-line);
          border-radius: 50%;
          font-weight: 700;
          background: var(--pe-surface);
          transition: all 0.25s ease;
        }

        .pe-step.active {
          color: var(--pe-accent);
          font-weight: 650;
        }

        .pe-step.active
          .pe-step-number,
        .pe-step.completed
          .pe-step-number {
          background: var(--pe-soft);
          color: var(--pe-accent);
          border-color: var(--pe-accent);
        }

        .pe-content {
          animation: pe-enter 0.4s
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pe-heading {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 28px;
        }

        .pe-icon {
          flex-shrink: 0;
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          background: var(--pe-soft);
          color: var(--pe-accent);
          border: 1px solid
            var(--pe-line);
          border-radius: 13px;
        }

        .pe-heading h2 {
          margin: 0 0 5px;
          color: var(--pe-text);
          font-size: clamp(
            20px,
            3vw,
            26px
          );
          font-weight: 750;
          scroll-margin-top: 120px;
        }

        .pe-heading h2:focus {
          outline: none;
        }

        .pe-heading p {
          margin: 0;
          color: var(--pe-muted);
          font-size: 13px;
          line-height: 1.6;
        }

        .pe-field {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 22px;
        }

        .pe-field > span {
          color: var(--pe-text);
          font-size: 14px;
          font-weight: 600;
        }

        .pe-field input,
        .pe-field select,
        .pe-field textarea {
          width: 100%;
          min-width: 0;
          min-height: 50px;
          padding: 14px 16px;
          color: var(--pe-text);
          background: var(--pe-input);
          border: 1px solid
            var(--pe-line);
          border-radius: 11px;
          font: inherit;
          font-size: 14px;
          outline: none;
          box-sizing: border-box;
          transition: border-color
              0.2s ease,
            box-shadow 0.2s ease;
        }

        .pe-field input:focus,
        .pe-field select:focus,
        .pe-field textarea:focus {
          border-color: var(--pe-accent);
          box-shadow: 0 0 0 3px
            var(--pe-soft);
        }

        .pe-field textarea {
          min-height: 150px;
          resize: vertical;
          line-height: 1.65;
        }

        .pe-field input::placeholder,
        .pe-field textarea::placeholder {
          color: var(--pe-muted);
          opacity: 0.8;
        }

        .pe-counter {
          align-self: flex-end;
          font-size: 11px;
          color: var(--pe-muted);
        }

        .pe-info {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          border: 1px solid
            var(--pe-line);
          background: var(--pe-soft);
          padding: 16px;
          border-radius: 12px;
          color: var(--pe-accent);
        }

        .pe-info p {
          margin: 0;
          font-size: 13px;
          color: var(--pe-muted);
          line-height: 1.6;
        }

        .pe-review {
          padding: 20px;
          margin-bottom: 20px;
          border: 1px solid
            var(--pe-line);
          background: var(--pe-surface);
          border-radius: 16px;
        }

        .pe-review-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 15px;
          margin-bottom: 18px;
          border-bottom: 1px solid
            var(--pe-line);
        }

        .pe-review-header span {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 650;
        }

        .pe-review-header
          :global(svg) {
          color: var(--pe-accent);
        }

        .pe-review-header button {
          border: none;
          background: transparent;
          color: var(--pe-accent);
          cursor: pointer;
          font: inherit;
          font-size: 13px;
        }

        .pe-review-item {
          margin-bottom: 17px;
        }

        .pe-review-item:last-child {
          margin-bottom: 0;
        }

        .pe-review-item small {
          display: block;
          margin-bottom: 8px;
          color: var(--pe-muted);
          font-size: 12px;
        }

        .pe-review-item p {
          margin: 0;
          color: var(--pe-text);
          font-size: 14px;
          line-height: 1.7;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .pe-disclaimer {
          color: var(--pe-muted);
          font-size: 12px;
          line-height: 1.7;
          margin: 21px 0;
        }

        .pe-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          margin-top: 26px;
        }

        .pe-primary,
        .pe-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 15px 23px;
          min-height: 51px;
          border-radius: 12px;
          font: inherit;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
          transition: transform 0.2s ease,
            box-shadow 0.2s ease,
            opacity 0.2s ease;
        }

        .pe-primary {
          background: var(--pe-accent);
          color: var(--pe-button-text);
          border: 1px solid transparent;
        }

        .pe-secondary {
          background: var(--pe-surface);
          color: var(--pe-text);
          border: 1px solid
            var(--pe-line);
        }

        .pe-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px
            var(--pe-soft);
        }

        .pe-secondary:hover:not(:disabled) {
          border-color: var(--pe-accent);
        }

        button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .pe-download {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 17px;
          padding: 16px;
          border: 1px solid
            var(--pe-line);
          border-radius: 12px;
          color: var(--pe-accent);
          background: var(--pe-soft);
          font: inherit;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
          transition: border-color
              0.2s ease,
            transform 0.2s ease;
        }

        .pe-download:hover:not(:disabled) {
          border-color: var(--pe-accent);
          transform: translateY(-2px);
        }

        .pe-status {
          padding: 16px;
          margin-top: 20px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          border-radius: 11px;
          font-size: 13px;
          line-height: 1.7;
          animation: pe-enter 0.3s ease;
        }

        .pe-status :global(svg) {
          flex-shrink: 0;
        }

        .pe-status.error {
          color: #f19b9b;
          background: rgba(
            239,
            68,
            68,
            0.08
          );
          border: 1px solid
            rgba(239, 68, 68, 0.22);
        }

        .pe-status.success,
        .pe-status.info {
          color: var(--pe-accent);
          background: var(--pe-soft);
          border: 1px solid
            var(--pe-line);
        }

        :global(html[data-theme="light"])
          .pe-status.error,
        :global(html.light)
          .pe-status.error {
          color: #a62626;
        }

        .pe-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          color: var(--pe-muted);
          font-size: 11px;
          line-height: 1.6;
          padding-top: 23px;
          margin-top: 25px;
          border-top: 1px solid
            var(--pe-line);
          text-align: center;
        }

        .pe-footer :global(svg) {
          flex-shrink: 0;
          color: var(--pe-accent);
        }

        .pe-honeypot {
          position: absolute;
          left: -10000px;
          top: auto;
          width: 1px;
          height: 1px;
          overflow: hidden;
          pointer-events: none;
        }

        :global(.pe-spinner) {
          animation: pe-spin 1s
            linear infinite;
        }

        @keyframes pe-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pe-enter {
          from {
            opacity: 0;
            transform: translateY(9px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 600px) {
          .pe-card {
            padding: 21px;
            border-radius: 20px;
          }

          .pe-heading {
            gap: 10px;
          }

          .pe-step {
            font-size: 10px;
            gap: 7px;
          }

          .pe-review {
            padding: 15px;
          }

          .pe-primary,
          .pe-secondary {
            padding: 13px 15px;
            font-size: 12px;
          }

          .pe-download {
            font-size: 12px;
          }

          .pe-actions {
            gap: 8px;
          }
        }

        @media (
          prefers-reduced-motion: reduce
        ) {
          .pe-content,
          .pe-status,
          :global(.pe-spinner) {
            animation: none;
          }

          .pe-progress-fill,
          .pe-primary,
          .pe-secondary,
          .pe-download {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}