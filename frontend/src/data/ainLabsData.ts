// AI for Neurology (CSME 15809.1) — 8 Virtual Laboratories (AIN-L01..AIN-L08) & 8 Interactive Playgrounds
// Educational simulations only using synthetic/de-identified parameters; never for clinical diagnosis.

export interface AinVirtualLabSpec {
  id: string; // AIN-L01 .. AIN-L08
  title: string;
  moduleId: string;
  moduleNumber: number;
  topicSlug: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  aim: string;
  learningObjectives: string[];
  theory: string;
  virtualInstruments: string[];
  procedure: string[];
  formulaLatex: string;
  diagramUrl: string;
  vivaQuestions: { question: string; answer: string }[];
  clinicalSafetyNote: string;
}

export interface AinPlaygroundSpec {
  id: string;
  title: string;
  category: string;
  topicSlug: string;
  description: string;
  controlsSummary: string;
}

export const AIN_VIRTUAL_LABS: AinVirtualLabSpec[] = [
  {
    id: "AIN-L01",
    title: "AI-Based Stroke Detection",
    moduleId: "ain-mod-2",
    moduleNumber: 2,
    topicSlug: "ain-m2-t2-stroke-ai-diagnosis",
    difficulty: "Intermediate",
    durationMinutes: 30,
    aim: "Simulate acute ischemic vs hemorrhagic stroke triage on synthetic CT/perfusion slices and evaluate penumbra-to-core mismatch.",
    learningObjectives: [
      "Differentiate hyperdense hemorrhage from hypodense ischemic infarct.",
      "Observe how threshold and Hounsfield windowing affect triage sensitivity.",
      "Verify why radiologist confirmation is mandatory before intervention.",
    ],
    theory: "Non-contrast CT rapidly excludes acute hemorrhage (typically 50–80 HU hyperdensity), while perfusion mismatch ratios guide urgent ischemic triage.",
    virtualInstruments: ["Synthetic CT Slice Viewer", "HU Windowing Slider", "Triage Confidence Meter"],
    procedure: [
      "Select synthetic case type (Ischemic Core, Hemorrhagic Bleed, or Control).",
      "Adjust CT Hounsfield threshold and lesion asymmetry sensitivity.",
      "Record predicted triage category, mismatch ratio, and false-alarm risk.",
    ],
    formulaLatex: "\\text{Mismatch Ratio} = \\frac{V_{\\text{penumbra}}}{V_{\\text{core}}}",
    diagramUrl: "/diagrams/ain/stroke-ischemic-vs-hemorrhagic.svg",
    vivaQuestions: [
      { question: "Why is hemorrhage ruled out first in acute stroke imaging?", answer: "Thrombolytic therapy is contraindicated in hemorrhagic stroke because it worsens intracranial bleeding." },
      { question: "What is the role of AI in LVO triage?", answer: "AI accelerates worklist prioritization and specialist notification; final diagnosis remains with the clinician." },
    ],
    clinicalSafetyNote: "Educational simulation using synthetic phantom values only — not a clinically validated stroke diagnostic device.",
  },
  {
    id: "AIN-L02",
    title: "Alzheimer's Disease Classification",
    moduleId: "ain-mod-2",
    moduleNumber: 2,
    topicSlug: "ain-m2-t3-alzheimers-cognitive-assessment",
    difficulty: "Intermediate",
    durationMinutes: 30,
    aim: "Model cognitive impairment risk stratification using synthetic hippocampal volume, cortical thickness, and MMSE inputs.",
    learningObjectives: [
      "Relate medial temporal lobe / hippocampal atrophy to cognitive decline.",
      "Compare classification outputs across Healthy, MCI, and AD risk profiles.",
    ],
    theory: "Normalized hippocampal volume combined with longitudinal cognitive scores helps stratify Mild Cognitive Impairment (MCI) conversion risk.",
    virtualInstruments: ["Hippocampal Volumetry Slider", "MMSE Cognitive Input", "Probability Bar Chart"],
    procedure: [
      "Adjust normalized hippocampal volume (%) and MMSE score.",
      "Observe softmax class probabilities (CN, MCI, AD) and predictive uncertainty.",
      "Document how borderline inputs widen uncertainty.",
    ],
    formulaLatex: "V_{\\text{norm}} = \\frac{V_{\\text{hippocampus}}}{V_{\\text{ICV}}} \\times 100\\%",
    diagramUrl: "/diagrams/ain/alzheimers-brain-changes.svg",
    vivaQuestions: [
      { question: "Which brain structure shows early atrophy in Alzheimer's disease?", answer: "The hippocampus and medial temporal lobe." },
      { question: "Why report uncertainty with cognitive risk scores?", answer: "Borderline or atypical presentations require comprehensive clinical and neuropsychological workup." },
    ],
    clinicalSafetyNote: "Educational simulation only — cannot diagnose dementia or Mild Cognitive Impairment.",
  },
  {
    id: "AIN-L03",
    title: "Parkinson's Tremor and Gait Analysis",
    moduleId: "ain-mod-2",
    moduleNumber: 2,
    topicSlug: "ain-m2-t4-parkinsons-symptom-analysis",
    difficulty: "Beginner",
    durationMinutes: 25,
    aim: "Analyze synthetic 4–6 Hz resting tremor signals and gait asymmetry indices from simulated wearable IMU sensors.",
    learningObjectives: [
      "Identify 4–6 Hz Parkinsonian tremor band power versus physiological motion.",
      "Compute gait symmetry index from left/right stride timing.",
    ],
    theory: "Dopaminergic loss in the substantia nigra produces resting tremor (4–6 Hz), bradykinesia, and asymmetric gait measurable via inertial sensors.",
    virtualInstruments: ["IMU Waveform Synthesizer", "4–6 Hz Band Power Meter", "Gait Symmetry Calculator"],
    procedure: [
      "Adjust tremor amplitude, tremor frequency (Hz), and stride asymmetry.",
      "Observe spectral peak shifts and simulated motor severity index.",
      "Record observations across medication ON vs OFF simulated states.",
    ],
    formulaLatex: "\\text{Gait Symmetry} = 1 - \\frac{|L - R|}{\\max(L, R)}",
    diagramUrl: "/diagrams/ain/parkinsons-motor-symptoms.svg",
    vivaQuestions: [
      { question: "What is the typical frequency band of Parkinsonian resting tremor?", answer: "Approximately 4 to 6 Hz." },
      { question: "Why combine wearable sensors with clinic exams?", answer: "Wearables capture continuous daily fluctuations between brief outpatient visits." },
    ],
    clinicalSafetyNote: "Synthetic kinematic simulation for educational study only.",
  },
  {
    id: "AIN-L04",
    title: "EEG-Based Seizure Detection",
    moduleId: "ain-mod-2",
    moduleNumber: 2,
    topicSlug: "ain-m2-t5-epilepsy-eeg-diagnosis",
    difficulty: "Intermediate",
    durationMinutes: 30,
    aim: "Simulate multi-band EEG waveforms, apply artifact filtering, and evaluate seizure detection threshold vs false-alarm rate.",
    learningObjectives: [
      "Distinguish normal Alpha/Beta rhythms from 3 Hz ictal spike-and-wave bursts.",
      "Analyze the tradeoff between sensitivity and false positives per hour (FPR/h).",
    ],
    theory: "Clinical EEG analysis separates background rhythms from hypersynchronous ictal discharges while suppressing 50/60 Hz line noise and EMG/EOG artifacts.",
    virtualInstruments: ["Synthetic EEG Generator", "Notch/Bandpass Toggle", "Detection Threshold Slider"],
    procedure: [
      "Select Background Alpha, Blink Artifact, or Ictal Spike-and-Wave state.",
      "Toggle artifact filtering and adjust detection threshold.",
      "Observe sensitivity vs false-alarm rate.",
    ],
    formulaLatex: "\\text{FPR/h} = \\frac{\\text{False Alarms}}{\\text{Monitoring Hours}}",
    diagramUrl: "/diagrams/ain/eeg-waveforms-bands.svg",
    vivaQuestions: [
      { question: "Why are false alarms dangerous in ambulatory seizure monitors?", answer: "High false-alarm rates cause alarm fatigue and unnecessary caregiver/clinical intervention." },
      { question: "What is the difference between seizure detection and prediction?", answer: "Detection identifies an ongoing seizure; prediction forecasts a pre-ictal window before clinical onset." },
    ],
    clinicalSafetyNote: "Synthetic EEG educational simulator — not for clinical electrophysiology.",
  },
  {
    id: "AIN-L05",
    title: "Brain Tumor Segmentation",
    moduleId: "ain-mod-4",
    moduleNumber: 4,
    topicSlug: "ain-m4-t5-cnn-mri-brain-tumor",
    difficulty: "Advanced",
    durationMinutes: 35,
    aim: "Evaluate U-Net brain tumor mask overlap against synthetic ground truth using Dice Similarity Coefficient and IoU.",
    learningObjectives: [
      "Compute TP, FP, FN, Dice, and IoU interactively.",
      "Understand how threshold tuning affects tumor boundary recall vs over-segmentation.",
    ],
    theory: "Semantic segmentation networks like U-Net output voxel-wise tumor probabilities; binarization threshold alters boundary overlap metrics.",
    virtualInstruments: ["Probability Threshold Slider", "Overlay Canvas", "Dice & IoU Live Metrics"],
    procedure: [
      "Adjust U-Net probability threshold from 0.20 to 0.85.",
      "Inspect TP, FP, FN counts and resulting Dice / IoU scores.",
      "Identify the optimal threshold maximizing Dice overlap.",
    ],
    formulaLatex: "\\text{Dice} = \\frac{2TP}{2TP + FP + FN}, \\quad \\text{IoU} = \\frac{TP}{TP + FP + FN}",
    diagramUrl: "/diagrams/ain/mri-segmentation-workflow.svg",
    vivaQuestions: [
      { question: "Why are Dice and IoU preferred over pixel accuracy in tumor segmentation?", answer: "Background voxels dominate MRI volumes, so pixel accuracy looks artificially high even if the tumor is missed." },
      { question: "What is the role of skip connections in U-Net?", answer: "They pass high-resolution spatial features from the encoder directly to the decoder for crisp boundary localization." },
    ],
    clinicalSafetyNote: "Educational segmentation simulation only — not for neurosurgical planning.",
  },
  {
    id: "AIN-L06",
    title: "Multiple Sclerosis Lesion Analysis",
    moduleId: "ain-mod-2",
    moduleNumber: 2,
    topicSlug: "ain-m2-t6-multiple-sclerosis-brain",
    difficulty: "Intermediate",
    durationMinutes: 30,
    aim: "Track longitudinal white-matter hyperintense lesion load and new lesion count across baseline and follow-up synthetic FLAIR scans.",
    learningObjectives: [
      "Quantify total lesion volume change between baseline and follow-up.",
      "Interpret false-positive small-vessel hyperintensities as a diagnostic limitation.",
    ],
    theory: "Serial T2-FLAIR MRI comparison measures demyelinating plaque progression, supporting neuroradiologist assessment of disease activity.",
    virtualInstruments: ["Baseline vs Follow-up Comparator", "Lesion Sensitivity Slider", "Volume Delta Table"],
    procedure: [
      "Compare baseline and 12-month follow-up synthetic lesion counts.",
      "Adjust minimum lesion cluster size (voxels) to filter noise.",
      "Record new lesion count and volume delta.",
    ],
    formulaLatex: "\\Delta V_{\\text{lesion}} = V_{\\text{follow-up}} - V_{\\text{baseline}}",
    diagramUrl: "/diagrams/ain/ms-lesion-analysis.svg",
    vivaQuestions: [
      { question: "Which MRI sequence best highlights MS white-matter plaques?", answer: "T2-FLAIR (Fluid-Attenuated Inversion Recovery), which suppresses CSF signal." },
      { question: "Why must baseline and follow-up scans be co-registered?", answer: "To ensure voxel-level alignment across different head positions and scanning sessions." },
    ],
    clinicalSafetyNote: "Synthetic longitudinal FLAIR simulation for educational use only.",
  },
  {
    id: "AIN-L07",
    title: "Explainable AI in Neurology",
    moduleId: "ain-mod-5",
    moduleNumber: 5,
    topicSlug: "ain-m5-t3-transparency-accountability-xai",
    difficulty: "Intermediate",
    durationMinutes: 25,
    aim: "Inspect Grad-CAM spatial heatmaps and SHAP feature attributions to detect spurious model shortcuts.",
    learningObjectives: [
      "Differentiate clinically meaningful lesion attribution from dataset shortcut artifacts.",
      "Explain why XAI is an audit aid rather than proof of clinical validity.",
    ],
    theory: "XAI methods (Grad-CAM, SHAP) expose which image regions or clinical features drove a prediction, helping catch confounding scanner tags.",
    virtualInstruments: ["Case Selector (Pathology vs Shortcut)", "Heatmap Opacity Slider", "SHAP Bar Chart"],
    procedure: [
      "Toggle between a valid lesion-focused model and a shortcut-biased model.",
      "Adjust Grad-CAM overlay opacity to inspect spatial alignment.",
      "Inspect SHAP contributions for clinical variables.",
    ],
    formulaLatex: "L_{\\text{Grad-CAM}}^c = \\text{ReLU}\\left(\\sum_k \\alpha_k^c A^k\\right)",
    diagramUrl: "/diagrams/ain/mri-segmentation-workflow.svg",
    vivaQuestions: [
      { question: "What is a 'Clever Hans' shortcut in medical imaging AI?", answer: "When a model relies on scanner watermarks or hospital tags instead of true anatomical pathology." },
      { question: "Name two limitations of XAI heatmaps.", answer: "Coarse spatial resolution and inability to prove causal clinical reasoning." },
    ],
    clinicalSafetyNote: "Educational XAI inspection lab — not a clinical verification tool.",
  },
  {
    id: "AIN-L08",
    title: "Healthcare AI Bias and Fairness",
    moduleId: "ain-mod-5",
    moduleNumber: 5,
    topicSlug: "ain-m5-t8-bias-mitigation-fairness",
    difficulty: "Intermediate",
    durationMinutes: 30,
    aim: "Audit subgroup True Positive Rate (TPR) and False Positive Rate (FPR) disparities and apply threshold calibration for Equalized Odds.",
    learningObjectives: [
      "Measure subgroup sensitivity gaps caused by sampling underrepresentation.",
      "Apply post-processing threshold adjustment to reduce fairness disparity.",
    ],
    theory: "Equalized Odds requires comparable TPR and FPR across demographic subgroups; uncalibrated global thresholds can penalize underrepresented groups.",
    virtualInstruments: ["Subgroup A & B Threshold Sliders", "TPR/FPR Disparity Gauge", "Equalized Odds Audit"],
    procedure: [
      "Observe initial TPR disparity under a single global decision threshold.",
      "Adjust Group B calibration threshold to align subgroup TPRs.",
      "Verify impact on overall false-positive tradeoff.",
    ],
    formulaLatex: "\\Delta_{\\text{TPR}} = |\\text{TPR}_A - \\text{TPR}_B|",
    diagramUrl: "/diagrams/ain/clinical-ai-integration.svg",
    vivaQuestions: [
      { question: "How does sampling bias affect neurological AI?", answer: "Models under-trained on specific age, sex, or ethnic groups suffer higher false-negative rates in those groups." },
      { question: "What are the three stages of bias mitigation?", answer: "Pre-processing (dataset balancing), in-processing (fairness constraints), and post-processing (threshold calibration)." },
    ],
    clinicalSafetyNote: "Synthetic fairness simulation for educational study.",
  },
];

