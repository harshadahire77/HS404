"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#work" },
  { label: "How it works", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

type Theme = "light" | "dark";

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("hs404-coffee-theme");
    const initial: Theme = saved === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("hs404-coffee-theme", next);
    setTheme(next);
  }

  return (
    <header className="hs-nav">
      <div className="hs-nav-inner">
        <Link href="/#home" className="hs-nav-brand" onClick={() => setOpen(false)}>
          <Image src="/images/logo/hs404-logo.webp" alt="" width={38} height={38} className="hs-nav-logo" />
          <span>HS<span className="hs-nav-red">404</span></span>
        </Link>
        <nav className="hs-nav-links" aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="hs-nav-actions">
          <button type="button" className="hs-theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "beige" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="hs-sign-in" href="/sign-in" onClick={() => setOpen(false)}>Sign in</Link>
          <button type="button" className="hs-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="hs-mobile-nav">
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      {open && <nav id="hs-mobile-nav" className="hs-mobile-nav" aria-label="Mobile navigation">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      </nav>}
    </header>
  );
}
