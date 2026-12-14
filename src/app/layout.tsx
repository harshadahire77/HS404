import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HS404 | Independent Digital Studio",

  description:
    "Harshad and Siddhi — student-led technology and design solutions. Ideas Without Expensive Exceptions.",

  openGraph: {
    title: "HS404 | Independent Digital Studio",
    description: "Ideas Without Expensive Exceptions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}