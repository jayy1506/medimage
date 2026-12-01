import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Faculty Workstation",
  description: "GyaanLab faculty curriculum management and cohort progress monitor.",
  path: "/faculty",
  noIndex: true,
});

export default function FacultyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
