"use client";
import { useState } from "react";
import { ArrowUpRight, Workflow } from "lucide-react";
import { projects } from "@/data/hs404";
import { Heading } from "./Sections";
import Reveal from "./Reveal";
export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="work" className="h-section">
      <div className="h-wrap">
        <Reveal>
          <Heading
            label="Concept lab"
            title="Ideas in action."
            description="Illustrative design concepts — not completed client projects."
          />
        </Reveal>
        <div className="h-filters" aria-label="Filter concept projects">
          {["All", "Web", "Data", "AI"].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="h-three">
          {projects
            .filter((p) => filter === "All" || p.category === filter)
            .map((p) => (
              <Reveal key={p.name} className="h-card h-project">
                <div className="h-project-art" aria-hidden="true">
                  <div className="h-mini-window">
                    <div className="h-browser-bar">● ● ●</div>
                    <strong>{p.name}</strong>
                    {p.type === "data" ? (
                      <div className="h-bars">
                        {[30, 60, 48, 82, 65, 94].map((v, i) => (
                          <i key={i} style={{ height: `${v}%` }} />
                        ))}
                      </div>
                    ) : p.type === "ai" ? (
                      <div className="h-flow-art">
                        <span>Input</span>
                        <Workflow size={25} />
                        <span>Output</span>
                      </div>
                    ) : (
                      <div className="h-web-art">
                        <i />
                        <i />
                        <i />
                      </div>
                    )}
                  </div>
                </div>
                <div className="h-project-body">
                  <span className="h-kicker">{p.category} / Concept</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <small>{p.stack}</small>
                  <a className="h-text-link" href="#contact">
                    Build something similar <ArrowUpRight size={16} />
                  </a>
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
