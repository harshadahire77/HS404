import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/hs404/Navbar";
import "../hs404-homepage.css";
import "./projects.css";

export const metadata: Metadata = {
  title: "Projects | HS404",
  description: "Explore selected founder portfolio projects in AI, web development, data science and analytics.",
};

type ProjectKind = "voice" | "data" | "life" | "farm" | "campus" | "finance" | "aethrix" | "currency" | "codeguard" | "mailguard" | "smartpark";
type Project = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  tech: string[];
  kind: ProjectKind;
};

// Personal and hackathon portfolio work, not HS404 client deliveries.
const projects: Project[] = [
  {
    id: "aethrix", projectId: "HS404-961", title: "AETHRIX – Voice for the Field",
    description: "A multilingual voice AI platform built at HackOdisha 6.0 in the Gnani.ai Voice AI Track, helping farmers report crop issues and generate structured reports.",
    tech: ["React", "Vite", "FastAPI", "Gnani AI", "Supabase", "Clerk", "Vercel", "Render"],
    kind: "aethrix",
  },
  {
    id: "currencyflow", projectId: "HS404-708", title: "CurrencyFlow",
    description: "A currency exchange and analytics platform for currency conversion, exchange-rate trends, conversion history and personalized rate alerts.",
    tech: ["Java", "Maven", "JavaScript", "HTML", "CSS", "Clerk", "PostgreSQL", "REST APIs", "Docker", "GitHub Actions"],
    kind: "currency",
  },
  {
    id: "naap-bol", projectId: "HS404-749", title: "Naap Bol",
    description: "A multilingual voice-first tailoring assistant that converts Marathi, Hindi and English speech into editable orders, manages measurements and tracks pickups.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sarvam AI", "Clerk", "Dexie.js", "IndexedDB"],
    kind: "voice",
  },
  {
    id: "datafix-ai", projectId: "HS404-886", title: "DataFix AI",
    description: "Harshad’s individual agentic AI project for CSV profiling, human-approved data repair, verification and interactive analytics.",
    tech: ["Python", "Gemini", "LangChain", "LangGraph", "Pandas", "SQLite", "Streamlit", "Plotly"],
    kind: "data",
  },
  {
    id: "lifeos-ai", projectId: "HS404-359", title: "LifeOS AI",
    description: "A personal management application for tasks, schedules, expenses and reminders, with authentication and database-backed workflows.",
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL"], kind: "life",
  },
  {
    id: "krushiai", projectId: "HS404-382", title: "KrushiAI",
    description: "A smart agriculture application providing machine-learning crop recommendations, weather-related insights and agricultural risk assessment through REST APIs.",
    tech: ["Python", "FastAPI", "React", "Scikit-learn"], kind: "farm",
  },
  {
    id: "sanjivani-resolvex", projectId: "HS404-410", title: "Sanjivani ResolveX",
    description: "A campus issue reporting and tracking platform with structured complaint-management workflows for organizing and resolving campus concerns.",
    tech: [], kind: "campus",
  },
  {
    id: "finstock", projectId: "HS404-499", title: "FinStock",
    description: "A finance application with receipt OCR, expense tracking, stock market analysis, SIP tracking and financial calculators.",
    tech: ["React", "JavaScript", "Recharts"], kind: "finance",
  },
  {
    id: "codeguard", projectId: "HS404-469", title: "CodeGuard – AI-Powered VS Code Extension",
    description: "A VS Code extension integrated with OpenAI APIs for real-time code analysis, debugging assistance and AI-generated explanations.",
    tech: ["Python", "OpenAI APIs", "VS Code", "Static Analysis"],
    kind: "codeguard",
  },
  {
    id: "mailguard", projectId: "HS404-215", title: "MailGuard – Spam/Ham Classification Using Machine Learning",
    description: "A Flask web application deployed on Render that classifies messages as spam or ham using natural language processing and comparative machine learning models.",
    tech: ["Flask", "Scikit-learn", "TF-IDF", "NLP", "Render"],
    kind: "mailguard",
  },
  {
    id: "smartpark", projectId: "HS404-592", title: "SmartPark – Smart Parking Management System",
    description: "A full-stack parking management application with map navigation, parking reservations, payment processing and an integrated AI assistant.",
    tech: ["PHP", "HTML", "CSS", "JavaScript", "TiDB", "AI Assistant", "Render"],
    kind: "smartpark",
  },
];

