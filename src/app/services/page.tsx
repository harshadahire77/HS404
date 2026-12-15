import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import "../hs404-homepage.css";
import "./services.css";

export const metadata: Metadata = {
  title: "Services | HS404",
  description: "Explore HS404 web, mobile, AI, software, design, cloud and consulting services. Find a service and plan your project.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
