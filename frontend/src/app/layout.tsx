import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { GamificationProvider } from "@/context/GamificationContext";
import { LexiChatProvider } from "@/context/LexiChatContext";
import { AppShell } from "@/components/lexi/AppShell";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gyaanlab.edunexus.workers.dev/";

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GyaanLab EduVerse | AI-Powered Learning Platform",
    template: "%s | GyaanLab EduVerse",
  },
  description:
    "GyaanLab EduVerse is an innovative AI-powered learning platform for interactive education and intelligent learning.",
  keywords: [
    "GyaanLab EduVerse",
    "GyaanLab",
    "GyanLab",
    "EduVerse",
    "AI-Powered Learning Platform",
    "Interactive Learning",
    "Intelligent Education",
    "Medical Image Processing",
    "Adani University",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "GyaanLab EduVerse",
    description:
      "GyaanLab EduVerse is an innovative AI-powered learning platform for interactive education and intelligent learning.",
    url: SITE_URL,
    siteName: "GyaanLab",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/logo.png",
        width: 800,
        height: 600,
        alt: "GyaanLab EduVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GyaanLab EduVerse | AI-Powered Learning Platform",
    description:
      "GyaanLab EduVerse is an innovative AI-powered learning platform for interactive education and intelligent learning.",
    images: ["/assets/logo.png"],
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
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
  verification: {
    google: "513bf8255334618c",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "GyaanLab EduVerse",
  "alternateName": "GyaanLab",
  "url": SITE_URL,
  "description": "GyaanLab EduVerse is an innovative AI-powered learning platform for interactive education and intelligent learning.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased flex flex-col">
        <AuthProvider>
          <ProgressProvider>
            <GamificationProvider>
              <LexiChatProvider>
                <AppShell>{children}</AppShell>
              </LexiChatProvider>
            </GamificationProvider>
          </ProgressProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
