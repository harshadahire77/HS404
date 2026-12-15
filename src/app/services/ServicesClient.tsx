"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ChevronDown, Search, X, Download, Send } from "lucide-react";
import Navbar from "@/components/hs404/Navbar";

// Suggested technologies, to be confirmed during discovery.
const categories = [
  {
    "id": "web-apps",
    "title": "Web & Application Development",
    "services": [
      {
        "kind": "globe",
        "id": "website-development",
        "name": "Website Development",
        "desc": "Responsive websites that communicate your business clearly.",
        "items": [
          "Business websites and landing pages",
          "Responsive portfolios",
          "CMS and integrations"
        ],
        "motion": "Interface reveal and scanning",
        "tech": [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS"
        ],
        "base": 4000,
        "faq": [
          "Can I update the content later?",
          "We can plan a CMS or editable content where required; hosting and maintenance are agreed separately."
        ],
        "scope": "Share your page list, content readiness, design references and required integrations."
      },
      {
        "kind": "shop",
        "id": "e-commerce-development",
        "name": "E-Commerce Development",
        "desc": "Online shopping experiences designed around your products.",
        "items": [
          "Product catalog and cart",
          "Checkout and payment integration",
          "Order management"
        ],
        "motion": "Shopping cart and checkout",
        "tech": [
          "React",
          "Next.js",
          "PostgreSQL",
          "Payment APIs"
        ],
        "base": null,
        "faq": [
          "Can you integrate online payments?",
          "Payment providers depend on your country, eligibility and account approval. Fees and live credentials are separate."
        ],
        "scope": "Share product count, shipping, taxes, checkout and order management requirements."
      },
      {
        "kind": "smartphone",
        "id": "app-development",
        "name": "Mobile App Development",
        "desc": "Purpose-built mobile and web applications.",
        "items": [
          "Mobile interfaces",
          "Authentication and API integration",
          "App prototypes"
        ],
        "motion": "Floating mobile notification",
        "tech": [
          "React Native",
          "TypeScript",
          "REST APIs",
          "Supabase"
        ],
        "base": 10000,
        "faq": [
          "Can the app support Android and iOS?",
          "Platform support is scoped before development; store submission and developer accounts are agreed separately."
        ],
        "scope": "Specify target devices, screens, sign-in and offline requirements."
      }
    ]
  },
  {
    "id": "ai-data",
    "title": "AI, Data & Automation",
    "services": [
      {
        "kind": "brain",
        "id": "ai-automation",
        "name": "AI & Machine Learning",
        "desc": "Intelligent features and data-driven prototypes.",
        "items": [
          "AI API integrations",
          "Machine learning prototypes",
          "Intelligent assistants"
        ],
        "motion": "Neural network pulses",
        "tech": [
          "Python",
          "AI APIs",
          "scikit-learn"
        ],
        "base": 6000,
        "faq": [
          "Do I need my own training data?",
          "Not always. We can evaluate an existing model or API first; custom training depends on data quality and permissions."
        ],
        "scope": "Describe the task, available data, accuracy expectations and privacy requirements."
      },
      {
        "kind": "workflow",
        "id": "business-automation",
        "name": "Business Automation",
        "desc": "Reduce repetitive work with practical workflows.",
        "items": [
          "Workflow automation",
          "Data transfer and notifications",
          "Scheduled tasks"
        ],
        "motion": "Workflow data packets",
        "tech": [
          "Python",
          "Node.js",
          "Webhooks",
          "REST APIs"
        ],
        "base": null,
        "faq": [
          "Can you automate my existing tools?",
          "We review available APIs, permissions and error handling before confirming automation feasibility."
        ],
        "scope": "List manual steps, apps involved, triggers, expected outputs and exceptions."
      },
      {
        "kind": "chat",
        "id": "chatbot-development",
        "name": "Chatbot Development",
        "desc": "Conversational interfaces for customer and internal support.",
        "items": [
          "FAQ assistants",
          "AI-powered chat interfaces",
          "Knowledge-base integration"
        ],
        "motion": "Typing and chat replies",
        "tech": [
          "Python",
          "AI APIs",
          "React",
          "REST APIs"
        ],
        "base": null,
        "faq": [
          "Can the chatbot use my documents?",
          "A knowledge-base integration can be scoped using approved documents; responses need evaluation and appropriate safeguards."
        ],
        "scope": "Describe users, source documents, escalation rules and channels."
      },
      {
        "kind": "chart",
        "id": "data-analytics",
        "name": "Data Analytics & Dashboards",
        "desc": "Make your data easier to explore and understand.",
        "items": [
          "Data cleaning",
          "Interactive dashboards",
          "Reports and visualization"
        ],
        "motion": "Growing bars and line graph",
        "tech": [
          "Python",
          "Pandas",
          "SQL",
          "Chart.js"
        ],
        "base": 5000,
        "faq": [
          "Can dashboards use my existing data?",
          "We assess available files or data connections, refresh frequency and data quality before quoting."
        ],
        "scope": "Share data formats, metrics, audience and refresh frequency."
      }
    ]
  },
  {
    "id": "software",
    "title": "Software Engineering",
    "services": [
      {
        "kind": "code",
        "id": "custom-software",
        "name": "Custom Software Development",
        "desc": "Build practical software around your business needs.",
        "items": [
          "Custom business tools",
          "Internal dashboards",
          "System integrations"
        ],
        "motion": "Code typing and build status",
        "tech": [
          "TypeScript",
          "Python",
          "Node.js",
          "PostgreSQL"
        ],
        "base": 8000,
        "faq": [
          "Will I receive the source code?",
          "Source-code handover and ownership terms will be agreed in the written project scope."
        ],
        "scope": "Describe users, roles, workflows, integrations and acceptance criteria."
      },
      {
        "kind": "api",
        "id": "api-integration",
        "name": "API Development & Integration",
        "desc": "Connect applications and services with reliable interfaces.",
        "items": [
          "REST API development",
          "Third-party API integration",
          "Authentication and error handling"
        ],
        "motion": "Request and response flow",
        "tech": [
          "Node.js",
          "Python",
          "REST",
          "OpenAPI"
        ],
        "base": null,
        "faq": [
          "Can you connect a third-party API?",
          "We assess its documentation, permissions, limits and authentication before committing to an integration."
        ],
        "scope": "Share API documentation, required operations and test environment details."
      },
      {
        "kind": "db",
        "id": "database-solutions",
        "name": "Database Solutions",
        "desc": "Organize and manage application data.",
        "items": [
          "Schema design",
          "SQL and PostgreSQL queries",
          "Supabase integration"
        ],
        "motion": "Database read and write",
        "tech": [
          "PostgreSQL",
          "SQL",
          "Supabase"
        ],
        "base": null,
        "faq": [
          "Can you migrate existing data?",
          "Migration is scoped after reviewing data volume, access, backups and validation requirements."
        ],
        "scope": "Share entities, relationships, access rules and migration needs."
      },
      {
        "kind": "mvp",
        "id": "mvp-development",
        "name": "MVP Development",
        "desc": "Turn an idea into a focused first working product.",
        "items": [
          "Feature prioritization",
          "Functional prototypes",
          "MVP implementation"
        ],
        "motion": "Product assembly",
        "tech": [
          "Next.js",
          "React",
          "Supabase",
          "Clerk"
        ],
        "base": null,
        "faq": [
          "How do we choose MVP features?",
          "We prioritize the core user journey, essential features and a practical first release."
        ],
        "scope": "Describe the target audience, problem, must-have features and success criteria."
      },
      {
        "kind": "game",
        "id": "game-development",
        "name": "Game Development",
        "desc": "Create small interactive games and prototypes.",
        "items": [
          "Browser games",
          "2D game mechanics",
          "Playable prototypes"
        ],
        "motion": "Moving game character",
        "tech": [
          "JavaScript",
          "Canvas API",
          "Godot"
        ],
        "base": null,
        "faq": [
          "What types of games can we discuss?",
          "Small browser or 2D games and prototypes are suitable starting points; platforms and assets are agreed separately."
        ],
        "scope": "Share game mechanics, platform, art requirements and gameplay goals."
      }
    ]
  },
  {
    "id": "design",
    "title": "Design & Branding",
    "services": [
      {
        "kind": "design",
        "id": "ui-ux-design",
        "name": "UI/UX Design",
        "desc": "Thoughtful digital experiences for real users.",
        "items": [
          "Wireframes and user flows",
          "Interactive prototypes",
          "Responsive interfaces"
        ],
        "motion": "Design cursor and selection",
        "tech": [
          "Figma",
          "Design systems",
          "Prototyping"
        ],
        "base": 3000,
        "faq": [
          "Is development included in design?",
          "Design deliverables and implementation are scoped separately unless both are included in the quotation."
        ],
        "scope": "Share user journeys, screens, brand guidelines and accessibility requirements."
      },
      {
        "kind": "brand",
        "id": "branding-graphic-design",
        "name": "Branding & Graphic Design",
        "desc": "Create a consistent visual identity for your idea.",
        "items": [
          "Logo concepts",
          "Color and typography systems",
          "Digital graphics"
        ],
        "motion": "Color swatches and logo assembly",
        "tech": [
          "Figma",
          "SVG",
          "Vector graphics"
        ],
        "base": null,
        "faq": [
          "What logo files can I receive?",
          "Export formats, variants, revisions and ownership terms are agreed before the work starts."
        ],
        "scope": "Share brand name, audience, visual preferences and intended uses."
      },
      {
        "kind": "redesign",
        "id": "website-redesign",
        "name": "Website Redesign",
        "desc": "Modernize existing websites around usability and visual quality.",
        "items": [
          "Interface audit",
          "Responsive redesign",
          "Content and layout improvements"
        ],
        "motion": "Before-to-after reveal",
        "tech": [
          "Figma",
          "React",
          "Next.js",
          "CSS"
        ],
        "base": null,
        "faq": [
          "Can existing content be retained?",
          "We review current pages, functionality and migration requirements before planning the redesign."
        ],
        "scope": "Share the existing site, pain points and functionality to preserve."
      }
    ]
  },
  {
    "id": "cloud-support",
    "title": "Cloud, Quality & Support",
    "services": [
      {
        "kind": "cloud",
        "id": "cloud-deployment",
        "name": "Cloud & Deployment",
        "desc": "Help your digital product go live.",
        "items": [
          "Hosting and deployment",
          "Domain and HTTPS setup",
          "Environment configuration"
        ],
        "motion": "Cloud upload",
        "tech": [
          "Vercel",
          "GitHub",
          "DNS",
          "HTTPS"
        ],
        "base": null,
        "faq": [
          "Are hosting charges included?",
          "Provider subscriptions, domains and usage charges are separate unless explicitly included in the quotation."
        ],
        "scope": "Share your stack, hosting preference, domain and environment requirements."
      },
      {
        "kind": "qa",
        "id": "software-testing",
        "name": "Software Testing & QA",
        "desc": "Find issues and improve reliability before delivery.",
        "items": [
          "Functional testing",
          "Responsive and usability checks",
          "Bug reporting and retesting"
        ],
        "motion": "Test checks and bug scan",
        "tech": [
          "Playwright",
          "Browser DevTools",
          "API testing"
        ],
        "base": null,
        "faq": [
          "Does testing guarantee zero bugs?",
          "No. We define test coverage, report reproducible issues and retest agreed fixes."
        ],
        "scope": "Share acceptance criteria, target browsers, devices and known issues."
      },
      {
        "kind": "maintenance",
        "id": "maintenance-support",
        "name": "Maintenance & Technical Support",
        "desc": "Keep your website or application running after launch.",
        "items": [
          "Bug fixes",
          "Dependency updates",
          "Agreed ongoing support"
        ],
        "motion": "System health and rotating gear",
        "tech": [
          "GitHub",
          "Monitoring",
          "Dependency updates"
        ],
        "base": null,
        "faq": [
          "Is ongoing support included?",
          "Support hours, response expectations and covered changes are agreed in a separate maintenance scope."
        ],
        "scope": "Share the current stack, known issues, access method and support expectations."
      }
    ]
  },
  {
    "id": "education",
    "title": "Education & Consulting",
    "services": [
      {
        "kind": "study",
        "id": "project-guidance",
        "name": "Student Project Guidance",
        "desc": "Support students as they learn and build their own projects.",
        "items": [
          "Technical mentoring",
          "Debugging and learning support",
          "Prototype guidance"
        ],
        "motion": "Animated learning checklist",
        "tech": [
          "Python",
          "GitHub",
          "Debugging",
          "Documentation"
        ],
        "base": 2000,
        "faq": [
          "Will you complete my academic work for me?",
          "We provide mentoring, debugging and prototype guidance so you can understand and complete your own work."
        ],
        "scope": "Share your learning objectives, current progress and the concepts you need help with."
      },
      {
        "kind": "consult",
        "id": "technology-consulting",
        "name": "Technology Consulting",
        "desc": "Plan the right technical approach for your requirements.",
        "items": [
          "Requirements discovery",
          "Technology selection",
          "Project roadmap"
        ],
        "motion": "Connected planning roadmap",
        "tech": [
          "Requirements analysis",
          "Architecture",
          "Roadmapping"
        ],
        "base": null,
        "faq": [
          "What do I get from a consultation?",
          "We agree on the questions, technical recommendations and roadmap deliverables before starting."
        ],
        "scope": "Share your goals, constraints, budget and current technical decisions."
      }
    ]
  }
] as const;
type Service = (typeof categories)[number]["services"][number];
type ServiceKind = Service["kind"];
const allServices: Service[] = categories.flatMap(c => [...c.services] as Service[]);
const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const scrollBehavior = (): ScrollBehavior => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
function ServiceVisual({ kind }: { kind: ServiceKind }) {
  return (
    <svg className={`sp-visual sp-visual-${kind}`} viewBox="0 0 240 180" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <g className="sv-ambient" opacity=".24">
        <path d="M12 38V15H35M205 15H228V38M12 142V165H35M205 165H228V142" />
        {[0,1,2].map(i => <circle key={i} className={`sv-pulse sv-delay-${i}`} cx={108+i*12} cy="171" r="1.5" fill="currentColor" stroke="none"/>)}
      </g>
      {kind === "globe" && <>
        <rect className="sv-shell" x="21" y="30" width="198" height="118" rx="10" />
        <path d="M21 51H219" opacity=".45" />
        {[33,42,51].map(x => <circle key={x} cx={x} cy="40" r="2" fill="currentColor" stroke="none" />)}
        <rect className="sv-soft" x="34" y="62" width="172" height="35" rx="5" />
        <path className="sv-draw" pathLength="1" d="M45 73H111M45 83H91" />
        <g className="sv-float"><rect x="156" y="68" width="38" height="22" rx="4" /><path d="M162 85L173 76L181 82L188 73" /></g>
        {[0,1,2].map(i => <g className={`sv-appear sv-delay-${i}`} key={i}><rect className="sv-soft" x={34+i*59} y="107" width="54" height="29" rx="4" /><path d={`M${42+i*59} 116h32m-32 8h23`} opacity=".8" /></g>)}
        <path className="sv-scan" d="M34 99H206" strokeWidth="2.4" />
      </>}
      {kind === "smartphone" && <>
        <rect className="sv-shell" x="81" y="12" width="78" height="156" rx="15" />
        <path d="M109 20H131M109 159H131" strokeWidth="2.4" />
        <rect className="sv-soft" x="90" y="33" width="60" height="38" rx="6" />
        <path className="sv-draw" pathLength="1" d="M99 43H130M99 52H119" />
        {[0,1,2].map(i => <g className={`sv-appear sv-delay-${i}`} key={i}><rect className="sv-soft" x="90" y={80+i*21} width="60" height="16" rx="4" /><circle cx="98" cy={88+i*21} r="2.4" /><path d={`M106 ${88+i*21}h33`} /></g>)}
        <g className="sv-float"><rect className="sv-shell" x="143" y="48" width="77" height="35" rx="8" /><circle cx="155" cy="65" r="5" /><path d="M166 60H208M166 70H194" /></g>
        <g className="sv-pulse"><circle cx="55" cy="111" r="18" className="sv-soft" /><path d="M47 111l5 5 10-11" strokeWidth="2" /></g>
      </>}
      {kind === "brain" && <>
        <g opacity=".35"><path d="M35 44L88 66L150 42L204 87L151 137L88 117L35 44M35 135L88 66L151 137M35 135L88 117L204 87M150 42L88 117" /></g>
        <g className="sv-draw" strokeWidth="2" ><path pathLength="1" d="M35 44L88 66L150 42L204 87L151 137L88 117L35 135" /></g>
        {[[35,44],[35,135],[88,66],[88,117],[150,42],[151,137],[204,87]].map(([x,y],i)=><g className={`sv-pulse sv-delay-${i%3}`} key={i}><circle className="sv-soft" cx={x} cy={y} r="11"/><circle cx={x} cy={y} r="3.5" fill="currentColor" stroke="none"/></g>)}
        <circle className="sv-neural-packet" cx="35" cy="44" r="3" fill="currentColor" stroke="none"/><rect className="sv-shell" x="100" y="70" width="53" height="39" rx="9"/><text x="126.5" y="95" textAnchor="middle" fill="currentColor" stroke="none" fontSize="17" fontWeight="700">AI</text>
      </>}
      {kind === "design" && <>
        <rect className="sv-shell" x="27" y="25" width="186" height="130" rx="9"/><path d="M27 45H213M65 45V155" opacity=".45"/>
        {[0,1,2,3].map(i=><rect key={i} className="sv-soft" x="36" y={54+i*20} width="20" height="12" rx="3"/>)}
        <rect className="sv-soft" x="80" y="57" width="116" height="47" rx="6"/><path d="M91 89l23-19 20 12 20-15 31 22" />
        <path className="sv-draw" pathLength="1" d="M81 115H181M81 124H160M81 133H144" />
        <g className="sv-design-selection"><rect x="76" y="53" width="124" height="55" strokeDasharray="4 4"/>{[[76,53],[200,53],[76,108],[200,108]].map(([x,y],i)=><rect key={i} x={x-2.5} y={y-2.5} width="5" height="5" fill="currentColor" stroke="none"/>)}</g>
        <g className="sv-cursor"><path d="M174 108l5 23 5-10 10-4Z" fill="currentColor" stroke="none"/></g>
      </>}
      {kind === "code" && <>
        <rect className="sv-shell" x="21" y="31" width="198" height="118" rx="10"/><path d="M21 52H219" opacity=".5"/>
        {[34,44,54].map(x=><circle key={x} cx={x} cy="41" r="2" fill="currentColor" stroke="none"/>)}
        <path d="M48 68l-9 8 9 8M63 68l9 8-9 8M59 64l-7 24" strokeWidth="2"/>
        {[0,1,2].map(i=><path key={i} className={`sv-draw sv-delay-${i}`} pathLength="1" d={`M85 ${68+i*12}h${95-i*15}`} />)}
        <path className="sv-draw" pathLength="1" d="M39 107H111M39 119H91" opacity=".8"/>
        <path className="sv-blink" d="M96 114v10" strokeWidth="2.5"/>
        <g className="sv-float"><rect className="sv-shell" x="145" y="107" width="60" height="28" rx="6"/><path d="M155 121l4 4 9-9"/><text x="178" y="124" fill="currentColor" stroke="none" fontSize="9">BUILD</text></g>
      </>}
      {kind === "chart" && <>
        <rect className="sv-shell" x="24" y="24" width="192" height="132" rx="10"/>
        <path d="M40 42V139H202M40 69H202M40 93H202M40 116H202" opacity=".25"/>
        {[30,47,39,67,83].map((h,i)=><rect key={i} className={`sv-bar sv-delay-${i%3}`} x={50+i*29} y={139-h} width="17" height={h} rx="3" fill="currentColor" fillOpacity=".22" />)}
        <path className="sv-draw" pathLength="1" d="M58 102L87 83L116 92L145 57L174 43L197 49" strokeWidth="2.5"/>
        <circle className="sv-pulse" cx="174" cy="43" r="5" fill="currentColor" stroke="none"/>
      </>}
      {kind === "study" && <>
        <rect className="sv-shell" x="55" y="18" width="130" height="144" rx="10"/>
        <rect className="sv-soft" x="94" y="12" width="52" height="16" rx="5"/>
        <path d="M73 43H166" opacity=".5"/>
        {[0,1,2].map(i=><g key={i}><rect className="sv-soft" x="72" y={55+i*27} width="16" height="16" rx="4"/><path className={`sv-draw sv-delay-${i}`} pathLength="1" d={`M76 ${63+i*27}l4 4 6-8`} strokeWidth="2"/><path className={`sv-appear sv-delay-${i}`} d={`M97 ${59+i*27}h66m-66 9h43`} /></g>)}
        <g className="sv-float"><circle className="sv-shell" cx="181" cy="126" r="26"/><path d="M161 123l20-10 20 10-20 10-20-10M169 128v9q12 7 24 0v-9M201 123v12"/></g>
      </>}

      {kind === "shop" && <>
        <rect className="sv-shell" x="22" y="28" width="196" height="126" rx="10"/><path d="M22 49H218" opacity=".5"/>
        {[0,1,2].map(i=><g key={i} className={`sv-appear sv-delay-${i}`}><rect className="sv-soft" x={36+i*57} y="63" width="52" height="44" rx="5"/><path d={`M${46+i*57} 95l12-16 14 16`} /><path d={`M${42+i*57} 116h32`}/></g>)}
        <g className="sv-checkout"><rect className="sv-shell" x="132" y="114" width="78" height="35" rx="8"/><path d="M140 122h7l6 13h16l4-10h-25"/><circle cx="155" cy="140" r="2"/><circle cx="168" cy="140" r="2"/><path className="sv-draw" pathLength="1" d="M182 132l5 5 10-11"/></g>
      </>}
      {kind === "workflow" && <>
        <path d="M46 90H92M148 90H194M120 69V42M120 111v28" opacity=".4"/>
        {[[20,73],[94,18],[94,138],[194,73]].map(([x,y],i)=><g key={i} className={`sv-appear sv-delay-${i%3}`}><rect className="sv-shell" x={x} y={y} width="26" height="34" rx="6"/><path d={`M${x+7} ${y+17}l5 5 8-10`}/></g>)}
        <rect className="sv-shell" x="92" y="69" width="56" height="42" rx="9"/><path d="M108 83h24m-24 7h24m-24 7h15"/>
        <circle className="sv-packet-horizontal" cx="48" cy="90" r="4" fill="currentColor" stroke="none"/><circle className="sv-packet-vertical" cx="120" cy="43" r="4" fill="currentColor" stroke="none"/>
      </>}
      {kind === "chat" && <>
        <rect className="sv-shell" x="35" y="20" width="170" height="140" rx="12"/><path d="M35 42H205M45 147H195" opacity=".45"/>
        <g className="sv-appear"><path className="sv-soft" d="M48 56h94v29H60l-12 9z"/><path d="M58 66h72m-72 9h47"/></g>
        <g className="sv-appear sv-delay-1"><path className="sv-soft" d="M99 96h92v29h-80l-12 9z"/><path d="M110 106h69m-69 9h44"/></g>
        {[0,1,2].map(i=><circle key={i} className={`sv-pulse sv-delay-${i}`} cx={57+i*12} cy="141" r="3" fill="currentColor"/>)}
      </>}
      {kind === "api" && <>
        <rect className="sv-shell" x="12" y="60" width="62" height="60" rx="10"/><path d="M29 80l-9 10 9 10m27-20 9 10-9 10m-8-24-10 28"/>
        <rect className="sv-shell" x="166" y="60" width="62" height="60" rx="10"/><path d="M177 76h40v11h-40zm0 17h40v11h-40z"/><circle cx="211" cy="81" r="1.5"/><circle cx="211" cy="98" r="1.5"/>
        <path d="M74 78h92M74 104h92" opacity=".4" strokeDasharray="4 4"/><path d="M157 73l9 5-9 5m-74 16-9 5 9 5"/>
        <rect className="sv-api-out" x="78" y="73" width="13" height="10" rx="3" fill="currentColor"/><rect className="sv-api-in" x="149" y="99" width="13" height="10" rx="3" fill="currentColor"/>
        <text x="120" y="46" textAnchor="middle" fill="currentColor" stroke="none" fontSize="12">API</text>
      </>}
      {kind === "db" && <>
        <g className="sv-shell"><path d="M64 39v85c0 28 112 28 112 0V39"/><ellipse cx="120" cy="39" rx="56" ry="20"/></g><path d="M64 67c0 28 112 28 112 0M64 96c0 28 112 28 112 0"/>
        {[67,96,124].map((y,i)=><ellipse key={y} className={`sv-pulse sv-delay-${i}`} cx="120" cy={y} rx="56" ry="20" strokeOpacity=".35"/>)}
        <g className="sv-db-packet"><rect className="sv-shell" x="105" y="8" width="30" height="18" rx="4"/><path d="M112 15h16m-16 5h10"/></g>
      </>}
      {kind === "mvp" && <>
        <rect className="sv-shell" x="45" y="27" width="150" height="125" rx="10"/><path d="M45 47H195" opacity=".5"/>
        <g className="sv-assemble-a"><rect className="sv-soft" x="58" y="60" width="124" height="35" rx="5"/><path d="M69 71h85m-85 12h56"/></g>
        <g className="sv-assemble-b"><rect className="sv-soft" x="58" y="106" width="57" height="30" rx="5"/><path d="M67 117h38m-38 9h25"/></g>
        <g className="sv-assemble-c"><rect className="sv-soft" x="125" y="106" width="57" height="30" rx="5"/><path d="M134 117h38m-38 9h25"/></g>
        <g className="sv-pulse"><circle className="sv-shell" cx="192" cy="136" r="18"/><path d="M183 136l6 6 11-13"/></g>
      </>}
      {kind === "game" && <>
        <rect className="sv-shell" x="21" y="25" width="198" height="130" rx="10"/><path d="M21 45H219M34 133H206" opacity=".5"/>
        <path d="M55 113h44m35-25h44" strokeWidth="4"/><rect className="sv-soft" x="171" y="113" width="20" height="20" rx="2"/>
        <g className="sv-game-jump"><rect x="48" y="109" width="18" height="18" rx="3" fill="currentColor"/><path d="M52 116h3m5 0h2" stroke="var(--h-bg)" strokeWidth="2"/></g>
        {[96,120,144].map((x,i)=><circle key={x} className={`sv-pulse sv-delay-${i}`} cx={x} cy="70" r="6" fill="currentColor" fillOpacity=".25"/>)}
      </>}
      {kind === "brand" && <>
        <rect className="sv-shell" x="29" y="25" width="182" height="130" rx="10"/><path d="M29 46H211" opacity=".5"/>
        <g className="sv-assemble-a"><path d="M75 62L99 106H51Z" fill="currentColor" fillOpacity=".17"/></g><g className="sv-assemble-c"><circle cx="91" cy="86" r="22" fill="currentColor" fillOpacity=".18"/></g>
        <path className="sv-draw" pathLength="1" d="M127 67h62m-62 12h43m-43 16h57"/>
        {[.15,.35,.65,1].map((a,i)=><rect key={i} className={`sv-appear sv-delay-${i%3}`} x={49+i*38} y="119" width="30" height="20" rx="4" fill="currentColor" fillOpacity={a}/>)}
      </>}
      {kind === "redesign" && <>
        <rect className="sv-shell" x="22" y="31" width="87" height="116" rx="8"/><path d="M22 50H109M35 64H96M35 76H96M35 88H82M35 100H96M35 112H76" opacity=".55"/>
        <path className="sv-draw" pathLength="1" d="M113 89h18m-6-6 6 6-6 6"/>
        <rect className="sv-shell" x="135" y="31" width="87" height="116" rx="8"/><path d="M135 50H222"/>
        <g className="sv-redesign-reveal"><rect className="sv-soft" x="145" y="61" width="67" height="36" rx="4"/><path d="M154 72h45m-45 10h32"/><rect className="sv-soft" x="145" y="107" width="30" height="26" rx="4"/><rect className="sv-soft" x="182" y="107" width="30" height="26" rx="4"/></g>
      </>}
      {kind === "cloud" && <>
        <path className="sv-shell" d="M65 91a23 23 0 0 1-3-46 34 34 0 0 1 65-4 25 25 0 0 1 40 16 18 18 0 0 1-2 34z"/>
        <path d="M120 129V76m-12 12 12-12 12 12" strokeWidth="2.5" className="sv-draw" pathLength="1"/>
        <rect className="sv-shell" x="77" y="137" width="86" height="25" rx="6"/><path d="M88 149h46"/><circle className="sv-pulse" cx="151" cy="149" r="3" fill="currentColor"/>
        <circle className="sv-upload" cx="120" cy="124" r="5" fill="currentColor" stroke="none"/>
      </>}
      {kind === "qa" && <>
        <rect className="sv-shell" x="28" y="27" width="184" height="126" rx="10"/><path d="M28 49H212" opacity=".4"/>
        {[0,1,2].map(i=><g key={i}><rect className="sv-soft" x="43" y={63+i*26} width="15" height="15" rx="3"/><path className={`sv-draw sv-delay-${i}`} pathLength="1" d={`M46 ${70+i*26}l4 4 7-9`}/><path d={`M68 ${70+i*26}h53`}/></g>)}
        <g className="sv-inspect"><circle className="sv-shell" cx="167" cy="93" r="26"/><path d="M186 113l20 20" strokeWidth="4"/><ellipse cx="167" cy="93" rx="10" ry="14"/><path d="M157 84l-8-7m8 16h-9m9 9-8 7m28-25 8-7m-8 16h9m-9 9 8 7m-18-28v28"/></g>
      </>}
      {kind === "maintenance" && <>
        <rect className="sv-shell" x="20" y="32" width="200" height="116" rx="10"/><path d="M20 52H220" opacity=".5"/><path d="M32 96h21l8-19 12 39 12-30 8 10h40" className="sv-draw" pathLength="1" strokeWidth="2"/>
        <g className="sv-gear"><circle cx="173" cy="94" r="25" className="sv-soft"/><circle cx="173" cy="94" r="10"/>{Array.from({length:8},(_,i)=><rect key={i} x="169" y="62" width="8" height="12" rx="2" transform={`rotate(${i*45} 173 94)`} fill="currentColor" fillOpacity=".3"/>)}</g>
        <g className="sv-pulse"><circle cx="39" cy="133" r="4" fill="currentColor"/><path d="M51 133h51"/></g>
      </>}
      {kind === "consult" && <>
        <path d="M41 122L94 84L145 106L198 49" strokeDasharray="4 4" opacity=".4"/><path className="sv-draw" pathLength="1" d="M41 122L94 84L145 106L198 49" strokeWidth="2"/>
        {[[41,122],[94,84],[145,106],[198,49]].map(([x,y],i)=><g key={i} className={`sv-pulse sv-delay-${i%3}`}><circle className="sv-shell" cx={x} cy={y} r="16"/><path d={`M${x-6} ${y}l4 4 8-9`}/></g>)}
        <g className="sv-float"><rect className="sv-shell" x="32" y="28" width="92" height="33" rx="6"/><path d="M43 39h70m-70 10h48"/></g>
      </>}
    </svg>
  );
}


