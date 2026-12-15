"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import "../../app/hs404-expertise.css";

const capabilities = [
  {
    "title": "Web & Application Development",
    "description": "Responsive websites, e-commerce and mobile experiences built around your requirements.",
    "services": [
      "Website Development",
      "E-Commerce Development",
      "Mobile App Development"
    ]
  },
  {
    "title": "AI, Data & Automation",
    "description": "Intelligent assistants, data dashboards and workflow automation.",
    "services": [
      "AI & Machine Learning",
      "Business Automation",
      "Chatbot Development",
      "Data Analytics & Dashboards"
    ]
  },
  {
    "title": "Software Engineering",
    "description": "Custom software, APIs, databases, MVPs and games.",
    "services": [
      "Custom Software Development",
      "API Development & Integration",
      "Database Solutions",
      "MVP Development",
      "Game Development"
    ]
  },
  {
    "title": "Design & Branding",
    "description": "Thoughtful interfaces, visual identities and website redesigns.",
    "services": [
      "UI/UX Design",
      "Branding & Graphic Design",
      "Website Redesign"
    ]
  },
  {
    "title": "Cloud, Quality & Support",
    "description": "Deployment, testing and ongoing technical maintenance.",
    "services": [
      "Cloud & Deployment",
      "Software Testing & QA",
      "Maintenance & Technical Support"
    ]
  },
  {
    "title": "Education & Consulting",
    "description": "Student project guidance and practical technology consulting.",
    "services": [
      "Student Project Guidance",
      "Technology Consulting"
    ]
  }
];

