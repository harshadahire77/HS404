"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { services, money } from "@/data/hs404";
import { Heading } from "./Sections";
import Reveal from "./Reveal";

export default function useProjectPlanner() {
  const router = useRouter();
  const [service, setService] = useState<string>(services[0].name);
  const [level, setLevel] = useState(1);
  const [pages, setPages] = useState(3);
  const [extra, setExtra] = useState(0);

  const base = services.find(s => s.name === service)?.base ?? services[0].base;
  const cost = Math.round((base * level + Math.max(0, pages - 3) * 500 + extra) / 100) * 100;
  const estimate = `${money(cost)} – ${money(Math.round(cost * 1.4 / 100) * 100)}`;

  function apply() {
    const params = new URLSearchParams({ service, budget: estimate });
    router.push(`/start-project?${params.toString()}`);
  }

  return {
    estimateSection: (
      <section id="estimate" className="h-section h-alt">
        <div className="h-wrap h-planner-grid">
          <Reveal>
            <Heading label="Smart estimator" title="Build within your budget." />
            <p className="h-lead">Get a preliminary range for your idea. Adjust the options and transfer your estimate directly into the project enquiry form.</p>
            <p className="h-small">Demo rates in INR. Not a binding quote; scope, third-party costs and taxes may change the final price.</p>
          </Reveal>
          <Reveal className="h-card h-estimator">
            <label>Project type
              <select value={service} onChange={e => setService(e.target.value)}>
                {services.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
            </label>
            <label>Complexity
              <select value={level} onChange={e => setLevel(Number(e.target.value))}>
                <option value={1}>Basic</option>
                <option value={1.75}>Standard</option>
                <option value={2.75}>Advanced</option>
              </select>
            </label>
            <label>Pages or screens: {pages}
              <input type="range" min={1} max={20} value={pages} onChange={e => setPages(Number(e.target.value))} />
            </label>
            <label>Integrations
              <select value={extra} onChange={e => setExtra(Number(e.target.value))}>
                <option value={0}>None</option>
                <option value={2500}>One integration</option>
                <option value={5000}>Multiple integrations</option>
              </select>
            </label>
            <div className="h-estimate-result" aria-live="polite">
              <span>Estimated project range</span>
              <strong>{estimate}</strong>
            </div>
            <button className="h-btn" type="button" onClick={apply}>
              Use this estimate <ArrowUpRight size={18} />
            </button>
          </Reveal>
        </div>
      </section>
    ),
  };
}
