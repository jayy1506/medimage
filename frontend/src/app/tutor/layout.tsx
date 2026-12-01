import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "AI Clinical Tutor Studio",
  description:
    "Interactive AI Clinical Tutor grounded in Medical Text and Image Processing with KaTeX derivations and syllabus references.",
  path: "/tutor",
  keywords: ["GyaanLab Lexi AI", "AI-powered Medical Education"],
});

export default function TutorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
