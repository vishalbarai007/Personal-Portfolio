import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SITE_IDENTITY } from "@/lib/constants";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_IDENTITY.brandName} — Software Engineering Portfolio`,
    template: `%s | ${SITE_IDENTITY.brandName}`,
  },
  description: SITE_IDENTITY.taglinePlaceholder,
  applicationName: SITE_IDENTITY.brandName,
  keywords: [
    "STARK SYSTEMS",
    "Software Engineer",
    "System Architecture",
    "Frontend Engineering",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_IDENTITY.brandName,
    title: `${SITE_IDENTITY.brandName} — Software Engineering Portfolio`,
    description: SITE_IDENTITY.taglinePlaceholder,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-bg-primary text-text-primary">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
