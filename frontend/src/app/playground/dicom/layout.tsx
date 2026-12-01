import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "DICOM Image Processing Simulator & Tag Inspector",
  description:
    "Inspect DICOM Part 10 headers, Value Representations (VR), Hounsfield Units, and metadata tags interactively in your browser.",
  path: "/playground/dicom",
  keywords: ["DICOM Image Processing Simulator", "DICOM Viewer"],
});

export default function DicomLayout({ children }: { children: React.ReactNode }) {
  return children;
}
