import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Help & User Guide",
  description:
    "Documentation, keyboard shortcuts, and troubleshooting guide for the GyaanLab virtual laboratory and learning platform.",
  path: "/help",
});

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