const illustrations = [
    <svg viewBox="0 0 320 180"><rect className="panel" height="132" rx="10" width="244" x="38" y="24"></rect><path d="M38 44H282"></path><g fill="currentColor" stroke="none"><circle cx="50" cy="34" r="2"></circle><circle cx="58" cy="34" r="2"></circle><circle cx="66" cy="34" r="2"></circle></g><rect className="panel" height="88" rx="5" width="105" x="50" y="55"></rect><path d="M62 72H132M62 82H116M62 92H125"></path><rect className="solid" height="13" rx="4" width="48" x="62" y="108"></rect><g className="float"><rect className="panel" height="88" rx="5" width="102" x="166" y="55"></rect><path className="bright" d="m182 120 22-25 15 13 29-33"></path><path d="M182 120H250M182 70V120" opacity=".4"></path></g><path d="M20 165H300" opacity=".35"></path></svg>,
    <svg viewBox="0 0 320 180"><g className="pulse"><circle className="panel" cx="160" cy="90" r="48"></circle><circle cx="160" cy="90" opacity=".6" r="64" strokeDasharray="4 7"></circle></g><g className="orbit"><circle className="solid" cx="160" cy="26" r="5"></circle><circle className="solid" cx="224" cy="90" r="4"></circle><circle className="solid" cx="160" cy="154" r="3"></circle></g><path className="flow" d="M112 90H66L42 65M208 90H254L278 115M160 42V16M160 138V164"></path><rect className="panel" height="35" rx="6" width="40" x="22" y="47"></rect><rect className="panel" height="35" rx="6" width="40" x="258" y="99"></rect><rect className="panel" height="50" rx="10" width="50" x="135" y="65"></rect><path d="M145 80h30m-30 10h30m-30 10h30M150 76v28m10-28v28m10-28v28" opacity=".65"></path></svg>,
    <svg viewBox="0 0 320 180"><g className="float"><rect className="panel" height="64" rx="8" width="198" x="61" y="24"></rect><path className="bright" d="M61 42H259M92 55l-13 10 13 10m19-20 13 10-13 10m-9-25-5 30"></path><path d="M142 58H236M142 70H210"></path></g><path className="flow" d="M160 88v25H65v15m95-15v15m0-15h95v15"></path><rect className="panel" height="34" rx="6" width="60" x="35" y="128"></rect><rect className="panel" height="34" rx="6" width="60" x="130" y="128"></rect><rect className="panel" height="34" rx="6" width="60" x="225" y="128"></rect><path d="M46 145h38m57 0h38m57 0h38"></path></svg>,
    <svg viewBox="0 0 320 180"><rect className="panel" height="140" rx="9" width="236" x="42" y="20"></rect><path d="M42 40H278M96 40v120"></path><rect className="solid" height="10" rx="2" width="29" x="54" y="53"></rect><path d="M54 76H82M54 87H78M54 98H82"></path><rect height="91" rx="5" strokeDasharray="4 4" width="150" x="112" y="53"></rect><g className="float"><rect className="panel" height="60" rx="5" width="68" x="128" y="67"></rect><circle className="solid" cx="149" cy="88" r="12"></circle><path d="m139 116 19-17 12 12 15-20"></path><rect className="solid" height="12" rx="3" width="40" x="208" y="68"></rect><rect height="12" opacity=".8" rx="3" width="40" x="208" y="88"></rect><rect height="12" opacity=".4" rx="3" width="40" x="208" y="108"></rect></g></svg>,
    <svg viewBox="0 0 320 180"><path className="panel float" d="M106 72a28 28 0 0 1 30-28 36 36 0 0 1 67 8 24 24 0 0 1 4 48h-98a14 14 0 0 1-3-28Z"></path><path className="flow" d="M160 101V122H76V139M160 122V139M160 122H244V139"></path><g className="panel"><rect height="24" rx="5" width="56" x="48" y="139"></rect><rect height="24" rx="5" width="56" x="132" y="139"></rect><rect height="24" rx="5" width="56" x="216" y="139"></rect></g><g className="pulse" fill="currentColor" stroke="none"><circle cx="60" cy="151" r="3"></circle><circle cx="144" cy="151" r="3"></circle><circle cx="228" cy="151" r="3"></circle></g><path d="M72 151h22m62 0h22m62 0h22"></path></svg>,
    <svg viewBox="0 0 320 180"><circle cx="160" cy="90" opacity=".4" r="65" strokeDasharray="3 7"></circle><g className="orbit"><circle className="solid" cx="160" cy="25" r="4"></circle><circle className="solid" cx="225" cy="90" r="3"></circle><circle className="solid" cx="95" cy="90" r="4"></circle></g><g className="float"><path className="panel" d="M160 60 96 84l64 24 64-24-64-24Z"></path><path className="bright" d="M119 93v23q41 24 82 0V93M224 84v32"></path><circle className="solid" cx="224" cy="119" r="4"></circle></g></svg>,
];

function spotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--ex-x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--ex-y", `${event.clientY - rect.top}px`);
}

export default function Expertise() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = Array.from(section.current?.querySelectorAll<HTMLElement>(".ex-card") ?? []);
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.dataset.visible = "true");
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        card.dataset.visible = String(entry.isIntersecting);
        if (entry.isIntersecting) card.dataset.entered = "true";
      }
    }, { threshold: 0.12 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={section} className="hs-expertise" aria-labelledby="expertise-title">
      <div className="h-wrap">
        <span className="ex-kicker">OUR CORE CAPABILITIES</span>
        <div className="ex-heading">
          <h2 id="expertise-title">Engineering digital<span>excellence.</span></h2>
          <p>From thoughtful design to intelligent systems, we bring ideas to life through modern technology and practical engineering.</p>
        </div>
        <div className="ex-grid">
          {capabilities.map((item, index) => (
            <article className="ex-card" key={item.title} onPointerMove={spotlight}
              style={{ "--ex-delay": `${index * -0.68}s`, "--ex-entry": `${(index % 3) * 85}ms` } as CSSProperties}>
              <div className="ex-visual" aria-hidden="true">{illustrations[index]}</div>
              <div className="ex-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="ex-tags" aria-label="Services offered">
                  {item.services.map((service) => <li key={service}>{service}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="ex-footer">
          <p>Ideas Without Expensive Exceptions.</p>
          <Link href="/services" className="ex-cta">Explore all services <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
