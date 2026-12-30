"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useSubject } from "@/context/SubjectContext";
import { DL_MODULES } from "@/data/dlmdaData";
import { AIN_MODULES } from "@/data/ainData";
import { DLMDA_VIDEOS_REGISTRY } from "@/data/dlmdaVideos";
import { AIN_VIDEOS_REGISTRY } from "@/data/ainVideos";
import { MTIP_TOPIC_VIDEO_DISCOVERY, type MtipTopicVideoDiscovery } from "@/data/mtipVideoResources";
import { setTopicVideoOverride, extractYouTubeVideoId, type TopicVideoItem } from "@/data/topicVideos";
import {
  fetchSubjectVideoResources,
  persistBulkVideoReview,
  persistVideoReview,
} from "@/lib/videoResourcesApi";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { UserNav } from "@/components/UserNav";
import { BrandLogo } from "@/components/BrandLogo";
import { SubjectSwitcher } from "@/components/SubjectSwitcher";
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  BarChart3, 
  ChevronLeft, 
  ShieldCheck, 
  AlertCircle,
  PlusCircle,
  Trash2,
  BookOpen,
  Users,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  Clock,
  Shield,
  LogOut,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  RefreshCw
} from "lucide-react";

interface CurriculumTopic {
  id: string;
  slug: string;
  title: string;
  readTime: number;
  coTag: string;
}

interface CurriculumModule {
  id: string;
  moduleCode: string;
  title: string;
  description: string;
  theoryHours: number;
  coTarget: string;
  topics: CurriculumTopic[];
}

interface StudentProgress {
  id: string;
  rollNo: string;
  fullName: string;
  email: string;
  clearedModules: number;
  totalModules: number;
  averageScorePct: number;
  status: "cleared" | "needs_remediation" | "in_progress";
  lastActive: string;
  moduleBreakdown: {
    moduleCode: string;
    scorePct: number;
    attempts: number;
    isPassed: boolean;
  }[];
}

interface DraftVisual {
  id: string;
  title: string;
  storage_url: string;
  alt_text: string;
  license: string;
  prompt: string;
  status: "draft" | "approved" | "rejected";
}

const INITIAL_MODULES: CurriculumModule[] = [
  {
    id: "mod-1",
    moduleCode: "MODULE 01",
    title: "Medical Image Sources & Physics",
    description: "Radiology, electromagnetic spectrum, basic X-ray physics, differential photon attenuation, Beer-Lambert formulation, CT, MRI, ultrasound, and nuclear medicine.",
    theoryHours: 8,
    coTarget: "CO1, CO2",
    topics: [
      { id: "m1-t1", slug: "m1-t1-radiology-spectrum", title: "Radiology & Diagnostic Electromagnetic Spectrum", readTime: 15, coTag: "CO1" },
      { id: "m1-t2", slug: "xray-ct-physics", title: "X-Ray Physics, Attenuation & Half-Value Layer (HVL)", readTime: 20, coTag: "CO1" },
      { id: "m1-t3", slug: "computed-tomography-intro", title: "Computed Tomography (CT) Principles & Projection Geometry", readTime: 25, coTag: "CO1, CO4" }
    ]
  },
  {
    id: "mod-2",
    moduleCode: "MODULE 02",
    title: "Image Processing in Clinical Practice",
    description: "Fourier transforms, 2D FFT, contrast enhancement, histogram equalization, spatial vs frequency filtering, and clinical artifact reduction.",
    theoryHours: 8,
    coTarget: "CO2, CO3",
    topics: [
      { id: "m2-t1", slug: "fourier-transform-medical-imaging", title: "2D Discrete Fourier Transform & k-Space Principles", readTime: 20, coTag: "CO2" },
      { id: "m2-t2", slug: "contrast-enhancement-clahe", title: "Histogram Equalization & Contrast Limited Adaptive HE (CLAHE)", readTime: 18, coTag: "CO3" }
    ]
  },
  {
    id: "mod-3",
    moduleCode: "MODULE 03",
    title: "Image Representation & DICOM Standards",
    description: "Pixel representation, bit depth, photometric interpretation, DICOM header data elements, VRs, Transfer Syntaxes, and HIPAA Safe Harbor de-identification.",
    theoryHours: 8,
    coTarget: "CO2",
    topics: [
      { id: "m3-t1", slug: "dicom-data-structure-vr", title: "DICOM File Format, Value Representations (VR) & Tag Elements", readTime: 20, coTag: "CO2" },
      { id: "m3-t2", slug: "hipaa-deidentification-sanitization", title: "HIPAA Safe Harbor De-Identification & Clinical Data Privacy", readTime: 25, coTag: "CO2" }
    ]
  },
  {
    id: "mod-4",
    moduleCode: "MODULE 04",
    title: "Tomographic Reconstruction & Radon Transform",
    description: "Radon transform, sinogram formation, projection geometry, Central Slice Theorem, Backprojection, and Filtered Backprojection (Ram-Lak / Shepp-Logan).",
    theoryHours: 9,
    coTarget: "CO4",
    topics: [
      { id: "m4-t1", slug: "radon-transform-sinogram", title: "Radon Transform Geometry & Sinogram Projection Mapping", readTime: 25, coTag: "CO4" },
      { id: "m4-t2", slug: "filtered-backprojection-algorithm", title: "Filtered Backprojection (FBP) & Ram-Lak Ramp Filtering", readTime: 30, coTag: "CO4" }
    ]
  },
  {
    id: "mod-5",
    moduleCode: "MODULE 05",
    title: "Medical Image Segmentation & 2D Spatial Filtering",
    description: "2D spatial kernels, Sobel/Laplacian operators, Gaussian blurring, Otsu automated thresholding, and semantic U-Net segmentation architectures.",
    theoryHours: 9,
    coTarget: "CO3, CO4",
    topics: [
      { id: "m5-t1", slug: "spatial-convolution", title: "2D Spatial Kernels, Edge Enhancement & High-Pass Filters", readTime: 20, coTag: "CO3" },
      { id: "m5-t2", slug: "clinical-segmentation-unet", title: "Otsu Adaptive Thresholding & Semantic U-Net Models", readTime: 25, coTag: "CO4" }
    ]
  },
  {
    id: "mod-6",
    moduleCode: "MODULE 06",
    title: "Clinical NLP & Multimodal Medical AI",
    description: "Biomedical entity extraction, BioBERT/ClinicalBERT, structured radiology report summarization, and multimodal image-text clinical diagnostic pipelines.",
    theoryHours: 8,
    coTarget: "CO5",
    topics: [
      { id: "m6-t1", slug: "radiology-nlp-biobert", title: "Biomedical Named Entity Recognition & Report Summarization", readTime: 25, coTag: "CO5" },
      { id: "m6-t2", slug: "multimodal-clinical-ai", title: "Vision-Language Grounding in Diagnostic Imaging", readTime: 30, coTag: "CO5" }
    ]
  }
];

