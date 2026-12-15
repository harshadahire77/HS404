
import type { Metadata } from "next";

import { auth } from "@clerk/nextjs/server";

import { redirect } from "next/navigation";

import WorkspaceClient from "@/components/workspace/WorkspaceClient";

import {
  isAdmin,
  claimEnquiries,
} from "@/lib/hs404-workspace/server";

import "./workspace.css";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Workspace | HS404",

  description:
    "Manage your projects, quotations, messages and invoices in your HS404 workspace.",

  robots: {
    index: false,
    follow: false,
  },
};

// ==========================================
// DYNAMIC PAGE CONFIGURATION
// ==========================================

export const dynamic = "force-dynamic";

// ==========================================
// CLIENT DASHBOARD PAGE
// ==========================================

export default async function Dashboard() {
  // Check Clerk authentication

  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=%2Fdashboard");
  }

  // Redirect authorized admins

  if (isAdmin(userId)) {
    redirect("/admin");
  }

  // Connect enquiries to verified client

  try {
    await claimEnquiries(userId);
  } catch {
    console.warn(
      "HS404 enquiry claim unavailable"
    );
  }

  // Render Client Dashboard

  return <WorkspaceClient admin={false} />;
}
