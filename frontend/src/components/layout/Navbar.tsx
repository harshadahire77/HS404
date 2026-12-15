
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import "../../app/hs404-mega-navbar.css";

// ==========================================
// NAVIGATION TYPES
// ==========================================

type NavigationItem = {
  label: string;
  id: string;
  items?: {
    title: string;
    id: string;
    description: string;
  }[];
};

// ==========================================
// NAVIGATION CONFIGURATION
// ==========================================

const navigation: NavigationItem[] = [
  {
    label: "Home",
    id: "home",
  },

  {
    label: "Services",
    id: "services",

    items: [
      {
        title: "Our services",
        id: "services",
        description:
          "Web, mobile, AI and custom software",
      },
      {
        title: "Why HS404?",
        id: "why",
        description:
          "Our approach to building digital solutions",
      },
      {
        title: "Budget estimator",
        id: "estimate",
        description:
          "Explore an indicative project budget",
      },
      {
        title: "Pricing",
        id: "pricing",
        description:
          "Flexible plans for different scopes",
      },
    ],
  },

  {
    label: "Projects",
    id: "work",

    items: [
      {
        title: "Explore our work",
        id: "work",
        description:
          "Featured projects from our founder portfolio",
      },
      {
        title: "Start a project",
        id: "start-project",
        description:
          "Tell us what you want to build",
      },
    ],
  },

  {
    label: "How it works",
    id: "process",

    items: [
      {
        title: "Our process",
        id: "process",
        description:
          "From discovery to delivery",
      },
      {
        title: "Meet the founders",
        id: "about",
        description:
          "The people behind HS404",
      },
      {
        title: "FAQs",
        id: "faq",
        description:
          "Answers to common project questions",
      },
    ],
  },

  {
    label: "Contact",
    id: "contact",
  },
];

// ==========================================
// FINAL ROUTE CONFIGURATION
// ==========================================

function hrefFor(id: string): string {
  switch (id) {
    case "home":
      return "/";

    case "services":
      return "/services";

    case "work":
      return "/projects";

    case "faq":
      return "/faq";

    case "contact":
    case "start-project":
      return "/start-project";

    case "process":
      return "/#process";

    case "about":
      return "/#about";

    case "estimate":
      return "/#estimate";

    case "pricing":
      return "/#pricing";

    case "why":
      return "/#why";

    default:
      return `/#${id}`;
  }
}

// ==========================================
// HS404 PUBLIC NAVBAR
// ==========================================

