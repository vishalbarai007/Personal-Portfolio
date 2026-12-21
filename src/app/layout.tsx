import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Mono, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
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
  style: ["normal", "italic"],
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
    default: `${SITE_IDENTITY.brandName} — Vishal Barai | Full Stack Developer`,
    template: `%s | ${SITE_IDENTITY.brandName}`,
  },
  description: SITE_IDENTITY.taglinePlaceholder,
  applicationName: SITE_IDENTITY.brandName,
  authors: [{ name: "Vishal Barai", url: "https://www.linkedin.com/in/vishalbarai/" }],
  keywords: [
    "Vishal Barai",
    "STARK SYSTEMS",
    "Full Stack Developer",
    "Web Developer",
    "Next.js",
    "React",
    "Spring Boot",
    "Docker",
    "REST APIs",
    "Mumbai",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_IDENTITY.brandName,
    title: `${SITE_IDENTITY.brandName} — Vishal Barai | Full Stack Developer`,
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
        <Preloader />
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
