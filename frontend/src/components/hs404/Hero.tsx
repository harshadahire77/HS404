"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import "../../app/hs404-cinematic-hero.css";

/* =====================================================
   PARTICLE ENGINE CONFIGURATION
===================================================== */

const TAU = Math.PI * 2;
const PARTICLE_COUNT = 1680;

const HOLD_DURATION = 2.2;
const MORPH_DURATION = 1.1;

const CYCLE_DURATION =
  HOLD_DURATION + MORPH_DURATION;

const scenes = [
  "Digital Orbit",
  "Digital Wave",
  "DNA Helix",
  "Tech Cube",
  "Energy Torus",
  "Spiral Vortex",
  "Infinity Loop",
  "HS404 Formation",
];

type Point = {
  x: number;
  y: number;
  z: number;
};

type Particle = {
  seed: number;
  angle: number;
  scatter: Point;
};

/* =====================================================
   UTILITIES
===================================================== */

function random(seed: number) {
  const value =
    Math.sin(seed * 127.1 + 311.7) *
    43758.5453123;

  return value - Math.floor(value);
}

function clamp(
  value: number,
  min = 0,
  max = 1
) {
  return Math.max(
    min,
    Math.min(max, value)
  );
}

function smooth(value: number) {
  const t = clamp(value);

  return t * t * (3 - 2 * t);
}

function mix(
  a: number,
  b: number,
  t: number
) {
  return a + (b - a) * t;
}

/* =====================================================
   THREE-DIMENSIONAL ROTATION
===================================================== */

function rotate(
  point: Point,
  angleY: number,
  angleX: number
): Point {
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);

  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);

  const x =
    point.x * cosY +
    point.z * sinY;

  const z =
    point.z * cosY -
    point.x * sinY;

  return {
    x,

    y:
      point.y * cosX -
      z * sinX,

    z:
      point.y * sinX +
      z * cosX,
  };
}

/* =====================================================
   HS404 PARTICLE TEXT
===================================================== */

function createWordPoints(): Point[] {
  const canvas =
    document.createElement("canvas");

  canvas.width = 800;
  canvas.height = 240;

  const ctx = canvas.getContext("2d");

  if (!ctx) return [];

  ctx.font =
    "900 172px Arial, sans-serif";

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";

  ctx.fillText(
    "HS404",
    400,
    120,
    740
  );

  const pixels =
    ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    ).data;

  const points: Point[] = [];

  for (
    let y = 0;
    y < canvas.height;
    y += 3
  ) {
    for (
      let x = 0;
      x < canvas.width;
      x += 3
    ) {
      const alpha =
        pixels[
          (y * canvas.width + x) *
            4 +
            3
        ];

      if (alpha > 150) {
        points.push({
          x: (x - 400) / 400,

          y: (y - 120) / 400,

          z: 0,
        });
      }
    }
  }

  return points;
}

/* =====================================================
   SHAPE GENERATOR
===================================================== */

