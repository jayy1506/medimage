import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "CT Windowing & Hounsfield Unit Simulator",
  description:
    "Experiment with CT Window Width (WW) and Window Level (WL) presets for lung, bone, brain, and soft-tissue radiology visualization.",
  path: "/playground/windowing",
  keywords: ["Medical Imaging Simulator", "Interactive Radiology Learning"],
});

export default function WindowingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
