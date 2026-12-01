import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://gyaanlab.edunexus.workers.dev"
).replace(/\/$/, "");

export const SITE_NAME = "GyaanLab";
export const SITE_TITLE = "GyaanLab | AI-Powered Medical Image Processing & Virtual Lab";
export const SITE_DESCRIPTION =
  "An AI-powered medical image processing and virtual laboratory learning platform featuring interactive simulations, structured courses, quizzes and Lexi AI Tutor.";

export const CORE_KEYWORDS = [
  "GyaanLab",
  "GyaanLab AI",
  "GyaanLab Virtual Lab",
  "GyaanLab Lexi AI",
  "Medical Image Processing Virtual Lab",
  "AI-powered Medical Education",
  "Medical Imaging Simulator",
  "Interactive Radiology Learning",
  "DICOM Image Processing Simulator",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...CORE_KEYWORDS, ...keywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/assets/logo.png",
          width: 800,
          height: 600,
          alt: `${SITE_NAME} — Medical Image Processing Virtual Lab`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/assets/logo.png"],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