const DUMMY_STUDENT_EMAILS = new Set([
  "prof.radiology@adani.edu.in",
  "dr.patel@adani.edu.in",
  "aarav.p@adani.edu.in",
  "diya.s@adani.edu.in",
  "kabir.m@adani.edu.in",
  "ananya.i@adani.edu.in",
  "rohan.d@adani.edu.in"
]);

const deriveRollNo = (email: string, idx: number): string => {
  const localPart = email.split("@")[0].toUpperCase();
  const matchFe = localPart.match(/(20\d{2}[A-Z]{2}\d+)/);
  if (matchFe) return matchFe[1];
  const digits = localPart.match(/\d+/g);
  if (digits && digits.length > 0) {
    const lastDigits = digits[digits.length - 1];
    return `24FET${lastDigits.padStart(4, "0").slice(-4)}`;
  }
  return `24FET${1000 + idx}`;
};

const INITIAL_STUDENTS: StudentProgress[] = [];

const INITIAL_VISUALS: DraftVisual[] = [
  {
    id: "vis-1",
    title: "Radon Transform Sinogram Projection Model",
    storage_url: "/diagrams/mtip/radon-sinogram.svg",
    alt_text: "Sinogram projection mapping showing Radon angle theta vs radial distance s",
    license: "CC BY 4.0",
    prompt: "A high-precision educational schematic of 1D parallel projections forming a 2D sinogram for CT reconstruction",
    status: "draft"
  },
  {
    id: "vis-2",
    title: "Floyd-Steinberg Error Diffusion Pattern",
    storage_url: "/diagrams/mtip/floyd-steinberg-dithering.svg",
    alt_text: "Dithering quantization matrix demonstrating diffuse noise spreading",
    license: "Educational Non-Commercial",
    prompt: "Microscopic view of 4-bit quantization dithering showing spatial error diffusion across adjacent pixels",
    status: "draft"
  }
];

const INITIAL_AIN_VISUALS: DraftVisual[] = [
  {
    id: "ain-vis-1",
    title: "Ischemic vs Hemorrhagic Stroke CT/MRI Triage",
    storage_url: "/diagrams/ain/stroke-ischemic-vs-hemorrhagic.svg",
    alt_text: "Ischemic vs hemorrhagic stroke imaging and AI triage workflow",
    license: "CC-BY-4.0 GyaanLab Academic",
    prompt: "Educational schematic comparing acute ischemic vs hemorrhagic stroke imaging",
    status: "draft"
  },
  {
    id: "ain-vis-2",
    title: "EEG Frequency Bands & Seizure Detection",
    storage_url: "/diagrams/ain/eeg-waveforms-bands.svg",
    alt_text: "EEG frequency bands and ictal spike-and-wave detection pipeline",
    license: "CC-BY-4.0 GyaanLab Academic",
    prompt: "Educational schematic of EEG Delta, Theta, Alpha, Beta bands and artifact filtering",
    status: "draft"
  }
];

const INITIAL_DLMDA_VISUALS: DraftVisual[] = [
  {
    id: "dl-vis-1",
    title: "FC-DenseNet Brain Tumor MRI Segmentation Architecture",
    storage_url: "/diagrams/dlmda/mri-segmentation-architecture.svg",
    alt_text: "Encoder-decoder dense block architecture with skip connections for MRI tumor segmentation",
    license: "CC-BY-4.0 GyaanLab Academic",
    prompt: "Multi-channel T1/T2/FLAIR/T1c MRI encoder-decoder segmentation network schematic",
    status: "approved"
  },
  {
    id: "dl-vis-2",
    title: "Grad-CAM Medical Image Explainability Workflow",
    storage_url: "/diagrams/dlmda/gradcam-workflow.svg",
    alt_text: "Gradient-weighted Class Activation Mapping overlay workflow for chest X-ray screening",
    license: "CC-BY-4.0 GyaanLab Academic",
    prompt: "Educational Grad-CAM heatmap generation from final CNN feature maps",
    status: "draft"
  }
];

