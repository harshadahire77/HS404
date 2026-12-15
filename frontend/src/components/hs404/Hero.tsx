
"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "../../app/hs404-cinematic-hero.css";

// ==========================================
// PARTICLE CONFIGURATION
// ==========================================

const TAU = Math.PI * 2;

const COUNT = 1680;
const BRAND_COUNT = 840;
const TOTAL = COUNT + BRAND_COUNT;

// Animation timing

const HOLD = 1.65;
const BURST = 0.42;
const CLOUD = 0.13;
const FORM = 0.60;

const CYCLE = HOLD + BURST + CLOUD + FORM;

// Orbit, Wave, DNA, Cube, Torus, Vortex, Infinity

const ORDER = [0, 1, 2, 3, 5, 6, 4] as const;
const SHAPES = ORDER.length;

type Point = {
  x: number;
  y: number;
  z: number;
};

const smooth = (x: number) =>
  x * x * (3 - 2 * x);

const mix = (a: number, b: number, t: number) =>
  a + (b - a) * t;

// ==========================================
// PARTICLE UTILITIES
// ==========================================

function random(seed: number) {
  const n =
    Math.sin(seed * 127.1 + 311.7) * 43758.5453123;

  return n - Math.floor(n);
}

function rotate(
  p: Point,
  a: number,
  b: number
): Point {
  const x =
    p.x * Math.cos(a) +
    p.z * Math.sin(a);

  const z =
    p.z * Math.cos(a) -
    p.x * Math.sin(a);

  return {
    x,

    y:
      p.y * Math.cos(b) -
      z * Math.sin(b),

    z:
      p.y * Math.sin(b) +
      z * Math.cos(b),
  };
}

// ==========================================
// HS404 PARTICLE TEXT GENERATOR
// ==========================================

function makeWord(): Point[] {
  const c = document.createElement("canvas");

  c.width = 720;
  c.height = 220;

  const g = c.getContext("2d");

  if (!g) return [];

  g.font = "900 170px Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#fff";

  g.fillText("HS404", 360, 110, 685);

  const pixels = g.getImageData(
    0,
    0,
    720,
    220
  ).data;

  const points: Point[] = [];

  for (let y = 0; y < 220; y += 3) {
    for (let x = 0; x < 720; x += 3) {
      if (
        pixels[(y * 720 + x) * 4 + 3] > 160
      ) {
        points.push({
          x: ((x - 360) / 360) * 0.86,
          y: ((y - 110) / 360) * 0.86,
          z: 0,
        });
      }
    }
  }

  if (!points.length) return points;

  // Normalize text dimensions

  const minX = Math.min(
    ...points.map((p) => p.x)
  );

  const maxX = Math.max(
    ...points.map((p) => p.x)
  );

  const minY = Math.min(
    ...points.map((p) => p.y)
  );

  const maxY = Math.max(
    ...points.map((p) => p.y)
  );

  const scale =
    1.84 / Math.max(maxX - minX, 0.001);

  for (const p of points) {
    p.x =
      (p.x - (minX + maxX) / 2) * scale;

    p.y =
      (p.y - (minY + maxY) / 2) * scale;
  }

  // Shuffle particles for natural destruction

  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(
      random(i + 9421) * (i + 1)
    );

    [points[i], points[j]] = [
      points[j],
      points[i],
    ];
  }

  return points;
}

// ==========================================
// ADVANCED PARTICLE MORPHING
// ==========================================