export default function Navbar() {
  const [dark, setDark] = useState(true);

  const [open, setOpen] = useState(false);

  const [active, setActive] =
    useState<string | null>(null);

  const header = useRef<HTMLElement>(null);

  // ========================================
  // INITIALIZE SAVED THEME
  // ========================================

  useEffect(() => {
    let value = "dark";

    try {
      value =
        localStorage.getItem(
          "hs404-coffee-theme"
        ) || "dark";
    } catch {
      value = "dark";
    }

    const next = value !== "light";

    document.documentElement.dataset.theme =
      next ? "dark" : "light";

    setDark(next);
  }, []);

  // ========================================
  // CLOSE NAVIGATION MENUS
  // ========================================

  function close() {
    setOpen(false);
    setActive(null);
  }

  // ========================================
  // ESCAPE KEY AND OUTSIDE CLICK
  // ========================================

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      const trigger =
        header.current?.querySelector<HTMLElement>(
          '.hm-trigger[aria-expanded="true"], .h-menu[aria-expanded="true"]'
        );

      trigger?.focus();

      setActive(null);
      setOpen(false);
    }

    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setActive(null);
        setOpen(false);
      }
    }

    document.addEventListener(
      "keydown",
      key
    );

    document.addEventListener(
      "pointerdown",
      outside
    );

    return () => {
      document.removeEventListener(
        "keydown",
        key
      );

      document.removeEventListener(
        "pointerdown",
        outside
      );
    };
  }, []);

  // ========================================
  // LIGHT / DARK THEME TOGGLE
  // ========================================

  function toggleTheme() {
    const next = !dark;

    setDark(next);

    document.documentElement.dataset.theme =
      next ? "dark" : "light";

    try {
      localStorage.setItem(
        "hs404-coffee-theme",
        next ? "dark" : "light"
      );
    } catch {
      // Theme remains active for the current page.
    }
  }

  // ========================================
  // NAVBAR UI
  // ========================================

  return (
    <header
      ref={header}
      className="h-nav hm-navbar"
    >

      <div className="h-wrap h-nav-inner">

        {/* ==================================
            HS404 BRAND LOGO
        ================================== */}

        <Link
          href="/"
          className="h-brand"
          aria-label="HS404 Home"
          onClick={close}
        >

          <Image
            src="/images/logo/hs404-navbar-logo.webp"
            alt=""
            width={36}
            height={43}
            className="h-navbar-logo"
            priority
          />

          <span>
            HS<b>404</b>
          </span>

        </Link>

        {/* ==================================
            DESKTOP NAVIGATION
        ================================== */}

        <nav
          className="h-nav-links"
          aria-label="Main navigation"
        >

          {navigation.map((item) =>
            item.items ? (

              <div
                className="hm-item"
                key={item.id}

                onMouseEnter={() =>
                  setActive(item.id)
                }

                onMouseLeave={(event) => {
                  if (
                    !event.currentTarget.contains(
                      document.activeElement
                    )
                  ) {
                    setActive(null);
                  }
                }}

                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null
                    )
                  ) {
                    setActive(null);
                  }
                }}
              >

                {/* DROPDOWN TRIGGER */}

                {item.id === "services" ||
                item.id === "work" ? (

                  <Link
                    href={hrefFor(item.id)}
                    className="hm-trigger"

                    aria-expanded={
                      active === item.id
                    }

                    aria-controls={`hm-${item.id}`}

                    onFocus={() =>
                      setActive(item.id)
                    }

                    onClick={close}
                  >

                    {item.label}

                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                    />

                  </Link>

                ) : (

                  <button
                    type="button"
                    className="hm-trigger"

                    aria-expanded={
                      active === item.id
                    }

                    aria-controls={`hm-${item.id}`}

                    onClick={() =>
                      setActive((previous) =>
                        previous === item.id
                          ? null
                          : item.id
                      )
                    }
                  >

                    {item.label}

                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                    />

                  </button>

                )}

                {/* ==================================
                    MEGA DROPDOWN PANEL
                ================================== */}

                <div
                  id={`hm-${item.id}`}
                  className="hm-dropdown"
                  hidden={active !== item.id}
                >

                  <div className="hm-panel">

                    <span className="hm-eyebrow">
                      EXPLORE / {item.label}
                    </span>

                    <div className="hm-links">

                      {item.items.map((sub) => (

                        <Link
                          key={sub.id}
                          href={hrefFor(sub.id)}
                          onClick={close}
                        >

                          <div>

                            <strong>
                              {sub.title}
                            </strong>

                            <small>
                              {sub.description}
                            </small>

                          </div>

                          <ArrowUpRight
                            size={14}
                            aria-hidden="true"
                          />

                        </Link>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            ) : (

              <Link
                key={item.id}
                href={hrefFor(item.id)}
                onClick={close}

                onMouseEnter={() =>
                  setActive(null)
                }

                onFocus={() =>
                  setActive(null)
                }
              >

                {item.label}

              </Link>

            )
          )}

        </nav>

        {/* ==================================
            NAVBAR RIGHT ACTIONS
        ================================== */}

        <div className="h-nav-actions">

          {/* THEME TOGGLE */}

          <button
            type="button"
            className="h-icon-btn"
            onClick={toggleTheme}

            aria-label={
              dark
                ? "Switch to light mode"
                : "Switch to dark mode"
            }

            title={
              dark ? "Light mode" : "Dark mode"
            }
          >

            {dark ? (

              <Sun
                size={19}
                aria-hidden="true"
              />

            ) : (

              <Moon
                size={19}
                aria-hidden="true"
              />

            )}

          </button>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="h-icon-btn h-menu"

            onClick={() => {
              setOpen((previous) => !previous);
              setActive(null);
            }}

            aria-expanded={open}
            aria-controls="hs404-mobile-menu"

            aria-label={
              open
                ? "Close menu"
                : "Open menu"
            }
          >

            {open ? (

              <X
                size={22}
                aria-hidden="true"
              />

            ) : (

              <Menu
                size={22}
                aria-hidden="true"
              />

            )}

          </button>

        </div>

      </div>

      {/* ====================================
          MOBILE NAVIGATION
      ==================================== */}

      <nav
        id="hs404-mobile-menu"
        className="h-mobile-nav"
        hidden={!open}
        aria-label="Mobile navigation"
      >

        {navigation.map((item) => (

          <Link
            key={item.id}
            href={hrefFor(item.id)}
            onClick={close}
          >

            {item.label}

          </Link>

        ))}

        <Link
          href="/#about"
          onClick={close}
        >
          Meet the founders
        </Link>

        <Link
          href="/#estimate"
          onClick={close}
        >
          Budget estimator
        </Link>

        <Link
          href="/#pricing"
          onClick={close}
        >
          Pricing
        </Link>

        {/* INDEPENDENT FAQ PAGE */}

        <Link
          href="/faq"
          onClick={close}
        >
          FAQs
        </Link>

        <Link
          href="/start-project"
          onClick={close}
        >
          Start a project
        </Link>

      </nav>

    </header>
  );
}