function getShape(
  scene: number,
  index: number,
  time: number,
  particle: Particle,
  wordPoints: Point[]
): Point {
  const progress =
    index / PARTICLE_COUNT;

  switch (scene) {
    /* DIGITAL ORBIT */

    case 0: {
      if (index >= 1400) {
        const angle =
          ((index - 1400) / 280) *
            TAU +
          time * 0.5;

        return rotate(
          {
            x: Math.cos(angle) * 0.91,
            y: Math.sin(angle) * 0.91,
            z: 0,
          },
          0.4,
          0.95
        );
      }

      const y =
        1 -
        (2 * (index + 0.5)) / 1400;

      const radius =
        Math.sqrt(1 - y * y);

      const angle =
        index * 2.399963 +
        time * 0.45;

      return {
        x:
          radius *
          Math.cos(angle) *
          0.71,

        y: y * 0.71,

        z:
          radius *
          Math.sin(angle) *
          0.71,
      };
    }

    /* DIGITAL WAVE */

    case 1: {
      const u =
        ((index % 56) / 55) * 2 - 1;

      const v =
        (Math.floor(index / 56) /
          29) *
          2 -
        1;

      return {
        x: u * 0.85 + v * 0.12,

        y:
          v * 0.35 +
          Math.sin(
            u * 5.5 +
              v * 2 -
              time * 1.8
          ) *
            0.16,

        z: v * 0.45,
      };
    }

    /* DNA DOUBLE HELIX */

    case 2: {
      const segment = index % 280;

      const y =
        (segment / 279) * 1.65 -
        0.825;

      const angle =
        y * 8 + time * 1.15;

      const strand =
        Math.floor(index / 280) % 2
          ? -1
          : 1;

      const radius =
        index < 1120
          ? 0.42
          : 0.42 *
            (particle.seed * 2 - 1);

      return {
        x:
          Math.cos(angle) *
          radius *
          strand,

        y,

        z:
          Math.sin(angle) *
          radius *
          strand,
      };
    }

    /* TECHNOLOGY CUBE */

    case 3: {
      const face =
        Math.floor(index / 280);

      const local = index % 280;

      const u =
        ((local % 20) / 19) * 2 - 1;

      const v =
        (Math.floor(local / 20) /
          13) *
          2 -
        1;

      const side =
        face % 2 ? -0.53 : 0.53;

      let point: Point;

      if (face < 2) {
        point = {
          x: side,
          y: u * 0.53,
          z: v * 0.53,
        };
      } else if (face < 4) {
        point = {
          x: u * 0.53,
          y: side,
          z: v * 0.53,
        };
      } else {
        point = {
          x: u * 0.53,
          y: v * 0.53,
          z: side,
        };
      }

      return rotate(
        point,
        time * 0.5 + 0.5,
        -0.35
      );
    }

    /* ENERGY TORUS */

    case 4: {
      const u =
        ((index % 70) / 70) *
          TAU +
        time * 0.4;

      const v =
        (Math.floor(index / 70) /
          24) *
          TAU;

      const radius =
        0.53 + 0.23 * Math.cos(v);

      return rotate(
        {
          x: radius * Math.cos(u),

          y: 0.23 * Math.sin(v),

          z: radius * Math.sin(u),
        },
        time * 0.35,
        0.9
      );
    }

    /* SPIRAL VORTEX */

    case 5: {
      const arm = index % 4;

      const radius =
        Math.sqrt(progress) * 0.85;

      const angle =
        (arm * TAU) / 4 +
        radius * 8 -
        time * 0.8;

      return rotate(
        {
          x: Math.cos(angle) * radius,

          y: Math.sin(angle) * radius,

          z:
            (particle.seed - 0.5) *
            0.28,
        },
        0.18,
        0.25
      );
    }

    /* INFINITY LOOP */

    case 6: {
      const angle =
        progress * TAU * 12 +
        time * 0.25;

      const denominator =
        1 + Math.sin(angle) ** 2;

      const thickness =
        (particle.seed - 0.5) *
        0.11;

      return {
        x:
          (0.85 * Math.cos(angle)) /
            denominator +
          thickness,

        y:
          (0.85 *
            Math.sin(angle) *
            Math.cos(angle)) /
            denominator +
          thickness,

        z:
          Math.sin(angle * 2) *
          0.14,
      };
    }

    /* HS404 BRAND FORMATION */

    default: {
      if (!wordPoints.length) {
        return {
          x: progress * 1.7 - 0.85,
          y: 0,
          z: 0,
        };
      }

      const point =
        wordPoints[
          Math.min(
            wordPoints.length - 1,

            Math.floor(
              progress *
                wordPoints.length
            )
          )
        ];

      return {
        x:
          point.x +
          Math.sin(time + index) *
            0.002,

        y:
          point.y +
          Math.cos(time + index) *
            0.002,

        z:
          Math.sin(
            time * 1.4 +
              point.x * 4
          ) *
          0.025,
      };
    }
  }
}

/* =====================================================
   HERITAGE PARTICLE ENGINE
===================================================== */