function ParticleMorph() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const word = makeWord();

    // Generate shape and branding particles

    const particles = Array.from(
      { length: TOTAL },
      (_, i) => {
        const a =
          random(i * 7 + 1) * TAU;

        const y =
          random(i * 7 + 2) * 2 - 1;

        const r = Math.sqrt(1 - y * y);

        return {
          a,
          y,
          r,

          seed: random(i * 7 + 3),

          scatter: {
            x:
              (random(i * 7 + 4) * 2 - 1) *
              1.12,

            y:
              (random(i * 7 + 5) * 2 - 1) *
              0.92,

            z:
              (random(i * 7 + 6) * 2 - 1) *
              0.8,
          },
        };
      }
    );

    let w = 0;
    let h = 0;

    let frame = 0;
    let last = 0;
    let elapsed = 0;

    let visible = true;
    let light = false;

    const readTheme = () => {
      light =
        document.documentElement.dataset.theme ===
        "light";
    };

    // ========================================
    // GENERATE PARTICLE SHAPES
    // ========================================

    function shapePose(
      shape: number,
      i: number,
      t: number
    ): Point {
      const p = particles[i];

      switch (shape) {
        // ====================================
        // 01 — DIGITAL ORBIT
        // ====================================

        case 0: {
          // Rotating orbital ring

          if (i >= 1400) {
            const a =
              ((i - 1400) / (COUNT - 1400)) *
                TAU +
              t * 0.7;

            return rotate(
              {
                x: 0.91 * Math.cos(a),
                y: 0.91 * Math.sin(a),
                z: 0,
              },
              -0.18,
              1.05
            );
          }

          // Rotating sphere

          const y =
            1 - (2 * (i + 0.5)) / 1400;

          const r = Math.sqrt(1 - y * y);

          const a =
            i * 2.399963 + t * 0.85;

          return rotate(
            {
              x: 0.69 * r * Math.cos(a),
              y: 0.69 * y,
              z: 0.69 * r * Math.sin(a),
            },
            0,
            0.18
          );
        }

        // ====================================
        // 02 — DIGITAL WAVE
        // ====================================

        case 1: {
          const u =
            ((i % 56) / 55) * 2 - 1;

          const v =
            (Math.floor(i / 56) / 29) *
              2 -
            1;

          return {
            x: u * 0.76 + v * 0.17,

            y:
              v * 0.34 -
              u * 0.13 -
              0.2 *
                Math.sin(
                  u * 5 + v * 2.3 - t * 1.7
                ) -
              0.09 *
                Math.cos(
                  u * 8 - v * 3 + t
                ),

            z: v * 0.45,
          };
        }

        // ====================================
        // 03 — DNA DOUBLE HELIX
        // ====================================

        case 2: {
          const k = i % 280;

          const y =
            (i < 1120
              ? k / 279
              : Math.floor(
                  (i - 1120) / 20
                ) / 27) *
              1.5 -
            0.75;

          const a = y * 7.8 + t * 1.4;

          const s =
            i < 1120
              ? (Math.floor(i / 280) % 2
                  ? -1
                  : 1) *
                (Math.floor(i / 560)
                  ? 0.94
                  : 1.06)
              : (((i - 1120) % 20) / 19) *
                  2 -
                1;

          return rotate(
            {
              x: Math.cos(a) * 0.4 * s,
              y,
              z: Math.sin(a) * 0.4 * s,
            },
            0,
            -0.25
          );
        }

        // ====================================
        // 04 — ROTATING TECH CUBE
        // ====================================

        case 3: {
          const face = Math.floor(i / 280);

          const j = i % 280;

          const u =
            ((j % 20) / 19) * 2 - 1;

          const v =
            (Math.floor(j / 20) / 13) *
              2 -
            1;

          const s =
            face % 2 ? -0.51 : 0.51;

          const cubePoint =
            face < 2
              ? {
                  x: s,
                  y: u * 0.51,
                  z: v * 0.51,
                }
              : face < 4
                ? {
                    x: u * 0.51,
                    y: s,
                    z: v * 0.51,
                  }
                : {
                    x: u * 0.51,
                    y: v * 0.51,
                    z: s,
                  };

          return rotate(
            cubePoint,
            t * 0.9 + 0.45,
            -0.35
          );
        }

        // ====================================
        // 05 — ENERGY TORUS
        // ====================================

        case 5: {
          const u =
            ((i % 70) / 70) * TAU +
            t * 0.65;

          const v =
            (Math.floor(i / 70) / 24) *
              TAU +
            t * 0.9;

          const radius =
            0.53 + 0.23 * Math.cos(v);

          return rotate(
            {
              x: radius * Math.cos(u),

              y: 0.23 * Math.sin(v),

              z: radius * Math.sin(u),
            },
            t * 0.55,
            0.9 + 0.16 * Math.sin(t)
          );
        }

        // ====================================
        // 06 — SPIRAL VORTEX
        // ====================================

        case 6: {
          const arm = i % 4;

          const radius =
            Math.sqrt(
              (Math.floor(i / 4) + 0.5) /
                (COUNT / 4)
            ) * 0.83;

          const a =
            (arm * TAU) / 4 +
            radius * 7.8 -
            t * 1.25 +
            (p.seed - 0.5) * 0.55;

          return rotate(
            {
              x: Math.cos(a) * radius,

              y: Math.sin(a) * radius,

              z:
                p.y * 0.12 +
                0.18 * (1 - radius),
            },
            0.18 * Math.sin(t),
            0.25
          );
        }

        // ====================================
        // 07 — INFINITY LOOP
        // ====================================

        default: {
          const a =
            ((i % 140) / 140) * TAU +
            t * 0.32;

          const band =
            (Math.floor(i / 140) / 11) *
              2 -
            1;

          const d =
            1 + Math.sin(a) ** 2;

          return rotate(
            {
              x:
                (0.92 * Math.cos(a)) / d +
                band * 0.055 * Math.cos(a),

              y:
                (0.92 *
                  Math.sin(a) *
                  Math.cos(a)) /
                  d +
                band * 0.055,

              z:
                0.18 *
                  Math.sin(a * 2 + t * 1.2) +
                band * 0.1,
            },
            0.35 * Math.sin(t * 0.8),
            -0.12
          );
        }
      }
    }

    // ========================================
    // HS404 BRAND IN EVERY ANIMATION
    // ========================================

    function pose(
      shape: number,
      i: number,
      t: number
    ): Point {
      // Main shape particles

      if (i < COUNT) {
        const p = shapePose(shape, i, t);

        return {
          x: p.x * 0.82,
          y: p.y * 0.78 - 0.22,
          z: p.z * 0.85,
        };
      }

      // HS404 text particles

      const j = i - COUNT;

      const p = particles[i];

      const g = word.length
        ? word[
            Math.floor(
              (j / BRAND_COUNT) *
                word.length
            )
          ]
        : {
            x: p.r * Math.cos(p.a),
            y: p.y * 0.2,
            z: 0,
          };

      return {
        x:
          g.x * 0.83 +
          0.0025 *
            Math.sin(t * 2.4 + i),

        y:
          0.69 +
          g.y * 0.83 +
          0.0025 *
            Math.cos(t * 2.4 + i),

        z:
          0.035 +
          0.018 *
            Math.sin(
              t * 1.7 + g.x * 5 + shape
            ),
      };
    }

    // ========================================
    // PARTICLE RENDERING ENGINE
    // ========================================

    function draw(now: number) {
      if (!w || !h || !ctx) return;

      if (last && !reduced.matches) {
        elapsed +=
          Math.min(now - last, 100) *
          0.001;
      }

      last = now;

      const t = reduced.matches
        ? 0
        : elapsed;

      const index =
        Math.floor(t / CYCLE) % SHAPES;

      const shape = ORDER[index];

      const phase = t % CYCLE;

      const next =
        ORDER[(index + 1) % SHAPES];

      const cx = w * 0.5;
      const cy = h * 0.49;

      const scale = Math.min(
        w * 0.43,
        h * 0.43
      );

      // Dynamic theme colours

      const rgb = light
        ? "35,122,91"
        : "100,231,181";

      ctx.clearRect(0, 0, w, h);

      // ======================================
      // AMBIENT ENERGY GLOW
      // ======================================

      const glow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        scale * 1.35
      );

      glow.addColorStop(
        0,
        `rgba(${rgb},${light ? 0.08 : 0.12})`
      );

      glow.addColorStop(
        1,
        `rgba(${rgb},0)`
      );

      ctx.fillStyle = glow;

      ctx.fillRect(0, 0, w, h);

      // Batch drawing for better performance

      const buckets: {
        x: number;
        y: number;
        r: number;
      }[][] = Array.from(
        { length: 8 },
        () => []
      );

      const streaks: {
        x: number;
        y: number;
        dx: number;
        dy: number;
      }[] = [];

      const moving = phase >= HOLD;

      const stride = w < 360 ? 2 : 1;

      // ======================================
      // PARTICLE DESTRUCTION + REFORMATION
      // ======================================

      for (let i = 0; i < TOTAL; i++) {
        const isBrand = i >= COUNT;

        // Mobile performance optimization

        if (
          !isBrand &&
          i % stride !== 0
        ) {
          continue;
        }

        const p = particles[i];

        let a = pose(shape, i, t);

        let energy = 0;

        let vx = 0;
        let vy = 0;

        if (moving) {
          const bursting =
            phase < HOLD + BURST;

          const dispersing =
            phase <
            HOLD + BURST + CLOUD;

          const cloud = rotate(
            p.scatter,
            t * 0.55 + index * 0.67,
            0.08
          );

          // Both shape and HS404 text
          // pass through the same particle cloud

          const from = bursting
            ? a
            : cloud;

          const to = dispersing
            ? cloud
            : pose(next, i, t);

          const raw = bursting
            ? (phase - HOLD) / BURST
            : dispersing
              ? 1
              : (phase -
                  HOLD -
                  BURST -
                  CLOUD) /
                FORM;

          const k = smooth(
            Math.max(
              0,
              Math.min(1, raw)
            )
          );

          const bend =
            Math.sin(k * Math.PI);

          // Different transition directions

          const twist =
            index % 3 === 0
              ? 0.3
              : index % 3 === 1
                ? -0.24
                : 0.12;

          a = {
            x:
              mix(from.x, to.x, k) +
              Math.cos(p.a + t * 3) *
                bend *
                twist,

            y:
              mix(from.y, to.y, k) +
              Math.sin(p.a + t * 3) *
                bend *
                twist,

            z:
              mix(from.z, to.z, k) +
              p.y * bend * 0.22,
          };

          energy = bursting
            ? k
            : dispersing
              ? 1
              : 1 - k;

          vx =
            (to.x - from.x) * bend;

          vy =
            (to.y - from.y) * bend;
        }

        // ====================================
        // THREE-DIMENSIONAL PERSPECTIVE
        // ====================================

        const perspective =
          1 / (1 - a.z * 0.2);

        const x =
          cx +
          a.x * scale * perspective;

        const y =
          cy +
          a.y * scale * perspective;

        // Dynamic particle brightness

        const pulse =
          0.5 +
          0.5 *
            Math.sin(
              t * 2.2 + p.seed * TAU
            );

        const brightness = Math.max(
          0,
          Math.min(
            5,
            Math.floor(
              (0.48 +
                a.z * 0.27 +
                p.seed * 0.2 +
                pulse * 0.09) *
                6
            )
          )
        );

        // Brighter particles for HS404 text

        const bucket =
          isBrand && energy < 0.3
            ? p.seed > 0.65
              ? 7
              : 6
            : brightness;

        const size = isBrand
          ? Math.max(
              0.58,
              Math.min(
                1.45,
                scale * 0.006
              )
            )
          : 0.65 + p.seed * 0.9;

        buckets[bucket].push({
          x,
          y,

          r:
            (size + energy * 0.22) *
            perspective,
        });

        // Particle motion trails

        if (
          moving &&
          i % 7 === 0 &&
          Math.abs(vx) + Math.abs(vy) >
            0.03
        ) {
          streaks.push({
            x,
            y,
            dx: vx * scale * 0.045,
            dy: vy * scale * 0.045,
          });
        }
      }

      // ======================================
      // DRAW PARTICLE MOTION STREAKS
      // ======================================

      if (streaks.length) {
        ctx.strokeStyle = `rgba(${rgb},${
          light ? 0.24 : 0.3
        })`;

        ctx.lineWidth = 0.8;

        ctx.beginPath();

        for (const p of streaks) {
          ctx.moveTo(p.x, p.y);

          ctx.lineTo(
            p.x - p.dx,
            p.y - p.dy
          );
        }

        ctx.stroke();
      }

      // ======================================
      // DRAW ALL PARTICLES
      // ======================================

      for (
        let i = 0;
        i < buckets.length;
        i++
      ) {
        const ink =
          i >= 6
            ? light
              ? "20,85,62"
              : i === 7
                ? "230,255,245"
                : "146,244,205"
            : !light && i === 5
              ? "220,255,240"
              : rgb;

        const alpha =
          i >= 6
            ? 0.96
            : (light ? 0.22 : 0.15) +
              i * 0.14;

        ctx.fillStyle =
          `rgba(${ink},${alpha})`;

        ctx.beginPath();

        for (const p of buckets[i]) {
          ctx.moveTo(
            p.x + p.r,
            p.y
          );

          ctx.arc(
            p.x,
            p.y,
            p.r,
            0,
            TAU
          );
        }

        ctx.fill();
      }
    }

    // ========================================
    // ANIMATION LOOP
    // ========================================

    function loop(now: number) {
      frame = 0;

      if (
        !visible ||
        document.hidden ||
        reduced.matches
      ) {
        return;
      }

      draw(now);

      frame =
        requestAnimationFrame(loop);
    }

    function sync() {
      cancelAnimationFrame(frame);

      frame = 0;
      last = 0;

      draw(performance.now());

      if (
        visible &&
        !document.hidden &&
        !reduced.matches
      ) {
        frame =
          requestAnimationFrame(loop);
      }
    }

    // ========================================
    // RESPONSIVE CANVAS
    // ========================================

    function resize() {
      if (!canvas || !ctx) return;

      const rect =
        canvas.getBoundingClientRect();

      w = rect.width;
      h = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width =
        Math.round(w * dpr);

      canvas.height =
        Math.round(h * dpr);

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      sync();
    }

    readTheme();

    // Responsive dimensions

    const ro = new ResizeObserver(
      resize
    );

    ro.observe(canvas);

    // Pause when outside viewport

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        sync();
      }
    );

    io.observe(canvas);

    // Observe light and dark mode

    const mo = new MutationObserver(
      () => {
        readTheme();

        sync();
      }
    );

    mo.observe(
      document.documentElement,
      {
        attributes: true,

        attributeFilter: [
          "data-theme",
        ],
      }
    );

    reduced.addEventListener(
      "change",
      sync
    );

    document.addEventListener(
      "visibilitychange",
      sync
    );

    resize();

    // Cleanup

    return () => {
      cancelAnimationFrame(frame);

      ro.disconnect();
      io.disconnect();
      mo.disconnect();

      reduced.removeEventListener(
        "change",
        sync
      );

      document.removeEventListener(
        "visibilitychange",
        sync
      );
    };
  }, []);

  return (
    <canvas
      className="hc-particles"
      ref={ref}
      aria-hidden="true"
    />
  );
}

