// Auto-generated MTIP YouTube Discovery & Resource Registry (36 Main Topics + 128 Suggested Subtopics)
export type MtipVideoReviewStatus = "pending_review" | "approved" | "rejected" | "broken";

export interface MtipTopicVideoDiscovery {
  importId: string;
  moduleNumber: number;
  moduleId: string;
  topicOrder: number;
  moduleTitle: string;
  topicSlug: string;
  topicTitle: string;
  suggestedSubtopics: string[];
  youtubeSearchUrl: string;
  resourceType: "youtube_search" | "youtube_video";
  reviewStatus: MtipVideoReviewStatus;
  verifiedVideoUrl?: string;
  sourceNote: string;
}

export interface MtipSubtopicResource {
  resourceId: string;
  parentImportId: string;
  topicSlug: string;
  subtopicTitle: string;
  youtubeSearchUrl: string;
  resourceType: "youtube_search" | "youtube_video";
  reviewStatus: MtipVideoReviewStatus;
}

export const MTIP_TOPIC_VIDEO_DISCOVERY: MtipTopicVideoDiscovery[] = [
  {
    "importId": "M01-T01",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 1,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t1-radiology",
    "topicTitle": "Radiology Modalities & Physics",
    "suggestedSubtopics": [
      "X-ray",
      "CT",
      "MRI",
      "ultrasound",
      "nuclear medicine"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Radiology+Modalities+%26+Physics+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T02",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 2,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t2-electromagnetic-spectrum",
    "topicTitle": "The Electromagnetic Spectrum in Medicine",
    "suggestedSubtopics": [
      "Wavelength",
      "frequency",
      "photon energy",
      "ionizing radiation"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=The+Electromagnetic+Spectrum+in+Medicine+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T03",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 3,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t3-xray-physics",
    "topicTitle": "Basic X-Ray Physics (Bremsstrahlung & Compton)",
    "suggestedSubtopics": [
      "X-ray production",
      "Bremsstrahlung",
      "characteristic radiation",
      "Compton scattering"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Basic+X-Ray+Physics+%28Bremsstrahlung+%26+Compton%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T04",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 4,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t4-attenuation-imaging",
    "topicTitle": "Attenuation & Exponential Imaging Laws",
    "suggestedSubtopics": [
      "Beer-Lambert law",
      "attenuation coefficient",
      "half-value layer"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Attenuation+%26+Exponential+Imaging+Laws+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T05",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 5,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t5-computed-tomography",
    "topicTitle": "Computed Tomography (CT & Sinograms)",
    "suggestedSubtopics": [
      "CT geometry",
      "sinogram",
      "Radon transform",
      "backprojection"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Computed+Tomography+%28CT+%26+Sinograms%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T06",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 6,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t6-mri-tomography",
    "topicTitle": "Magnetic Resonance Tomography (MRI)",
    "suggestedSubtopics": [
      "Larmor frequency",
      "RF excitation",
      "T1 and T2 relaxation"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Magnetic+Resonance+Tomography+%28MRI%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T07",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 7,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t7-ultrasound",
    "topicTitle": "Diagnostic Ultrasound & Acoustic Impedance",
    "suggestedSubtopics": [
      "Piezoelectric effect",
      "acoustic impedance",
      "pulse echo",
      "Doppler"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Diagnostic+Ultrasound+%26+Acoustic+Impedance+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M01-T08",
    "moduleNumber": 1,
    "moduleId": "mod-1",
    "topicOrder": 8,
    "moduleTitle": "Medical Image Sources",
    "topicSlug": "m1-t8-nuclear-medicine",
    "topicTitle": "Nuclear Medicine & Molecular Imaging (SPECT/PET)",
    "suggestedSubtopics": [
      "Gamma camera",
      "radioactive tracers",
      "SPECT",
      "PET"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Nuclear+Medicine+%26+Molecular+Imaging+%28SPECT%2FPET%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M02-T01",
    "moduleNumber": 2,
    "moduleId": "mod-2",
    "topicOrder": 1,
    "moduleTitle": "Image Processing in Clinical Practice",
    "topicSlug": "m2-t1-image-databases",
    "topicTitle": "Image Databases & Clinical PACS Archiving",
    "suggestedSubtopics": [
      "PACS architecture",
      "DICOM storage and retrieval"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Image+Databases+%26+Clinical+PACS+Archiving+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M02-T02",
    "moduleNumber": 2,
    "moduleId": "mod-2",
    "topicOrder": 2,
    "moduleTitle": "Image Processing in Clinical Practice",
    "topicSlug": "m2-t2-intensity-operations",
    "topicTitle": "Point & Intensity Operations (LUTs & Gamma)",
    "suggestedSubtopics": [
      "Lookup tables",
      "gamma correction",
      "contrast"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Point+%26+Intensity+Operations+%28LUTs+%26+Gamma%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M02-T03",
    "moduleNumber": 2,
    "moduleId": "mod-2",
    "topicOrder": 3,
    "moduleTitle": "Image Processing in Clinical Practice",
    "topicSlug": "m2-t3-filter-operations",
    "topicTitle": "Spatial Filter Operations & Convolution Kernels",
    "suggestedSubtopics": [
      "Convolution",
      "smoothing",
      "sharpening",
      "kernels"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Spatial+Filter+Operations+%26+Convolution+Kernels+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M02-T04",
    "moduleNumber": 2,
    "moduleId": "mod-2",
    "topicOrder": 4,
    "moduleTitle": "Image Processing in Clinical Practice",
    "topicSlug": "m2-t4-clinical-segmentation",
    "topicTitle": "Clinical Segmentation Strategies & U-Net",
    "suggestedSubtopics": [
      "Segmentation",
      "encoder decoder",
      "skip connections"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Clinical+Segmentation+Strategies+%26+U-Net+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M02-T05",
    "moduleNumber": 2,
    "moduleId": "mod-2",
    "topicOrder": 5,
    "moduleTitle": "Image Processing in Clinical Practice",
    "topicSlug": "m2-t5-spatial-transforms",
    "topicTitle": "Spatial Transforms & Clinical Registration",
    "suggestedSubtopics": [
      "Rigid",
      "affine",
      "deformable registration"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Spatial+Transforms+%26+Clinical+Registration+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M03-T01",
    "moduleNumber": 3,
    "moduleId": "mod-3",
    "topicOrder": 1,
    "moduleTitle": "Image Representation",
    "topicSlug": "m3-t1-pixels-voxels",
    "topicTitle": "Pixels, Voxels & Partial Volume Averaging",
    "suggestedSubtopics": [
      "Voxel spacing",
      "pixel",
      "partial volume effect"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Pixels%2C+Voxels+%26+Partial+Volume+Averaging+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M03-T02",
    "moduleNumber": 3,
    "moduleId": "mod-3",
    "topicOrder": 2,
    "moduleTitle": "Image Representation",
    "topicSlug": "m3-t2-grayscale-color",
    "topicTitle": "Gray Scale & Color Representation (Pseudo-Color)",
    "suggestedSubtopics": [
      "Grayscale",
      "RGB",
      "bit depth",
      "pseudocolor"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Gray+Scale+%26+Color+Representation+%28Pseudo-Color%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M03-T03",
    "moduleNumber": 3,
    "moduleId": "mod-3",
    "topicOrder": 3,
    "moduleTitle": "Image Representation",
    "topicSlug": "m3-t3-file-formats",
    "topicTitle": "Medical File Formats (DICOM vs NIfTI vs PNG)",
    "suggestedSubtopics": [
      "DICOM",
      "NIfTI",
      "PNG"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Medical+File+Formats+%28DICOM+vs+NIfTI+vs+PNG%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M03-T04",
    "moduleNumber": 3,
    "moduleId": "mod-3",
    "topicOrder": 4,
    "moduleTitle": "Image Representation",
    "topicSlug": "m3-t4-dicom-standard",
    "topicTitle": "The DICOM Standard & Tag Dictionaries",
    "suggestedSubtopics": [
      "Part 10",
      "metadata",
      "tags",
      "value representation"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=The+DICOM+Standard+%26+Tag+Dictionaries+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M03-T05",
    "moduleNumber": 3,
    "moduleId": "mod-3",
    "topicOrder": 5,
    "moduleTitle": "Image Representation",
    "topicSlug": "m3-t5-quality-snr",
    "topicTitle": "Image Quality & Signal-to-Noise Ratio (SNR)",
    "suggestedSubtopics": [
      "Resolution",
      "contrast",
      "noise",
      "SNR"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Image+Quality+%26+Signal-to-Noise+Ratio+%28SNR%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M04-T01",
    "moduleNumber": 4,
    "moduleId": "mod-4",
    "topicOrder": 1,
    "moduleTitle": "Operations in Intensity Space",
    "topicSlug": "m4-t1-intensity-transform",
    "topicTitle": "Intensity Transform Function & Dynamic Range",
    "suggestedSubtopics": [
      "Linear",
      "log",
      "gamma",
      "dynamic range"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Intensity+Transform+Function+%26+Dynamic+Range+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M04-T02",
    "moduleNumber": 4,
    "moduleId": "mod-4",
    "topicOrder": 2,
    "moduleTitle": "Operations in Intensity Space",
    "topicSlug": "m4-t2-windowing",
    "topicTitle": "Clinical Windowing (Level, Width & Hounsfield Units)",
    "suggestedSubtopics": [
      "CT window level",
      "window width",
      "HU"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Clinical+Windowing+%28Level%2C+Width+%26+Hounsfield+Units%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M04-T03",
    "moduleNumber": 4,
    "moduleId": "mod-4",
    "topicOrder": 3,
    "moduleTitle": "Operations in Intensity Space",
    "topicSlug": "m4-t3-histograms",
    "topicTitle": "Histograms & Histogram Equalization (CDF)",
    "suggestedSubtopics": [
      "Histogram",
      "PDF",
      "CDF",
      "equalization"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Histograms+%26+Histogram+Equalization+%28CDF%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M04-T04",
    "moduleNumber": 4,
    "moduleId": "mod-4",
    "topicOrder": 4,
    "moduleTitle": "Operations in Intensity Space",
    "topicSlug": "m4-t4-dithering-depth",
    "topicTitle": "Dithering, False Contouring & Bit Depth",
    "suggestedSubtopics": [
      "Quantization",
      "dithering",
      "false contouring"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Dithering%2C+False+Contouring+%26+Bit+Depth+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T01",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 1,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t1-filtering-operation",
    "topicTitle": "The Spatial Filtering Operation & Kernels",
    "suggestedSubtopics": [
      "Convolution",
      "Gaussian",
      "median",
      "Sobel",
      "sharpening"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T02",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 2,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t2-fourier-transform",
    "topicTitle": "The 2D Fourier Transform & Convolution Theorem",
    "suggestedSubtopics": [
      "DFT",
      "frequency filtering",
      "magnitude",
      "phase",
      "k-space"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T03",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 3,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t3-segmentation-pipeline",
    "topicTitle": "The Clinical Segmentation Pipeline",
    "suggestedSubtopics": [
      "Preprocessing",
      "segmentation",
      "postprocessing",
      "validation"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=The+Clinical+Segmentation+Pipeline+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T04",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 4,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t4-roi-centroids",
    "topicTitle": "ROI Definition, Moments & Centroids",
    "suggestedSubtopics": [
      "Region of interest",
      "image moments",
      "centroid"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=ROI+Definition%2C+Moments+%26+Centroids+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T05",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 5,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t5-thresholding-otsu",
    "topicTitle": "Global, Adaptive & Otsu's Thresholding",
    "suggestedSubtopics": [
      "Global threshold",
      "adaptive threshold",
      "Otsu"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Global%2C+Adaptive+%26+Otsu%27s+Thresholding+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T06",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 6,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t6-region-growing",
    "topicTitle": "Region Growing & Boundary Leakage Control",
    "suggestedSubtopics": [
      "Seed selection",
      "homogeneity",
      "leakage control"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Region+Growing+%26+Boundary+Leakage+Control+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M05-T07",
    "moduleNumber": 5,
    "moduleId": "mod-5",
    "topicOrder": 7,
    "moduleTitle": "Filtering, Transformations and Segmentation",
    "topicSlug": "m5-t7-segmentation-evaluation",
    "topicTitle": "Evaluation Metrics: Dice, IoU & Hausdorff",
    "suggestedSubtopics": [
      "Dice coefficient",
      "intersection over union",
      "Hausdorff distance"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Evaluation+Metrics%3A+Dice%2C+IoU+%26+Hausdorff+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T01",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 1,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t1-discretization-artifacts",
    "topicTitle": "Discretization, Nyquist Limit & Sampling Artifacts",
    "suggestedSubtopics": [
      "Sampling",
      "Nyquist",
      "aliasing",
      "resolution"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Discretization%2C+Nyquist+Limit+%26+Sampling+Artifacts+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T02",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 2,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t2-interpolation-regularization",
    "topicTitle": "Interpolation & Volume Regularization",
    "suggestedSubtopics": [
      "Nearest neighbor",
      "bilinear",
      "trilinear",
      "bicubic",
      "resampling"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Interpolation+%26+Volume+Regularization+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T03",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 3,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t3-translation-rotation",
    "topicTitle": "Rigid Body Transforms (Translation & Rotation Matrices)",
    "suggestedSubtopics": [
      "Translation",
      "rotation",
      "homogeneous coordinates"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Rigid+Body+Transforms+%28Translation+%26+Rotation+Matrices%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T04",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 4,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t4-reformatting-mpr",
    "topicTitle": "Multiplanar Reformatting (MPR, CPR, MIP, MinIP)",
    "suggestedSubtopics": [
      "MPR",
      "curved planar reformation",
      "maximum and minimum intensity projection"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Multiplanar+Reformatting+%28MPR%2C+CPR%2C+MIP%2C+MinIP%29+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T05",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 5,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t5-projection-models",
    "topicTitle": "Orthogonal vs Perspective Projections & Viewpoints",
    "suggestedSubtopics": [
      "Orthographic projection",
      "perspective",
      "camera viewpoint"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Orthogonal+vs+Perspective+Projections+%26+Viewpoints+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T06",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 6,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t6-raycasting-volume",
    "topicTitle": "Raycasting & Direct Volume Rendering",
    "suggestedSubtopics": [
      "Ray casting",
      "transfer functions",
      "opacity compositing"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Raycasting+%26+Direct+Volume+Rendering+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "User-provided GyaanLab syllabus"
  },
  {
    "importId": "M06-T07",
    "moduleNumber": 6,
    "moduleId": "mod-6",
    "topicOrder": 7,
    "moduleTitle": "Spatial Transforms",
    "topicSlug": "m6-t7-surface-rendering-marching-cubes",
    "topicTitle": "Surface-Based Rendering & Marching Cubes",
    "suggestedSubtopics": [
      "Isosurfaces",
      "marching cubes",
      "mesh rendering"
    ],
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Surface-Based+Rendering+%26+Marching+Cubes+medical+imaging+lecture",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review",
    "sourceNote": "Title completed from truncated text"
  }
];

export const MTIP_SUBTOPIC_RESOURCES: MtipSubtopicResource[] = [
  {
    "resourceId": "M01-T01-S01",
    "parentImportId": "M01-T01",
    "topicSlug": "m1-t1-radiology",
    "subtopicTitle": "X-ray",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=X-ray+Radiology+Modalities+%26+Physics+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T01-S02",
    "parentImportId": "M01-T01",
    "topicSlug": "m1-t1-radiology",
    "subtopicTitle": "CT",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=CT+Radiology+Modalities+%26+Physics+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T01-S03",
    "parentImportId": "M01-T01",
    "topicSlug": "m1-t1-radiology",
    "subtopicTitle": "MRI",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=MRI+Radiology+Modalities+%26+Physics+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T01-S04",
    "parentImportId": "M01-T01",
    "topicSlug": "m1-t1-radiology",
    "subtopicTitle": "ultrasound",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=ultrasound+Radiology+Modalities+%26+Physics+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T01-S05",
    "parentImportId": "M01-T01",
    "topicSlug": "m1-t1-radiology",
    "subtopicTitle": "nuclear medicine",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=nuclear+medicine+Radiology+Modalities+%26+Physics+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T02-S01",
    "parentImportId": "M01-T02",
    "topicSlug": "m1-t2-electromagnetic-spectrum",
    "subtopicTitle": "Wavelength",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Wavelength+The+Electromagnetic+Spectrum+in+Medicine+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T02-S02",
    "parentImportId": "M01-T02",
    "topicSlug": "m1-t2-electromagnetic-spectrum",
    "subtopicTitle": "frequency",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=frequency+The+Electromagnetic+Spectrum+in+Medicine+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T02-S03",
    "parentImportId": "M01-T02",
    "topicSlug": "m1-t2-electromagnetic-spectrum",
    "subtopicTitle": "photon energy",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=photon+energy+The+Electromagnetic+Spectrum+in+Medicine+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T02-S04",
    "parentImportId": "M01-T02",
    "topicSlug": "m1-t2-electromagnetic-spectrum",
    "subtopicTitle": "ionizing radiation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=ionizing+radiation+The+Electromagnetic+Spectrum+in+Medicine+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T03-S01",
    "parentImportId": "M01-T03",
    "topicSlug": "m1-t3-xray-physics",
    "subtopicTitle": "X-ray production",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=X-ray+production+Basic+X-Ray+Physics+%28Bremsstrahlung+%26+Compton%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T03-S02",
    "parentImportId": "M01-T03",
    "topicSlug": "m1-t3-xray-physics",
    "subtopicTitle": "Bremsstrahlung",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Bremsstrahlung+Basic+X-Ray+Physics+%28Bremsstrahlung+%26+Compton%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T03-S03",
    "parentImportId": "M01-T03",
    "topicSlug": "m1-t3-xray-physics",
    "subtopicTitle": "characteristic radiation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=characteristic+radiation+Basic+X-Ray+Physics+%28Bremsstrahlung+%26+Compton%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T03-S04",
    "parentImportId": "M01-T03",
    "topicSlug": "m1-t3-xray-physics",
    "subtopicTitle": "Compton scattering",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Compton+scattering+Basic+X-Ray+Physics+%28Bremsstrahlung+%26+Compton%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T04-S01",
    "parentImportId": "M01-T04",
    "topicSlug": "m1-t4-attenuation-imaging",
    "subtopicTitle": "Beer-Lambert law",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Beer-Lambert+law+Attenuation+%26+Exponential+Imaging+Laws+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T04-S02",
    "parentImportId": "M01-T04",
    "topicSlug": "m1-t4-attenuation-imaging",
    "subtopicTitle": "attenuation coefficient",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=attenuation+coefficient+Attenuation+%26+Exponential+Imaging+Laws+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T04-S03",
    "parentImportId": "M01-T04",
    "topicSlug": "m1-t4-attenuation-imaging",
    "subtopicTitle": "half-value layer",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=half-value+layer+Attenuation+%26+Exponential+Imaging+Laws+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T05-S01",
    "parentImportId": "M01-T05",
    "topicSlug": "m1-t5-computed-tomography",
    "subtopicTitle": "CT geometry",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=CT+geometry+Computed+Tomography+%28CT+%26+Sinograms%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T05-S02",
    "parentImportId": "M01-T05",
    "topicSlug": "m1-t5-computed-tomography",
    "subtopicTitle": "sinogram",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=sinogram+Computed+Tomography+%28CT+%26+Sinograms%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T05-S03",
    "parentImportId": "M01-T05",
    "topicSlug": "m1-t5-computed-tomography",
    "subtopicTitle": "Radon transform",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Radon+transform+Computed+Tomography+%28CT+%26+Sinograms%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T05-S04",
    "parentImportId": "M01-T05",
    "topicSlug": "m1-t5-computed-tomography",
    "subtopicTitle": "backprojection",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=backprojection+Computed+Tomography+%28CT+%26+Sinograms%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T06-S01",
    "parentImportId": "M01-T06",
    "topicSlug": "m1-t6-mri-tomography",
    "subtopicTitle": "Larmor frequency",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Larmor+frequency+Magnetic+Resonance+Tomography+%28MRI%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T06-S02",
    "parentImportId": "M01-T06",
    "topicSlug": "m1-t6-mri-tomography",
    "subtopicTitle": "RF excitation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=RF+excitation+Magnetic+Resonance+Tomography+%28MRI%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T06-S03",
    "parentImportId": "M01-T06",
    "topicSlug": "m1-t6-mri-tomography",
    "subtopicTitle": "T1 and T2 relaxation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=T1+and+T2+relaxation+Magnetic+Resonance+Tomography+%28MRI%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T07-S01",
    "parentImportId": "M01-T07",
    "topicSlug": "m1-t7-ultrasound",
    "subtopicTitle": "Piezoelectric effect",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Piezoelectric+effect+Diagnostic+Ultrasound+%26+Acoustic+Impedance+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T07-S02",
    "parentImportId": "M01-T07",
    "topicSlug": "m1-t7-ultrasound",
    "subtopicTitle": "acoustic impedance",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=acoustic+impedance+Diagnostic+Ultrasound+%26+Acoustic+Impedance+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T07-S03",
    "parentImportId": "M01-T07",
    "topicSlug": "m1-t7-ultrasound",
    "subtopicTitle": "pulse echo",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=pulse+echo+Diagnostic+Ultrasound+%26+Acoustic+Impedance+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T07-S04",
    "parentImportId": "M01-T07",
    "topicSlug": "m1-t7-ultrasound",
    "subtopicTitle": "Doppler",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Doppler+Diagnostic+Ultrasound+%26+Acoustic+Impedance+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T08-S01",
    "parentImportId": "M01-T08",
    "topicSlug": "m1-t8-nuclear-medicine",
    "subtopicTitle": "Gamma camera",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Gamma+camera+Nuclear+Medicine+%26+Molecular+Imaging+%28SPECT%2FPET%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T08-S02",
    "parentImportId": "M01-T08",
    "topicSlug": "m1-t8-nuclear-medicine",
    "subtopicTitle": "radioactive tracers",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=radioactive+tracers+Nuclear+Medicine+%26+Molecular+Imaging+%28SPECT%2FPET%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T08-S03",
    "parentImportId": "M01-T08",
    "topicSlug": "m1-t8-nuclear-medicine",
    "subtopicTitle": "SPECT",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=SPECT+Nuclear+Medicine+%26+Molecular+Imaging+%28SPECT%2FPET%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M01-T08-S04",
    "parentImportId": "M01-T08",
    "topicSlug": "m1-t8-nuclear-medicine",
    "subtopicTitle": "PET",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=PET+Nuclear+Medicine+%26+Molecular+Imaging+%28SPECT%2FPET%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T01-S01",
    "parentImportId": "M02-T01",
    "topicSlug": "m2-t1-image-databases",
    "subtopicTitle": "PACS architecture",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=PACS+architecture+Image+Databases+%26+Clinical+PACS+Archiving+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T01-S02",
    "parentImportId": "M02-T01",
    "topicSlug": "m2-t1-image-databases",
    "subtopicTitle": "DICOM storage and retrieval",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=DICOM+storage+and+retrieval+Image+Databases+%26+Clinical+PACS+Archiving+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T02-S01",
    "parentImportId": "M02-T02",
    "topicSlug": "m2-t2-intensity-operations",
    "subtopicTitle": "Lookup tables",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Lookup+tables+Point+%26+Intensity+Operations+%28LUTs+%26+Gamma%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T02-S02",
    "parentImportId": "M02-T02",
    "topicSlug": "m2-t2-intensity-operations",
    "subtopicTitle": "gamma correction",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=gamma+correction+Point+%26+Intensity+Operations+%28LUTs+%26+Gamma%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T02-S03",
    "parentImportId": "M02-T02",
    "topicSlug": "m2-t2-intensity-operations",
    "subtopicTitle": "contrast",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=contrast+Point+%26+Intensity+Operations+%28LUTs+%26+Gamma%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T03-S01",
    "parentImportId": "M02-T03",
    "topicSlug": "m2-t3-filter-operations",
    "subtopicTitle": "Convolution",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Convolution+Spatial+Filter+Operations+%26+Convolution+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T03-S02",
    "parentImportId": "M02-T03",
    "topicSlug": "m2-t3-filter-operations",
    "subtopicTitle": "smoothing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=smoothing+Spatial+Filter+Operations+%26+Convolution+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T03-S03",
    "parentImportId": "M02-T03",
    "topicSlug": "m2-t3-filter-operations",
    "subtopicTitle": "sharpening",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=sharpening+Spatial+Filter+Operations+%26+Convolution+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T03-S04",
    "parentImportId": "M02-T03",
    "topicSlug": "m2-t3-filter-operations",
    "subtopicTitle": "kernels",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=kernels+Spatial+Filter+Operations+%26+Convolution+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T04-S01",
    "parentImportId": "M02-T04",
    "topicSlug": "m2-t4-clinical-segmentation",
    "subtopicTitle": "Segmentation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Segmentation+Clinical+Segmentation+Strategies+%26+U-Net+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T04-S02",
    "parentImportId": "M02-T04",
    "topicSlug": "m2-t4-clinical-segmentation",
    "subtopicTitle": "encoder decoder",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=encoder+decoder+Clinical+Segmentation+Strategies+%26+U-Net+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T04-S03",
    "parentImportId": "M02-T04",
    "topicSlug": "m2-t4-clinical-segmentation",
    "subtopicTitle": "skip connections",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=skip+connections+Clinical+Segmentation+Strategies+%26+U-Net+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T05-S01",
    "parentImportId": "M02-T05",
    "topicSlug": "m2-t5-spatial-transforms",
    "subtopicTitle": "Rigid",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Rigid+Spatial+Transforms+%26+Clinical+Registration+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T05-S02",
    "parentImportId": "M02-T05",
    "topicSlug": "m2-t5-spatial-transforms",
    "subtopicTitle": "affine",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=affine+Spatial+Transforms+%26+Clinical+Registration+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M02-T05-S03",
    "parentImportId": "M02-T05",
    "topicSlug": "m2-t5-spatial-transforms",
    "subtopicTitle": "deformable registration",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=deformable+registration+Spatial+Transforms+%26+Clinical+Registration+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T01-S01",
    "parentImportId": "M03-T01",
    "topicSlug": "m3-t1-pixels-voxels",
    "subtopicTitle": "Voxel spacing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Voxel+spacing+Pixels%2C+Voxels+%26+Partial+Volume+Averaging+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T01-S02",
    "parentImportId": "M03-T01",
    "topicSlug": "m3-t1-pixels-voxels",
    "subtopicTitle": "pixel",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=pixel+Pixels%2C+Voxels+%26+Partial+Volume+Averaging+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T01-S03",
    "parentImportId": "M03-T01",
    "topicSlug": "m3-t1-pixels-voxels",
    "subtopicTitle": "partial volume effect",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=partial+volume+effect+Pixels%2C+Voxels+%26+Partial+Volume+Averaging+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T02-S01",
    "parentImportId": "M03-T02",
    "topicSlug": "m3-t2-grayscale-color",
    "subtopicTitle": "Grayscale",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Grayscale+Gray+Scale+%26+Color+Representation+%28Pseudo-Color%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T02-S02",
    "parentImportId": "M03-T02",
    "topicSlug": "m3-t2-grayscale-color",
    "subtopicTitle": "RGB",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=RGB+Gray+Scale+%26+Color+Representation+%28Pseudo-Color%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T02-S03",
    "parentImportId": "M03-T02",
    "topicSlug": "m3-t2-grayscale-color",
    "subtopicTitle": "bit depth",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=bit+depth+Gray+Scale+%26+Color+Representation+%28Pseudo-Color%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T02-S04",
    "parentImportId": "M03-T02",
    "topicSlug": "m3-t2-grayscale-color",
    "subtopicTitle": "pseudocolor",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=pseudocolor+Gray+Scale+%26+Color+Representation+%28Pseudo-Color%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T03-S01",
    "parentImportId": "M03-T03",
    "topicSlug": "m3-t3-file-formats",
    "subtopicTitle": "DICOM",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=DICOM+Medical+File+Formats+%28DICOM+vs+NIfTI+vs+PNG%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T03-S02",
    "parentImportId": "M03-T03",
    "topicSlug": "m3-t3-file-formats",
    "subtopicTitle": "NIfTI",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=NIfTI+Medical+File+Formats+%28DICOM+vs+NIfTI+vs+PNG%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T03-S03",
    "parentImportId": "M03-T03",
    "topicSlug": "m3-t3-file-formats",
    "subtopicTitle": "PNG",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=PNG+Medical+File+Formats+%28DICOM+vs+NIfTI+vs+PNG%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T04-S01",
    "parentImportId": "M03-T04",
    "topicSlug": "m3-t4-dicom-standard",
    "subtopicTitle": "Part 10",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Part+10+The+DICOM+Standard+%26+Tag+Dictionaries+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T04-S02",
    "parentImportId": "M03-T04",
    "topicSlug": "m3-t4-dicom-standard",
    "subtopicTitle": "metadata",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=metadata+The+DICOM+Standard+%26+Tag+Dictionaries+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T04-S03",
    "parentImportId": "M03-T04",
    "topicSlug": "m3-t4-dicom-standard",
    "subtopicTitle": "tags",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=tags+The+DICOM+Standard+%26+Tag+Dictionaries+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T04-S04",
    "parentImportId": "M03-T04",
    "topicSlug": "m3-t4-dicom-standard",
    "subtopicTitle": "value representation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=value+representation+The+DICOM+Standard+%26+Tag+Dictionaries+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T05-S01",
    "parentImportId": "M03-T05",
    "topicSlug": "m3-t5-quality-snr",
    "subtopicTitle": "Resolution",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Resolution+Image+Quality+%26+Signal-to-Noise+Ratio+%28SNR%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T05-S02",
    "parentImportId": "M03-T05",
    "topicSlug": "m3-t5-quality-snr",
    "subtopicTitle": "contrast",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=contrast+Image+Quality+%26+Signal-to-Noise+Ratio+%28SNR%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T05-S03",
    "parentImportId": "M03-T05",
    "topicSlug": "m3-t5-quality-snr",
    "subtopicTitle": "noise",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=noise+Image+Quality+%26+Signal-to-Noise+Ratio+%28SNR%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M03-T05-S04",
    "parentImportId": "M03-T05",
    "topicSlug": "m3-t5-quality-snr",
    "subtopicTitle": "SNR",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=SNR+Image+Quality+%26+Signal-to-Noise+Ratio+%28SNR%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T01-S01",
    "parentImportId": "M04-T01",
    "topicSlug": "m4-t1-intensity-transform",
    "subtopicTitle": "Linear",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Linear+Intensity+Transform+Function+%26+Dynamic+Range+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T01-S02",
    "parentImportId": "M04-T01",
    "topicSlug": "m4-t1-intensity-transform",
    "subtopicTitle": "log",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=log+Intensity+Transform+Function+%26+Dynamic+Range+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T01-S03",
    "parentImportId": "M04-T01",
    "topicSlug": "m4-t1-intensity-transform",
    "subtopicTitle": "gamma",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=gamma+Intensity+Transform+Function+%26+Dynamic+Range+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T01-S04",
    "parentImportId": "M04-T01",
    "topicSlug": "m4-t1-intensity-transform",
    "subtopicTitle": "dynamic range",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=dynamic+range+Intensity+Transform+Function+%26+Dynamic+Range+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T02-S01",
    "parentImportId": "M04-T02",
    "topicSlug": "m4-t2-windowing",
    "subtopicTitle": "CT window level",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=CT+window+level+Clinical+Windowing+%28Level%2C+Width+%26+Hounsfield+Units%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T02-S02",
    "parentImportId": "M04-T02",
    "topicSlug": "m4-t2-windowing",
    "subtopicTitle": "window width",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=window+width+Clinical+Windowing+%28Level%2C+Width+%26+Hounsfield+Units%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T02-S03",
    "parentImportId": "M04-T02",
    "topicSlug": "m4-t2-windowing",
    "subtopicTitle": "HU",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=HU+Clinical+Windowing+%28Level%2C+Width+%26+Hounsfield+Units%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T03-S01",
    "parentImportId": "M04-T03",
    "topicSlug": "m4-t3-histograms",
    "subtopicTitle": "Histogram",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Histogram+Histograms+%26+Histogram+Equalization+%28CDF%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T03-S02",
    "parentImportId": "M04-T03",
    "topicSlug": "m4-t3-histograms",
    "subtopicTitle": "PDF",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=PDF+Histograms+%26+Histogram+Equalization+%28CDF%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T03-S03",
    "parentImportId": "M04-T03",
    "topicSlug": "m4-t3-histograms",
    "subtopicTitle": "CDF",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=CDF+Histograms+%26+Histogram+Equalization+%28CDF%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T03-S04",
    "parentImportId": "M04-T03",
    "topicSlug": "m4-t3-histograms",
    "subtopicTitle": "equalization",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=equalization+Histograms+%26+Histogram+Equalization+%28CDF%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T04-S01",
    "parentImportId": "M04-T04",
    "topicSlug": "m4-t4-dithering-depth",
    "subtopicTitle": "Quantization",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Quantization+Dithering%2C+False+Contouring+%26+Bit+Depth+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T04-S02",
    "parentImportId": "M04-T04",
    "topicSlug": "m4-t4-dithering-depth",
    "subtopicTitle": "dithering",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=dithering+Dithering%2C+False+Contouring+%26+Bit+Depth+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M04-T04-S03",
    "parentImportId": "M04-T04",
    "topicSlug": "m4-t4-dithering-depth",
    "subtopicTitle": "false contouring",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=false+contouring+Dithering%2C+False+Contouring+%26+Bit+Depth+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T01-S01",
    "parentImportId": "M05-T01",
    "topicSlug": "m5-t1-filtering-operation",
    "subtopicTitle": "Convolution",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Convolution+The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T01-S02",
    "parentImportId": "M05-T01",
    "topicSlug": "m5-t1-filtering-operation",
    "subtopicTitle": "Gaussian",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Gaussian+The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T01-S03",
    "parentImportId": "M05-T01",
    "topicSlug": "m5-t1-filtering-operation",
    "subtopicTitle": "median",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=median+The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T01-S04",
    "parentImportId": "M05-T01",
    "topicSlug": "m5-t1-filtering-operation",
    "subtopicTitle": "Sobel",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Sobel+The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T01-S05",
    "parentImportId": "M05-T01",
    "topicSlug": "m5-t1-filtering-operation",
    "subtopicTitle": "sharpening",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=sharpening+The+Spatial+Filtering+Operation+%26+Kernels+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T02-S01",
    "parentImportId": "M05-T02",
    "topicSlug": "m5-t2-fourier-transform",
    "subtopicTitle": "DFT",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=DFT+The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T02-S02",
    "parentImportId": "M05-T02",
    "topicSlug": "m5-t2-fourier-transform",
    "subtopicTitle": "frequency filtering",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=frequency+filtering+The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T02-S03",
    "parentImportId": "M05-T02",
    "topicSlug": "m5-t2-fourier-transform",
    "subtopicTitle": "magnitude",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=magnitude+The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T02-S04",
    "parentImportId": "M05-T02",
    "topicSlug": "m5-t2-fourier-transform",
    "subtopicTitle": "phase",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=phase+The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T02-S05",
    "parentImportId": "M05-T02",
    "topicSlug": "m5-t2-fourier-transform",
    "subtopicTitle": "k-space",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=k-space+The+2D+Fourier+Transform+%26+Convolution+Theorem+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T03-S01",
    "parentImportId": "M05-T03",
    "topicSlug": "m5-t3-segmentation-pipeline",
    "subtopicTitle": "Preprocessing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Preprocessing+The+Clinical+Segmentation+Pipeline+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T03-S02",
    "parentImportId": "M05-T03",
    "topicSlug": "m5-t3-segmentation-pipeline",
    "subtopicTitle": "segmentation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=segmentation+The+Clinical+Segmentation+Pipeline+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T03-S03",
    "parentImportId": "M05-T03",
    "topicSlug": "m5-t3-segmentation-pipeline",
    "subtopicTitle": "postprocessing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=postprocessing+The+Clinical+Segmentation+Pipeline+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T03-S04",
    "parentImportId": "M05-T03",
    "topicSlug": "m5-t3-segmentation-pipeline",
    "subtopicTitle": "validation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=validation+The+Clinical+Segmentation+Pipeline+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T04-S01",
    "parentImportId": "M05-T04",
    "topicSlug": "m5-t4-roi-centroids",
    "subtopicTitle": "Region of interest",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Region+of+interest+ROI+Definition%2C+Moments+%26+Centroids+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T04-S02",
    "parentImportId": "M05-T04",
    "topicSlug": "m5-t4-roi-centroids",
    "subtopicTitle": "image moments",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=image+moments+ROI+Definition%2C+Moments+%26+Centroids+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T04-S03",
    "parentImportId": "M05-T04",
    "topicSlug": "m5-t4-roi-centroids",
    "subtopicTitle": "centroid",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=centroid+ROI+Definition%2C+Moments+%26+Centroids+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T05-S01",
    "parentImportId": "M05-T05",
    "topicSlug": "m5-t5-thresholding-otsu",
    "subtopicTitle": "Global threshold",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Global+threshold+Global%2C+Adaptive+%26+Otsu%27s+Thresholding+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T05-S02",
    "parentImportId": "M05-T05",
    "topicSlug": "m5-t5-thresholding-otsu",
    "subtopicTitle": "adaptive threshold",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=adaptive+threshold+Global%2C+Adaptive+%26+Otsu%27s+Thresholding+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T05-S03",
    "parentImportId": "M05-T05",
    "topicSlug": "m5-t5-thresholding-otsu",
    "subtopicTitle": "Otsu",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Otsu+Global%2C+Adaptive+%26+Otsu%27s+Thresholding+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T06-S01",
    "parentImportId": "M05-T06",
    "topicSlug": "m5-t6-region-growing",
    "subtopicTitle": "Seed selection",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Seed+selection+Region+Growing+%26+Boundary+Leakage+Control+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T06-S02",
    "parentImportId": "M05-T06",
    "topicSlug": "m5-t6-region-growing",
    "subtopicTitle": "homogeneity",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=homogeneity+Region+Growing+%26+Boundary+Leakage+Control+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T06-S03",
    "parentImportId": "M05-T06",
    "topicSlug": "m5-t6-region-growing",
    "subtopicTitle": "leakage control",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=leakage+control+Region+Growing+%26+Boundary+Leakage+Control+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T07-S01",
    "parentImportId": "M05-T07",
    "topicSlug": "m5-t7-segmentation-evaluation",
    "subtopicTitle": "Dice coefficient",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Dice+coefficient+Evaluation+Metrics%3A+Dice%2C+IoU+%26+Hausdorff+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T07-S02",
    "parentImportId": "M05-T07",
    "topicSlug": "m5-t7-segmentation-evaluation",
    "subtopicTitle": "intersection over union",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=intersection+over+union+Evaluation+Metrics%3A+Dice%2C+IoU+%26+Hausdorff+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M05-T07-S03",
    "parentImportId": "M05-T07",
    "topicSlug": "m5-t7-segmentation-evaluation",
    "subtopicTitle": "Hausdorff distance",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Hausdorff+distance+Evaluation+Metrics%3A+Dice%2C+IoU+%26+Hausdorff+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T01-S01",
    "parentImportId": "M06-T01",
    "topicSlug": "m6-t1-discretization-artifacts",
    "subtopicTitle": "Sampling",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Sampling+Discretization%2C+Nyquist+Limit+%26+Sampling+Artifacts+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T01-S02",
    "parentImportId": "M06-T01",
    "topicSlug": "m6-t1-discretization-artifacts",
    "subtopicTitle": "Nyquist",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Nyquist+Discretization%2C+Nyquist+Limit+%26+Sampling+Artifacts+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T01-S03",
    "parentImportId": "M06-T01",
    "topicSlug": "m6-t1-discretization-artifacts",
    "subtopicTitle": "aliasing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=aliasing+Discretization%2C+Nyquist+Limit+%26+Sampling+Artifacts+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T01-S04",
    "parentImportId": "M06-T01",
    "topicSlug": "m6-t1-discretization-artifacts",
    "subtopicTitle": "resolution",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=resolution+Discretization%2C+Nyquist+Limit+%26+Sampling+Artifacts+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T02-S01",
    "parentImportId": "M06-T02",
    "topicSlug": "m6-t2-interpolation-regularization",
    "subtopicTitle": "Nearest neighbor",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Nearest+neighbor+Interpolation+%26+Volume+Regularization+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T02-S02",
    "parentImportId": "M06-T02",
    "topicSlug": "m6-t2-interpolation-regularization",
    "subtopicTitle": "bilinear",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=bilinear+Interpolation+%26+Volume+Regularization+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T02-S03",
    "parentImportId": "M06-T02",
    "topicSlug": "m6-t2-interpolation-regularization",
    "subtopicTitle": "trilinear",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=trilinear+Interpolation+%26+Volume+Regularization+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T02-S04",
    "parentImportId": "M06-T02",
    "topicSlug": "m6-t2-interpolation-regularization",
    "subtopicTitle": "bicubic",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=bicubic+Interpolation+%26+Volume+Regularization+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T02-S05",
    "parentImportId": "M06-T02",
    "topicSlug": "m6-t2-interpolation-regularization",
    "subtopicTitle": "resampling",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=resampling+Interpolation+%26+Volume+Regularization+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T03-S01",
    "parentImportId": "M06-T03",
    "topicSlug": "m6-t3-translation-rotation",
    "subtopicTitle": "Translation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Translation+Rigid+Body+Transforms+%28Translation+%26+Rotation+Matrices%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T03-S02",
    "parentImportId": "M06-T03",
    "topicSlug": "m6-t3-translation-rotation",
    "subtopicTitle": "rotation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=rotation+Rigid+Body+Transforms+%28Translation+%26+Rotation+Matrices%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T03-S03",
    "parentImportId": "M06-T03",
    "topicSlug": "m6-t3-translation-rotation",
    "subtopicTitle": "homogeneous coordinates",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=homogeneous+coordinates+Rigid+Body+Transforms+%28Translation+%26+Rotation+Matrices%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T04-S01",
    "parentImportId": "M06-T04",
    "topicSlug": "m6-t4-reformatting-mpr",
    "subtopicTitle": "MPR",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=MPR+Multiplanar+Reformatting+%28MPR%2C+CPR%2C+MIP%2C+MinIP%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T04-S02",
    "parentImportId": "M06-T04",
    "topicSlug": "m6-t4-reformatting-mpr",
    "subtopicTitle": "curved planar reformation",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=curved+planar+reformation+Multiplanar+Reformatting+%28MPR%2C+CPR%2C+MIP%2C+MinIP%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T04-S03",
    "parentImportId": "M06-T04",
    "topicSlug": "m6-t4-reformatting-mpr",
    "subtopicTitle": "maximum and minimum intensity projection",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=maximum+and+minimum+intensity+projection+Multiplanar+Reformatting+%28MPR%2C+CPR%2C+MIP%2C+MinIP%29+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T05-S01",
    "parentImportId": "M06-T05",
    "topicSlug": "m6-t5-projection-models",
    "subtopicTitle": "Orthographic projection",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Orthographic+projection+Orthogonal+vs+Perspective+Projections+%26+Viewpoints+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T05-S02",
    "parentImportId": "M06-T05",
    "topicSlug": "m6-t5-projection-models",
    "subtopicTitle": "perspective",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=perspective+Orthogonal+vs+Perspective+Projections+%26+Viewpoints+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T05-S03",
    "parentImportId": "M06-T05",
    "topicSlug": "m6-t5-projection-models",
    "subtopicTitle": "camera viewpoint",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=camera+viewpoint+Orthogonal+vs+Perspective+Projections+%26+Viewpoints+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T06-S01",
    "parentImportId": "M06-T06",
    "topicSlug": "m6-t6-raycasting-volume",
    "subtopicTitle": "Ray casting",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Ray+casting+Raycasting+%26+Direct+Volume+Rendering+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T06-S02",
    "parentImportId": "M06-T06",
    "topicSlug": "m6-t6-raycasting-volume",
    "subtopicTitle": "transfer functions",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=transfer+functions+Raycasting+%26+Direct+Volume+Rendering+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T06-S03",
    "parentImportId": "M06-T06",
    "topicSlug": "m6-t6-raycasting-volume",
    "subtopicTitle": "opacity compositing",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=opacity+compositing+Raycasting+%26+Direct+Volume+Rendering+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T07-S01",
    "parentImportId": "M06-T07",
    "topicSlug": "m6-t7-surface-rendering-marching-cubes",
    "subtopicTitle": "Isosurfaces",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=Isosurfaces+Surface-Based+Rendering+%26+Marching+Cubes+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T07-S02",
    "parentImportId": "M06-T07",
    "topicSlug": "m6-t7-surface-rendering-marching-cubes",
    "subtopicTitle": "marching cubes",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=marching+cubes+Surface-Based+Rendering+%26+Marching+Cubes+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  },
  {
    "resourceId": "M06-T07-S03",
    "parentImportId": "M06-T07",
    "topicSlug": "m6-t7-surface-rendering-marching-cubes",
    "subtopicTitle": "mesh rendering",
    "youtubeSearchUrl": "https://www.youtube.com/results?search_query=mesh+rendering+Surface-Based+Rendering+%26+Marching+Cubes+medical+imaging",
    "resourceType": "youtube_search",
    "reviewStatus": "pending_review"
  }
];

export function getMtipDiscoveryForTopic(topicSlug: string): MtipTopicVideoDiscovery | undefined {
  return MTIP_TOPIC_VIDEO_DISCOVERY.find((t) => t.topicSlug === topicSlug);
}

export function getMtipSubtopicsForTopic(topicSlug: string): MtipSubtopicResource[] {
  return MTIP_SUBTOPIC_RESOURCES.filter((s) => s.topicSlug === topicSlug);
}
