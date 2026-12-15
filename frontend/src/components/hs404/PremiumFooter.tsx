
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Mail,
  MessageCircle,
} from "lucide-react";

// ==========================================
// OFFICIAL HS404 CONTACT INFORMATION
// ==========================================

const contact = {
  email: "hs404exe@gmail.com",
  location: "Maharashtra, India",
};

// ==========================================
// LEGAL PAGES CONFIGURATION
// ==========================================

const legalPages = {
  privacy: false,
  terms: false,
};

// ==========================================
// QUICK NAVIGATION LINKS
// ==========================================

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Our Expertise", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "How We Work", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQs", href: "/faq" },
];

// ==========================================
// SERVICE CATEGORIES
// ==========================================

const serviceCategories = [
  "Web & Applications",
  "AI, Data & Automation",
  "Software Engineering",
  "Design & Branding",
  "Cloud, Quality & Support",
  "Education & Consulting",
];

// ==========================================
// PERSONAL PORTFOLIOS
// ==========================================

const portfolios = [
  {
    label: "Harshad's Portfolio",
    href: "https://harshadahire.vercel.app/",
  },
  {
    label: "Siddhi's Portfolio",
    href: "https://portfolio-website-gray-two-39.vercel.app/",
  },
];

// ==========================================
// PREMIUM FOOTER COMPONENT
// ==========================================

export default function PremiumFooter() {
  const [year, setYear] = useState(
    () => new Date().getUTCFullYear()
  );

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // ========================================
  // BACK TO TOP
  // ========================================

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  }

  // ========================================
  // FOOTER UI
  // ========================================

  return (
    <footer
      className="h-pft-footer"
      aria-label="HS404 website footer"
    >

      {/* DECORATIVE BACKGROUND */}

      <div
        className="h-pft-top-line"
        aria-hidden="true"
      />

      <div
        className="h-pft-glow"
        aria-hidden="true"
      />

      <div
        className="h-pft-pattern"
        aria-hidden="true"
      />

      <div className="h-wrap h-pft-inner">

        <div className="h-pft-grid">

          {/* ==================================
              BRAND AND CONTACT INFORMATION
          ================================== */}

          <div className="h-pft-brand">

            <Link
              href="/"
              className="h-pft-logo"
              aria-label="HS404 Home"
            >

              <Image
                src="/images/logo/hs404-navbar-logo.webp"
                alt=""
                width={40}
                height={40}
              />

              <span>
                HS<em>404</em>
              </span>

            </Link>

            <p className="h-pft-tagline">
              Ideas Without Expensive Exceptions.
            </p>

            <p className="h-pft-intro">
              Independent student-led digital studio
              building practical and modern digital
              solutions.
            </p>

            {/* OFFICIAL EMAIL */}

            <a
              href={`mailto:${contact.email}`}
              className="h-pft-contact-link"
              aria-label={`Email HS404 at ${contact.email}`}
              title="Send an email to HS404"
            >

              <Mail
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span>
                {contact.email}
              </span>

            </a>

            {/* LOCATION */}

            <div className="h-pft-location">

              <MapPin
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span>
                {contact.location}
              </span>

            </div>

          </div>

          {/* ==================================
              EXPLORE
          ================================== */}

          <nav
            className="h-pft-column"
            aria-label="Explore HS404"
          >

            <h3>Explore</h3>

            <ul>

              {quickLinks.map((link) => (

                <li key={link.label}>

                  <Link href={link.href}>
                    {link.label}
                  </Link>

                </li>

              ))}

            </ul>

          </nav>

          {/* ==================================
              OUR SERVICES
          ================================== */}

          <div className="h-pft-column">

            <h3>Our Services</h3>

            <ul>

              {serviceCategories.map((service) => (

                <li key={service}>
                  <span>
                    {service}
                  </span>
                </li>

              ))}

              <li>

                <Link
                  href="/services"
                  className="h-pft-accent-link"
                >

                  Explore all services

                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                  />

                </Link>

              </li>

            </ul>

          </div>

          {/* ==================================
              CONNECT WITH HS404
          ================================== */}

          <nav
            className="h-pft-column"
            aria-label="Connect with HS404"
          >

            <h3>Connect</h3>

            <ul>

              <li>
                <Link href="/start-project">
                  Start a Project
                </Link>
              </li>

              <li>
                <Link href="/#about">
                  Meet the Founders
                </Link>
              </li>

              <li>
                <Link href="/#estimate">
                  Budget Estimator
                </Link>
              </li>

              {portfolios.map((portfolio) => (

                <li key={portfolio.label}>

                  <a
                    href={portfolio.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${portfolio.label} (opens in a new tab)`}
                  >

                    {portfolio.label}

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                    />

                  </a>

                </li>

              ))}

              <li>

                <Link
                  href="/start-project"
                  className="h-pft-contact-button"
                >

                  <MessageCircle
                    size={14}
                    aria-hidden="true"
                  />

                  Contact Us

                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                  />

                </Link>

              </li>

            </ul>

          </nav>

        </div>

        {/* ====================================
            FOOTER BOTTOM BAR
        ==================================== */}

        <div className="h-pft-bottom">

          <p className="h-pft-copyright">
            © {year} HS404. All rights reserved.
          </p>

          {/* LEGAL LINKS */}

          {(legalPages.privacy ||
            legalPages.terms) && (

            <nav
              className="h-pft-legal"
              aria-label="Legal information"
            >

              {legalPages.privacy && (

                <Link href="/privacy">
                  Privacy Policy
                </Link>

              )}

              {legalPages.privacy &&
                legalPages.terms && (

                  <span aria-hidden="true">
                    ·
                  </span>

                )}

              {legalPages.terms && (

                <Link href="/terms">
                  Terms &amp; Conditions
                </Link>

              )}

            </nav>

          )}

          {/* BACK TO TOP BUTTON */}

          <button
            type="button"
            className="h-pft-top-button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >

            <span>Back to top</span>

            <ArrowUp
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </button>

        </div>

      </div>

    </footer>
  );
}
