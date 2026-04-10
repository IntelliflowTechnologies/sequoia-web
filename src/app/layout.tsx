import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import PageTransition from "@/components/ui/PageTransition";
import JsonLd from "@/components/shared/JsonLd";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)",  color: "#0d150d" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sequoialandscapesolutions.com"),
  title: {
    default: "Sequoia Landscape Solutions — Hyderabad's Landscape Design Studio",
    template: "%s | Sequoia Landscape Solutions",
  },
  description:
    "Hyderabad's only landscape design studio. We create bespoke outdoor environments for private residences, corporate campuses, hospitality properties, and real estate developments across Hyderabad.",
  keywords: [
    "landscape design Hyderabad",
    "landscape architect Hyderabad",
    "garden design Hyderabad",
    "outdoor design studio Hyderabad",
    "villa landscaping Hyderabad",
    "corporate landscaping Hyderabad",
    "hospitality landscaping",
    "Sequoia Landscape Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sequoialandscapesolutions.com",
    siteName: "Sequoia Landscape Solutions",
    title: "Sequoia Landscape Solutions — Hyderabad's Landscape Design Studio",
    description:
      "Bespoke outdoor environments for Hyderabad's finest residences, campuses, and hospitality properties.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Sequoia Landscape Solutions — Hyderabad's only landscape design studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sequoia Landscape Solutions",
    description: "Hyderabad's only landscape design studio.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "Business",
  alternates: {
    canonical: "https://sequoialandscapesolutions.com",
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.4239;78.4738",
    "ICBM": "17.4239, 78.4738",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body className="overflow-x-hidden">
        <JsonLd />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SmoothScrollProvider>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <PageTransition />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
