import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical Image Segmentation & Otsu Thresholding Simulator",
  description:
    "Test global thresholding, Otsu's between-class variance, region growing, and Dice similarity metrics on medical scans.",
  path: "/playground/segmentation",
  keywords: ["Medical Image Segmentation Simulator", "Otsu Thresholding"],
});

export default function SegmentationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
