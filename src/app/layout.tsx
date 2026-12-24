import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Mono, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { buildPortfolioJsonLd, SEO_CONFIG, SITE_URL } from "@/lib/seo";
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

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_CONFIG.title,
    template: `%s | ${SEO_CONFIG.title}`,
  },
  description: SEO_CONFIG.description,
  applicationName: SEO_CONFIG.title,
  authors: [
    {
      name: SEO_CONFIG.personName,
      url: "https://www.linkedin.com/in/vishalbarai/",
    },
    {
      name: SEO_CONFIG.personName,
      url: "https://github.com/vishalbarai007",
    },
  ],
  creator: SEO_CONFIG.personName,
  publisher: SEO_CONFIG.personName,
  category: "technology",
  keywords: [...SEO_CONFIG.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: SEO_CONFIG.personName,
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    firstName: SEO_CONFIG.givenName,
    lastName: SEO_CONFIG.familyName,
    username: SEO_CONFIG.username,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const portfolioJsonLd = JSON.stringify(buildPortfolioJsonLd()).replace(
  /</g,
  "\\u003c",
);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-bg-primary text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: portfolioJsonLd }}
        />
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
