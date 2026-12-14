import { DLMDA_VIDEOS_REGISTRY } from "./dlmdaVideos";
import { AIN_VIDEOS_REGISTRY } from "./ainVideos";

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
 * Module-wise and topic-wise YouTube Video Lecture registry for MTIP (AIDS 12605.1).
 * Keyed by canonical topic slug; all 36 direct videos validated via YouTube oEmbed on 2026-12-09.
 */
export const TOPIC_VIDEOS_REGISTRY: Record<string, TopicVideoItem[]> = {
  // =========================================================================
  // MODULE 1: Medical Image Sources (8 Topics)
  // =========================================================================
  "m1-t1-radiology": [
    {
      id: "m1-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.1",
      url: "https://www.youtube.com/watch?v=T2gdCk6SOIc",
      externalUrl: "https://www.youtube.com/watch?v=T2gdCk6SOIc",
      title: "Radiation Made Easy Ep. 01 | Basics of Physics in Radiology | For Radiology Students",
      channelName: "Radiology in a nutshell",
      language: "English",
      description: "Overview of radiology modalities, ionizing radiation fundamentals, and clinical imaging physics.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t2-electromagnetic-spectrum": [
    {
      id: "m1-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.2",
      url: "https://www.youtube.com/watch?v=qokg3JEV4hg",
      externalUrl: "https://www.youtube.com/watch?v=qokg3JEV4hg",
      title: "Electromagnetic Radiation and Electromagnetic Spectrum | X-ray physics | Radiology Physics Course #7",
      channelName: "Radiology Tutorials",
      language: "English",
      description: "Wavelength, frequency, photon energy relationships, and medical imaging bands in the EM spectrum.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t3-xray-physics": [
    {
      id: "m1-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.3",
      url: "https://www.youtube.com/watch?v=BWbr3LDunv8",
      externalUrl: "https://www.youtube.com/watch?v=BWbr3LDunv8",
      title: "Bremsstrahlung Radiation | X-ray production | X-ray physics | Radiology Physics Course #19",
      channelName: "Radiology Tutorials",
      language: "English",
      description: "X-ray tube electron interactions, Bremsstrahlung braking radiation, and characteristic spectrum formation.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t4-attenuation-imaging": [
    {
      id: "m1-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.4",
      url: "https://www.youtube.com/watch?v=HoXU_rzdU5o",
      externalUrl: "https://www.youtube.com/watch?v=HoXU_rzdU5o",
      title: "24.1e X-Ray Attenuation and Absorption | A2 Medical Physics | Cambridge A Level Physics",
      channelName: "ETphysics",
      language: "English",
      description: "Exponential Beer-Lambert attenuation law, linear attenuation coefficients, and half-value layer thickness.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t5-computed-tomography": [
    {
      id: "m1-t5-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.5",
      url: "https://www.youtube.com/watch?v=mvMO7CsU2To",
      externalUrl: "https://www.youtube.com/watch?v=mvMO7CsU2To",
      title: "CT physics overview | Computed Tomography Physics Course | Radiology Physics Course Lesson #1",
      channelName: "Radiology Tutorials",
      language: "English",
      description: "Computed tomography gantry geometry, X-ray projections, sinogram acquisition, and cross-sectional reconstruction.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t6-mri-tomography": [
    {
      id: "m1-t6-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.6",
      url: "https://www.youtube.com/watch?v=4AMWhOWeCVE",
      externalUrl: "https://www.youtube.com/watch?v=4AMWhOWeCVE",
      title: "Introduction to Radiology: Magnetic Resonance Imaging",
      channelName: "Yale Radiology and Biomedical Imaging",
      language: "English",
      description: "Nuclear spin alignment, Larmor precession, RF excitation, and T1/T2 tissue relaxation contrast.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t7-ultrasound": [
    {
      id: "m1-t7-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.7",
      url: "https://www.youtube.com/watch?v=kxNxB-XZUR0",
      externalUrl: "https://www.youtube.com/watch?v=kxNxB-XZUR0",
      title: "Acoustic Impedance | Ultrasound Physics | Radiology Physics Course #5",
      channelName: "Radiology Tutorials",
      language: "English",
      description: "Acoustic impedance mismatch, reflection/transmission at tissue boundaries, and diagnostic pulse-echo ultrasound.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m1-t8-nuclear-medicine": [
    {
      id: "m1-t8-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-1",
      topicCode: "1.8",
      url: "https://www.youtube.com/watch?v=_NSyAEi12M0",
      externalUrl: "https://www.youtube.com/watch?v=_NSyAEi12M0",
      title: "PET vs SPECT | The basics (Updated video)",
      channelName: "Dr. Paulien Moyaert",
      language: "English",
      description: "Radiotracer uptake, single-photon emission (SPECT) vs positron annihilation coincidence detection (PET).",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],

  // =========================================================================
  // MODULE 2: Image Processing in Clinical Practice (5 Topics)
  // =========================================================================
  "m2-t1-image-databases": [
    {
      id: "m2-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-2",
      topicCode: "2.1",
      url: "https://www.youtube.com/watch?v=bOv-mbZE1Nk",
      externalUrl: "https://www.youtube.com/watch?v=bOv-mbZE1Nk",
      title: "Digital Image Display & Informatics Explained | PACS, DICOM & Radiography Fundamentals",
      channelName: "Radiography Professor Explains",
      language: "English",
      description: "Clinical PACS archiving architecture, DICOM storage/retrieval workflows, and diagnostic display workstations.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m2-t2-intensity-operations": [
    {
      id: "m2-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-2",
      topicCode: "2.2",
      url: "https://www.youtube.com/watch?v=gIyWeMUfYCQ",
      externalUrl: "https://www.youtube.com/watch?v=gIyWeMUfYCQ",
      title: "LUTs Explained: How They Work and The Most Common Mistakes",
      channelName: "Kaur Hendrikson",
      language: "English",
      description: "Point intensity mapping using lookup tables (LUTs), gamma curves, and contrast remapping.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m2-t3-filter-operations": [
    {
      id: "m2-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-2",
      topicCode: "2.3",
      url: "https://www.youtube.com/watch?v=yb2tPt0QVPY",
      externalUrl: "https://www.youtube.com/watch?v=yb2tPt0QVPY",
      title: "2D Convolution Explained: Fundamental Operation in Computer Vision",
      channelName: "LearnOpenCV",
      language: "English",
      description: "2D spatial kernel sliding, weighted neighborhood summation, smoothing, and sharpening operations.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m2-t4-clinical-segmentation": [
    {
      id: "m2-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-2",
      topicCode: "2.4",
      url: "https://www.youtube.com/watch?v=NhdzGfB1q74",
      externalUrl: "https://www.youtube.com/watch?v=NhdzGfB1q74",
      title: "The U-Net (actually) explained in 10 minutes",
      channelName: "rupert ai",
      language: "English",
      description: "Encoder-decoder U-Net architecture, skip connections, and biomedical pixel-wise semantic segmentation.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m2-t5-spatial-transforms": [
    {
      id: "m2-t5-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-2",
      topicCode: "2.5",
      url: "https://www.youtube.com/watch?v=3Zd4LJA9lJc",
      externalUrl: "https://www.youtube.com/watch?v=3Zd4LJA9lJc",
      title: "Image Registration - Part 1 - Basic Concepts",
      channelName: "Diffusion Imaging in Python - DIPY",
      language: "English",
      description: "Rigid, affine, and deformable spatial transforms for aligning multi-modal clinical volumes.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],

  // =========================================================================
  // MODULE 3: Image Representation (5 Topics)
  // =========================================================================
  "m3-t1-pixels-voxels": [
    {
      id: "m3-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-3",
      topicCode: "3.1",
      url: "https://www.youtube.com/watch?v=IF7YNlnauwQ",
      externalUrl: "https://www.youtube.com/watch?v=IF7YNlnauwQ",
      title: "CT Image Formation Explained | Pixel, Voxel & Matrix in Simple Words | Episode 08",
      channelName: "Aman Radiology Gallery",
      language: "English",
      description: "2D pixels, 3D isotropic/anisotropic voxels, matrix size, FOV, and partial volume averaging effects.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m3-t2-grayscale-color": [
    {
      id: "m3-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-3",
      topicCode: "3.2",
      url: "https://www.youtube.com/watch?v=39Te-Q9Grjg",
      externalUrl: "https://www.youtube.com/watch?v=39Te-Q9Grjg",
      title: "RGB Color Model - Color Image Processing - Image Processing",
      channelName: "Ekeeda",
      language: "English",
      description: "Grayscale bit depth, RGB channels, and pseudo-color mapping for functional medical visualization.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m3-t3-file-formats": [
    {
      id: "m3-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-3",
      topicCode: "3.3",
      url: "https://www.youtube.com/watch?v=DExEQ2cue4I",
      externalUrl: "https://www.youtube.com/watch?v=DExEQ2cue4I",
      title: "FireVoxel Tutorial 1: Basic Operations",
      channelName: "FireVoxel Tutorials",
      language: "English",
      description: "Practical DICOM loading and NIfTI volume saving workflows in medical imaging software.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m3-t4-dicom-standard": [
    {
      id: "m3-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-3",
      topicCode: "3.4",
      url: "https://www.youtube.com/watch?v=5k_bKWeA-3U",
      externalUrl: "https://www.youtube.com/watch?v=5k_bKWeA-3U",
      title: "DICOM Explained in 3 Minutes: From Pixels to PACS",
      channelName: "Majware | Digital Healthcare",
      language: "English",
      description: "DICOM Part 10 file structure, metadata tag dictionaries, Value Representations (VR), and PACS transfer.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m3-t5-quality-snr": [
    {
      id: "m3-t5-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-3",
      topicCode: "3.5",
      url: "https://www.youtube.com/watch?v=u09l0kNyTzg",
      externalUrl: "https://www.youtube.com/watch?v=u09l0kNyTzg",
      title: "MRI Physics Made Simple | Interactive Course | Signal, Noise & SNR (Start Here)",
      channelName: "Navigating Radiology",
      language: "English",
      description: "Spatial resolution, contrast-to-noise ratio, and Signal-to-Noise Ratio (SNR) tradeoffs in clinical scans.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],

  // =========================================================================
  // MODULE 4: Operations in Intensity Space (4 Topics)
  // =========================================================================
  "m4-t1-intensity-transform": [
    {
      id: "m4-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-4",
      topicCode: "4.1",
      url: "https://www.youtube.com/watch?v=gj9NjnurCkk",
      externalUrl: "https://www.youtube.com/watch?v=gj9NjnurCkk",
      title: "Gray level transformation function for image enhancement.",
      channelName: "Durga Bandaru",
      language: "English",
      description: "Linear, logarithmic, and power-law (gamma) gray-level transformation functions for dynamic range adjustment.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m4-t2-windowing": [
    {
      id: "m4-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-4",
      topicCode: "4.2",
      url: "https://www.youtube.com/watch?v=KZld-5W99cI",
      externalUrl: "https://www.youtube.com/watch?v=KZld-5W99cI",
      title: "Understanding CT windows, levels and densities",
      channelName: "Petra Lewis",
      language: "English",
      description: "CT Window Width (WW), Window Level (WL), and Hounsfield Unit (HU) tissue density visualization.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m4-t3-histograms": [
    {
      id: "m4-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-4",
      topicCode: "4.3",
      url: "https://www.youtube.com/watch?v=Yd6QISby8kk",
      externalUrl: "https://www.youtube.com/watch?v=Yd6QISby8kk",
      title: "Image Enhancement in digital image processing with Histogram Equalization",
      channelName: "College Friendly",
      language: "English",
      description: "Intensity histograms, PDF, Cumulative Distribution Function (CDF), and global contrast equalization.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m4-t4-dithering-depth": [
    {
      id: "m4-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-4",
      topicCode: "4.4",
      url: "https://www.youtube.com/watch?v=S-YIyRCr85Q",
      externalUrl: "https://www.youtube.com/watch?v=S-YIyRCr85Q",
      title: "Image Sampling and Quantization - Digital Image Fundamentals- Image Processing",
      channelName: "Ekeeda",
      language: "English",
      description: "Intensity quantization, bit-depth reduction, false contouring artifacts, and dithering principles.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],

  // =========================================================================
  // MODULE 5: Filtering, Transformations and Segmentation (7 Topics)
  // =========================================================================
  "m5-t1-filtering-operation": [
    {
      id: "m5-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.1",
      url: "https://www.youtube.com/watch?v=Ed0GnKu3Ae4",
      externalUrl: "https://www.youtube.com/watch?v=Ed0GnKu3Ae4",
      title: "Spatial Filtering & Convolution in Digital Image Processing | Filter Masks & Kernels",
      channelName: "EC Academy",
      language: "English",
      description: "Spatial convolution masks, Gaussian smoothing, median denoising, Sobel edges, and sharpening kernels.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t2-fourier-transform": [
    {
      id: "m5-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.2",
      url: "https://www.youtube.com/watch?v=oGwIPM7aLfg",
      externalUrl: "https://www.youtube.com/watch?v=oGwIPM7aLfg",
      title: "2D Discrete Fourier Transform - Image Transforms - Image Processing",
      channelName: "Ekeeda",
      language: "English",
      description: "2D DFT formulation, magnitude and phase spectra, k-space frequency filtering, and the convolution theorem.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t3-segmentation-pipeline": [
    {
      id: "m5-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.3",
      url: "https://www.youtube.com/watch?v=NhdzGfB1q74",
      externalUrl: "https://www.youtube.com/watch?v=NhdzGfB1q74",
      title: "The U-Net (actually) explained in 10 minutes",
      channelName: "rupert ai",
      language: "English",
      description: "End-to-end clinical segmentation workflow from preprocessing and feature extraction to postprocessing validation.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t4-roi-centroids": [
    {
      id: "m5-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.4",
      url: "https://www.youtube.com/watch?v=Nc06tlZAv_Q",
      externalUrl: "https://www.youtube.com/watch?v=Nc06tlZAv_Q",
      title: "Machine Vision Using Image Moments Computed in Matlab",
      channelName: "OpSciLOFT",
      language: "English",
      description: "Region-of-interest (ROI) spatial moments, centroid calculation, orientation, and Hu invariant moments.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t5-thresholding-otsu": [
    {
      id: "m5-t5-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.5",
      url: "https://www.youtube.com/watch?v=m4q0eT55DVk",
      externalUrl: "https://www.youtube.com/watch?v=m4q0eT55DVk",
      title: "Python Tutorial: Getting started with thresholding",
      channelName: "DataCamp",
      language: "English",
      description: "Global binary thresholding, local adaptive thresholding, and Otsu's intra-class variance minimization.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t6-region-growing": [
    {
      id: "m5-t6-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.6",
      url: "https://www.youtube.com/watch?v=VaR21S8ewCQ",
      externalUrl: "https://www.youtube.com/watch?v=VaR21S8ewCQ",
      title: "How region growing image segmentation works",
      channelName: "Thales Sehn Körting",
      language: "English",
      description: "Seed-point selection, pixel homogeneity predicates, iterative neighbor expansion, and boundary leakage.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m5-t7-segmentation-evaluation": [
    {
      id: "m5-t7-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-5",
      topicCode: "5.7",
      url: "https://www.youtube.com/watch?v=6Lce0d_KNvc",
      externalUrl: "https://www.youtube.com/watch?v=6Lce0d_KNvc",
      title: "Custom Metrics   Loss for Semantic Segmentation| Season 1 | Part 40",
      channelName: "Soance Learning Hub",
      language: "English",
      description: "Dice similarity coefficient, Intersection over Union (IoU / Jaccard), and segmentation boundary evaluation.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],

  // =========================================================================
  // MODULE 6: Spatial Transforms (7 Topics)
  // =========================================================================
  "m6-t1-discretization-artifacts": [
    {
      id: "m6-t1-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.1",
      url: "https://www.youtube.com/watch?v=S-YIyRCr85Q",
      externalUrl: "https://www.youtube.com/watch?v=S-YIyRCr85Q",
      title: "Image Sampling and Quantization - Digital Image Fundamentals- Image Processing",
      channelName: "Ekeeda",
      language: "English",
      description: "Spatial discretization, Nyquist sampling limit, aliasing artifacts, and voxel resolution bounds.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t2-interpolation-regularization": [
    {
      id: "m6-t2-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.2",
      url: "https://www.youtube.com/watch?v=H1VPqkSuiGM",
      externalUrl: "https://www.youtube.com/watch?v=H1VPqkSuiGM",
      title: "Visualization - Direct Volume Rendering",
      channelName: "Arbeitsgruppe Visualisierung OvGU Magdeburg",
      language: "English",
      description: "Partial reference covering 3D regular volume grids and resampling during direct volume rendering.",
      embeddable: true,
      reviewStatus: "pending_review",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t3-translation-rotation": [
    {
      id: "m6-t3-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.3",
      url: "https://www.youtube.com/watch?v=3Zd4LJA9lJc",
      externalUrl: "https://www.youtube.com/watch?v=3Zd4LJA9lJc",
      title: "Image Registration - Part 1 - Basic Concepts",
      channelName: "Diffusion Imaging in Python - DIPY",
      language: "English",
      description: "Rigid-body 3D translation, rotation matrices, and homogeneous coordinate transformations.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t4-reformatting-mpr": [
    {
      id: "m6-t4-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.4",
      url: "https://www.youtube.com/watch?v=Rql5mPgSFCQ",
      externalUrl: "https://www.youtube.com/watch?v=Rql5mPgSFCQ",
      title: "Approach to CT Interpretation Part 2| Understanding MPR, MIP, MinIP and Volume rendering.",
      channelName: "WynRad - Radiology",
      language: "English",
      description: "Multiplanar Reformatting (MPR), Curved Planar Reformatting (CPR), MIP, and MinIP clinical reconstructions.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t5-projection-models": [
    {
      id: "m6-t5-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.5",
      url: "https://www.youtube.com/watch?v=AvtKUeIvyfI",
      externalUrl: "https://www.youtube.com/watch?v=AvtKUeIvyfI",
      title: "Online Graphics Viewing: Orthographic Projection",
      channelName: "raviramamoorthi",
      language: "English",
      description: "Orthographic vs perspective projection matrices, camera viewpoints, and 3D-to-2D clinical rendering geometry.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t6-raycasting-volume": [
    {
      id: "m6-t6-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.6",
      url: "https://www.youtube.com/watch?v=H1VPqkSuiGM",
      externalUrl: "https://www.youtube.com/watch?v=H1VPqkSuiGM",
      title: "Visualization - Direct Volume Rendering",
      channelName: "Arbeitsgruppe Visualisierung OvGU Magdeburg",
      language: "English",
      description: "Raycasting through CT/MRI volumetric grids, transfer functions, and front-to-back opacity compositing.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
  "m6-t7-surface-rendering-marching-cubes": [
    {
      id: "m6-t7-v1",
      subjectId: "subj-mtip",
      moduleId: "mod-6",
      topicCode: "6.7",
      url: "https://www.youtube.com/watch?v=JdeyNbDACV0",
      externalUrl: "https://www.youtube.com/watch?v=JdeyNbDACV0",
      title: "How to do Marching Cubes (Unity 2020)",
      channelName: "Omar Santiago",
      language: "English",
      description: "Isosurface extraction from scalar voxel fields using the Marching Cubes triangle lookup algorithm.",
      embeddable: true,
      reviewStatus: "approved",
      lastVerified: "2026-12-09",
    },
  ],
};

const RUNTIME_VIDEO_OVERRIDES: Record<string, Partial<TopicVideoItem>> = {};

export function setTopicVideoOverride(videoId: string, patch: Partial<TopicVideoItem>): void {
  RUNTIME_VIDEO_OVERRIDES[videoId] = {
    ...(RUNTIME_VIDEO_OVERRIDES[videoId] || {}),
    ...patch,
  };
}

export function getTopicVideos(topicSlug: string): TopicVideoItem[] {
  const base =
    TOPIC_VIDEOS_REGISTRY[topicSlug] ||
    DLMDA_VIDEOS_REGISTRY[topicSlug] ||
    AIN_VIDEOS_REGISTRY[topicSlug] ||
    [];
  return base.map((item) =>
    RUNTIME_VIDEO_OVERRIDES[item.id]
      ? { ...item, ...RUNTIME_VIDEO_OVERRIDES[item.id] }
      : item
  );
}
