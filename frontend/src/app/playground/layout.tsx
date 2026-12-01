import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical Image Processing Virtual Lab & Simulators",
  description:
    "Run real-time in-browser medical imaging simulations: DICOM inspector, CT Hounsfield windowing, 2D convolution, FFT k-space, and Otsu segmentation.",
  path: "/playground",
  keywords: [
    "GyaanLab Virtual Lab",
    "Medical Image Processing Virtual Lab",
    "Medical Imaging Simulator",
    "DICOM Image Processing Simulator",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Virtual Lab", path: "/playground" },
]);

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