// Original decorative illustrations, not screenshots of the actual products.
function ProjectVisual({ kind }: { kind: ProjectKind }) {
  return (
    <svg className="pj-visual" viewBox="0 0 360 176" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="pj-shell">
        <rect x="48" y="19" width="264" height="138" rx="10" />
        <path d="M48 40H312" opacity=".45" />
        {[60, 69, 78].map(x => <circle key={x} cx={x} cy="30" r="2" fill="currentColor" stroke="none" />)}
      </g>
      {kind === "aethrix" && <>
        <g className="pj-float"><path d="M90 117V70m0 23q-24 0-24-24 24 0 24 24Zm0 9q24 0 24-24-24 0-24 24Z" className="pj-soft"/><path d="M63 133q27-18 54 0"/></g>
        {[12,32,20,39,14,26,11].map((h,i)=><path key={i} className="pj-wave" style={{animationDelay:`${i*-.15}s`}} d={`M${129+i*10} ${92-h/2}v${h}`} strokeWidth="2.5"/>)}
        <rect x="210" y="57" width="82" height="83" rx="6" className="pj-soft"/>
        {[78,94,110].map(y=><path key={y} d={`m220 ${y} 4 4 6-8m6 4h43`} className="pj-draw" pathLength="1"/>)}
      </>}
      {kind === "currency" && <>
        <rect x="65" y="52" width="100" height="88" rx="6" className="pj-soft"/>
        <text x="90" y="85" fill="currentColor" stroke="none" fontSize="24">₹</text><text x="132" y="125" fill="currentColor" stroke="none" fontSize="24">$</text>
        <path d="M113 77h31m-6-6 6 6-6 6M126 116H94m6-6-6 6 6 6" className="pj-draw" pathLength="1"/>
        <rect x="177" y="52" width="119" height="88" rx="6" className="pj-soft"/>
        <path d="M188 65v63h96M188 87h96M188 107h96" opacity=".35"/>
        <path d="M191 116l16-21 16 10 17-28 18 11 23-19" className="pj-draw" pathLength="1" strokeWidth="2.5"/>
      </>}
      {kind === "voice" && <>
        <circle cx="112" cy="91" r="31" className="pj-soft" />
        <rect x="104" y="70" width="16" height="32" rx="8" />
        <path d="M98 91a14 14 0 0 0 28 0M112 105v10m-10 0h20" />
        {[10, 26, 40, 20, 34, 14, 27, 39, 16].map((h,i) => <path key={i} className="pj-wave" style={{ animationDelay: `${i * -0.13}s` }} d={`M${164+i*13} ${91-h/2}v${h}`} strokeWidth="3" />)}
        <path d="M158 125h132M158 134h90" opacity=".5" />
      </>}
      {kind === "data" && <>
        <rect x="64" y="53" width="97" height="82" rx="6" className="pj-soft" />
        {[70,84,98,112,126].map(y => <path key={y} d={`M74 ${y}h77`} opacity=".5" />)}
        <path d="M96 62v65M123 62v65" opacity=".4" />
        <path d="M172 94h35m-7-7 7 7-7 7" className="pj-draw" pathLength="1" />
        <rect x="218" y="65" width="75" height="59" rx="7" className="pj-soft" />
        <path d="m236 94 12 12 25-29" strokeWidth="3" className="pj-draw" pathLength="1" />
      </>}
      {kind === "life" && <>
        <rect x="62" y="53" width="93" height="88" rx="6" className="pj-soft" />
        {[70,91,112].map((y,i) => <g key={y}><rect x="73" y={y} width="12" height="12" rx="3"/><path d={`m75 ${y+6} 3 3 5-6`} className="pj-draw" pathLength="1" style={{animationDelay:`${i*.22}s`}}/><path d={`M94 ${y+6}h47`} opacity=".5"/></g>)}
        <rect x="167" y="53" width="130" height="88" rx="6" className="pj-soft" />
        <path d="M167 72h130" opacity=".5" />
        {Array.from({length:15},(_,i) => <rect key={i} x={180+i%5*22} y={82+Math.floor(i/5)*17} width="15" height="10" rx="2" fill={i===7?"currentColor":"none"} opacity={i===7?".8":".5"}/>) }
      </>}
      {kind === "farm" && <>
        <path d="M71 133q42-44 84 0m-84-12q42-44 84 0m-84-12q42-44 84 0" opacity=".5" />
        <g className="pj-float"><path d="M113 107V64m0 25q-29 0-29-25 29 0 29 25Zm0 8q29 0 29-25-29 0-29 25Z" className="pj-soft"/></g>
        <circle cx="239" cy="80" r="18" className="pj-soft" />
        <path d="M239 55v-6m0 62v-6m-25-25h-6m62 0h-6" />
        <path d="M188 130h104M188 117h82" className="pj-draw" pathLength="1" />
      </>}
      {kind === "campus" && <>
        <path d="M70 86l40-29 40 29M80 82v48h60V82M98 130v-24h24v24" className="pj-soft" />
        <rect x="171" y="54" width="123" height="83" rx="6" className="pj-soft" />
        {[70,91,112].map((y,i)=><g key={y}><circle cx="184" cy={y} r="4" fill="currentColor" className="pj-pulse" style={{animationDelay:`${i*.3}s`}}/><path d={`M196 ${y}h65`} opacity=".6"/><path d={`m270 ${y} 4 4 7-8`} className="pj-draw" pathLength="1"/></g>)}
      </>}
      {kind === "finance" && <>
        <rect x="63" y="52" width="234" height="90" rx="6" className="pj-soft" />
        <path d="M79 64v65h203M79 91h203M79 110h203" opacity=".4"/>
        {[24,37,29,47,54,44,59].map((h,i)=><rect key={i} className="pj-bar" style={{animationDelay:`${i*-.17}s`}} x={91+i*27} y={129-h} width="14" height={h} rx="2" fill="currentColor" fillOpacity=".25"/>)}
        <path d="M98 101l27-17 27 8 27-25 27-6 27 9 27-15" strokeWidth="2.5" className="pj-draw" pathLength="1"/>
      </>}
      {kind === "codeguard" && <>
        <rect x="62" y="52" width="144" height="88" rx="6" className="pj-soft" />
        <path d="M78 71l-8 7 8 7m15-14 8 7-8 7m-3-18-9 22" strokeWidth="2" />
        {[104,116,128].map((y,i)=><path key={y} d={`M75 ${y}h${103-i*15}`} className="pj-draw" pathLength="1" style={{animationDelay:`${i*.22}s`}} />)}
        <path d="M215 95h12" className="pj-draw" pathLength="1" />
        <g className="pj-float">
          <path d="M264 53l33 13v25c0 21-16 36-33 48-17-12-33-27-33-48V66Z" className="pj-soft" />
          <path d="m248 94 11 11 22-27" strokeWidth="3" className="pj-draw" pathLength="1" />
        </g>
      </>}
      {kind === "mailguard" && <>
        <g className="pj-float">
          <rect x="65" y="64" width="91" height="65" rx="6" className="pj-soft" />
          <path d="m67 67 43 34 44-34M67 127l32-33m55 33-32-33" />
        </g>
        <path d="M167 96h24m0 0v-20h19m-19 20v20h19" className="pj-draw" pathLength="1" />
        <rect x="215" y="59" width="79" height="34" rx="6" className="pj-soft" />
        <rect x="215" y="105" width="79" height="34" rx="6" className="pj-soft" />
        <g className="pj-pulse"><path d="m225 75 4 4 7-8"/><text x="245" y="80" fill="currentColor" stroke="none" fontSize="12">HAM</text></g>
        <g className="pj-pulse" style={{animationDelay:"-1s"}}><path d="m226 117 9 9m0-9-9 9"/><text x="245" y="126" fill="currentColor" stroke="none" fontSize="12">SPAM</text></g>
      </>}
      {kind === "smartpark" && <>
        <rect x="64" y="51" width="140" height="91" rx="6" className="pj-soft" />
        <path d="M74 77h120M74 114h120M107 60v73M158 60v73" opacity=".35" strokeWidth="5" />
        <path d="M79 125h48V77h48V63" className="pj-draw" pathLength="1" strokeWidth="2.5" />
        <g className="pj-float"><path d="M175 81c-6-8-14-17-14-25a14 14 0 0 1 28 0c0 8-8 17-14 25Z" className="pj-soft"/><circle cx="175" cy="56" r="4" fill="currentColor"/></g>
        <rect x="218" y="51" width="78" height="91" rx="6" className="pj-soft" />
        <text x="257" y="77" fontSize="24" fontWeight="700" fill="currentColor" stroke="none" textAnchor="middle">P</text>
        {[86,105,124].map((y,i)=><g key={y}><rect x="229" y={y} width="13" height="10" rx="2"/><path d={`M250 ${y+5}h32`} opacity=".6"/><circle cx="235.5" cy={y+5} r="2.5" fill="currentColor" className="pj-pulse" style={{animationDelay:`${-i*.5}s`}}/></g>)}
      </>}
    </svg>
  );
}

