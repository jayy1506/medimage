import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "2D Fourier Transform & k-Space Simulator",
  description:
    "Visualize 2D FFT magnitude spectra, phase maps, and frequency-domain low-pass/high-pass filtering on medical images in real time.",
  path: "/playground/fourier",
  keywords: ["2D Fourier Transform Simulator", "k-Space Medical Imaging"],
});

export default function FourierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
