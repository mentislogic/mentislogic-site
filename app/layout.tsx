import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navigation } from "@/components/Navigation";
import "./globals.css";

// Self-hosted (latin subset): no Google request at build or at page load.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/montserrat-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

const SITE_URL = "https://www.mentislogic.com";
const DESCRIPTION =
  "Mentis Logic Consulting puts a Chief Strategist in your firm: operations strategy, AI implementation, fractional C-suite leadership, and executive development for professional services firms and growth-stage businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mentis Logic | Strategy. Results. Execution.",
    template: "%s | Mentis Logic",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Mentis Logic Consulting",
    title: "Mentis Logic | Strategy. Results. Execution.",
    description: DESCRIPTION,
    images: [{ url: "/media/hero-poster.jpg", width: 1920, height: 1280 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentis Logic | Strategy. Results. Execution.",
    description: DESCRIPTION,
    images: ["/media/hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="font-body">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