export default function ProjectsPage() {
  return (
    <div className="hs404-site hs-projects-page">
      <a className="h-skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="pj-main">
        <div className="h-wrap pj-wrap">
          <nav className="pj-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><ChevronRight size={15} /><span aria-current="page">Projects</span>
          </nav>
          <header className="pj-intro">
            <span className="pj-kicker">Featured projects</span>
            <h1>Different Minds.<br /><em>One Creative Mission.</em></h1>
            <p>Explore personal portfolio work and hackathon projects across AI, web development, agriculture, finance and data science.</p>
          </header>
          <section className="pj-grid" aria-label="Featured portfolio projects">
            {projects.map(project => (
              <article className="pj-card" id={project.id} key={project.id}>
                <div className={`pj-art pj-art-${project.kind}`}>
                  <span className="pj-project-id" aria-label={`Project ID ${project.projectId}`}>{project.projectId}</span>
                  <ProjectVisual kind={project.kind} />
                </div>
                <div className="pj-body">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  {project.tech.length > 0 && <ul className="pj-tags" aria-label="Technologies">
                    {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                  </ul>}
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
      <footer className="h-footer">
        <div className="h-wrap">
          <div className="h-footer-grid">
            <div><Link href="/" className="h-brand"><Image src="/images/logo/hs404-navbar-logo.webp" alt="" width={32} height={38}/><span>HS<b>404</b></span></Link><p>Ideas Without Expensive Exceptions.</p><small>Independent student-led digital studio.</small></div>
            <div><h3>Explore</h3><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/#about">Founders</Link></div>
            <div><h3>Get started</h3><Link href="/#estimate">Budget estimator</Link><Link href="/#contact">Project enquiry</Link><Link href="/sign-in">Client sign in</Link></div>
          </div>
          <div className="h-footer-bottom"><span>© HS404. All rights reserved.</span><a href="#main">Back to top ↑</a></div>
        </div>
      </footer>
    </div>
  );
}
