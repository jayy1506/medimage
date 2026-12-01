import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { ALL_MODULES } from "@/data/curriculumData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01T00:00:00.000Z");

  const staticPublicRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/course`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/course/capstone`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/playground`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/playground/windowing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/playground/convolution`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/playground/fourier`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/playground/segmentation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/playground/dicom`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/playground/pipeline`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/playground/missions`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/playground/games`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/lexi`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/tutor`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/help`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/login`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];

  const topicRoutes: MetadataRoute.Sitemap = ALL_MODULES.flatMap((mod) =>
    mod.topics.map((topic) => ({
      url: `${SITE_URL}/course/${mod.id}/${topic.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }))
  );

  return [...staticPublicRoutes, ...topicRoutes];
}
