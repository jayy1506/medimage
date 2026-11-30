import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { GamificationProvider } from "@/context/GamificationContext";
import { LexiChatProvider } from "@/context/LexiChatContext";
import { AppShell } from "@/components/lexi/AppShell";

const SITE_URL = "https://medimage-v4of.onrender.com";

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MedImage GyaanLab | Medical Text & Image Processing | Adani University",
    template: "%s | MedImage GyaanLab",
  },
  description:
    "Interactive academic learning platform for Medical Text and Image Processing (AIDS 12605.1). Features clinical DICOM studios, interactive Fourier & convolution playgrounds, AI tutor Lexi, and course assessments at Faculty of Engineering & Technology, Adani University.",
  keywords: [
    "Medical Image Processing",
    "Medical Text Processing",
    "GyaanLab",
    "Adani University",
    "DICOM Viewer",
    "Bioimage Processing",
    "Convolution Playground",
    "Fourier Transform Medical",
    "AI Clinical Tutor",
    "AIDS 12605.1",
    "Healthcare AI",
  ],
  authors: [{ name: "Faculty of Engineering and Technology, Adani University" }],
  creator: "Adani Institute of Higher Education and Research",
  publisher: "Adani University",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "MedImage GyaanLab | Medical Text & Image Processing Platform",
    description:
      "Interactive academic learning platform for Medical Text and Image Processing with in-browser DICOM analysis, image playgrounds, and AI tutoring at Adani University.",
    url: SITE_URL,
    siteName: "MedImage GyaanLab",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/logo.png",
        width: 800,
        height: 600,
        alt: "MedImage GyaanLab - Adani University",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedImage GyaanLab | Medical Text & Image Processing Platform",
    description:
      "Interactive learning platform for Medical Text and Image Processing at Adani University.",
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
  "@type": "EducationalOccupationalProgram",
  "name": "Medical Text and Image Processing (AIDS 12605.1)",
  "description":
    "Interactive academic learning platform for Medical Text and Image Processing featuring clinical DICOM analysis, image filtering, and AI tutoring.",
  "provider": {
    "@type": "CollegeOrUniversity",
    "name": "Faculty of Engineering and Technology, Adani Institute of Higher Education and Research",
    "url": SITE_URL,
  },
  "url": SITE_URL,
  "educationalCredentialAwarded": "B.Tech Semester VI Coursework",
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
