
"use client";

import Navbar from "./Navbar";
import Hero from "./Hero";
import TechMarquee from "./TechMarquee";
import Expertise from "./Expertise";
import Portfolio from "./Portfolio";
import DevelopmentProcess from "./DevelopmentProcess";
import useProjectPlanner from "./ProjectPlanner";
import FlexiblePricing from "./FlexiblePricing";
import MeetFounders from "./MeetFounders";
import ClientTestimonials from "./ClientTestimonials";
import FinalCallToAction from "./FinalCallToAction";
import PremiumFooter from "./PremiumFooter";

import { WhyChoose } from "./Sections";

export default function Homepage() {
  const { estimateSection } = useProjectPlanner();

  return (
    <div className="hs404-site">

      <a className="h-skip" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">

        <Hero />

        <TechMarquee />

        <Expertise />

        <WhyChoose />

        <Portfolio />

        <DevelopmentProcess />

        {estimateSection}

        <FlexiblePricing />

        <MeetFounders />

        <ClientTestimonials />

        <FinalCallToAction />

      </main>

      <PremiumFooter />

    </div>
  );
}