function ParticleMorph() {
  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const stageRef =
    useRef<HTMLDivElement>(null);

  const labelRef =
    useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = canvasRef.current;
    const container = stageRef.current;

    if (!target || !container) return;

    const context =
      target.getContext("2d");

    if (!context) return;

    const canvas: HTMLCanvasElement =
      target;

    const ctx: CanvasRenderingContext2D =
      context;

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    const wordPoints =
      createWordPoints();

    const particles: Particle[] =
      Array.from(
        {
          length: PARTICLE_COUNT,
        },

        (_, index) => ({
          seed: random(index + 1),

          angle:
            random(index + 100) * TAU,

          scatter: {
            x:
              random(index + 200) *
                2 -
              1,

            y:
              random(index + 300) *
                2 -
              1,

            z:
              random(index + 400) *
                2 -
              1,
          },
        })
      );

    let width = 0;
    let height = 0;

    let animationFrame = 0;

    let lastTime = 0;
    let elapsed = 0;

    let visible = true;
    let light = false;

    let lastScene = -1;

    const pointer = {
      x: 0,
      y: 0,
    };

    const rotation = {
      x: 0,
      y: 0,
    };

    /* =========================================
       DYNAMIC THEME
    ========================================= */

    function readTheme() {
      light =
        document.documentElement
          .dataset.theme === "light";
    }

    /* =========================================
       POINTER INTERACTION
    ========================================= */

    function handlePointerMove(
      event: globalThis.PointerEvent
    ) {
      if (
        event.pointerType !== "mouse" ||
        reducedMotion.matches
      ) {
        return;
      }

      const rect =
        container!.getBoundingClientRect();

      pointer.x =
        ((event.clientX - rect.left) /
          Math.max(rect.width, 1) -
          0.5) *
        0.65;

      pointer.y =
        ((event.clientY - rect.top) /
          Math.max(rect.height, 1) -
          0.5) *
        0.45;
    }

    function resetPointer() {
      pointer.x = 0;
      pointer.y = 0;
    }

    /* =========================================
       PARTICLE RENDERING
    ========================================= */

    function draw(now: number) {
      if (!width || !height) return;

      if (
        lastTime &&
        !reducedMotion.matches
      ) {
        elapsed +=
          Math.min(
            now - lastTime,
            80
          ) / 1000;
      }

      lastTime = now;

      const time =
        reducedMotion.matches
          ? 0
          : elapsed;

      const scene =
        reducedMotion.matches
          ? scenes.length - 1
          : Math.floor(
              time / CYCLE_DURATION
            ) % scenes.length;

      const nextScene =
        (scene + 1) % scenes.length;

      const phase =
        time % CYCLE_DURATION;

      const morph = smooth(
        (phase - HOLD_DURATION) /
          MORPH_DURATION
      );

      const currentLabel =
        morph > 0.5
          ? nextScene
          : scene;

      if (lastScene !== currentLabel) {
        lastScene = currentLabel;

        if (labelRef.current) {
          labelRef.current.textContent =
            scenes[currentLabel];
        }
      }

      /* ======================================
         HERITAGE COLOR PALETTE
      ====================================== */

      const primary = light
        ? "185,56,32"
        : "255,121,89";

      const highlight = light
        ? "120,48,28"
        : "255,192,135";

      const secondary = light
        ? "148,113,81"
        : "230,185,138";

      const centerX = width * 0.5;

      const centerY = height * 0.5;

      const scale = Math.min(
        width * 0.46,
        height * 0.46
      );

      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      /* Ambient Glow */

      const glow =
        ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          scale * 1.3
        );

      glow.addColorStop(
        0,
        `rgba(${primary},${
          light ? 0.055 : 0.1
        })`
      );

      glow.addColorStop(
        1,
        `rgba(${primary},0)`
      );

      ctx.fillStyle = glow;

      ctx.fillRect(
        0,
        0,
        width,
        height
      );

      /* Outer Energy Ring */

      ctx.beginPath();

      ctx.arc(
        centerX,
        centerY,
        scale,
        0,
        TAU
      );

      ctx.strokeStyle =
        `rgba(${secondary},0.16)`;

      ctx.lineWidth = 0.8;

      ctx.stroke();

      /* Smooth Mouse Rotation */

      rotation.x = mix(
        rotation.x,
        pointer.x,
        0.06
      );

      rotation.y = mix(
        rotation.y,
        pointer.y,
        0.06
      );

      /* Group Particles */

      const buckets: {
        x: number;
        y: number;
        radius: number;
      }[][] = Array.from(
        { length: 6 },
        () => []
      );

      const stride =
        width < 400 ? 2 : 1;

      /* ======================================
         MORPHING PARTICLES
      ====================================== */

      for (
        let index = 0;
        index < PARTICLE_COUNT;
        index += stride
      ) {
        const particle =
          particles[index];

        const from = getShape(
          scene,
          index,
          time,
          particle,
          wordPoints
        );

        const to =
          morph > 0
            ? getShape(
                nextScene,
                index,
                time,
                particle,
                wordPoints
              )
            : from;

        const burst =
          Math.sin(
            morph * Math.PI
          ) * 0.42;

        const point: Point = {
          x:
            mix(
              from.x,
              to.x,
              morph
            ) +
            particle.scatter.x *
              burst,

          y:
            mix(
              from.y,
              to.y,
              morph
            ) +
            particle.scatter.y *
              burst,

          z:
            mix(
              from.z,
              to.z,
              morph
            ) +
            particle.scatter.z *
              burst,
        };

        const rotated = rotate(
          point,
          rotation.x,
          rotation.y
        );

        /* Perspective Projection */

        const perspective =
          1 /
          (1 - rotated.z * 0.23);

        const x =
          centerX +
          rotated.x *
            scale *
            perspective;

        const y =
          centerY +
          rotated.y *
            scale *
            perspective;

        const pulse =
          0.5 +
          Math.sin(
            time * 1.8 +
              particle.angle
          ) *
            0.5;

        const radius =
          (0.7 +
            particle.seed * 0.95 +
            pulse * 0.18) *
          perspective;

        const brightness = Math.min(
          5,
          Math.max(
            0,
            Math.floor(
              (
                0.45 +
                particle.seed * 0.45 +
                rotated.z * 0.2
              ) * 6
            )
          )
        );

        buckets[brightness].push({
          x,
          y,
          radius,
        });
      }

      /* ======================================
         RENDER ALL PARTICLES
      ====================================== */

      for (
        let index = 0;
        index < buckets.length;
        index++
      ) {
        const color =
          index === 5
            ? highlight
            : index === 4
              ? secondary
              : primary;

        const alpha = Math.min(
          1,

          (light ? 0.25 : 0.2) +
            index * 0.15
        );

        ctx.fillStyle =
          `rgba(${color},${alpha})`;

        ctx.beginPath();

        for (const point of buckets[index]) {
          ctx.moveTo(
            point.x + point.radius,
            point.y
          );

          ctx.arc(
            point.x,
            point.y,
            point.radius,
            0,
            TAU
          );
        }

        ctx.fill();
      }
    }

    /* =========================================
       ANIMATION LOOP
    ========================================= */

    function animate(now: number) {
      animationFrame = 0;

      if (
        document.hidden ||
        !visible ||
        reducedMotion.matches
      ) {
        return;
      }

      draw(now);

      animationFrame =
        requestAnimationFrame(animate);
    }

    function syncAnimation() {
      cancelAnimationFrame(
        animationFrame
      );

      animationFrame = 0;
      lastTime = 0;

      draw(performance.now());

      if (
        visible &&
        !document.hidden &&
        !reducedMotion.matches
      ) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    /* =========================================
       RESPONSIVE CANVAS
    ========================================= */

    function resize() {
      const rect =
        canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      if (!width || !height) return;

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

      syncAnimation();
    }

    /* =========================================
       OBSERVERS
    ========================================= */

    const resizeObserver =
      new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    const intersectionObserver =
      new IntersectionObserver(
        ([entry]) => {
          visible =
            entry.isIntersecting;

          syncAnimation();
        }
      );

    intersectionObserver.observe(
      container
    );

    const themeObserver =
      new MutationObserver(() => {
        readTheme();
        syncAnimation();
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

    container.addEventListener(
      "pointermove",
      handlePointerMove
    );

    container.addEventListener(
      "pointerleave",
      resetPointer
    );

    reducedMotion.addEventListener(
      "change",
      syncAnimation
    );

    document.addEventListener(
      "visibilitychange",
      syncAnimation
    );

    readTheme();

    resize();

    /* =========================================
       CLEANUP
    ========================================= */

    return () => {
      cancelAnimationFrame(
        animationFrame
      );

      resizeObserver.disconnect();

      intersectionObserver.disconnect();

      themeObserver.disconnect();

      container.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      container.removeEventListener(
        "pointerleave",
        resetPointer
      );

      reducedMotion.removeEventListener(
        "change",
        syncAnimation
      );

      document.removeEventListener(
        "visibilitychange",
        syncAnimation
      );
    };
  }, []);

  return (
    <div
      className="hc-stage"
      ref={stageRef}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="hc-particles"
      />

      <div className="hc-stage-top">
        <span className="hc-live" />

        3D MORPH ENGINE
      </div>

      <div className="hc-stage-bottom">
        <span ref={labelRef}>
          Digital Orbit
        </span>

        <span>H × S</span>
      </div>
    </div>
  );
}

