
import type { ReactNode } from "react";

import { auth } from "@clerk/nextjs/server";

import { redirect } from "next/navigation";

// ==========================================
// DASHBOARD PROTECTED LAYOUT
// ==========================================

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Check Clerk authentication

  const { userId } = await auth();

  // Redirect unauthenticated users

  if (!userId) {
    redirect("/sign-in?redirect_url=%2Fdashboard");
  }

  // Render authenticated dashboard

  return children;
}
