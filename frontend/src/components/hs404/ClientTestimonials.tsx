
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import {
  Quote,
  Star,
  BadgeCheck,
  MessageSquareHeart,
  ShieldCheck,
} from "lucide-react";

// ==========================================
// TESTIMONIAL TYPES
// ==========================================

type Testimonial = {
  id: string;

  clientName: string;

  designation?: string;

  company?: string;

  service?: string;

  feedback: string;

  rating?: 1 | 2 | 3 | 4 | 5;

  verified: boolean;

  approved: boolean;

  consentToPublish: boolean;
};

// ==========================================
// GENUINE CLIENT TESTIMONIALS
// ==========================================

// Add only real, verified, approved and
// consented public testimonials here.
//
// Do not add dummy reviews, private client
// information or fabricated ratings.
//
// Keep this array empty until genuine
// testimonials are available.

const testimonials: Testimonial[] = [];

// ==========================================
// FILTER APPROVED TESTIMONIALS
// ==========================================

const publishedTestimonials = testimonials.filter(
  (testimonial) =>
    testimonial.verified === true &&
    testimonial.approved === true &&
    testimonial.consentToPublish === true &&
    testimonial.feedback.trim().length > 0 &&
    testimonial.clientName.trim().length > 0
);

// ==========================================
// CLIENT INITIALS
// ==========================================

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

// ==========================================
// STAR RATING COMPONENT
// ==========================================

function StarRating({
  rating,
}: {
  rating: number;
}) {
  if (
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return null;
  }

  return (
    <div
      className="h-ct-rating"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >

      {Array.from(
        { length: 5 },
        (_, index) => (
          <Star
            key={index}
            size={17}
            strokeWidth={1.6}
            fill={
              index < rating
                ? "currentColor"
                : "none"
            }
            className={
              index < rating
                ? "h-ct-star-filled"
                : "h-ct-star-empty"
            }
            aria-hidden="true"
          />
        )
      )}

    </div>
  );
}

// ==========================================
// INDIVIDUAL TESTIMONIAL CARD
// ==========================================

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const clientDetails = [
    testimonial.designation,
    testimonial.company,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      className="h-ct-card"
      data-ct-reveal
      style={
        {
          "--ct-delay": `${index * 120}ms`,
        } as CSSProperties
      }
    >

      {/* Decorative Glow */}

      <div
        className="h-ct-card-glow"
        aria-hidden="true"
      />

      {/* Decorative Background Pattern */}

      <div
        className="h-ct-card-pattern"
        aria-hidden="true"
      />

      {/* Card Header */}

      <div className="h-ct-card-top">

        <div className="h-ct-quote-icon">

          <Quote
            size={28}
            strokeWidth={1.6}
            aria-hidden="true"
          />

        </div>

        {testimonial.rating !== undefined && (
          <StarRating
            rating={testimonial.rating}
          />
        )}

      </div>

      {/* Genuine Client Feedback */}

      <blockquote className="h-ct-feedback">

        <p>{testimonial.feedback}</p>

      </blockquote>

      {/* Service Information */}

      {testimonial.service && (
        <span className="h-ct-service">

          {testimonial.service}

        </span>
      )}

      {/* Client Information */}

      <div className="h-ct-client">

        <div
          className="h-ct-avatar"
          aria-hidden="true"
        >
          {getInitials(
            testimonial.clientName
          )}
        </div>

        <div className="h-ct-client-details">

          <h3>
            {testimonial.clientName}
          </h3>

          {clientDetails && (
            <p>{clientDetails}</p>
          )}

          <span className="h-ct-verified">

            <BadgeCheck
              size={15}
              strokeWidth={2}
              aria-hidden="true"
            />

            Verified client

          </span>

        </div>

      </div>

      {/* Animated Bottom Accent */}

      <div
        className="h-ct-accent-line"
        aria-hidden="true"
      >
        <span />
      </div>

    </article>
  );
}

// ==========================================
// CLIENT TESTIMONIALS SECTION
// ==========================================

export default function ClientTestimonials() {
  const sectionRef =
    useRef<HTMLElement>(null);

  // Scroll-triggered reveal

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements =
      section.querySelectorAll(
        "[data-ct-reveal]"
      );

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute(
                "data-ct-visible",
                "true"
              );

              observer.unobserve(
                entry.target
              );
            }
          });
        },
        {
          threshold: 0.1,
        }
      );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // ========================================
  // HIDE SECTION IF NO APPROVED REVIEWS
  // ========================================

  if (publishedTestimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="h-ct-section"
      aria-labelledby="h-ct-heading"
    >

      {/* Ambient Background */}

      <div
        className="h-ct-atmosphere"
        aria-hidden="true"
      />

      <div className="h-wrap h-ct-inner">

        {/* Section Header */}

        <header
          className="h-ct-header"
          data-ct-reveal
        >

          <span className="h-ct-label">

            <MessageSquareHeart
              size={15}
              aria-hidden="true"
            />

            CLIENT TESTIMONIALS

          </span>

          <h2 id="h-ct-heading">

            Built on Trust.

            <br />

            <em>
              Backed by Experience.
            </em>

          </h2>

          <p>
            Real experiences from the people
            behind the projects. Genuine
            feedback that reflects our approach
            to collaboration, development
            and delivery.
          </p>

        </header>

        {/* Responsive Testimonial Grid */}

        <div
          className="h-ct-grid"
          data-count={Math.min(
            publishedTestimonials.length,
            3
          )}
        >

          {publishedTestimonials.map(
            (testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index % 3}
              />
            )
          )}

        </div>

        {/* Authenticity Statement */}

        <div
          className="h-ct-authenticity"
          data-ct-reveal
        >

          <div className="h-ct-authenticity-icon">

            <ShieldCheck
              size={24}
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </div>

          <div>

            <h3>
              Genuine feedback. Real experiences.
            </h3>

            <p>
              Testimonials are published after
              verification, approval and client
              consent.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
