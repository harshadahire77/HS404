
"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  Calculator,
  CheckCircle2,
} from "lucide-react";

// ==================================================
// PARTICLE NETWORK TYPES
// ==================================================

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
};

// ==================================================
// CTA TRUST POINTS
// ==================================================

const trustPoints = [
  "No-obligation enquiry",
  "Transparent pricing",
  "Custom solutions",
];

// ==================================================
// HS404 — CINEMATIC FINAL CALL TO ACTION
// ==================================================

export default function FinalCallToAction() {
  const sectionRef = useRef<HTMLElement>(null);

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  // ================================================
  // INTERACTIVE PARTICLE NETWORK
  // ================================================

  useEffect(() => {

    // ==========================================
    // TYPESCRIPT SAFE ELEMENT REFERENCES
    // ==========================================

    const sectionElement = sectionRef.current;
    const canvasElement = canvasRef.current;

    if (!sectionElement || !canvasElement) {
      return;
    }

    const section: HTMLElement = sectionElement;

    const canvas: HTMLCanvasElement =
      canvasElement;

    const context = canvas.getContext("2d");

    if (!context) return;

    const ctx: CanvasRenderingContext2D =
      context;

    // ==========================================
    // ANIMATION CONFIGURATION
    // ==========================================

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion =
      motionPreference.matches;

    let width = 1;
    let height = 1;

    let animationFrame = 0;
    let lastTime = 0;

    let isVisible =
      !("IntersectionObserver" in window);

    let isLight =
      document.documentElement.dataset.theme ===
      "light";

    let particles: Particle[] = [];

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    // ==========================================
    // CREATE RESPONSIVE PARTICLES
    // ==========================================

    function createParticles() {
      const count = Math.min(
        64,
        Math.max(
          22,
          Math.floor(
            (width * height) / 14500
          )
        )
      );

      particles = Array.from(
        { length: count },
        () => ({
          x: Math.random() * width,

          y: Math.random() * height,

          vx:
            (Math.random() - 0.5) * 0.45,

          vy:
            (Math.random() - 0.5) * 0.45,

          radius:
            0.8 + Math.random() * 1.5,

          opacity:
            0.25 + Math.random() * 0.65,
        })
      );
    }

    // ==========================================
    // DRAW INTERACTIVE PARTICLE NETWORK
    // ==========================================

    function draw(delta = 0) {
      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      const color = isLight
        ? "185,56,32"
        : "255,121,89";

      const connectionDistance =
        width < 600 ? 95 : 145;

      const interactionRadius = 160;

      // ========================================
      // UPDATE PARTICLE POSITIONS
      // ========================================

      if (!reducedMotion) {
        particles.forEach((particle) => {
          particle.x += particle.vx * delta;

          particle.y += particle.vy * delta;

          // Horizontal boundaries

          if (particle.x < 0) {
            particle.x = 0;

            particle.vx =
              Math.abs(particle.vx);
          }

          if (particle.x > width) {
            particle.x = width;

            particle.vx =
              -Math.abs(particle.vx);
          }

          // Vertical boundaries

          if (particle.y < 0) {
            particle.y = 0;

            particle.vy =
              Math.abs(particle.vy);
          }

          if (particle.y > height) {
            particle.y = height;

            particle.vy =
              -Math.abs(particle.vy);
          }
        });
      }

      // ========================================
      // CURSOR RESPONSIVE DISPLACEMENT
      // ========================================

      const positions = particles.map(
        (particle) => {
          let x = particle.x;
          let y = particle.y;

          if (
            pointer.active &&
            !reducedMotion
          ) {
            const dx =
              particle.x - pointer.x;

            const dy =
              particle.y - pointer.y;

            const distance = Math.hypot(
              dx,
              dy
            );

            if (
              distance < interactionRadius &&
              distance > 0.01
            ) {
              const force =
                (
                  1 -
                  distance / interactionRadius
                ) * 22;

              x +=
                (dx / distance) * force;

              y +=
                (dy / distance) * force;
            }
          }

          return {
            ...particle,
            x,
            y,
          };
        }
      );

      // ========================================
      // DRAW PARTICLE CONNECTIONS
      // ========================================

      for (
        let i = 0;
        i < positions.length;
        i++
      ) {
        const first = positions[i];

        for (
          let j = i + 1;
          j < positions.length;
          j++
        ) {
          const second = positions[j];

          const distance = Math.hypot(
            first.x - second.x,
            first.y - second.y
          );

          if (
            distance < connectionDistance
          ) {
            const opacity =
              (
                1 -
                distance / connectionDistance
              ) *
              (isLight ? 0.16 : 0.22);

            ctx.beginPath();

            ctx.moveTo(
              first.x,
              first.y
            );

            ctx.lineTo(
              second.x,
              second.y
            );

            ctx.strokeStyle =
              `rgba(${color}, ${opacity})`;

            ctx.lineWidth = 0.7;

            ctx.stroke();
          }
        }
      }

      // ========================================
      // DRAW INDIVIDUAL PARTICLES
      // ========================================

      positions.forEach((particle) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(${color}, ${particle.opacity})`;

        ctx.fill();

        // ======================================
        // CONNECT NEARBY PARTICLES TO CURSOR
        // ======================================

        if (
          pointer.active &&
          !reducedMotion
        ) {
          const distance = Math.hypot(
            particle.x - pointer.x,
            particle.y - pointer.y
          );

          if (
            distance < interactionRadius
          ) {
            const opacity =
              (
                1 -
                distance / interactionRadius
              ) * 0.3;

            ctx.beginPath();

            ctx.moveTo(
              particle.x,
              particle.y
            );

            ctx.lineTo(
              pointer.x,
              pointer.y
            );

            ctx.strokeStyle =
              `rgba(${color}, ${opacity})`;

            ctx.lineWidth = 0.6;

            ctx.stroke();
          }
        }
      });
    }

    // ==========================================
    // ANIMATION FRAME LOOP
    // ==========================================

    function animate(time: number) {
      animationFrame = 0;

      if (
        !isVisible ||
        document.hidden ||
        reducedMotion
      ) {
        lastTime = 0;
        return;
      }

      const delta = lastTime
        ? Math.min(
            (time - lastTime) / 16.667,
            2
          )
        : 1;

      lastTime = time;

      draw(delta);

      animationFrame =
        window.requestAnimationFrame(animate);
    }

    // ==========================================
    // STOP ANIMATION
    // ==========================================

    function stopAnimation() {
      if (animationFrame) {
        window.cancelAnimationFrame(
          animationFrame
        );
      }

      animationFrame = 0;
      lastTime = 0;
    }

    // ==========================================
    // SYNCHRONIZE ANIMATION STATE
    // ==========================================

    function syncAnimation() {
      stopAnimation();

      draw();

      if (
        isVisible &&
        !document.hidden &&
        !reducedMotion &&
        width > 0 &&
        height > 0
      ) {
        animationFrame =
          window.requestAnimationFrame(
            animate
          );
      }
    }

    // ==========================================
    // RESPONSIVE HIGH-DPI CANVAS
    // TYPESCRIPT NULL-SAFETY FIXED
    // ==========================================

    function resize() {
      const rect =
        canvas.getBoundingClientRect();

      width = Math.max(
        1,
        rect.width
      );

      height = Math.max(
        1,
        rect.height
      );

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(
        width * dpr
      );

      canvas.height = Math.round(
        height * dpr
      );

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      createParticles();

      syncAnimation();
    }

    // ==========================================
    // CURSOR RESPONSIVE SPOTLIGHT
    // TYPESCRIPT NULL-SAFETY FIXED
    // ==========================================

    function handlePointerMove(
      event: MouseEvent
    ) {
      if (reducedMotion) return;

      const rect =
        canvas.getBoundingClientRect();

      pointer.x =
        event.clientX - rect.left;

      pointer.y =
        event.clientY - rect.top;

      // Disable interaction outside the canvas.

      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= width &&
        pointer.y >= 0 &&
        pointer.y <= height;

      if (!pointer.active) {
        resetPointer();
        return;
      }

      section.style.setProperty(
        "--cta-mouse-x",
        `${(pointer.x / width) * 100}%`
      );

      section.style.setProperty(
        "--cta-mouse-y",
        `${(pointer.y / height) * 100}%`
      );
    }

    // ==========================================
    // RESET POINTER POSITION
    // ==========================================

    function resetPointer() {
      pointer.active = false;

      section.style.setProperty(
        "--cta-mouse-x",
        "50%"
      );

      section.style.setProperty(
        "--cta-mouse-y",
        "50%"
      );
    }

    // ==========================================
    // LIGHT / DARK THEME SYNCHRONIZATION
    // ==========================================

    const themeObserver =
      new MutationObserver(() => {
        isLight =
          document.documentElement.dataset.theme ===
          "light";

        draw();
      });

    themeObserver.observe(
      document.documentElement,
      {
        attributes: true,

        attributeFilter: [
          "data-theme",
        ],
      }
    );

    // ==========================================
    // OFFSCREEN ANIMATION OPTIMIZATION
    // ==========================================

    const intersectionObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible =
                entry.isIntersecting;

              section.dataset.ctaVisible =
                String(isVisible);

              syncAnimation();
            },
            {
              threshold: 0.01,
            }
          )
        : null;

    intersectionObserver?.observe(
      section
    );

    if (!intersectionObserver) {
      section.dataset.ctaVisible =
        "true";
    }

    // ==========================================
    // RESPONSIVE RESIZE OBSERVER
    // ==========================================

    const resizeObserver =
      "ResizeObserver" in window
        ? new ResizeObserver(resize)
        : null;

    resizeObserver?.observe(
      canvas
    );

    // ==========================================
    // REDUCED MOTION ACCESSIBILITY
    // ==========================================

    function handleMotionChange() {
      reducedMotion =
        motionPreference.matches;

      resetPointer();

      syncAnimation();
    }

    // ==========================================
    // BROWSER TAB VISIBILITY
    // ==========================================

    function handleVisibilityChange() {
      section.dataset.ctaPageVisible =
        String(!document.hidden);

      if (document.hidden) {
        resetPointer();
      }

      syncAnimation();
    }

    section.dataset.ctaPageVisible =
      String(!document.hidden);

    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    window.addEventListener(
      "resize",
      resize
    );

    section.addEventListener(
      "mousemove",
      handlePointerMove
    );

    section.addEventListener(
      "mouseleave",
      resetPointer
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    // Initialize Canvas

    resize();

    // ==========================================
    // COMPONENT CLEANUP
    // ==========================================

    return () => {
      stopAnimation();

      resizeObserver?.disconnect();

      intersectionObserver?.disconnect();

      themeObserver.disconnect();

      window.removeEventListener(
        "resize",
        resize
      );

      section.removeEventListener(
        "mousemove",
        handlePointerMove
      );

      section.removeEventListener(
        "mouseleave",
        resetPointer
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, []);

  // ================================================
  // MAGNETIC CTA BUTTON
  // ================================================

  function handleMagneticMove(
    event: PointerEvent<HTMLAnchorElement>
  ) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const button =
      event.currentTarget;

    const rect =
      button.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    const moveX = Math.max(
      -12,
      Math.min(12, x * 0.18)
    );

    const moveY = Math.max(
      -8,
      Math.min(8, y * 0.22)
    );

    button.style.setProperty(
      "--magnetic-x",
      `${moveX}px`
    );

    button.style.setProperty(
      "--magnetic-y",
      `${moveY}px`
    );
  }

  // ================================================
  // RESET MAGNETIC BUTTON
  // ================================================

  function resetMagnetic(
    event: PointerEvent<HTMLAnchorElement>
  ) {
    event.currentTarget.style.setProperty(
      "--magnetic-x",
      "0px"
    );

    event.currentTarget.style.setProperty(
      "--magnetic-y",
      "0px"
    );
  }

  // ================================================
  // FINAL CALL TO ACTION UI
  // ================================================

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      className="h-fcta-section"
      aria-labelledby="h-fcta-heading"
    >

      <div className="h-wrap">

        <div className="h-fcta-panel">

          {/* ==================================
              CINEMATIC BACKGROUND
          ================================== */}

          <div
            className="h-fcta-atmosphere"
            aria-hidden="true"
          />

          {/* Interactive Particle Canvas */}

          <canvas
            ref={canvasRef}
            className="h-fcta-canvas"
            aria-hidden="true"
          />

          {/* Cursor Spotlight */}

          <div
            className="h-fcta-spotlight"
            aria-hidden="true"
          />

          {/* Floating Ambient Lighting */}

          <div
            className="h-fcta-glow h-fcta-glow-left"
            aria-hidden="true"
          />

          <div
            className="h-fcta-glow h-fcta-glow-right"
            aria-hidden="true"
          />

          {/* Cinematic Perspective Floor */}

          <div
            className="h-fcta-floor"
            aria-hidden="true"
          />

          {/* Horizon Lighting */}

          <div
            className="h-fcta-horizon"
            aria-hidden="true"
          />

          {/* Animated Orbital Rings */}

          <div
            className="h-fcta-orbits"
            aria-hidden="true"
          >
            {Array.from(
              { length: 5 },
              (_, index) => (
                <span key={index} />
              )
            )}
          </div>

          {/* Decorative Frame */}

          <div
            className="h-fcta-frame"
            aria-hidden="true"
          />

          {/* ==================================
              MAIN CTA CONTENT
          ================================== */}

          <div className="h-fcta-content">

            {/* Section Label */}

            <span className="h-fcta-label">

              <span
                className="h-fcta-indicator"
                aria-hidden="true"
              />

              YOUR NEXT IDEA STARTS HERE

            </span>

            {/* Main Headline */}

            <h2 id="h-fcta-heading">

              Let&apos;s build something

              <br />

              <em>
                worth building.
              </em>

            </h2>

            {/* Supporting Description */}

            <p className="h-fcta-description">

              From your first idea to the final
              product, we bring creativity,
              modern technology and purposeful
              engineering together.
              Let&apos;s create something that
              truly matters.

            </p>

            {/* ==================================
                PUBLIC PROJECT ACTIONS
            ================================== */}

            <div className="h-fcta-actions">

              {/* Primary Magnetic CTA */}

              <Link
                href="/start-project"
                className="h-fcta-magnetic"
                onPointerMove={handleMagneticMove}
                onPointerLeave={resetMagnetic}
                onPointerCancel={resetMagnetic}
              >

                <span className="h-fcta-primary">

                  <span
                    className="h-fcta-button-shine"
                    aria-hidden="true"
                  />

                  <span>
                    Start a Project
                  </span>

                  <ArrowUpRight
                    size={20}
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                </span>

              </Link>

              {/* Smart Budget Estimator CTA */}

              <Link
                href="/#estimate"
                className="h-fcta-secondary"
              >

                <Calculator
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                Estimate your budget

              </Link>

            </div>

            {/* ==================================
                PROJECT TRUST POINTS
            ================================== */}

            <div className="h-fcta-trust">

              {trustPoints.map((item) => (
                <span key={item}>

                  <CheckCircle2
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  {item}

                </span>
              ))}

            </div>

            {/* ==================================
                OFFICIAL HS404 TAGLINE
            ================================== */}

            <div className="h-fcta-tagline">

              <span aria-hidden="true" />

              <p>
                Ideas Without Expensive Exceptions.
              </p>

              <span aria-hidden="true" />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
