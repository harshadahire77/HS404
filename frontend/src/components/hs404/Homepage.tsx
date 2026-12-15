
"use client";

import Navbar from "./Navbar";
import Hero from "./Hero";
import Expertise from "./Expertise";
import Portfolio from "./Portfolio";
import useProjectPlanner from "./ProjectPlanner";

import {
  TechMarquee,
  WhyChoose,
  Process,
  Pricing,
  Founders,
  FAQ,
  FinalCTA,
  Footer,
} from "./Sections";

export default function Homepage() {
  const { estimateSection } = useProjectPlanner();

  return (
    <div className="hs404-site">

      <a className="h-skip" href="#main">
        Skip to content
      </a>

      {/* Navigation */}
      <Navbar />

      <main id="main">

        {/* Cinematic Hero */}
        <Hero />

        {/* Technology Toolkit */}
        <TechMarquee />

        {/* Advanced Animated Expertise */}
        <Expertise />

        {/* Why Choose HS404 */}
        <WhyChoose />

        {/* Featured Projects */}
        <Portfolio />

        {/* Development Process */}
        <Process />

        {/* Smart Budget Estimator */}
        {estimateSection}

        {/* Flexible Pricing */}
        <Pricing />

        {/* Meet the Founders */}
        <Founders />

        {/* Frequently Asked Questions */}
        <FAQ />

        {/* Final Call to Action */}
        <FinalCTA />

      </main>

      {/* Website Footer */}
      <Footer />

    </div>
  );
}