/* =====================================================
   ANIMATED STUDIO STATISTICS
===================================================== */

const statistics = [
  {
    value: 20,
    label: "Digital Services",
  },

  {
    value: 11,
    label: "Portfolio Projects",
  },

  {
    value: 6,
    label: "Core Capabilities",
  },

  {
    value: 2,
    label: "Creative Minds",
  },
];

function HeroStatistics() {
  const ref =
    useRef<HTMLDivElement>(null);

  const [values, setValues] =
    useState<number[]>(
      statistics.map(
        (item) => item.value
      )
    );

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    if (reducedMotion.matches) {
      return;
    }

    let frame = 0;
    let started = false;

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (
            !entry.isIntersecting ||
            started
          ) {
            return;
          }

          started = true;

          const startTime =
            performance.now();

          const duration = 1400;

          function animate(now: number) {
            const progress = clamp(
              (now - startTime) /
                duration
            );

            const eased =
              1 -
              Math.pow(
                1 - progress,
                3
              );

            setValues(
              statistics.map(
                (item) =>
                  Math.round(
                    item.value * eased
                  )
              )
            );

            if (progress < 1) {
              frame =
                requestAnimationFrame(
                  animate
                );
            }
          }

          frame =
            requestAnimationFrame(
              animate
            );

          observer.disconnect();
        },

        {
          threshold: 0.2,
        }
      );

    observer.observe(element);

    return () => {
      observer.disconnect();

      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="hc-metrics"
      ref={ref}
    >
      {statistics.map(
        (item, index) => (
          <div key={item.label}>
            <strong
              aria-label={
                String(item.value)
              }
            >
              {values[index]}
            </strong>

            <span>{item.label}</span>
          </div>
        )
      )}
    </div>
  );
}

