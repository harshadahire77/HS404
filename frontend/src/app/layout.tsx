import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import "./hs404-heritage-theme.css";

/* =====================================================
   WEBSITE METADATA
===================================================== */

export const metadata: Metadata = {
  title: "HS404 | Independent Digital Studio",

  description:
    "HS404 is an independent digital studio building modern websites, mobile applications, AI solutions and custom software around your vision and budget.",

  applicationName: "HS404",

  keywords: [
    "HS404",
    "HS404 Tech Solutions",
    "Web Development",
    "Software Development",
    "AI Solutions",
    "Machine Learning",
    "Mobile App Development",
    "UI UX Design",
    "Custom Software",
    "Digital Studio",
    "Freelance Developers",
  ],

  authors: [
    {
      name: "HS404",
    },
  ],

  creator: "HS404",

  publisher: "HS404",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      {
        url: "/hs404-browser-icon.png?v=3",
        type: "image/png",
        sizes: "192x192",
      },
    ],

    shortcut: "/hs404-browser-icon.png?v=3",

    apple: "/hs404-browser-icon.png?v=3",
  },

  openGraph: {
    title: "HS404 | Independent Digital Studio",

    description:
      "Different Minds. One Creative Mission. Modern digital solutions built around your vision.",

    siteName: "HS404",

    type: "website",

    locale: "en_IN",
  },

  twitter: {
    card: "summary",

    title: "HS404 | Independent Digital Studio",

    description:
      "Ideas Without Expensive Exceptions.",
  },
};

/* =====================================================
   VIEWPORT
===================================================== */

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#FAF6EE",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#121212",
    },
  ],
};

/* =====================================================
   THEME INITIALIZATION
   Preserve existing navbar theme preference
===================================================== */

const themeScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem(
        "hs404-coffee-theme"
      );

      var theme =
        savedTheme === "light"
          ? "light"
          : "dark";

      document.documentElement.setAttribute(
        "data-theme",
        theme
      );

      document.documentElement.style.colorScheme =
        theme;

    } catch (error) {
      document.documentElement.setAttribute(
        "data-theme",
        "dark"
      );

      document.documentElement.style.colorScheme =
        "dark";
    }
  })();
`;

/* =====================================================
   ROOT LAYOUT
===================================================== */

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>

      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}