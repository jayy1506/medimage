# -*- coding: utf-8 -*-
"""Module 1: Deep Learning in Healthcare Systems (7 Hours, 5 Official Topics)."""

MODULE_1_TOPICS = {
    "dl-m1-t1-intro-deep-learning": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m1-t1-1", "title": "Hierarchy of AI, Machine Learning, and Deep Learning", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"},
            {"id": "diag-dl-m1-t1-2", "title": "Biological Neuron vs Artificial Neuron (Perceptron)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/biological-vs-artificial-neuron.svg"},
            {"id": "diag-dl-m1-t1-3", "title": "Artificial Neuron Architecture & Activation", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/artificial-neuron.svg"},
            {"id": "diag-dl-m1-t1-4", "title": "Multilayer Neural Network (Input, Hidden, Output)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"},
            {"id": "diag-dl-m1-t1-5", "title": "Deep Learning End-to-End Training Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/forward-propagation.svg"},
        ],
        "sections": [
            {
                "id": "dl-m1-t1-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Definition, Historical Evolution & AI–ML–DL Hierarchy",
                "formula_latex": "\\hat{y} = f_L\\big(f_{L-1}(\\dots f_1(W_1 x + b_1)\\dots)\\big)",
                "linked_diagram_id": "diag-dl-m1-t1-1",
                "content_markdown": """Deep Learning (DL) is a specialized subfield of Machine Learning (ML) that uses artificial neural networks with multiple stacked nonlinear processing layers to automatically learn hierarchical representations directly from raw data such as medical images, physiological waveforms, and clinical text.

### Relationship Between AI, Machine Learning, and Deep Learning

| Paradigm | Core Mechanism | Feature Engineering | Typical Healthcare Example |
| :--- | :--- | :--- | :--- |
| **Artificial Intelligence (AI)** | Broad umbrella of computer systems performing tasks requiring human intelligence (rules, search, logic, learning) | Hand-coded clinical rules or learned | Drug-allergy alert system using hospital pharmacy rules |
| **Machine Learning (ML)** | Algorithms that learn statistical patterns from historical data without explicit step-by-step rules | **Manual** (clinicians/engineers define age, BMI, texture features) | Logistic Regression or Random Forest predicting 30-day ICU readmission |
| **Deep Learning (DL)** | Multi-layer neural networks learning features and predictions **end-to-end** simultaneously | **Automatic** (early layers learn edges; deeper layers learn anatomy/pathology) | CNN classifying diabetic retinopathy from raw retinal fundus images |

### Historical Milestones of Deep Learning
1. **1943 (McCulloch–Pitts Neuron):** First mathematical model of a binary threshold neuron.
2. **1958 (Rosenblatt's Perceptron):** Single-layer linear classifier capable of learning weights from examples, though limited to linearly separable problems (e.g., unable to solve XOR).
3. **1986 (Backpropagation Revival — Rumelhart, Hinton, Williams):** Popularized efficient gradient computation through multi-layer perceptrons using the chain rule.
4. **1998 (LeNet-5 — LeCun):** Demonstrated Convolutional Neural Networks (CNNs) on handwritten digits.
5. **2012–Present (GPU & Big Medical Data Era):** AlexNet (2012), ResNet (2015), U-Net (2015 for biomedical segmentation), and Transformers (2017) enabled clinical-grade image analysis, EHR sequence modeling, and multimodal medical AI.

**Exam Point:** Deep Learning eliminates manual feature crafting by composing multiple nonlinear layers, but requires larger labeled datasets, GPU compute, and rigorous external clinical validation compared to classical ML."""
            },
            {
                "id": "dl-m1-t1-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Biological vs Artificial Neuron, Layers, Weights, Biases & Activations",
                "formula_latex": "z = \\sum_{i=1}^{n} w_i x_i + b, \\qquad \\text{ReLU}(z) = \\max(0, z), \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}",
                "linked_diagram_id": "diag-dl-m1-t1-2",
                "content_markdown": """### Biological Neuron vs. Artificial Neuron

| Biological Component | Biological Role | Artificial Neuron Equivalent | Mathematical Role |
| :--- | :--- | :--- | :--- |
| **Dendrites** | Receive electrochemical signals from neighboring neurons | **Input vector** $x_1, x_2, \\dots, x_n$ | Carries numerical clinical features (e.g., heart rate, pixel intensity) |
| **Synapses** | Amplify or inhibit incoming signals based on synaptic strength | **Weights** $w_1, w_2, \\dots, w_n$ | Learnable parameters scaling each feature's importance |
| **Soma (Cell Body)** | Aggregates all incoming signals; fires if threshold is exceeded | **Weighted sum + Bias** $z = \\sum w_i x_i + b$ | Computes net pre-activation evidence |
| **Axon / Firing Threshold** | Transmits action potential downstream | **Activation function** $a = f(z)$ | Introduces nonlinearity so networks can model complex boundaries |

### Input, Hidden, and Output Layers
- **Input Layer:** Passes raw features (e.g., $224 \\times 224$ chest X-ray pixels or 12 tabular vitals) into the network without learnable weights.
- **Hidden Layers:** Intermediate layers that transform representations progressively. A network with $\\ge 2$ hidden layers is considered a *deep* neural network.
- **Output Layer:** Produces the final task prediction—a single probability $\\hat{y} \\in (0, 1)$ via **Sigmoid** for binary classification, a probability distribution across $C$ classes via **Softmax**, or a continuous scalar (e.g., length of stay in days) via a **Linear** unit.

### Common Activation Functions
Why do we need activations? Without nonlinear activations, any stack of linear layers collapses mathematically into a single linear equation $W_{\\text{eff}} x + b_{\\text{eff}}$.
- **ReLU (Rectified Linear Unit):** $f(z) = \\max(0, z)$. Fast, avoids vanishing gradients for $z > 0$, standard default in hidden layers.
- **Sigmoid:** $\\sigma(z) = \\frac{1}{1 + e^{-z}} \\in (0, 1)$. Interpretable as probability in binary output layers.
- **Tanh:** $\\tanh(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}} \\in (-1, 1)$. Zero-centered hidden activation, common in RNN gates.

### Solved Mathematical Examples (Weights, Bias, ReLU, Sigmoid)

Suppose an artificial neuron receives three normalized patient triage features:
$x_1 = 0.80$ (elevated temperature), $x_2 = 0.40$ (heart rate), $x_3 = 0.90$ (respiratory rate), with weights $w = [0.50, -0.30, 0.70]$ and bias $b = 0.10$.

1. **Weighted Sum Calculation:**
$$\\sum_{i=1}^{3} w_i x_i = (0.50)(0.80) + (-0.30)(0.40) + (0.70)(0.90) = 0.40 - 0.12 + 0.63 = 0.91$$

2. **Bias Calculation (Net Logit $z$):**
$$z = 0.91 + b = 0.91 + 0.10 = 1.01$$

3. **ReLU Activation:**
$$\\text{ReLU}(1.01) = \\max(0, 1.01) = 1.01$$
*(If another neuron had $z = -0.65$, then $\\text{ReLU}(-0.65) = 0$.)*

4. **Sigmoid Activation (Probability Output):**
$$\\sigma(1.01) = \\frac{1}{1 + e^{-1.01}} = \\frac{1}{1 + 0.3642} \\approx 0.7330 \\; (73.3\\%)$$

**Clinical Interpretation:** Given the three triage signs and weights above, the artificial neuron produces a net logit of $z = 1.01$ and an activated probability score of $0.7330$ ($73.3\\%$), illustrating how positive weighted evidence shifts the sigmoid curve toward the positive class.

### Common Misconceptions & Revision Summary
- **Misconception:** *Deep networks learn without any human design.* **Correction:** Engineers still design the architecture, choose loss functions, curate patient-level splits, and validate clinical safety.
- **Revision Summary:** Artificial neurons combine weighted inputs with a bias ($z = \\sum w_i x_i + b$) and apply a nonlinear activation ($\\text{ReLU}, \\sigma, \\tanh$) so multi-layer networks can learn hierarchical patterns directly from raw clinical data.
- **References:** Goodfellow, Bengio, & Courville, *Deep Learning* (MIT Press, 2016); LeCun, Bengio, & Hinton, *Nature* (2015)."""
            },
            {
                "id": "dl-m1-t1-sec-3",
                "section_number": 3,
                "section_type": "training",
                "title": "Learning Paradigms, Forward/Backpropagation, Advantages & Healthcare Intro",
                "formula_latex": "w_{\\text{new}} = w_{\\text{old}} - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}",
                "linked_diagram_id": "diag-dl-m1-t1-5",
                "content_markdown": """### How Deep Networks Learn from Data
1. **Forward Propagation:** Input features flow layer-by-layer ($z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}$, $a^{(l)} = f(z^{(l)})$) to produce prediction $\\hat{y}$.
2. **Loss Calculation:** A loss function $\\mathcal{L}(y, \\hat{y})$ measures prediction error against the ground truth label $y$.
3. **Backpropagation:** Using the **chain rule of calculus**, gradients $\\frac{\\partial \\mathcal{L}}{\\partial W^{(l)}}$ flow backward from the output layer to earlier layers, quantifying how much each weight contributed to the error.
4. **Parameter Update (Gradient Descent):** Weights shift opposite to the gradient scaled by learning rate $\\eta$: $W \\leftarrow W - \\eta \\nabla_W \\mathcal{L}$.
5. **Training, Validation, and Testing:** The model learns weights on the **training set**, tunes hyperparameters/early-stopping on the **validation set**, and reports unbiased generalization on a **held-out test set** split at the **patient level** so scans from one patient never leak across splits.

### Learning Paradigms in Medical AI
- **Supervised Learning:** Learns from labeled pairs $(x_i, y_i)$—e.g., chest X-rays labeled as normal vs. pneumonia, or brain MRIs paired with expert tumor masks.
- **Unsupervised Learning:** Discovers hidden structure without labels—e.g., patient phenotyping via clustering or anomaly detection with autoencoders.
- **Self-Supervised Learning:** Creates supervisory pretext tasks from unlabeled medical data (e.g., predicting masked patches in CT scans or masked clinical tokens in BioBERT), dramatically reducing dependence on costly physician annotations.

### Advantages, Limitations & Introduction to Healthcare Applications
- **Advantages:** State-of-the-art accuracy on unstructured images/signals/text; automated hierarchical representation learning; scalable multimodal fusion.
- **Limitations:** High labeled-data hunger, compute cost, vulnerability to domain shift across hospital scanners, and black-box opacity requiring Explainable AI (XAI).
- **Healthcare Applications Preview:** Radiology screening (X-ray, CT, MRI), pathology whole-slide analysis, ECG arrhythmia detection, clinical NLP summarization, and IoT patient monitoring."""
            },
        ],
    },
    "dl-m1-t2-dl-in-healthcare": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m1-t2-1", "title": "Deep Learning Healthcare Ecosystem", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"},
            {"id": "diag-dl-m1-t2-2", "title": "Medical Data Processing Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"},
            {"id": "diag-dl-m1-t2-3", "title": "AI-Assisted Medical Imaging Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"},
        ],
        "sections": [
            {
                "id": "dl-m1-t2-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Healthcare Data Analytics & Five Modalities of Medical Data",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t2-1",
                "content_markdown": """Modern hospitals generate petabytes of heterogeneous clinical data daily. Traditional manual chart review and rule-based alerts struggle to synthesize high-dimensional signals across radiology, laboratory panels, continuous ICU monitors, and narrative physician notes. Deep Learning enables scalable **healthcare data analytics** across five primary modalities:

| Medical Data Modality | Examples & Formats | Dominant DL Architecture | Key Data Challenges |
| :--- | :--- | :--- | :--- |
| **1. Medical Imaging** | Chest X-rays (2D), CT/MRI volumes (3D DICOM), Retinal fundus, Histopathology | CNNs, ResNet, DenseNet, U-Net, Vision Transformers | Scanner vendor differences, 3D memory footprint, class imbalance |
| **2. Electronic Health Records (EHR)** | Demographics, ICD codes, lab results, vitals, medication orders | MLPs, Tabular ensembles, RNNs, Temporal Transformers | Missing values, irregular sampling, hospital coding bias |
| **3. Clinical Text** | Discharge summaries, radiology reports, pathology notes | BioBERT, ClinicalBERT, Seq2Seq Summarizers | Abbreviations, negation ("no pneumothorax"), typo noise |
| **4. Physiological Signals** | 12-lead ECG, EEG brainwaves, PPG pulse waveforms | 1D-CNN, LSTM, GRU, Spectrogram CNNs | Motion artifacts, 50/60 Hz powerline noise, electrode drift |
| **5. Healthcare Sensor Data** | Wearable SpO2, continuous glucose, ICU bedside telemetry | 1D-CNN, Anomaly Autoencoders, Lightweight Edge ML | Battery/bandwidth limits, sensor calibration drift, missing packets |"""
            },
            {
                "id": "dl-m1-t2-sec-2",
                "section_number": 2,
                "section_type": "applications",
                "title": "Core Deep Learning Applications & Illustrative Clinical Case Studies",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t2-3",
                "content_markdown": """### Key Clinical Applications of Deep Learning
- **Medical Image Classification:** Categorizing entire scans (e.g., diabetic retinopathy grading or normal vs. abnormal chest radiographs).
- **Disease Detection:** Localizing lesions with bounding boxes or flagging urgent findings (e.g., intracranial hemorrhage triage on non-contrast head CT).
- **Medical Image Segmentation:** Pixel/voxel-level delineation of tumors, organs, or vessels (e.g., U-Net / FC-DenseNet brain tumor segmentation in MRI).
- **Clinical Prediction:** Forecasting ICU mortality, sepsis onset, or 30-day hospital readmission from longitudinal EHR sequences.
- **Drug Discovery:** Graph Neural Networks (GNNs) and generative models predicting protein-ligand binding affinity and molecular toxicity, accelerating preclinical screening.
- **Personalized Medicine:** Combining genomic variants, histopathology, and EHR history to tailor oncology therapy dosing.
- **Clinical Decision Support (CDS):** Integrating risk scores, explainability maps, and guideline reminders directly inside the clinician's EHR workflow.

**Clinical Case:** **Illustrative Case Study 1 — Diabetic Retinopathy Triage (Imaging):** In a rural primary-care clinic without an on-site ophthalmologist, a lightweight CNN screens retinal fundus photographs in seconds, flagging referable retinopathy cases for specialist review. Illustrative outcome: reduces specialist backlog while preserving final diagnosis with the ophthalmologist.

**Clinical Case:** **Illustrative Case Study 2 — Early Sepsis Alerting (Multimodal EHR + Vitals):** A temporal LSTM/Transformer monitors hourly heart rate, lactate, WBC count, and blood pressure trends in an ICU step-down unit to alert nurses hours before overt septic shock. Safe deployment requires calibrating alert thresholds to avoid alarm fatigue."""
            },
            {
                "id": "dl-m1-t2-sec-3",
                "section_number": 3,
                "section_type": "limitations",
                "title": "Benefits, Technical Challenges & Clinical Validation Requirements",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t2-2",
                "content_markdown": """### Benefits vs. Real-World Deployment Challenges
- **Data Quality & Annotation Cost:** Clinical labels often come from noisy billing codes or imperfect radiology text mining rather than biopsy-confirmed ground truth.
- **Model Generalization (Domain Shift):** A model trained on Hospital A's Siemens MRI scanner may drop sharply in accuracy on Hospital B's GE scanner or a different patient demographic.
- **Explainability:** Clinicians require interpretable evidence (e.g., Grad-CAM attention regions, SHAP feature contributions) and calibrated confidence intervals rather than bare scores.
- **Clinical Validation:** Retrospective accuracy on a single dataset is insufficient. Safe adoption requires external multi-center validation, prospective silent-mode clinical trials, post-market drift monitoring, and regulatory clearance (e.g., FDA SaMD / CDSCO).

**Exam Point:** Never equate internal test accuracy with clinical readiness—always verify **data quality, external multi-site generalization, explainability, and prospective clinical validation**."""
            },
        ],
    },
    "dl-m1-t3-ai-healthcare-system": {
        "read_time_minutes": 35,
        "diagrams": [
            {"id": "diag-dl-m1-t3-1", "title": "AI-Based Healthcare System Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"},
            {"id": "diag-dl-m1-t3-2", "title": "Clinical Decision Support Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"},
            {"id": "diag-dl-m1-t3-3", "title": "Hospital AI Integration Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"},
        ],
        "sections": [
            {
                "id": "dl-m1-t3-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Artificial Intelligence Branches, Expert Systems & CDSS",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t3-1",
                "content_markdown": """Artificial Intelligence (AI) in healthcare encompasses computational systems designed to assist clinical reasoning, automate hospital workflows, and augment diagnostic precision across the care continuum.

### Major Branches of Healthcare AI Compared

| AI Paradigm | How Decisions Are Made | Strengths | Limitations | Realistic Hospital Example |
| :--- | :--- | :--- | :--- | :--- |
| **Rule-Based / Expert Systems** | Explicit `IF-THEN` knowledge base authored by domain physicians + inference engine | 100% transparent, auditable, zero training data needed | Brittle on ambiguous/multimodal inputs; hard to maintain thousands of rules | Drug–drug interaction & renal dose ceiling alerts in e-prescribing |
| **Machine Learning Systems** | Statistical decision boundaries learned from curated structured features | Strong on tabular EHR data; fast training; SHAP interpretable | Requires manual feature engineering | Sepsis & readmission risk scoring from lab panels |
| **Deep Learning Systems** | Multi-layer neural representation learning from raw unstructured data | Superhuman pattern recognition on images, ECG, and text | Data-hungry, black-box risk, sensitive to scanner shift | Automated intracranial hemorrhage triage in CT worklists |

### Clinical Decision Support Systems (CDSS)
A **CDSS** links patient-specific data (from EHR, PACS imaging, and bedside monitors) with medical knowledge bases or ML/DL models to present timely, actionable guidance at the point of care—such as antibiotic stewardship recommendations, radiology worklist reprioritization, or early deterioration warnings."""
            },
            {
                "id": "dl-m1-t3-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Hospital Automation, Robotics, Monitoring & Human–AI Collaboration",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t3-3",
                "content_markdown": """### Hospital AI Ecosystem Roles
- **AI-Assisted Diagnosis:** Acts as a *second reader* in radiology and pathology, prioritizing urgent studies (e.g., pneumothorax, stroke) so radiologists read critical scans first.
- **Hospital Workflow Automation:** Automates ICD-10 medical coding, appointment no-show prediction, bed capacity forecasting, and prior-authorization document drafting.
- **Continuous Patient Monitoring:** Streams bedside vitals and wearable telemetry through edge/cloud anomaly detectors to reduce undetected ward deterioration.
- **Medical Robotics:** Combines computer vision and precision kinematics for minimally invasive surgical assistance, automated laboratory pipetting, and hospital pharmacy dispensing.
- **Predictive Healthcare Analytics:** Forecasts ICU staffing demand, seasonal respiratory surge volume, and population chronic-disease risk.

### Human-in-the-Loop (Human–AI Collaboration)
Clinical AI is designed for **augmented intelligence**, not autonomous replacement. Optimal safety arises when AI surfaces prioritized evidence and calibrated uncertainty while the licensed clinician integrates patient history, physical examination, and patient preferences to make the final decision."""
            },
            {
                "id": "dl-m1-t3-sec-3",
                "section_number": 3,
                "section_type": "safety",
                "title": "AI Reliability, Ethics, Patient Safety, Privacy & Algorithmic Bias",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t3-2",
                "content_markdown": """### Ethical & Safety Pillars for Clinical AI
1. **AI Reliability & Calibration:** Models must fail gracefully on out-of-distribution inputs (e.g., pediatric scans fed into an adult-trained model) and report calibrated confidence.
2. **Patient Safety & Accountability:** Clear clinical governance must define who is accountable when an AI-assisted workflow errs, supported by audit logs and adverse-event reporting.
3. **Privacy & Data Governance:** Patient data must be de-identified (removing PHI per HIPAA / DPDP standards), encrypted in transit and at rest, and trained with privacy-preserving methods (such as federated learning across hospitals) where possible.
4. **Algorithmic Bias & Fairness:** If a dermatology or pulse-oximetry model is trained mostly on light skin tones, or an EHR cost-proxy model uses healthcare spending instead of illness severity, it will systematically under-diagnose underserved groups. Always audit subgroup metrics (sensitivity, false-negative rate) across age, sex, and ethnicity.

**Exam Point:** Algorithmic bias in healthcare frequently stems from unrepresentative training cohorts or proxy labels (e.g., billing cost used as a proxy for clinical need)—mandatory subgroup auditing is essential before deployment."""
            },
        ],
    },
    "dl-m1-t4-ml-in-healthcare": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m1-t4-1", "title": "End-to-End Machine Learning Healthcare Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"},
            {"id": "diag-dl-m1-t4-2", "title": "Patient-Level Train, Validation, and Test Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m1-t4-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Traditional Programming vs ML, Learning Types & Preprocessing",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t4-1",
                "content_markdown": """Machine Learning (ML) is the study of algorithms that improve their performance $P$ on a clinical task $T$ through experience $E$ (historical patient data), rather than following rigid human-written `IF-ELSE` rules.

### Traditional Programming vs. Machine Learning
- **Traditional Programming:** `(Rules + Patient Data) -> Output`. Works when thresholds are exact (e.g., fever $> 38.0^\\circ\\text{C}$), fails when dozens of interacting biomarkers govern prognosis.
- **Machine Learning:** `(Patient Data + Known Outcomes) -> Learned Model Rules`. Discovers multivariate risk relationships directly from cohorts.

### Core ML Tasks & Learning Modes
- **Supervised Learning:** Labeled outcomes—**Classification** (discrete classes: benign vs. malignant, disease stage) and **Regression** (continuous outcomes: systolic BP, hospital length of stay).
- **Unsupervised Learning:** Unlabeled data—**Clustering** (discovering asthma or sepsis sub-phenotypes using K-Means/hierarchical clustering).
- **Semi-Supervised Learning:** Combines a small pool of expert-labeled scans with a large pool of unlabeled hospital records (e.g., pseudo-labeling).

### Feature Engineering & Preprocessing Pipeline
1. **Data Cleaning & Imputation:** Handle missing labs (mean/median/MICE imputation plus missingness indicator flags).
2. **Feature Extraction & Selection:** Derive clinically meaningful ratios (e.g., BUN/Creatinine ratio, BMI) and prune noisy/collinear predictors via LASSO or mutual information.
3. **Scaling:** Standardize continuous features ($z = (x - \\mu)/\\sigma$) *fitting scalers strictly on the training fold* to prevent data leakage.
4. **Patient-Level Splitting:** Partition into **Training / Validation / Test** by `patient_id`. **Overfitting** occurs when a model memorizes training noise (high train accuracy, poor test accuracy); **Underfitting** occurs when the model is too simple to capture the underlying clinical signal (poor on both)."""
            },
            {
                "id": "dl-m1-t4-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Classical ML Algorithms in Healthcare",
                "formula_latex": "P(y=1\\mid x) = \\frac{1}{1 + e^{-(w^T x + b)}}",
                "linked_diagram_id": "diag-dl-m1-t4-2",
                "content_markdown": """### Essential ML Models for Tabular Clinical Data

| Algorithm | Core Mathematical Idea | Healthcare Strengths | Watch-Outs |
| :--- | :--- | :--- | :--- |
| **Linear Regression** | Fits $\\hat{y} = w^T x + b$ minimizing MSE | Interpretable continuous predictions (e.g., eGFR, dosage) | Assumes linear additivity; sensitive to outliers |
| **Logistic Regression** | Models log-odds $\\log\\frac{p}{1-p} = w^T x + b$ | Odds-ratio interpretability, well-calibrated probabilities | Struggles with nonlinear interactions unless engineered |
| **Decision Trees** | Recursive feature splits maximizing Gini/Entropy purity | Mirrors clinical flowcharts; handles mixed data types | High variance; single trees overfit easily |
| **Random Forests** | Bagged ensemble of decorrelated decision trees | Strong baseline on noisy EHR tables; built-in feature importance | Less transparent than a single tree |
| **Support Vector Machines (SVM)** | Finds maximum-margin hyperplane (linear or RBF kernel) | Effective in high-dimensional radiomics/genomics with moderate $N$ | Slow on huge datasets; probabilities require Platt calibration |
| **K-Nearest Neighbors (KNN)** | Predicts via majority vote of $K$ closest patients | Zero training phase; intuitive case-based reasoning | Very sensitive to feature scaling and irrelevant dimensions |"""
            },
            {
                "id": "dl-m1-t4-sec-3",
                "section_number": 3,
                "section_type": "numericals",
                "title": "Solved Evaluation Metrics Numerical & Scikit-Learn Example",
                "formula_latex": "\\text{Sensitivity} = \\frac{TP}{TP + FN}, \\quad \\text{Specificity} = \\frac{TN}{TN + FP}, \\quad F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}",
                "linked_diagram_id": "diag-dl-m1-t4-1",
                "content_markdown": """### Confusion Matrix & Solved Clinical Numerical
A diabetes screening model is evaluated on **200 held-out test patients** with the following confusion matrix:
- **True Positives ($TP$):** $45$ (diabetic, correctly flagged)
- **False Negatives ($FN$):** $5$ (diabetic, missed!)
- **False Positives ($FP$):** $15$ (healthy, falsely flagged)
- **True Negatives ($TN$):** $135$ (healthy, correctly cleared)

1. **Accuracy:** $\\frac{TP + TN}{TP + TN + FP + FN} = \\frac{45 + 135}{200} = \\frac{180}{200} = 0.90\\;(90.0\\%)$
2. **Precision (PPV):** $\\frac{TP}{TP + FP} = \\frac{45}{45 + 15} = \\frac{45}{60} = 0.75\\;(75.0\\%)$
3. **Recall / Sensitivity (TPR):** $\\frac{TP}{TP + FN} = \\frac{45}{45 + 5} = \\frac{45}{50} = 0.90\\;(90.0\\%)$
4. **Specificity (TNR):** $\\frac{TN}{TN + FP} = \\frac{135}{135 + 15} = \\frac{135}{150} = 0.90\\;(90.0\\%)$
5. **F1-Score:** $\\frac{2 \\times 0.75 \\times 0.90}{0.75 + 0.90} = \\frac{1.35}{1.65} \\approx 0.8182\\;(81.82\\%)$

**Exam Point:** In imbalanced disease screening (e.g., 2% cancer prevalence), Accuracy alone is deceptive—a dummy model predicting "Healthy" for everyone achieves 98% accuracy with **0% Sensitivity**! Always inspect **Sensitivity (Recall), Specificity, F1, and AUROC/AUPRC**.

### Conceptual End-to-End Healthcare Classification Walkthrough
1. **Cohort Curation:** Collect de-identified patient vitals and laboratory markers alongside confirmed clinical outcomes.
2. **Patient-Level Partitioning:** Split records by unique patient identifier into training (70%), validation (15%), and held-out testing (15%) sets so repeated hospital visits never leak across splits.
3. **Training-Only Standardization:** Compute feature mean ($\\mu$) and standard deviation ($\\sigma$) strictly on the training set, then apply that exact transformation to validation and test cohorts.
4. **Model Comparison & Calibration:** Benchmark Logistic Regression and Random Forest models on the validation set, inspect sensitivity–specificity trade-offs, and evaluate final generalization once on the held-out test set.

- **Common Misconception:** *Scaling the entire dataset before splitting saves time with no harm.* **Correction:** Global normalization leaks test-set mean/variance into training and invalidates evaluation.
- **References:** Hastie, Tibshirani, & Friedman, *The Elements of Statistical Learning* (Springer); Rajkomar et al., *NEJM* (2019)."""
            },
        ],
    },
    "dl-m1-t5-nlp-in-healthcare": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m1-t5-1", "title": "Clinical NLP Processing & Extraction Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"},
        ],
        "sections": [
            {
                "id": "dl-m1-t5-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Clinical NLP Pipeline, Normalization & Text Representations",
                "formula_latex": "\\text{TF-IDF}(t, d) = \\text{TF}(t, d) \\times \\log\\left(\\frac{N}{\\text{DF}(t)}\\right)",
                "linked_diagram_id": "diag-dl-m1-t5-1",
                "content_markdown": """Natural Language Processing (NLP) enables computers to parse, structure, and reason over **unstructured clinical text** (progress notes, radiology impressions, discharge summaries), which accounts for roughly 80% of hospital documentation alongside **structured EHR tables** (ICD codes, numeric lab values).

### Core Clinical Text Preprocessing Steps
1. **Tokenization:** Splitting raw sentences into subwords or tokens (handling clinical units like `500mg` or `SpO2`).
2. **Text Normalization:** Lowercasing, expanding standard abbreviations (`htn -> hypertension`), and stripping de-identified placeholders cleanly.
3. **Stop-Word Removal:** Removing non-informative function words (*"the", "is", "of"*), while **preserving** critical clinical negations (`"no"`, `"not"`, `"denies"`, `"without"`).
4. **Stemming vs. Lemmatization:** Stemming crudely chops suffixes (`"pneumonia" -> "pneumon"`), whereas **lemmatization** maps words to valid dictionary roots using grammar (`"radiographs" -> "radiograph"`).

### Numerical Text Representations
- **Bag of Words (BoW):** Counts token frequencies in a sparse vector, ignoring word order.
- **TF-IDF:** Downweights ubiquitous hospital terms (e.g., *"patient"*) and highlights discriminative clinical terms (e.g., *"pneumothorax"*).
- **Word Embeddings (Word2Vec / GloVe):** Dense low-dimensional vectors where semantically related concepts (`"myocardial"` and `"infarction"`) sit close together, though single vectors ignore polysemy.
- **Transformers & Contextual Representations (BioBERT / ClinicalBERT):** Use self-attention to assign context-dependent embeddings—distinguishing *"discharge"* (fluid) from *"hospital discharge"* automatically."""
            },
            {
                "id": "dl-m1-t5-sec-2",
                "section_number": 2,
                "section_type": "applications",
                "title": "Clinical NER, Negation Detection, Applications & Worked Extraction",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m1-t5-1",
                "content_markdown": """### Healthcare NLP Tasks & Limitations
- **Clinical Named Entity Recognition (NER) & Medical Terminology Extraction:** Tagging spans as *Problem*, *Medication*, *Dosage*, or *Procedure* and linking them to standard ontologies (SNOMED CT, RxNorm, UMLS).
- **Negation Detection (Critical Safety Step!):** Tools like NegEx or transformer classifiers determine whether a named entity is **present** (*"confirmed pneumonia"*) or **negated** (*"no focal consolidation or pleural effusion"*).
- **Clinical Text Classification:** Routing radiology reports into normal vs. critical follow-up queues.
- **Medical Document Summarization & Clinical Question Answering:** Condensing multi-week ICU notes into concise discharge handoffs and retrieving evidence-backed answers from clinical guidelines.
- **Limitations:** Heavy jargon/abbreviations (`"MS"` = Multiple Sclerosis vs. Mitral Stenosis vs. Morphine Sulfate), copy-pasted note bloat, and hallucination risk in generative LLMs.

### Worked Example: Extracting Information from a Synthetic Clinical Note
**Synthetic Note:** *"62yo male presents with persistent dry cough and fever 38.6°C. Denies chest pain. Prescribed Azithromycin 500 mg PO daily for 5 days. Chest X-ray shows no pneumothorax."*

| Extracted Span | Entity Type | Normalized Concept | Assertion / Negation |
| :--- | :--- | :--- | :--- |
| `dry cough` | Symptom | Cough | **Present** |
| `fever 38.6°C` | Symptom / Vital | Pyrexia | **Present** |
| `chest pain` | Symptom | Chest Pain | **Negated** (`Denies`) |
| `Azithromycin 500 mg PO daily` | Medication + Dose | Azithromycin (RxNorm) | **Active Order** |
| `pneumothorax` | Finding | Pneumothorax | **Negated** (`no`) |

### Conceptual Clinical Text Classification Workflow
1. **Text Cleaning & Tokenization:** Split radiology impressions into words/subwords while preserving negation markers (`no`, `denies`, `without`).
2. **Term Weighting (TF-IDF) or Contextual Encoding:** Assign higher weights to clinically discriminative terms (*"consolidation"*, *"effusion"*) and capture negation scope via bigrams or transformer self-attention.
3. **Classification & Triage Routing:** A linear or BioBERT classification head maps the note representation to triage priority (*Critical Finding* vs. *Normal/Negated*), flagging urgent reports for immediate physician verification.

- **Common Misconception:** *Standard stop-word lists can be removed safely in medical notes.* **Correction:** Removing `"no"`, `"not"`, or `"without"` reverses clinical meaning (*"no pneumonia"* becomes *"pneumonia"*).
- **References:** Chapman et al., *NegEx Algorithm* (J. Biomed. Inform., 2001); Lee et al., *BioBERT* (Bioinformatics, 2020)."""
            },
        ],
    },
}