/* =====================================================
   MAGNETIC BUTTONS
===================================================== */

function magneticMove(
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

  const target = event.currentTarget;

  const rect =
    target.getBoundingClientRect();

  const x =
    (event.clientX -
      rect.left -
      rect.width / 2) *
    0.12;

  const y =
    (event.clientY -
      rect.top -
      rect.height / 2) *
    0.16;

  target.style.transform =
    `translate(${x}px, ${y}px)`;
}

function magneticReset(
  event: PointerEvent<HTMLAnchorElement>
) {
  event.currentTarget.style.transform =
    "";
}

/* =====================================================
   MAIN HERO COMPONENT
===================================================== */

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

        {/* HERO CONTENT */}

        <div className="hc-copy">

          {/* Studio Badge */}

          <div className="hc-badge">
            <i
              className="hc-live"
              aria-hidden="true"
            />

            Independent Digital Studio
          </div>

          {/* Main Heading */}

          <h1 id="hc-title">
            Your imagination.

            <br />

            <em>
              Our implementation.
            </em>
          </h1>

          {/* Hero Description */}

          <p>
            We turn ideas into powerful
            websites, mobile applications,
            AI solutions and custom software
            — engineered around your vision
            and budget.
          </p>

          {/* Magnetic Buttons */}

          <div className="hc-actions">
            <Link
              href="/start-project"
              className="hc-primary"
              onPointerMove={
                magneticMove
              }
              onPointerLeave={
                magneticReset
              }
            >
              Start a project

              <ArrowRight size={19} />
            </Link>

            <Link
              href="/projects"
              className="hc-secondary"
              onPointerMove={
                magneticMove
              }
              onPointerLeave={
                magneticReset
              }
            >
              Explore our work

              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Official Tagline */}

          <div className="hc-tagline">
            Ideas Without Expensive Exceptions.
          </div>
        </div>

        {/* 3D PARTICLE SHOWCASE */}

        <ParticleMorph />

        {/* STUDIO STATISTICS */}

        <HeroStatistics />
      </div>
    </section>
  );
}