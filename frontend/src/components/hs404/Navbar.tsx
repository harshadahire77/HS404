"use client";

import Image from "next/image";
import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "../../app/hs404-mega-navbar.css";

const navigation = [
  { label: "Home", id: "home" },
  { label: "Services", id: "services", items: [
    { title: "Our services", id: "services", description: "Web, mobile, AI and custom software" },
    { title: "Why HS404?", id: "why", description: "Our approach to building digital solutions" },
    { title: "Budget estimator", id: "estimate", description: "Explore an indicative project budget" },
    { title: "Pricing", id: "pricing", description: "Flexible plans for different scopes" },
  ] },
  { label: "Projects", id: "work", items: [
    { title: "Explore our work", id: "work", description: "Featured projects from our founder portfolio" },
    { title: "Start a project", id: "start-project", description: "Tell us what you want to build" },
  ] },
  { label: "How it works", id: "process", items: [
    { title: "Our process", id: "process", description: "From discovery to delivery" },
    { title: "Meet the founders", id: "about", description: "The people behind HS404" },
    { title: "FAQs", id: "faq", description: "Answers to common project questions" },
  ] },
  { label: "Contact", id: "contact" },
];

function hrefFor(id: string) {
  if (id === "home") return "/";
  if (id === "services") return "/services";
  if (id === "work") return "/projects";
  if (id === "start-project" || id === "contact") return "/start-project";
  return `/#${id}`;
}

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let value = "dark";
    try { value = localStorage.getItem("hs404-coffee-theme") || "dark"; } catch {}
    const next = value !== "light";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") { setActive(null); setOpen(false); }
    }
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) { setActive(null); setOpen(false); }
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, []);
  function close() { setOpen(false); setActive(null); }
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("hs404-coffee-theme", next ? "dark" : "light"); } catch {}
  }
  return (
    <header ref={header} className="h-nav hm-navbar">
      <div className="h-wrap h-nav-inner">
        <Link href="/#home" className="h-brand" aria-label="HS404 Home" onClick={close}>
          <Image src="/images/logo/hs404-navbar-logo.webp" alt="" width={36} height={43} className="h-navbar-logo" priority />
          <span>HS<b>404</b></span>
        </Link>
        <nav className="h-nav-links" aria-label="Main navigation">
          {navigation.map(item => item.items ? (
            <div className="hm-item" key={item.id}
              onMouseEnter={() => setActive(item.id)}
              onMouseLeave={() => setActive(null)}
              onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(null); }}>
              {(item.id === "services" || item.id === "work") ? (
                <Link href={hrefFor(item.id)} className="hm-trigger" aria-expanded={active === item.id} aria-controls={`hm-${item.id}`} onFocus={() => setActive(item.id)} onClick={close}>
                  {item.label}<ChevronDown size={13} />
                </Link>
              ) : (
                <button type="button" className="hm-trigger" aria-expanded={active === item.id} aria-controls={`hm-${item.id}`} onClick={() => setActive(v => v === item.id ? null : item.id)}>
                  {item.label}<ChevronDown size={13} />
                </button>
              )}
              <div className="hm-dropdown" id={`hm-${item.id}`} hidden={active !== item.id}>
                <div className="hm-panel">
                  <span className="hm-eyebrow">EXPLORE / {item.label}</span>
                  <div className="hm-links">{item.items.map(sub => (
                    <Link href={hrefFor(sub.id)} key={sub.id} onClick={close}>
                      <div><strong>{sub.title}</strong><small>{sub.description}</small></div><ArrowUpRight size={14} />
                    </Link>
                  ))}</div>
                </div>
              </div>
            </div>
          ) : <Link key={item.id} href={hrefFor(item.id)} onClick={close} onMouseEnter={() => setActive(null)}>{item.label}</Link>)}
        </nav>
        <div className="h-nav-actions">
          <button type="button" className="h-icon-btn" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
          <Show when="signed-out"><SignInButton mode="modal" fallbackRedirectUrl="/" signUpFallbackRedirectUrl="/"><button type="button" className="h-btn h-sign" onClick={close}>Sign in</button></SignInButton></Show>
          <Show when="signed-in"><Link href="/dashboard" className="h-dashboard" onClick={close}>Dashboard</Link><UserButton /></Show>
          <button type="button" className="h-icon-btn h-menu" onClick={() => { setOpen(v => !v); setActive(null); }} aria-expanded={open} aria-controls="hs404-mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <nav id="hs404-mobile-menu" className="h-mobile-nav" hidden={!open} aria-label="Mobile navigation">
        {navigation.map(item => <Link href={hrefFor(item.id)} key={item.id} onClick={close}>{item.label}</Link>)}
        <Link href="/start-project" onClick={close}>Start a project</Link>
        <Link href="/#estimate" onClick={close}>Budget estimator</Link>
        <Link href="/#pricing" onClick={close}>Pricing</Link>
        <Show when="signed-in"><Link href="/dashboard" onClick={close}>Dashboard</Link></Show>
      </nav>
    </header>
  );
}
