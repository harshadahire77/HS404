
import type { Metadata } from "next";

import Navbar from "../../components/hs404/Navbar";
import FrequentlyAskedQuestions from "../../components/hs404/FrequentlyAskedQuestions";
import PremiumFooter from "../../components/hs404/PremiumFooter";

import "../hs404-homepage.css";
import "./faq.css";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | HS404",

  description:
    "Find answers to frequently asked questions about HS404 services, project pricing, development, payments, technical support and project ownership.",
};

export default function FAQPage() {
  return (
    <div className="hs404-site hs404-faq-page">

      <a className="h-skip" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="hs404-faq-main">

        <FrequentlyAskedQuestions />

      </main>

      <PremiumFooter />

    </div>
  );
}