const process = [
  { title: "Discover", text: "Discuss your idea, audience, requirements and budget." },
  { title: "Define", text: "Agree on scope, deliverables, timeline and quotation." },
  { title: "Build", text: "Design and develop with regular feedback." },
  { title: "Deliver", text: "Test, hand over and discuss ongoing support." },
];

export default function ServicesClient() {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [selected, setSelected] = useState<Service | null>(null);
  const [estimateId, setEstimateId] = useState<string>(allServices[0].id);
  const [level, setLevel] = useState(1);
  const [screens, setScreens] = useState(3);
  const [extra, setExtra] = useState(0);
  const [enquiryId, setEnquiryId] = useState<string>(allServices[0].id);
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const directoryRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter(category => categoryId === "all" || category.id === categoryId).map(category => ({
      ...category,
      services: (category.services as readonly Service[]).filter(service =>
        !q || [category.title, service.name, service.desc, ...service.items, ...service.tech].join(" ").toLowerCase().includes(q)
      ),
    })).filter(category => category.services.length > 0);
  }, [query, categoryId]);
  const visibleServices = filtered.flatMap(category => category.services);
  const estimateService = allServices.find(s => s.id === estimateId) ?? allServices[0];
  const enquiryService = allServices.find(s => s.id === enquiryId) ?? allServices[0];
  // Reuse the seven original demo rates only. New services require a scoped quote.
  const cost = estimateService.base === null ? null : Math.round((estimateService.base * level + Math.max(0, screens - 3) * 500 + extra) / 100) * 100;
  const estimate = cost === null ? "Quotation required" : `${money(cost)} – ${money(Math.round(cost * 1.4 / 100) * 100)}`;

  // Native dialog keeps keyboard focus inside and supports Escape.
  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selected]);

  // Animate only illustrations in view; no global layout transforms.
  useEffect(() => {
    const root = directoryRef.current;
    if (!root) return;
    const panels = Array.from(root.querySelectorAll<HTMLElement>(".sp-art"));
    if (!("IntersectionObserver" in window)) { panels.forEach(p => p.dataset.visible = "true"); return; }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting); });
    }, { threshold: 0.05 });
    panels.forEach(panel => observer.observe(panel));
    return () => observer.disconnect();
  }, [filtered]);

  function closeDetails() {
    dialogRef.current?.close();
    setSelected(null);
  }

  function jump(id: string) {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }
  function selectEnquiry(id: string, value = "") {
    closeDetails();
    setEnquiryId(id); setBudget(value); setStatus("");
    jump("service-enquiry");
  }
  function selectEstimate(id: string) { closeDetails(); setEstimateId(id); jump("service-estimate"); }
  function getData() { return Object.fromEntries(new FormData(formRef.current!)); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true; setBusy(true); setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(getData()) });
      const payload = await response.json().catch(() => null);
      setStatus(response.ok ? payload?.message || "Enquiry submitted successfully." : payload?.message || "Unable to send. Download your brief instead.");
    } catch { setStatus("Connection failed. Download your brief instead."); }
    finally { sending.current = false; setBusy(false); }
  }
  function downloadBrief() {
    if (!formRef.current?.reportValidity()) return;
    const data = getData();
    const text = ["HS404 project enquiry", ...["name", "email", "service", "budget", "details"].map(key => `${key}: ${data[key] || ""}`)].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "HS404-project-brief.txt"; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Brief downloaded. No enquiry has been sent.");
  }

  return (
    <div className="hs404-site hs-services-page">
      <a className="h-skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="sp-main sp-grid-main">
        <section id="offerings" className="h-wrap sp-catalog" aria-labelledby="services-title">
          <nav className="sp-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><ChevronRight size={14}/><span aria-current="page">Services</span>
          </nav>
          <header className="sp-catalog-header">
            <div><span className="sp-eyebrow">OUR EXPERTISE</span><h1 id="services-title">Our services.</h1><p>Design, development and technology built around your ideas.</p></div>
            <a className="sp-budget" href="#service-estimate">Estimate your budget <ArrowRight size={17}/></a>
          </header>
          <div className="sp-catalog-tools">
            <label className="sp-search"><Search size={18} aria-hidden="true"/><input type="search" aria-label="Search services" placeholder="Search services or technologies…" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16}/></button>}</label>
            <label className="sp-category-filter"><span>Category</span><select value={categoryId} onChange={e => setCategoryId(e.target.value)}><option value="all">All categories</option>{categories.map(category => <option key={category.id} value={category.id}>{category.title}</option>)}</select></label>
          </div>
          <p className="sp-search-count" role="status">{visibleServices.length} {visibleServices.length === 1 ? "service" : "services"}</p>
          <div className="sp-card-grid" ref={directoryRef}>
            {visibleServices.map(service => (
              <article id={service.id} className="sp-service sp-grid-card" key={service.id}>
                <div className="sp-art" aria-hidden="true"><ServiceVisual kind={service.kind}/></div>
                <div className="sp-service-content">
                  <h2 className="sp-service-title">{service.name}</h2>
                  <p>{service.desc}</p>
                  <div className="sp-grid-actions">
                    <button type="button" className="sp-button sp-quote" onClick={() => selectEnquiry(service.id)}>Request Quote</button>
                    <button type="button" className="sp-button sp-view" aria-haspopup="dialog" onClick={() => setSelected(service)}>View Details</button>
                  </div>
                </div>
              </article>
            ))}
            {!visibleServices.length && <div className="sp-empty"><h2>No matching services</h2><p>Try a different keyword or category.</p><button type="button" className="sp-button sp-primary" onClick={() => {setQuery("");setCategoryId("all");}}>Show all services</button></div>}
          </div>
          <div className="sp-custom sp-catalog-custom"><div><span className="sp-eyebrow">CUSTOM REQUIREMENTS</span><h2>Have a different idea?</h2><p>We can help define the scope and the right combination of services.</p></div><a className="sp-button sp-primary" href="#service-enquiry">Let&apos;s talk <ArrowUpRight size={17}/></a></div>
        </section>
        <dialog ref={dialogRef} className="sp-detail-dialog" aria-labelledby="sp-dialog-title" onClose={() => { if (!dialogRef.current?.open) setSelected(null); }} onClick={event => {if (event.target === event.currentTarget) {const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDetails();}}}>
          {selected && <div className="sp-dialog-content">
            <div className="sp-dialog-header"><span className="sp-eyebrow">SERVICE DETAILS</span><button className="sp-dialog-close" type="button" autoFocus onClick={closeDetails} aria-label="Close service details"><X size={22}/></button></div>
            <h2 id="sp-dialog-title">{selected.name}</h2><p>{selected.desc}</p>
            <h3>What we can build</h3><ul>{selected.items.map(item => <li key={item}><Check size={17} aria-hidden="true"/>{item}</li>)}</ul>
            <h3>Suggested technologies</h3><div className="sp-tech-tags">{selected.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
            <details className="sp-expand" open><summary>Project scope <ChevronDown size={17}/></summary><p>{selected.scope}</p></details>
            <details className="sp-expand"><summary>{selected.faq[0]} <ChevronDown size={17}/></summary><p>{selected.faq[1]}</p></details>
            <p className="sp-note">Technology, pricing and delivery timeline are confirmed after discovery.</p>
            <div className="sp-card-actions"><button className="sp-button sp-primary" type="button" onClick={() => selectEnquiry(selected.id)}>Request Quote <ArrowUpRight size={16}/></button><button className="sp-button sp-secondary" type="button" onClick={() => selectEstimate(selected.id)}>Estimate budget <ArrowRight size={16}/></button></div>
          </div>}
        </dialog>
        <section className="sp-process" aria-labelledby="process-title"><div className="h-wrap sp-section"><div className="sp-section-heading"><div><span className="sp-eyebrow">HOW WE WORK</span><h2 id="process-title">A clear path from idea to delivery.</h2></div><p>Defined scope, direct communication and feedback at every stage.</p></div><div className="sp-steps">{process.map(step => <article key={step.title}><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>
        <section id="service-estimate" className="h-wrap sp-section sp-planner" aria-labelledby="sp-estimate-title">
          <div><span className="sp-eyebrow">BUDGET ESTIMATOR</span><h2 id="sp-estimate-title">Plan your project.</h2><p>Choose a service and explore a preliminary range. Existing demo rates are retained for seven corresponding services; other services need a tailored quote.</p><p className="sp-note">Indicative INR only. Not a binding quote. Third-party costs and taxes are not included. Final scope and timeline are agreed separately.</p></div>
          <div className="sp-form-panel h-estimator">
            <label>Service<select value={estimateId} onChange={e => setEstimateId(e.target.value)}>{allServices.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
            {cost !== null && <><label>Complexity<select value={level} onChange={e => setLevel(Number(e.target.value))}><option value={1}>Basic</option><option value={1.75}>Standard</option><option value={2.75}>Advanced</option></select></label><label>Pages or screens: {screens}<input type="range" min={1} max={20} value={screens} onChange={e => setScreens(Number(e.target.value))}/></label><label>Integrations<select value={extra} onChange={e => setExtra(Number(e.target.value))}><option value={0}>None</option><option value={2500}>One integration</option><option value={5000}>Multiple integrations</option></select></label></>}
            <div className="h-estimate-result" aria-live="polite"><span>{cost === null ? "Custom estimate" : "Estimated project range"}</span><strong>{estimate}</strong>{cost === null && <p>Share your requirements to receive a scoped quotation.</p>}</div>
            <button className="sp-button sp-primary" type="button" onClick={() => selectEnquiry(estimateId, cost === null ? "" : estimate)}>{cost === null ? "Request a quotation" : "Use this estimate"} <ArrowRight size={17}/></button>
          </div>
        </section>
        <section id="service-enquiry" className="h-wrap sp-section sp-planner" aria-labelledby="sp-enquiry-title">
          <div><span className="sp-eyebrow">PROJECT ENQUIRY</span><h2 id="sp-enquiry-title">Tell us what you&apos;re building.</h2><p>Selected service: <strong>{enquiryService.name}</strong></p><p>{enquiryService.scope}</p><p className="sp-note">No account required. Contact details are used to respond to your enquiry. Do not include passwords or sensitive information.</p></div>
          <form ref={formRef} onSubmit={submit} className="sp-form-panel h-form">
            <div className="h-form-row"><label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name"/></label><label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label></div>
            <label>Service<select name="service" value={enquiryService.name} onChange={e => { const selected = allServices.find(s => s.name === e.target.value); if (selected) { setEnquiryId(selected.id); setBudget(""); } }}>{allServices.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}</select></label>
            <label>Estimated budget (optional)<input name="budget" maxLength={100} value={budget} onChange={e => setBudget(e.target.value)} placeholder="e.g. ₹5,000 – ₹10,000"/></label>
            <label>Project details<textarea name="details" rows={5} required maxLength={5000} placeholder={enquiryService.scope}/></label>
            <div className="h-honeypot" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
            <div className="sp-card-actions"><button className="sp-button sp-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send enquiry"} <Send size={16}/></button><button className="sp-button sp-secondary" type="button" onClick={downloadBrief}><Download size={16}/> Download brief</button></div>
            <p className="h-form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </section>
        <section className="h-wrap sp-section sp-faq" aria-labelledby="sp-faq-title"><span className="sp-eyebrow">SERVICE FAQ</span><h2 id="sp-faq-title">Questions before we start?</h2><p>Explore service-specific answers below.</p><div className="sp-faq-list">{allServices.map(s => <details key={s.id}><summary><span><small>{s.name}</small>{s.faq[0]}</span><ChevronDown size={18}/></summary><p>{s.faq[1]}</p></details>)}</div></section>
        <section className="h-wrap sp-section" aria-labelledby="cta-title"><div className="sp-cta"><span className="sp-eyebrow">YOUR NEXT IDEA</span><h2 id="cta-title">Let&apos;s build something<br/>worth building.</h2><p>Ideas Without Expensive Exceptions.</p><div className="sp-actions"><a className="sp-button sp-primary" href="#service-enquiry">Start a project <ArrowUpRight size={19}/></a><Link className="sp-button sp-secondary" href="/#pricing">Explore pricing <ArrowRight size={18}/></Link></div></div></section>
      </main>
      <footer className="h-footer"><div className="h-wrap"><div className="h-footer-grid"><div><Link className="h-brand" href="/"><Image src="/images/logo/hs404-navbar-logo.webp" alt="" width={40} height={40}/><span>HS<b>404</b></span></Link><p>Ideas Without Expensive Exceptions.</p><small>Independent student-led digital studio.</small></div><div><h3>Explore</h3><Link href="/services">Services</Link><Link href="/#work">Projects</Link><Link href="/#about">Founders</Link></div><div><h3>Get started</h3><a href="#service-estimate">Budget estimator</a><a href="#service-enquiry">Project enquiry</a><Link href="/sign-in">Client sign in</Link></div></div><div className="h-footer-bottom"><span>© HS404. All rights reserved.</span><span>Harshad × Siddhi · Independent initiative</span><a href="#main">Back to top ↑</a></div></div></footer>
    </div>
  );
}
