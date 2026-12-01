import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "2D Spatial Convolution & Edge Detection Simulator",
  description:
    "Apply Sobel, Prewitt, Laplacian, Gaussian, and high-boost convolution kernels interactively to medical imaging matrices.",
  path: "/playground/convolution",
  keywords: ["Medical Image Processing Virtual Lab", "Spatial Filtering Simulator"],
});

export default function ConvolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
