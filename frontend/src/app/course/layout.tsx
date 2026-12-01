import { buildPageMetadata, buildBreadcrumbJsonLd, SITE_URL, SITE_NAME } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical Image Processing Curriculum",
  description:
    "Explore GyaanLab structured courses on Medical Text and Image Processing: X-ray, CT, MRI, Ultrasound, DICOM standards, spatial filtering, and segmentation.",
  path: "/course",
  keywords: ["Medical Image Processing Course", "Interactive Radiology Learning"],
});

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Medical Text and Image Processing",
  description:
    "Interactive undergraduate and virtual laboratory curriculum covering medical imaging physics, DICOM standards, spatial filtering, 2D Fourier transforms, and clinical segmentation.",
  provider: {
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    sameAs: `${SITE_URL}/`,
  },
  url: `${SITE_URL}/course`,
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Courses", path: "/course" },
]);

export default function CourseLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