export default function FacultyStudioPage() {
  const { user, role, token, signOut } = useAuth();
  const { activeSubjectId, activeSubject, authorizedSubjects, setActiveSubjectId } = useSubject();
  const [activeTab, setActiveTab] = useState<"curriculum" | "students" | "visuals">("curriculum");

  // Curriculum State (Add/Delete Modules & Topics)
  const [modules, setModules] = useState<CurriculumModule[]>(INITIAL_MODULES);

  useEffect(() => {
    const sourceMods =
      activeSubjectId === "subj-dlmda"
        ? DL_MODULES
        : activeSubjectId === "subj-ain"
        ? AIN_MODULES
        : null;
    if (sourceMods) {
      setModules(
        sourceMods.map((m) => ({
          id: m.id,
          moduleCode: `MODULE 0${m.module_number}`,
          title: m.title,
          description: m.description,
          theoryHours: m.theory_hours,
          coTarget: m.co_tags.join(", "),
          topics: m.topics.map((t) => ({
            id: t.id,
            slug: t.slug,
            title: t.title,
            readTime: t.read_time_minutes,
            coTag: t.co_tags[0] || "CO1",
          })),
        }))
      );
    } else {
      setModules(INITIAL_MODULES);
    }
  }, [activeSubjectId]);
  const [isAddingModule, setIsAddingModule] = useState(false);
  const [newModCode, setNewModCode] = useState("");
  const [newModTitle, setNewModTitle] = useState("");
  const [newModDesc, setNewModDesc] = useState("");
  const [newModHours, setNewModHours] = useState(8);
  const [newModCO, setNewModCO] = useState("CO5");

  // Adding topic to specific module
  const [activeModForTopic, setActiveModForTopic] = useState<string | null>(null);
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicSlug, setNewTopicSlug] = useState("");
  const [newTopicTime, setNewTopicTime] = useState(20);
  const [newTopicCO, setNewTopicCO] = useState("CO3");

  // Student Progress State
  const [students, setStudents] = useState<StudentProgress[]>(INITIAL_STUDENTS);
  const [isLoadingStudents, setIsLoadingStudents] = useState<boolean>(true);
  const [studentError, setStudentError] = useState<string | null>(null);
  const [subjectStats, setSubjectStats] = useState<{
    total: number;
    class_avg: number;
    passed_count: number;
    remediation_count: number;
    in_progress_count: number;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "cleared" | "needs_remediation" | "in_progress">("all");
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null);

  const fetchRegisteredStudents = async (subjectIdParam: string = activeSubjectId, signal?: AbortSignal) => {
    setIsLoadingStudents(true);
    setStudentError(null);
    setStudents([]);
    setSubjectStats(null);
    const api = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1");
    const authHeaders: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    try {
      // 1. Primary subject-scoped Postgres endpoint (/api/v1/subjects/{subjectId}/students)
      if (token && !token.startsWith("master-admin") && !token.startsWith("user-roster")) {
        const subjRes = await fetch(
          `${api}/subjects/${encodeURIComponent(subjectIdParam)}/students?limit=200`,
          { headers: authHeaders, signal }
        );
        if (signal?.aborted) return;

        if (subjRes.status === 403) {
          setStudentError("You are not authorized to view registered students for this subject.");
          return;
        }
        if (subjRes.ok) {
          const sData = await subjRes.json();
          if (signal?.aborted) return;
          const mappedSubj: StudentProgress[] = (sData.students || []).map((st: any, idx: number) => ({
            id: st.id || `st-${idx + 1}`,
            rollNo: "",
            fullName: st.full_name || "Registered Student",
            email: "",
            clearedModules: Number(st.cleared_modules || 0),
            totalModules: 6,
            averageScorePct: Number(st.average_score_pct || 0),
            status: st.status || "in_progress",
            lastActive: "Active",
            moduleBreakdown: [],
          }));
          setStudents(mappedSubj);
          if (sData.stats) setSubjectStats(sData.stats);
          return;
        }
      }

      // 2. Fallback to subject-filtered Redis progress endpoint
      const res = await fetch(
        `${api}/faculty/students-progress?subject_id=${encodeURIComponent(subjectIdParam)}`,
        { headers: authHeaders, signal }
      );
      if (signal?.aborted) return;
      if (res.ok) {
        const data = await res.json();
        if (data.students && Array.isArray(data.students)) {
          const clean = data.students.filter((s: StudentProgress) => !DUMMY_STUDENT_EMAILS.has((s.email || "").toLowerCase()));
          setStudents(clean);
          return;
        }
      }

      // 3. Fallback to /admin/roster (and localStorage only when offline)
      let rosterList: any[] = [];
      const rRes = await fetch(`${api}/admin/roster`, { headers: authHeaders, signal });
      if (signal?.aborted) return;
      if (rRes.ok) {
        const rData = await rRes.json();
        if (rData.users && Array.isArray(rData.users)) {
          rosterList = rData.users;
        }
      }

      if (rosterList.length === 0 && typeof window !== "undefined") {
        try {
          const cached = localStorage.getItem("medimage_permanent_roster_cache_v3");
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed)) rosterList = parsed;
          }
        } catch {
          // ignore cache parse errors
        }
      }

      const registered = rosterList.filter(
        (u: any) =>
          u?.email &&
          (u.role === "student" || !u.role) &&
          !DUMMY_STUDENT_EMAILS.has(u.email.toLowerCase()) &&
          !u.email.toLowerCase().startsWith("prof.") &&
          !u.email.toLowerCase().startsWith("dr.") &&
          (!u.subject_ids || !Array.isArray(u.subject_ids) || u.subject_ids.includes(subjectIdParam))
      );

      const mapped: StudentProgress[] = registered.map((u: any, idx: number) => {
        const email = u.email.toLowerCase().trim();
        return {
          id: u.id || `st-${idx + 1}`,
          rollNo: deriveRollNo(email, idx + 1),
          fullName: u.full_name || u.username || email.split("@")[0].replace(".", " ").replace(/\b\w/g, (c: string) => c.toUpperCase()),
          email,
          clearedModules: 0,
          totalModules: 6,
          averageScorePct: 0.0,
          status: "in_progress",
          lastActive: "Enrolled",
          moduleBreakdown: [1, 2, 3, 4, 5, 6].map((m) => ({
            moduleCode: `MOD 0${m}`,
            scorePct: 0.0,
            attempts: 0,
            isPassed: false,
          })),
        };
      });
      setStudents(mapped);
    } catch (err: any) {
      if (err?.name === "AbortError" || signal?.aborted) return;
      setStudentError("Unable to load registered students for this subject. Please retry.");
    } finally {
      if (!signal?.aborted) {
        setIsLoadingStudents(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchRegisteredStudents(activeSubjectId, controller.signal);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSubjectId, token]);

  // Visuals State (updates dynamically when subject changes)
  const [visuals, setVisuals] = useState<DraftVisual[]>(INITIAL_VISUALS);
  const [dlmdaVideos, setDlmdaVideos] = useState<TopicVideoItem[]>(() =>
    Object.values(DLMDA_VIDEOS_REGISTRY).flat()
  );
  const [ainVideos, setAinVideos] = useState<TopicVideoItem[]>(() =>
    Object.values(AIN_VIDEOS_REGISTRY).flat()
  );
  const [mtipVideos, setMtipVideos] = useState<MtipTopicVideoDiscovery[]>(() =>
    MTIP_TOPIC_VIDEO_DISCOVERY.map((item) => ({ ...item }))
  );
  const [mtipVideoModuleFilter, setMtipVideoModuleFilter] = useState<string>("all");

  useEffect(() => {
    if (!token) return;
    fetchSubjectVideoResources("subj-dlmda", token).then((rows) => {
      if (!rows.length) return;
      const byId = new Map(rows.map((r) => [r.import_id, r]));
      setDlmdaVideos((prev) =>
        prev.map((v) => {
          const hit = byId.get(v.id);
          if (!hit) return v;
          const dbHasVideo = Boolean(hit.youtube_video_id);
          if (!dbHasVideo && v.embeddable && v.url) {
            return {
              ...v,
              reviewStatus: hit.review_status === "rejected" ? "unavailable" : hit.review_status,
            };
          }
          return {
            ...v,
            url: hit.video_url || hit.source_url || v.url,
            externalUrl: hit.video_url || hit.source_url || v.externalUrl,
            reviewStatus: hit.review_status === "rejected" ? "unavailable" : hit.review_status,
            embeddable: hit.review_status === "approved" && Boolean(hit.youtube_video_id),
          };
        })
      );
    }).catch(() => {});
    fetchSubjectVideoResources("subj-ain", token).then((rows) => {
      if (!rows.length) return;
      const byId = new Map(rows.map((r) => [r.import_id, r]));
      setAinVideos((prev) =>
        prev.map((v) => {
          const hit = byId.get(v.id);
          if (!hit) return v;
          const dbHasVideo = Boolean(hit.youtube_video_id);
          if (!dbHasVideo && v.embeddable && v.url) {
            return {
              ...v,
              reviewStatus: hit.review_status === "rejected" ? "unavailable" : hit.review_status,
            };
          }
          return {
            ...v,
            url: hit.video_url || hit.source_url || v.url,
            externalUrl: hit.video_url || hit.source_url || v.externalUrl,
            reviewStatus: hit.review_status === "rejected" ? "unavailable" : hit.review_status,
            embeddable: hit.review_status === "approved" && Boolean(hit.youtube_video_id),
          };
        })
      );
    }).catch(() => {});
    fetchSubjectVideoResources("subj-mtip", token).then((rows) => {
      if (!rows.length) return;
      const byId = new Map(rows.map((r) => [r.import_id, r]));
      setMtipVideos((prev) =>
        prev.map((v) => {
          const hit = byId.get(v.importId);
          if (!hit) return v;
          return {
            ...v,
            verifiedVideoUrl: hit.video_url || hit.source_url || v.verifiedVideoUrl,
            reviewStatus: hit.review_status === "rejected" ? "broken" : hit.review_status,
          };
        })
      );
    }).catch(() => {});
  }, [token]);
  useEffect(() => {
    setVisuals(
      activeSubjectId === "subj-dlmda"
        ? INITIAL_DLMDA_VISUALS
        : activeSubjectId === "subj-ain"
        ? INITIAL_AIN_VISUALS
        : INITIAL_VISUALS
    );
  }, [activeSubjectId]);
  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const showAlert = (msg: string) => {
    setSuccessAlert(msg);
    setTimeout(() => setSuccessAlert(null), 3000);
  };

  const handleApproveVisual = (id: string) => {
    setVisuals((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "approved" } : v))
    );
  };

  const handleRejectVisual = (id: string) => {
    setVisuals((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "rejected" } : v))
    );
  };

  // 1. ADD CURRICULUM MODULE
  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModTitle || !newModCode) return;

    const newModule: CurriculumModule = {
      id: `mod-${Date.now()}`,
      moduleCode: newModCode.toUpperCase(),
      title: newModTitle,
      description: newModDesc || "Module curriculum syllabus content and clinical assessments.",
      theoryHours: Number(newModHours) || 8,
      coTarget: newModCO || "CO1",
      topics: []
    };

    setModules((prev) => [...prev, newModule]);
    setIsAddingModule(false);
    setNewModCode("");
    setNewModTitle("");
    setNewModDesc("");
    showAlert(`Successfully added ${newModule.moduleCode}: ${newModule.title}`);
  };

  // 2. DELETE CURRICULUM MODULE
  const handleDeleteModule = (id: string, moduleCode: string) => {
    if (confirm(`Are you sure you want to delete ${moduleCode}? This action cannot be undone.`)) {
      setModules((prev) => prev.filter((m) => m.id !== id));
      showAlert(`Module ${moduleCode} has been deleted.`);
    }
  };

  // 3. ADD TOPIC TO MODULE
  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModForTopic || !newTopicTitle) return;

    const slug = newTopicSlug.trim() || newTopicTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newTopic: CurriculumTopic = {
      id: `top-${Date.now()}`,
      slug: slug,
      title: newTopicTitle,
      readTime: Number(newTopicTime) || 15,
      coTag: newTopicCO || "CO1"
    };

    setModules((prev) =>
      prev.map((m) =>
        m.id === activeModForTopic
          ? { ...m, topics: [...m.topics, newTopic] }
          : m
      )
    );

    setActiveModForTopic(null);
    setNewTopicTitle("");
    setNewTopicSlug("");
    showAlert(`Added topic "${newTopic.title}" to module.`);
  };

  // 4. DELETE TOPIC FROM MODULE
  const handleDeleteTopic = (moduleId: string, topicId: string, topicTitle: string) => {
    if (confirm(`Delete topic "${topicTitle}"?`)) {
      setModules((prev) =>
        prev.map((m) =>
          m.id === moduleId
            ? { ...m, topics: m.topics.filter((t) => t.id !== topicId) }
            : m
        )
      );
      showAlert(`Topic "${topicTitle}" deleted.`);
    }
  };

  // Filter students
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ? true : s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalStudents = subjectStats?.total ?? students.length;
  const clearedStudents = subjectStats?.passed_count ?? students.filter((s) => s.status === "cleared").length;
  const remediationStudents = subjectStats?.remediation_count ?? students.filter((s) => s.status === "needs_remediation").length;
  const inProgressStudents = subjectStats?.in_progress_count ?? students.filter((s) => s.status === "in_progress").length;
  const avgClassMastery = subjectStats
    ? Math.round(subjectStats.class_avg)
    : totalStudents > 0
      ? Math.round(students.reduce((acc, s) => acc + s.averageScorePct, 0) / totalStudents)
      : 0;

  return (
    <RouteGuard allowedRoles={["faculty", "admin"]}>
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Institutional Top Navbar (White Theme) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link
              href="/dashboard"
              className="p-2 text-slate-400 hover:text-adani-navy hover:bg-slate-100 rounded-lg transition-colors"
              title="Return to Student Dashboard"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <BrandLogo className="w-9 h-9" size={36} />
              <div>
                <span className="text-sm font-bold tracking-tight text-adani-navy block leading-none">
                  Adani University
                </span>
                <span className="text-[10px] text-adani-purple font-semibold">
                  Faculty Studio &amp; Curriculum Governance
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/dashboard"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-adani-navy bg-slate-100 hover:bg-slate-200/80 transition-colors border border-slate-200"
            >
              Curriculum Dashboard
            </Link>

            {role === "admin" && (
              <Link
                href="/admin"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-adani-purple bg-purple-50 hover:bg-purple-100/80 border border-purple-200 transition-colors flex items-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5 text-adani-purple" />
                Admin Console
              </Link>
            )}

            <div className="h-4 w-px bg-slate-200" />
            <SubjectSwitcher
              onSwitch={(nextSubj) => {
                setActiveSubjectId(nextSubj);
              }}
            />
            <UserNav />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Banner (White Theme) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-adani-purple text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-adani-purple" />
              Course Instructor &amp; Content Governance Portal
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Faculty Workstation • {activeSubject.course_code} — {activeSubject.name}
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Active Instructor: <span className="text-adani-purple font-mono font-bold">{user?.email || "faculty.fet@adani.edu.in"}</span>
              {authorizedSubjects.length > 1 && (
                <span className="ml-2 text-slate-500">({authorizedSubjects.length} assigned subjects loaded)</span>
              )}.
              Manage curriculum structure, add/delete topics, track cohort mastery, and monitor strict &gt;75.0% pass remediation.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-inner">
            <div className="text-center px-2">
              <span className="text-xs font-bold text-slate-500 block">Class Avg</span>
              <span className="text-base font-black text-slate-900">
                {isLoadingStudents || studentError ? "—" : `${avgClassMastery}%`}
              </span>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <div className="text-center px-2">
              <span className="text-xs font-bold text-slate-500 block">Passed (&gt;75%)</span>
              <span className="text-base font-black text-emerald-600">
                {isLoadingStudents || studentError ? "—" : clearedStudents}
              </span>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <div className="text-center px-2">
              <span className="text-xs font-bold text-slate-500 block">Remediation</span>
              <span className="text-base font-black text-amber-600">
                {isLoadingStudents || studentError ? "—" : remediationStudents}
              </span>
            </div>
          </div>
        </div>

        {/* Success Alert */}
        {successAlert && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            {successAlert}
          </div>
        )}

        {/* Primary Tabs */}
        <div className="flex border-b border-slate-200 space-x-1">
          <button
            onClick={() => setActiveTab("curriculum")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "curriculum"
                ? "border-adani-cyan text-adani-cyan bg-sky-50/50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Curriculum Management ({modules.length} Modules)
          </button>

          <button
            onClick={() => setActiveTab("students")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "students"
                ? "border-adani-purple text-adani-purple bg-purple-50/50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Users className="w-4 h-4" />
            Student Progress Monitor ({totalStudents} Students)
          </button>

          <button
            onClick={() => setActiveTab("visuals")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "visuals"
                ? "border-emerald-600 text-emerald-600 bg-emerald-50/50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            AI Visual &amp; Schematic Approvals
          </button>
        </div>

        {/* TAB 1: CURRICULUM MANAGEMENT (ADD / DELETE CURRICULUM) */}
        {activeTab === "curriculum" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-adani-cyan" />
                  Course Syllabus &amp; Module Directory
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Add new accredited modules, configure theory hours, assign NBA Course Outcomes, and delete modules.
                </p>
              </div>

              <button
                onClick={() => setIsAddingModule(!isAddingModule)}
                className="px-3.5 py-2 rounded-xl bg-adani-cyan hover:bg-sky-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                {isAddingModule ? "Cancel" : "Add New Module"}
              </button>
            </div>

            {/* Add Module Inline Form */}
            {isAddingModule && (
              <form onSubmit={handleAddModule} className="bg-white border border-sky-200 rounded-2xl p-5 space-y-4 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-adani-cyan">
                  Provision New Curriculum Module
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Module Code
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MODULE 07"
                      value={newModCode}
                      onChange={(e) => setNewModCode(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Module Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Diffusion Tensor Imaging & Tractography"
                      value={newModTitle}
                      onChange={(e) => setNewModTitle(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Theory Hours &amp; CO Target
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={newModHours}
                        onChange={(e) => setNewModHours(Number(e.target.value))}
                        className="w-16 bg-slate-50 border border-slate-300 rounded-lg px-2 py-2 text-xs text-slate-900 text-center font-bold"
                        title="Theory Hours"
                      />
                      <input
                        type="text"
                        placeholder="CO5, CO6"
                        value={newModCO}
                        onChange={(e) => setNewModCO(e.target.value)}
                        className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-2 py-2 text-xs text-slate-900"
                        title="Course Outcome Tag"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Curriculum Description &amp; Scope
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe clinical topics, mathematical algorithms, and diagnostic modalities covered in this module..."
                    value={newModDesc}
                    onChange={(e) => setNewModDesc(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddingModule(false)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-adani-cyan hover:bg-sky-600 text-white text-xs font-bold rounded-lg shadow-sm"
                  >
                    Save &amp; Publish Module
                  </button>
                </div>
              </form>
            )}

            {/* Modules List */}
            <div className="space-y-4">
              {modules.map((m) => (
                <div key={m.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-adani-cyan">MOD</span>
                        <span className="text-sm font-black text-slate-900">{m.moduleCode.replace("MODULE ", "")}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900">{m.title}</h3>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-adani-cyan border border-sky-100">
                            {m.coTarget}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                            {m.theoryHours} Hours
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 max-w-3xl leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => setActiveModForTopic(activeModForTopic === m.id ? null : m.id)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1 border border-slate-200"
                      >
                        <PlusCircle className="w-3.5 h-3.5 text-adani-cyan" />
                        Add Topic
                      </button>

                      <button
                        onClick={() => handleDeleteModule(m.id, m.moduleCode)}
                        className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-600 transition-colors flex items-center gap-1 border border-red-200"
                        title="Delete this entire module"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete Module
                      </button>
                    </div>
                  </div>

                  {/* Add Topic Inline Form */}
                  {activeModForTopic === m.id && (
                    <form onSubmit={handleAddTopic} className="bg-slate-50 border border-sky-200 rounded-xl p-4 space-y-3">
                      <h4 className="text-xs font-bold text-adani-cyan">
                        Add Topic to {m.moduleCode}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            Topic Title
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Clinical Diffusion Anisotropy"
                            value={newTopicTitle}
                            onChange={(e) => setNewTopicTitle(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            Read Time (mins)
                          </label>
                          <input
                            type="number"
                            min={5}
                            max={120}
                            value={newTopicTime}
                            onChange={(e) => setNewTopicTime(Number(e.target.value))}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 text-center font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            CO Tag
                          </label>
                          <input
                            type="text"
                            placeholder="CO3"
                            value={newTopicCO}
                            onChange={(e) => setNewTopicCO(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveModForTopic(null)}
                          className="px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3.5 py-1 bg-adani-cyan text-white text-xs font-bold rounded-lg hover:bg-sky-600 shadow-sm"
                        >
                          Add Topic
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Topics List */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Enrolled Topics ({m.topics.length})
                    </span>

                    {m.topics.length === 0 ? (
                      <p className="text-xs text-slate-400 italic py-2">
                        No topics added to this module yet. Click &quot;Add Topic&quot; to author content.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {m.topics.map((t) => (
                          <div
                            key={t.id}
                            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between group hover:border-slate-300 transition-colors"
                          >
                            <div className="flex items-center gap-2 overflow-hidden">
                              <span className="text-[10px] font-mono font-bold text-adani-cyan px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200">
                                {t.coTag}
                              </span>
                              <span className="text-xs text-slate-800 font-semibold truncate" title={t.title}>
                                {t.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                              <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                                <Clock className="w-3 h-3" />
                                {t.readTime}m
                              </span>
                              <button
                                onClick={() => handleDeleteTopic(m.id, t.id, t.title)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                                title="Delete topic"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {activeSubjectId === "subj-dlmda" && (
              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      DLMDA Topic Video Resource Governance ({dlmdaVideos.length} Entries)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Review, edit URLs, approve, or hide YouTube resources across all 31 official topics and 3 sensor subtopics.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      Approved: {dlmdaVideos.filter((v) => v.reviewStatus === "approved").length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                      Pending/Unavailable: {dlmdaVideos.filter((v) => v.reviewStatus !== "approved").length}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        try {
                          await persistBulkVideoReview(
                            "subj-dlmda",
                            dlmdaVideos.map((item) => ({
                              import_id: item.id,
                              module_id: item.moduleId || "M1",
                              topic_id: item.topicCode || item.id,
                              title: item.title || item.id,
                              source_url: item.url || item.externalUrl || "https://www.youtube.com",
                              channel_name: item.channelName,
                              language: item.language || "English",
                              review_status: "approved",
                            })),
                            token
                          );
                          setDlmdaVideos((prev) =>
                            prev.map((item) => ({
                              ...item,
                              reviewStatus: "approved",
                              embeddable: Boolean(item.url),
                            }))
                          );
                          showAlert(`Approved all ${dlmdaVideos.length} DLMDA video resources in database.`);
                        } catch (err: any) {
                          showAlert(err?.message || "Failed to approve DLMDA videos.");
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Approve All
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2">Topic</th>
                        <th className="px-3 py-2">Title &amp; Channel</th>
                        <th className="px-3 py-2">YouTube URL</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {dlmdaVideos.map((vid) => (
                        <tr key={vid.id}>
                          <td className="px-3 py-2 font-mono font-bold text-adani-navy">{vid.topicCode || vid.id}</td>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-slate-900">{vid.title}</div>
                            <div className="text-[11px] text-slate-500">{vid.channelName} • {vid.language || "English"}</div>
                          </td>
                          <td className="px-3 py-2">
                            <input
                              type="url"
                              value={vid.url || vid.externalUrl || ""}
                              onChange={(e) =>
                                setDlmdaVideos((prev) =>
                                  prev.map((item) =>
                                    item.id === vid.id ? { ...item, url: e.target.value, externalUrl: e.target.value } : item
                                  )
                                )
                              }
                              className="w-48 px-2 py-1 rounded border border-slate-300 font-mono text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                vid.reviewStatus === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {vid.reviewStatus || "pending_review"}
                            </span>
                          </td>
                          <td className="px-3 py-2 flex gap-1.5">
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "approved",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "approved", embeddable: true } : item
                                    )
                                  );
                                  showAlert(`Approved video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to approve video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "rejected",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "unavailable", embeddable: false } : item
                                    )
                                  );
                                  showAlert(`Hidden video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to hide video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold"
                            >
                              Hide
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: STUDENT PROGRESS MONITOR */}
        {activeTab === "students" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-adani-purple" />
                  Cohort Performance &amp; Remediation Tracker
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Monitor individual student module clearances. Strict pass rule requires &gt;75.0% on each module assessment.
                </p>
              </div>

              {/* Filters & Actions */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search student, email, or roll no..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-purple w-48 sm:w-60"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-adani-purple"
                >
                  <option value="all">All Registered ({totalStudents})</option>
                  <option value="cleared">Cleared (&gt;75%) ({clearedStudents})</option>
                  <option value="in_progress">Enrolled / Active ({inProgressStudents})</option>
                  <option value="needs_remediation">Needs Remediation ({remediationStudents})</option>
                </select>

                <button
                  onClick={() => fetchRegisteredStudents()}
                  disabled={isLoadingStudents}
                  className="p-1.5 text-slate-600 hover:text-adani-purple bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center gap-1 text-xs"
                  title="Refresh Live Student Progress"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStudents ? "animate-spin text-adani-purple" : ""}`} />
                </button>
              </div>
            </div>

            {/* Minimal Student Name-Only Directory Cards (Sorted Alphabetically) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>
                  {isLoadingStudents
                    ? `Fetching registered students for ${activeSubject.short_name}...`
                    : studentError
                      ? `Error loading ${activeSubject.short_name} students`
                      : `Showing ${filteredStudents.length} of ${totalStudents} registered students (${activeSubject.short_name})`}
                </span>
                <span>Click a student name to view authorized details</span>
              </div>

              {isLoadingStudents && (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-adani-purple" />
                  <span>Loading registered students for {activeSubject.name} ({activeSubject.course_code})...</span>
                </div>
              )}

              {!isLoadingStudents && studentError && (
                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center text-xs text-rose-800 space-y-3">
                  <div className="font-semibold flex items-center justify-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{studentError}</span>
                  </div>
                  <button
                    onClick={() => fetchRegisteredStudents(activeSubjectId)}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Retry
                  </button>
                </div>
              )}

              {!isLoadingStudents && !studentError && totalStudents === 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                  No students are registered for this subject yet.
                </div>
              )}

              {!isLoadingStudents && !studentError && totalStudents > 0 && filteredStudents.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                  No registered students found matching your search.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[...filteredStudents]
                  .sort((a, b) => a.fullName.localeCompare(b.fullName))
                  .map((st) => (
                    <Link
                      key={st.id}
                      href={`/faculty/students/${encodeURIComponent(st.id)}?subject=${encodeURIComponent(activeSubjectId)}&name=${encodeURIComponent(st.fullName)}&email=${encodeURIComponent(st.email)}`}
                      className="bg-white border border-slate-200 hover:border-adani-purple rounded-xl px-4 py-3.5 shadow-2xs hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
                    >
                      <span className="text-sm font-bold text-slate-900 group-hover:text-adani-purple truncate">
                        {st.fullName}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-adani-purple flex-shrink-0" />
                    </Link>
                  ))}
              </div>
            </div>

            {activeSubjectId === "subj-dlmda" && (
              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      DLMDA Topic Video Resource Governance ({dlmdaVideos.length} Entries)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Review, edit URLs, approve, or hide YouTube resources across all 31 official topics and 3 sensor subtopics.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      Approved: {dlmdaVideos.filter((v) => v.reviewStatus === "approved").length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                      Pending/Unavailable: {dlmdaVideos.filter((v) => v.reviewStatus !== "approved").length}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        try {
                          await persistBulkVideoReview(
                            "subj-dlmda",
                            dlmdaVideos.map((item) => ({
                              import_id: item.id,
                              module_id: item.moduleId || "M1",
                              topic_id: item.topicCode || item.id,
                              title: item.title || item.id,
                              source_url: item.url || item.externalUrl || "https://www.youtube.com",
                              channel_name: item.channelName,
                              language: item.language || "English",
                              review_status: "approved",
                            })),
                            token
                          );
                          setDlmdaVideos((prev) =>
                            prev.map((item) => ({
                              ...item,
                              reviewStatus: "approved",
                              embeddable: Boolean(item.url),
                            }))
                          );
                          showAlert(`Approved all ${dlmdaVideos.length} DLMDA video resources in database.`);
                        } catch (err: any) {
                          showAlert(err?.message || "Failed to approve DLMDA videos.");
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Approve All
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2">Topic</th>
                        <th className="px-3 py-2">Title &amp; Channel</th>
                        <th className="px-3 py-2">YouTube URL</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {dlmdaVideos.map((vid) => (
                        <tr key={vid.id}>
                          <td className="px-3 py-2 font-mono font-bold text-adani-navy">{vid.topicCode || vid.id}</td>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-slate-900">{vid.title}</div>
                            <div className="text-[11px] text-slate-500">{vid.channelName} • {vid.language || "English"}</div>
                          </td>
                          <td className="px-3 py-2">
                            <input
                              type="url"
                              value={vid.url || vid.externalUrl || ""}
                              onChange={(e) =>
                                setDlmdaVideos((prev) =>
                                  prev.map((item) =>
                                    item.id === vid.id ? { ...item, url: e.target.value, externalUrl: e.target.value } : item
                                  )
                                )
                              }
                              className="w-48 px-2 py-1 rounded border border-slate-300 font-mono text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                vid.reviewStatus === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {vid.reviewStatus || "pending_review"}
                            </span>
                          </td>
                          <td className="px-3 py-2 flex gap-1.5">
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "approved",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "approved", embeddable: true } : item
                                    )
                                  );
                                  showAlert(`Approved video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to approve video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "rejected",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "unavailable", embeddable: false } : item
                                    )
                                  );
                                  showAlert(`Hidden video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to hide video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold"
                            >
                              Hide
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: VISUAL & SCHEMATIC APPROVALS */}
        {activeTab === "visuals" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  AI-Synthesized Clinical Schematics &amp; Approvals
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Review and approve clinical visual models generated for course theory modules. Approved assets are automatically published to the live Dual-Panel Theory workstation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setVisuals((prev) => prev.map((v) => ({ ...v, status: "approved" })));
                  showAlert("Approved and published all clinical schematics for this course.");
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition-colors"
              >
                Approve All Schematics
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visuals.map((vis) => (
                <div key={vis.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">{vis.title}</h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded capitalize ${
                        vis.status === "approved"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : vis.status === "rejected"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {vis.status}
                    </span>
                  </div>

                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img
                      src={vis.storage_url}
                      alt={vis.alt_text}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="text-xs space-y-1 text-slate-600">
                    <p><strong className="text-slate-800">Alt Text:</strong> {vis.alt_text}</p>
                    <p><strong className="text-slate-800">License:</strong> {vis.license}</p>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        handleRejectVisual(vis.id);
                        showAlert(`Visual "${vis.title}" rejected.`);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-700 hover:bg-red-50 border border-red-200 transition-colors"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => {
                        handleApproveVisual(vis.id);
                        showAlert(`Visual "${vis.title}" approved and published to course workstation.`);
                      }}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
                    >
                      Approve &amp; Publish
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {activeSubjectId === "subj-dlmda" && (
              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      DLMDA Topic Video Resource Governance ({dlmdaVideos.length} Entries)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Review, edit URLs, approve, or hide YouTube resources across all 31 official topics and 3 sensor subtopics.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      Approved: {dlmdaVideos.filter((v) => v.reviewStatus === "approved").length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                      Pending/Unavailable: {dlmdaVideos.filter((v) => v.reviewStatus !== "approved").length}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        try {
                          await persistBulkVideoReview(
                            "subj-dlmda",
                            dlmdaVideos.map((item) => ({
                              import_id: item.id,
                              module_id: item.moduleId || "M1",
                              topic_id: item.topicCode || item.id,
                              title: item.title || item.id,
                              source_url: item.url || item.externalUrl || "https://www.youtube.com",
                              channel_name: item.channelName,
                              language: item.language || "English",
                              review_status: "approved",
                            })),
                            token
                          );
                          setDlmdaVideos((prev) =>
                            prev.map((item) => ({
                              ...item,
                              reviewStatus: "approved",
                              embeddable: Boolean(item.url),
                            }))
                          );
                          showAlert(`Approved all ${dlmdaVideos.length} DLMDA video resources in database.`);
                        } catch (err: any) {
                          showAlert(err?.message || "Failed to approve DLMDA videos.");
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Approve All
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2">Topic</th>
                        <th className="px-3 py-2">Title &amp; Channel</th>
                        <th className="px-3 py-2">YouTube URL</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {dlmdaVideos.map((vid) => (
                        <tr key={vid.id}>
                          <td className="px-3 py-2 font-mono font-bold text-adani-navy">{vid.topicCode || vid.id}</td>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-slate-900">{vid.title}</div>
                            <div className="text-[11px] text-slate-500">{vid.channelName} • {vid.language || "English"}</div>
                          </td>
                          <td className="px-3 py-2">
                            <input
                              type="url"
                              value={vid.url || vid.externalUrl || ""}
                              onChange={(e) =>
                                setDlmdaVideos((prev) =>
                                  prev.map((item) =>
                                    item.id === vid.id ? { ...item, url: e.target.value, externalUrl: e.target.value } : item
                                  )
                                )
                              }
                              className="w-48 px-2 py-1 rounded border border-slate-300 font-mono text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                vid.reviewStatus === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {vid.reviewStatus || "pending_review"}
                            </span>
                          </td>
                          <td className="px-3 py-2 flex gap-1.5">
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "approved",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "approved", embeddable: true } : item
                                    )
                                  );
                                  showAlert(`Approved video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to approve video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-dlmda",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "rejected",
                                    },
                                    token
                                  );
                                  setDlmdaVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "unavailable", embeddable: false } : item
                                    )
                                  );
                                  showAlert(`Hidden video resource ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to hide video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold"
                            >
                              Hide
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSubjectId === "subj-mtip" && (
              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      MTIP Video Resource Discovery &amp; Recommendations ({mtipVideos.length} Topics)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Recommend verified lecture URLs for MTIP topics or flag broken links for Admin review.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <select
                      value={mtipVideoModuleFilter}
                      onChange={(e) => setMtipVideoModuleFilter(e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs"
                    >
                      <option value="all">All Modules</option>
                      {[1, 2, 3, 4, 5, 6].map((m) => (
                        <option key={m} value={String(m)}>
                          Module {m}
                        </option>
                      ))}
                    </select>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      Recommended: {mtipVideos.filter((v) => v.reviewStatus === "approved").length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
                      Broken: {mtipVideos.filter((v) => v.reviewStatus === "broken").length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMtipVideos((prev) =>
                          prev.map((v) => ({ ...v, reviewStatus: "approved" }))
                        );
                        showAlert(`Approved all ${mtipVideos.length} MTIP video resources.`);
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Approve All
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2">Import ID</th>
                        <th className="px-3 py-2">Topic &amp; Subtopics</th>
                        <th className="px-3 py-2">Recommended Video URL</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {mtipVideos
                        .filter(
                          (item) =>
                            mtipVideoModuleFilter === "all" ||
                            String(item.moduleNumber) === mtipVideoModuleFilter
                        )
                        .map((item) => (
                          <tr key={item.importId}>
                            <td className="px-3 py-2 font-mono font-bold text-adani-navy">
                              {item.importId}
                            </td>
                            <td className="px-3 py-2">
                              <div className="font-semibold text-slate-900">{item.topicTitle}</div>
                              <div className="text-[11px] text-slate-500">
                                M{item.moduleNumber} • {item.suggestedSubtopics.length} subtopics
                              </div>
                            </td>
                            <td className="px-3 py-2">
                              <input
                                type="url"
                                placeholder="https://www.youtube.com/watch?v=..."
                                value={item.verifiedVideoUrl || ""}
                                onChange={(e) =>
                                  setMtipVideos((prev) =>
                                    prev.map((v) =>
                                      v.importId === item.importId
                                        ? { ...v, verifiedVideoUrl: e.target.value }
                                        : v
                                    )
                                  )
                                }
                                className="w-48 px-2 py-1 rounded border border-slate-300 font-mono text-[11px]"
                              />
                            </td>
                            <td className="px-3 py-2">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  item.reviewStatus === "approved"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : item.reviewStatus === "broken"
                                    ? "bg-rose-100 text-rose-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {item.reviewStatus.replace("_", " ")}
                              </span>
                            </td>
                            <td className="px-3 py-2 flex gap-1.5">
                              <button
                                onClick={async () => {
                                  if (!token) return;
                                  try {
                                    await persistVideoReview(
                                      "subj-mtip",
                                      {
                                        import_id: item.importId,
                                        module_id: `M0${item.moduleNumber}`,
                                        topic_id: item.topicSlug,
                                        title: item.topicTitle,
                                        source_url: item.verifiedVideoUrl || item.youtubeSearchUrl,
                                        review_status: "approved",
                                      },
                                      token
                                    );
                                    setMtipVideos((prev) =>
                                      prev.map((v) =>
                                        v.importId === item.importId
                                          ? { ...v, reviewStatus: "approved" }
                                          : v
                                      )
                                    );
                                    showAlert(`Approved video for ${item.importId}.`);
                                  } catch (err: any) {
                                    showAlert(err?.message || "Failed to approve MTIP video.");
                                  }
                                }}
                                className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                              >
                                Approve
                              </button>
                              <button
                                onClick={async () => {
                                  if (!token) return;
                                  try {
                                    await persistVideoReview(
                                      "subj-mtip",
                                      {
                                        import_id: item.importId,
                                        module_id: `M0${item.moduleNumber}`,
                                        topic_id: item.topicSlug,
                                        title: item.topicTitle,
                                        source_url: item.verifiedVideoUrl || item.youtubeSearchUrl,
                                        review_status: "rejected",
                                      },
                                      token
                                    );
                                    setMtipVideos((prev) =>
                                      prev.map((v) =>
                                        v.importId === item.importId
                                          ? { ...v, reviewStatus: "broken" }
                                          : v
                                      )
                                    );
                                    showAlert(`Rejected ${item.importId}.`);
                                  } catch (err: any) {
                                    showAlert(err?.message || "Failed to reject MTIP video.");
                                  }
                                }}
                                className="px-2 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold"
                              >
                                Reject
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeSubjectId === "subj-ain" && (
              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      AI for Neurology Video Resource Governance ({ainVideos.length} Entries)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Review, edit URLs, approve individually, or Approve All across all 48 AI for Neurology topics.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      Approved: {ainVideos.filter((v) => v.reviewStatus === "approved").length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                      Pending: {ainVideos.filter((v) => v.reviewStatus !== "approved").length}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        try {
                          await persistBulkVideoReview(
                            "subj-ain",
                            ainVideos.map((item) => ({
                              import_id: item.id,
                              module_id: item.moduleId || "M1",
                              topic_id: item.topicCode || item.id,
                              title: item.title || item.id,
                              source_url: item.url || item.externalUrl || "https://www.youtube.com",
                              channel_name: item.channelName,
                              language: item.language || "English",
                              review_status: "approved",
                            })),
                            token
                          );
                          setAinVideos((prev) =>
                            prev.map((item) => {
                              const directUrl = item.url || "";
                              const canEmbed = Boolean(extractYouTubeVideoId(directUrl));
                              setTopicVideoOverride(item.id, {
                                url: directUrl,
                                externalUrl: item.externalUrl || directUrl,
                                reviewStatus: "approved",
                                embeddable: canEmbed,
                              });
                              return {
                                ...item,
                                reviewStatus: "approved",
                                embeddable: canEmbed,
                              };
                            })
                          );
                          showAlert(`Approved all ${ainVideos.length} AI for Neurology video resources in database.`);
                        } catch (err: any) {
                          showAlert(err?.message || "Failed to approve AI for Neurology videos.");
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Approve All
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2">Topic</th>
                        <th className="px-3 py-2">Title &amp; Channel</th>
                        <th className="px-3 py-2">YouTube URL</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {ainVideos.map((vid) => (
                        <tr key={vid.id}>
                          <td className="px-3 py-2 font-mono font-bold text-indigo-700">{vid.topicCode || vid.id}</td>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-slate-900">{vid.title}</div>
                            <div className="text-[11px] text-slate-500">{vid.channelName}</div>
                          </td>
                          <td className="px-3 py-2">
                            <input
                              type="url"
                              value={vid.url || vid.externalUrl || ""}
                              onChange={(e) =>
                                setAinVideos((prev) =>
                                  prev.map((item) =>
                                    item.id === vid.id ? { ...item, url: e.target.value, externalUrl: e.target.value } : item
                                  )
                                )
                              }
                              className="w-48 px-2 py-1 rounded border border-slate-300 font-mono text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                vid.reviewStatus === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {vid.reviewStatus || "pending_review"}
                            </span>
                          </td>
                          <td className="px-3 py-2 flex gap-1.5">
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  const canEmbed = Boolean(extractYouTubeVideoId(vid.url || ""));
                                  await persistVideoReview(
                                    "subj-ain",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "approved",
                                    },
                                    token
                                  );
                                  setTopicVideoOverride(vid.id, {
                                    url: vid.url || "",
                                    externalUrl: vid.externalUrl || vid.url || "",
                                    reviewStatus: "approved",
                                    embeddable: canEmbed,
                                  });
                                  setAinVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "approved", embeddable: canEmbed } : item
                                    )
                                  );
                                  showAlert(`Approved AIN video ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to approve AIN video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={async () => {
                                if (!token) return;
                                try {
                                  await persistVideoReview(
                                    "subj-ain",
                                    {
                                      import_id: vid.id,
                                      module_id: vid.moduleId || "M1",
                                      topic_id: vid.topicCode || vid.id,
                                      title: vid.title || vid.id,
                                      source_url: vid.url || vid.externalUrl || "https://www.youtube.com",
                                      channel_name: vid.channelName,
                                      language: vid.language || "English",
                                      review_status: "rejected",
                                    },
                                    token
                                  );
                                  setTopicVideoOverride(vid.id, {
                                    reviewStatus: "unavailable",
                                    embeddable: false,
                                  });
                                  setAinVideos((prev) =>
                                    prev.map((item) =>
                                      item.id === vid.id ? { ...item, reviewStatus: "unavailable", embeddable: false } : item
                                    )
                                  );
                                  showAlert(`Hidden AIN video ${vid.topicCode || vid.id}.`);
                                } catch (err: any) {
                                  showAlert(err?.message || "Failed to hide AIN video.");
                                }
                              }}
                              className="px-2 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold"
                            >
                              Hide
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
    </RouteGuard>
  );
}
