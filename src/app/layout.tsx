import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { CookieConsent } from "@/components/cookie-consent";
import { ConsentAnalytics } from "@/components/consent-analytics";
import { SiteChatbot } from "@/components/site-chatbot";
import { siteConfig } from "@/config/site";
import "@/components/site-chatbot.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "SearchForge Media | SEO, AI Automation & Web Growth Agency",
    template: "%s | SearchForge Media",
  },
  description:
    "SearchForge Media builds psychology-driven, AI-powered digital growth systems across SEO, automation, web development, and conversion-focused design.",
  applicationName: "SearchForge Media",
  keywords: [
    "SearchForge Media",
    "AI search optimization",
    "SEO agency",
    "AI automation",
    "web development",
    "conversion optimization",
    "digital growth agency",
  ],
  authors: [{ name: "SearchForge Media" }],
  creator: "SearchForge Media",
  publisher: "SearchForge Media",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "SearchForge Media",
    title: "SearchForge Media | SEO, AI Automation & Web Growth Agency",
    description:
      "Premium agency website for SearchForge Media, built for SEO, AI automation, web development, and smarter growth.",
    images: [
      {
        url: "/assets/sitesbrand-wordmark-transparent.webp",
        width: 362,
        height: 96,
        alt: "SearchForge Media logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SearchForge Media | SEO, AI Automation & Web Growth Agency",
    description:
      "Psychology-driven strategy, conversion-focused design, and AI-powered development for ambitious brands.",
    images: ["/assets/sitesbrand-wordmark-transparent.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  other: {
    "format-detection": "telephone=no",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#060D24" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="alternate" type="application/rss+xml" title="SearchForge Media resources RSS" href="/rss.xml" />
      </head>
      <body className="min-h-full" suppressHydrationWarning>
        {children}
        <SiteChatbot />
        <ConsentAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}
