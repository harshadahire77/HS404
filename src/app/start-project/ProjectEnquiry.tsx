"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Download, Send } from "lucide-react";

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
  "Technology Consulting"
];
const aliases: Record<string, string> = {
  "App Development": "Mobile App Development",
  "AI & Automation": "AI & Machine Learning",
  "Custom Software": "Custom Software Development",
  "Data Analytics": "Data Analytics & Dashboards",
  "Project Guidance": "Student Project Guidance",
};

export default function ProjectEnquiry() {
  const formRef = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("service") || "";
    const selected = Object.prototype.hasOwnProperty.call(aliases, requested) ? aliases[requested] : requested;
    if (services.includes(selected) || selected === "Other / Not sure yet") setService(selected);
    setBudget((params.get("budget") || "").slice(0, 100));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    sending.current = true;
    setBusy(true);
    setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json().catch(() => null);
      setStatus(response.ok ? payload?.message || "Enquiry submitted successfully." : payload?.message || "Unable to send. Download your brief instead.");
    } catch {
      setStatus("Connection failed. Download your brief instead.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  function downloadBrief() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const text = ["HS404 project enquiry", ...["name", "email", "service", "budget", "details"].map(key => `${key}: ${data.get(key) || ""}`)].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "HS404-project-brief.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Brief downloaded. No enquiry has been sent.");
  }

  return (
    <div className="h-card stp-card">
      <form ref={formRef} className="h-form" onSubmit={submit}>
        <div className="h-form-row">
          <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name" /></label>
          <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></label>
        </div>
        <label>Service
          <select name="service" value={service} onChange={e => setService(e.target.value)} required>
            <option value="">Select a service</option>
            {services.map(name => <option key={name} value={name}>{name}</option>)}
            <option value="Other / Not sure yet">Other / Not sure yet</option>
          </select>
        </label>
        <label>Estimated budget (optional)<input name="budget" maxLength={100} value={budget} onChange={e => setBudget(e.target.value)} placeholder="e.g. ₹5,000 – ₹10,000" /></label>
        <label>Project details<textarea name="details" required maxLength={5000} rows={6} placeholder="What would you like to build?" /></label>
        <div className="h-honeypot" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" maxLength={100} /></label></div>
        <div className="h-actions">
          <button type="submit" disabled={busy} className="h-btn">{busy ? "Sending…" : "Send enquiry"}<Send size={16} /></button>
          <button type="button" disabled={busy} className="h-btn h-secondary" onClick={downloadBrief}><Download size={16} />Download brief</button>
        </div>
        <p className="h-form-status" role="status" aria-live="polite">{status}</p>
      </form>
    </div>
  );
}
