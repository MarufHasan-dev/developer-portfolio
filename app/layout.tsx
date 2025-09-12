import type React from "react";
import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Maruf Hasan - Frontend Developer",
  description:
    "Portfolio of Maruf Hasan, a passionate frontend developer specializing in React, Next.js, and modern web technologies.",
  keywords:
    "frontend developer, react, next.js, typescript, javascript, web development, portfolio",
  authors: [{ name: "Maruf Hasan" }],
  creator: "Maruf Hasan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://marufhasan-dev.vercel.app",
    title: "Maruf Hasan - Frontend Developer",
    description:
      "Portfolio of Maruf Hasan, a passionate frontend developer specializing in React, Next.js, and modern web technologies.",
    siteName: "Maruf Hasan's Portfolio",
    images: [
      {
        url: "/profile-picture.jpg",
        width: 1200,
        height: 630,
        alt: "Maruf Hasan - Frontend Developer",
      },
    ],
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSans.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
