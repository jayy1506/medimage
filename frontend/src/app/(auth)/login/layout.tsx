import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Sign In",
  description:
    "Sign in to GyaanLab — AI-powered medical image processing and virtual laboratory learning platform.",
  path: "/login",
});

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
