import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/hs404/Navbar";
import ProjectEnquiry from "./ProjectEnquiry";
import "../hs404-homepage.css";
import "./start-project.css";

export const metadata: Metadata = {
  title: "Start a Project | HS404",
  description: "Tell HS404 about your project, requirements and budget.",
};

export default function StartProjectPage() {
  return (
    <div className="hs404-site hs-start-project">
      <a className="h-skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="h-wrap stp-main">
        <nav className="stp-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Start a project</span>
        </nav>
        <div className="h-planner-grid stp-grid">
          <div className="stp-intro">
            <span className="h-kicker">PROJECT ENQUIRY</span>
            <h1>Tell us what you&apos;re <em>imagining.</em></h1>
            <p className="h-lead">Share your requirements, budget and any existing references. No account required.</p>
            <p className="h-small">We use your contact details to respond to your enquiry. Please do not include passwords or sensitive information.</p>
            <div className="stp-note">
              <h2>Not sure about the budget?</h2>
              <p>Explore our preliminary estimator before submitting your requirements.</p>
              <Link className="stp-link" href="/#estimate">Estimate your budget →</Link>
            </div>
            <p className="h-tagline">Ideas Without Expensive Exceptions.</p>
          </div>
          <ProjectEnquiry />
        </div>
      </main>
      <footer className="h-footer">
        <div className="h-wrap">
          <div className="h-footer-grid">
            <div><Link href="/" className="h-brand"><Image src="/images/logo/hs404-navbar-logo.webp" alt="" width={32} height={38}/><span>HS<b>404</b></span></Link><p>Ideas Without Expensive Exceptions.</p><small>Independent student-led digital studio.</small></div>
            <div><h3>Explore</h3><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/#about">Founders</Link></div>
            <div><h3>Get started</h3><Link href="/#estimate">Budget estimator</Link><Link href="/start-project">Project enquiry</Link><Link href="/sign-in">Client sign in</Link></div>
          </div>
          <div className="h-footer-bottom"><span>© HS404. All rights reserved.</span><a href="#main">Back to top ↑</a></div>
        </div>
      </footer>
    </div>
  );
}