export const AIN_PLAYGROUNDS: AinPlaygroundSpec[] = [
  {
    id: "nn-sim",
    title: "Neural Network Simulator",
    category: "Deep Learning",
    topicSlug: "ain-m4-t1-deep-learning-fundamentals",
    description: "Adjust input risk features, weights, bias, and activation function (ReLU/Sigmoid/Tanh) with live forward-pass math.",
    controlsSummary: "Weights w1/w2, Bias b, Activation selector",
  },
  {
    id: "mri-explorer",
    title: "Brain MRI Explorer",
    category: "Neuroimaging",
    topicSlug: "ain-m4-t5-cnn-mri-brain-tumor",
    description: "Switch T1, T2-FLAIR, and Diffusion views with interactive contrast/brightness windowing and anatomical region callouts.",
    controlsSummary: "Sequence selector, Window Level & Width",
  },
  {
    id: "eeg-sim",
    title: "EEG Signal Simulator",
    category: "Electrophysiology",
    topicSlug: "ain-m2-t5-epilepsy-eeg-diagnosis",
    description: "Synthesize Delta, Theta, Alpha, Beta, and ictal spike-and-wave signals with live frequency-band power breakdown.",
    controlsSummary: "Rhythm preset, Noise level, Gain",
  },
  {
    id: "ml-compare",
    title: "ML Classifier Comparison",
    category: "Machine Learning",
    topicSlug: "ain-m3-t1-ml-algorithms-neurology",
    description: "Compare Decision Tree, SVM (RBF), and Logistic Regression metrics (Sensitivity, Specificity, F1) across cohort imbalance.",
    controlsSummary: "Algorithm selector, Positive prevalence %",
  },
  {
    id: "cnn-feature-map",
    title: "CNN Feature Map Visualizer",
    category: "Deep Learning",
    topicSlug: "ain-m4-t2-convolutional-neural-networks",
    description: "Apply Edge, Sharpen, and Smoothing 3x3 kernels to a synthetic 6x6 brain grid and compute exact output dimensions.",
    controlsSummary: "Kernel preset, Padding P, Stride S",
  },
  {
    id: "progression-sim",
    title: "Neurological Disease Progression Simulator",
    category: "Clinical Analytics",
    topicSlug: "ain-m2-t7-disease-progression-personalized",
    description: "Simulate 36-month cognitive/motor trajectory curves with confidence intervals under baseline risk and intervention.",
    controlsSummary: "Baseline severity, Intervention factor, Horizon",
  },
  {
    id: "xai-visualizer",
    title: "Explainable AI Visualizer",
    category: "Ethics & XAI",
    topicSlug: "ain-m5-t3-transparency-accountability-xai",
    description: "Compare SHAP feature attributions and Grad-CAM spatial attention between healthy and lesion-positive synthetic profiles.",
    controlsSummary: "Model mode (Clinical vs Shortcut), Opacity",
  },
  {
    id: "fairness-sim",
    title: "AI Ethics and Fairness Simulator",
    category: "Ethics & XAI",
    topicSlug: "ain-m5-t8-bias-mitigation-fairness",
    description: "Interactively tune subgroup thresholds and observe Equalized Odds, TPR disparity, and false-positive tradeoffs.",
    controlsSummary: "Group A threshold, Group B threshold",
  },
];
