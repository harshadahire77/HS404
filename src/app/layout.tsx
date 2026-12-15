
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "HS404 | Independent Digital Studio",

  description:
    "Ideas Without Expensive Exceptions. Professional websites, mobile apps, AI solutions, custom software and UI/UX design.",

  applicationName: "HS404",

  keywords: [
    "HS404",
    "Web Development",
    "App Development",
    "AI Solutions",
    "Software Development",
    "UI UX Design",
    "Freelancing",
    "Digital Studio",
  ],

  authors: [
    { name: "Harshad" },
    { name: "Siddhi" },
  ],

  creator: "HS404",
  publisher: "HS404",

  icons: {
    icon: {
      url: "/hs404-browser-icon.png",
      type: "image/png",
      sizes: "64x64",
    },
    shortcut: "/hs404-browser-icon.png",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "HS404 | Independent Digital Studio",
    description: "Ideas Without Expensive Exceptions.",
    siteName: "HS404",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/"
          signUpFallbackRedirectUrl="/"
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
