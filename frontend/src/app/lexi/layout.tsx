import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Lexi AI Tutor — Medical Image Processing Assistant",
  description:
    "Ask GyaanLab Lexi AI Tutor questions on radiology physics, CT, MRI, Ultrasound, DICOM, spatial filtering, and medical image segmentation.",
  path: "/lexi",
  keywords: ["GyaanLab Lexi AI", "GyaanLab AI", "AI-powered Medical Education"],
});

export default function LexiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
