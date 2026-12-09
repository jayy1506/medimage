import { DLMDA_VIDEOS_REGISTRY } from "./dlmdaVideos";

export interface TopicVideoItem {
  id: string;
  url: string;
  title?: string;
  description?: string;
  subjectId?: string;
  moduleId?: string;
  topicCode?: string;
  subtopicLabel?: string;
  channelName?: string;
  duration?: string;
  language?: string;
  externalUrl?: string;
  embeddable?: boolean;
  reviewStatus?: "approved" | "pending_review" | "unavailable";
  lastVerified?: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extracts an 11-character YouTube video ID from standard watch URLs,
 * shortened youtu.be URLs, Shorts, Live, and embed URLs.
 */
export function extractYouTubeVideoId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "").toLowerCase();

    if (host === "youtu.be") {
      const seg = parsed.pathname.split("/").filter(Boolean)[0] || "";
      return YOUTUBE_ID_REGEX.test(seg) ? seg : null;
    }

    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const vParam = parsed.searchParams.get("v");
      if (vParam && YOUTUBE_ID_REGEX.test(vParam)) {
        return vParam;
      }

      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && ["embed", "shorts", "live", "v"].includes(parts[0])) {
        return YOUTUBE_ID_REGEX.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Builds a privacy-enhanced embeddable YouTube URL with autoplay disabled
 * and fullscreen + captions controls enabled.
 */
export function buildYouTubeEmbedUrl(videoId: string): string {
  const params = new URLSearchParams({
    autoplay: "0",
    rel: "0",
    modestbranding: "1",
    fs: "1",
    cc_load_policy: "1",
    playsinline: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function getYouTubeThumbnailUrl(
  videoId: string,
  quality: "hqdefault" | "mqdefault" | "maxresdefault" = "hqdefault"
): string {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * Module-wise and topic-wise YouTube Video Lecture registry.
 * Keyed by canonical topic slug; supports multiple videos per topic.
 */
export const TOPIC_VIDEOS_REGISTRY: Record<string, TopicVideoItem[]> = {
  // Module 1: Medical Image Sources
  "m1-t1-radiology": [
    {
      id: "m1-t1-v1",
      url: "https://youtu.be/T2gdCk6SOIc?si=FUnG3-7m1RLFXP7l",
      title: "Module 1 • Topic 1: Radiology Modalities & Physics",
    },
  ],
  "m1-t2-electromagnetic-spectrum": [
    {
      id: "m1-t2-v1",
      url: "https://youtu.be/qokg3JEV4hg?si=h9L_KJ-nRq0-VbyA",
      title: "Module 1 • Topic 2: The Electromagnetic Spectrum in Medicine",
    },
  ],
  "m1-t3-xray-physics": [
    {
      id: "m1-t3-v1",
      url: "https://youtu.be/BWbr3LDunv8?si=BZqQBIjB02StdaBj",
      title: "Module 1 • Topic 3: Basic X-Ray Physics",
    },
  ],
  "m1-t5-computed-tomography": [
    {
      id: "m1-t5-v1",
      url: "https://youtu.be/mvMO7CsU2To?si=l-JZ1LYiDJEPtO3G",
      title: "Module 1 • Topic 5: Computed Tomography (CT & Sinograms)",
    },
  ],
  "m1-t6-mri-tomography": [
    {
      id: "m1-t6-v1",
      url: "https://youtu.be/4AMWhOWeCVE?si=iK4dZRcb6O3cy9EL",
      title: "Module 1 • Topic 6: Magnetic Resonance Tomography (MRI)",
    },
  ],
  "m1-t7-ultrasound": [
    {
      id: "m1-t7-v1",
      url: "https://youtu.be/kxNxB-XZUR0?si=ZR5hIKURBTIUByrp",
      title: "Module 1 • Topic 7: Diagnostic Ultrasound & Acoustic Impedance",
    },
  ],
  "m1-t8-nuclear-medicine": [
    {
      id: "m1-t8-v1",
      url: "https://youtu.be/_NSyAEi12M0?si=YnkSrAO_iazG4_3Z",
      title: "Module 1 • Topic 8: Nuclear Medicine & Molecular Imaging",
    },
  ],

  // Module 2: Image Processing in Clinical Practice
  "m2-t1-image-databases": [
    {
      id: "m2-t1-v1",
      url: "https://youtu.be/bOv-mbZE1Nk?si=9-RiWO-nqnIO7VZS",
      title: "Module 2 • Topic 1: Image Databases & Clinical PACS Archiving",
    },
  ],
  "m2-t2-intensity-operations": [
    {
      id: "m2-t2-v1",
      url: "https://youtu.be/gIyWeMUfYCQ?si=2kM_rP6Lc653jyjn",
      title: "Module 2 • Topic 2: Point & Intensity Operations (LUTs & Gamma)",
    },
  ],
  "m2-t3-filter-operations": [
    {
      id: "m2-t3-v1",
      url: "https://youtu.be/yb2tPt0QVPY?si=KgMmLVX9efr3rWeq",
      title: "Module 2 • Topic 3: Spatial Filter Operations & Convolution Kernels",
    },
  ],
  "m2-t4-clinical-segmentation": [
    {
      id: "m2-t4-v1",
      url: "https://youtu.be/NhdzGfB1q74?si=98p_2u7Y-eh0xHvk",
      title: "Module 2 • Topic 4: Clinical Segmentation Strategies & U-Net",
    },
  ],
  "m2-t5-spatial-transforms": [
    {
      id: "m2-t5-v1",
      url: "https://youtu.be/3Zd4LJA9lJc?si=ccVxGwkLdYGvhhE4",
      title: "Module 2 • Topic 5: Spatial Transforms & Clinical Registration",
    },
  ],
};

export function getTopicVideos(topicSlug: string): TopicVideoItem[] {
  return TOPIC_VIDEOS_REGISTRY[topicSlug] || DLMDA_VIDEOS_REGISTRY[topicSlug] || [];
}