// ==========================================
// MAIN HS404 CINEMATIC HERO
// ==========================================

export default function Hero() {
  return (
    <section
      id="home"
      className="hc-hero"
      aria-labelledby="hc-title"
    >
      {/* Cinematic Background */}

      <div
        className="hc-atmosphere"
        aria-hidden="true"
      >
        <div className="hc-horizon" />

        <div className="hc-floor" />
      </div>

      <div className="h-wrap hc-inner">

        {/* =================================
            LEFT SIDE — HERO CONTENT
        ================================= */}

        <div className="hc-copy">

          {/* Studio Badge */}

          <a
            href="#about"
            className="hc-badge"
          >
            <span>HS404</span>

            Independent digital studio

            <ArrowUpRight size={13} />
          </a>

          {/* Main Heading */}

          <h1 id="hc-title">
            Your imagination.

            <br />

            <em>
              Our

              <br className="hc-break" />

              {" "}implementation.
            </em>
          </h1>

          {/* Description */}

          <p>
            We build websites, mobile apps,
            AI solutions and custom software
            around your vision, your
            requirements and your budget.
          </p>

          {/* CTA Buttons */}

          <div className="hc-actions">

            <a
              className="hc-primary"
              href="#contact"
            >
              Start a project

              <ArrowRight size={18} />
            </a>

            <a
              className="hc-secondary"
              href="#work"
            >
              Explore our work

              <ArrowUpRight size={16} />
            </a>

          </div>

          {/* Official Tagline */}

          <span className="hc-tagline">
            Ideas Without Expensive Exceptions.
          </span>

        </div>

        {/* =================================
            RIGHT SIDE — ADVANCED ANIMATION
        ================================= */}

        <div className="hc-stage">

          <ParticleMorph />

          <div className="hc-stage-top">

            <span className="hc-live" />

            DIGITAL STUDIO / 404

          </div>

          <div className="hc-stage-bottom">

            <span>H × S</span>

            <span>
              Two minds. Infinite possibilities.
            </span>

          </div>

        </div>

        {/* =================================
            STUDIO METRICS
        ================================= */}

        <div className="hc-metrics">

          <div>
            <strong>02</strong>

            <span>
              Engineering students
            </span>
          </div>

          <div>
            <strong>01</strong>

            <span>Shared vision</span>
          </div>

          <div>
            <strong>∞</strong>

            <span>Possibilities</span>
          </div>

        </div>

      </div>
    </section>
  );
}
