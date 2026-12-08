# -*- coding: utf-8 -*-
"""Module 5: Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records (8 Hours, 8 Official Topics)."""

MODULE_5_TOPICS = {
    "dl-m5-t1-overview-ehr": {
        "read_time_minutes": 35,
        "diagrams": [
            {"id": "diag-dl-m5-t1-1", "title": "Hospital Electronic Health Record (EHR) Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t1-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "EHR vs EMR, Digital Patient Records & Interoperability Standards",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m5-t1-1",
                "content_markdown": """*(Syllabus note: Official syllabus lists both "EHR" and typographical variant "HER"; both refer to Electronic Health Records.)*

An **Electronic Health Record (EHR)** is a longitudinal, interoperable digital repository of a patient's medical journey across multiple care settings, whereas an **Electronic Medical Record (EMR)** typically represents the digital chart confined to a single clinic or practice.

### Core Modules of a Hospital EHR
- **Patient Demographics & Encounters:** Age, sex, admission/discharge timestamps, clinic visits, emergency triage notes.
- **Medical History & Diagnoses:** Chronic comorbidities and acute diagnoses standardized via **ICD-10**.
- **Medications & Procedures:** Prescriptions (`RxNorm`), inpatient infusions, and surgical/diagnostic procedures (`CPT`).
- **Laboratory & Vital Records:** Numeric blood panels (`LOINC`-coded HbA1c, creatinine, WBC) and bedside vitals.
- **Clinical Documentation & Imaging References:** Narrative progress notes plus PACS/DICOM pointers to radiology studies.
- **Interoperability Standards:** **HL7 FHIR** (RESTful JSON patient resources), **ICD-10**, **SNOMED CT**, **LOINC**, and **RxNorm** enable models trained at Hospital A to map concepts consistently at Hospital B.

**Clinical Example:** **Fictional Patient Record (`PT-88412`):** *"Meera Nair, 58F, Outpatient Cardiology Visit (2025-11-04): ICD-10 `I10` (Essential Hypertension), Lab LOINC `4548-4` HbA1c = 6.9%, Medication RxNorm Metformin 500 mg BID, PACS Chest PA study attached."*"""
            },
        ],
    },
    "dl-m5-t2-characteristics-ehr": {
        "read_time_minutes": 35,
        "diagrams": [
            {"id": "diag-dl-m5-t2-1", "title": "Longitudinal & Multimodal EHR Characteristics", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t2-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Eight Defining Characteristics of EHR Data & Handling Techniques",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m5-t2-1",
                "content_markdown": """Unlike clean benchmark image datasets, raw EHR tables exhibit severe structural and statistical quirks that directly break naive ML/DL pipelines if ignored.

### EHR Data Characteristics, Challenges & Mitigation Table

| Characteristic | Clinical Example | Modeling Challenge | Recommended Handling Technique |
| :--- | :--- | :--- | :--- |
| **Longitudinal & Temporal** | Multiple admissions over 5 years | Event order matters (drug before vs. after AKI) | RNNs, LSTMs, Time-Aware Attention, $\\Delta t$ encodings |
| **Irregular Sampling** | Blood glucose checked hourly in ICU, yearly in clinic | Fixed-step RNNs assume uniform $\\Delta t$ | Time-decay mechanisms (GRU-D), resampling + mask vectors |
| **Missing Values (Informative!)** | Troponin only ordered when chest pain is suspected | Missingness is *not random* (MNAR) | Impute value **+ add binary missingness indicator** |
| **Heterogeneity & Multimodality** | Tabular labs + DICOM images + free-text notes | Different schemas and dimensions | Multimodal fusion encoders |
| **High Dimensionality & Sparsity** | 70,000+ possible ICD-10 codes; a patient has ~8 | Sparse one-hot vectors overfit quickly | Dense medical concept embeddings (`word2vec` / Med2Vec) |
| **Redundancy** | Copy-pasted daily progress notes | Inflates token counts without new signal | Deduplication & temporal change detection |
| **Data Quality & Consistency** | Mixed units (`mg/dL` vs `mmol/L`) | Silent feature corruption | Unit harmonization & range validation |
| **Privacy & Sampling Bias** | Sicker patients get more frequent tests | Models learn hospital billing habits over biology | De-identification + subgroup fairness auditing |"""
            },
        ],
    },
    "dl-m5-t3-categories-ehr-data": {
        "read_time_minutes": 30,
        "diagrams": [
            {"id": "diag-dl-m5-t3-1", "title": "EHR Data Classification Hierarchy", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t3-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Structured, Unstructured, Time-Series & Administrative EHR Categories",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m5-t3-1",
                "content_markdown": """EHR variables span four statistical data types (**Numerical**, **Categorical**, **Textual**, **Temporal**) grouped across clinical categories:
- **Demographic & Administrative:** Age, sex, insurance/encounter type, admission source, timestamps.
- **Vital Signs & Clinical Observations:** Continuous or episodic time-series (HR, SpO2, BP, Temp, GCS).
- **Laboratory Results:** Quantitative assays (serum creatinine, hemoglobin, lactate) with reference ranges.
- **Diagnoses, Procedures & Medications:** Discrete coded ontologies (ICD-10, CPT, RxNorm).
- **Clinical Notes & Imaging Reports:** Unstructured narrative text and structured/free-text radiology impressions.

### Complete Synthetic EHR Sample Record (Explained Field-by-Field)

| Field | Sample Value | Data Type | EHR Category | Preprocessing Needed |
| :--- | :--- | :--- | :--- | :--- |
| `patient_id` | `SYN-9042` | Identifier | Administrative | Used **only** for patient-level split, never as model input |
| `age_years` | `67` | Numerical | Demographic | Standardize $(x - \\mu)/\\sigma$ |
| `admission_type` | `EMERGENCY` | Categorical | Administrative | One-hot or learned embedding |
| `heart_rate_bpm` | `112` | Time-series numeric | Vital Signs | Aggregate window stats (mean/max) or sequence input |
| `serum_lactate_mmol` | `2.8` | Numerical | Laboratory | Log-transform + missingness flag |
| `primary_icd10` | `J18.9` (Pneumonia) | Categorical code | Diagnosis | Concept embedding |
| `clinical_note` | `"Fever, productive cough..."` | Textual | Unstructured Note | Tokenize -> BioBERT / TF-IDF |
| `admit_timestamp` | `2026-01-14T08:20Z` | Temporal | Timestamp | Compute $\\Delta t$ between events; avoid future leakage |"""
            },
        ],
    },
    "dl-m5-t4-ml-dl-ehr": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m5-t4-1", "title": "ML vs Deep Learning EHR Risk Prediction Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t4-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "ML vs DL in EHR, Temporal Data Leakage & Python Risk Prediction",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m5-t4-1",
                "content_markdown": """### Classical ML vs. Deep Learning for EHR Analytics

| Dimension | Classical ML (LogReg, Random Forest, XGBoost) | Deep Learning (DNN, LSTM, Transformer) |
| :--- | :--- | :--- |
| **Tabular Baseline** | Often **matches or beats** DL on static tabular summaries | Requires careful regularization on pure static tables |
| **Longitudinal Sequences** | Requires manual window aggregation (`max_hr_24h`) | Models raw irregular event sequences natively |
| **Multimodal Fusion** | Hard to combine text + images + labs jointly | End-to-end multimodal joint representations |
| **Sample Efficiency** | Strong with $10^2$–$10^4$ patients | Typically needs $10^4$–$10^6$ encounters |

### Preventing Temporal Data Leakage & Ensuring Fairness
- **Temporal Data Leakage:** If predicting *in-hospital mortality at 24h after admission*, you MUST strictly exclude features recorded *after* hour 24 (such as discharge ICD codes or palliative consult orders!). Also validate prospectively across time (train on 2022–2024, test on 2025).
- **Healthcare Fairness:** Measure calibration and Equalized Odds across age, sex, and socioeconomic groups.

```python
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score

# Synthetic EHR risk prediction: [age_norm, hr_max, lactate, missing_lactate_flag]
rng = np.random.default_rng(12)
X = rng.normal(size=(200, 4))
X[:, 3] = (rng.random(200) > 0.7).astype(float)
y = ((0.9 * X[:, 0] + 1.1 * X[:, 2] + rng.normal(0, 0.5, 200)) > 0.8).astype(int)

rf = RandomForestClassifier(n_estimators=50, max_depth=4, random_state=12).fit(X[:150], y[:150])
probs = rf.predict_proba(X[150:])[:, 1]
print("Held-out AUROC:", round(roc_auc_score(y[150:], probs), 4))
```"""
            },
        ],
    },
    "dl-m5-t5-dl-analysis-ehr": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m5-t5-1", "title": "Temporal Attention & Multimodal EHR Fusion Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t5-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Temporal Modeling, Attention Mechanisms & Multimodal EHR Fusion",
                "formula_latex": "\\alpha_t = \\frac{\\exp(e_t)}{\\sum_{k=1}^T \\exp(e_k)}, \\qquad c = \\sum_{t=1}^{T} \\alpha_t h_t",
                "linked_diagram_id": "diag-dl-m5-t5-1",
                "content_markdown": """Deep EHR analysis models a patient's medical record as a sequence of clinical visits $V_1, V_2, \\dots, V_T$, embedding discrete codes into dense vectors $e_t$ and tracking disease progression over time.

### Core Deep EHR Architectures
- **Recurrent & Time-Aware Models (LSTM / GRU-D):** Track evolving physiological state; GRU-D decays stale lab memories smoothly toward empirical means when $\\Delta t$ since the last measurement grows large.
- **Attention Mechanisms & Transformers (RETAIN / BEHRT):** Assign learnable attention weights $\\alpha_t$ to past visits and codes—simultaneously boosting long-range accuracy *and* highlighting *which past visit/diagnosis* drove the risk score.
- **Autoencoders (Deep Patient):** Compress noisy, sparse EHR histories into dense denoising latent embeddings useful for unsupervised phenotyping.
- **Multimodal Fusion:** Encode vitals (1D-CNN/LSTM), clinical notes (ClinicalBERT), and chest X-rays (DenseNet) into aligned latent vectors, then fuse via concatenation or cross-attention for unified outcome prediction.

### Practical Patient Sequence Analysis Example
```python
import torch
import torch.nn as nn

# Mini Temporal Attention model over 5 patient visits (each embedded in 8 dims)
visits = torch.randn(1, 5, 8)
attn_scores = nn.Linear(8, 1)(visits).squeeze(-1)        # (1, 5)
attn_weights = torch.softmax(attn_scores, dim=-1)        # Sum to 1.0 across visits
patient_vec = torch.bmm(attn_weights.unsqueeze(1), visits).squeeze(1)
print("Visit attention weights:", [round(w, 3) for w in attn_weights[0].tolist()])
print("Fused patient representation shape:", tuple(patient_vec.shape))
```"""
            },
        ],
    },
    "dl-m5-t6-extraction-of-information": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m5-t6-1", "title": "Clinical Information Extraction & NER Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t6-sec-1",
                "section_number": 1,
                "section_type": "applications",
                "title": "Clinical NER, Relation/Temporal Extraction & Fictional Note Walkthrough",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m5-t6-1",
                "content_markdown": """Clinical information extraction converts unstructured physician narratives into structured knowledge triples (**Problems, Medications, Dosages, Symptoms, Lab Values, Relations, and Timestamps**).

### Evolution of Extraction Methods
1. **Rule-Based (Regex + UMLS Dictionaries + NegEx):** Deterministic, interpretable, great for structured patterns like `BP 130/80 mmHg` or `HbA1c 7.4%`, brittle on varied phrasing.
2. **Classical ML (CRF / BiLSTM-CRF):** Learns sequence BIO tags (`B-MED`, `I-MED`, `O`) using neighboring word context.
3. **Transformer-Based (BioBERT / ClinicalBERT):** Uses bidirectional self-attention to jointly resolve ambiguous abbreviations, negation scope, and drug–adverse-event relations.

### Fictional Clinical Note & Structured Extraction Table
**Fictional Note:** *"2026-02-10: 54M admitted for worsening dyspnea. Serum creatinine 2.1 mg/dL. Started Furosemide 40 mg IV once daily. Denies orthopnea."*

| Span | Entity Type | Value / Attribute | Temporal / Negation Status |
| :--- | :--- | :--- | :--- |
| `2026-02-10` | Temporal Anchor | Admission date | Current encounter |
| `worsening dyspnea` | Symptom | Dyspnea | **Present** (progressive) |
| `Serum creatinine` | Lab Test | `2.1 mg/dL` | Measured at admission |
| `Furosemide` | Medication | `40 mg IV`, `once daily` | **Active** (`Drug -> Dose` relation) |
| `orthopnea` | Symptom | Orthopnea | **Negated** (`Denies`) |

```python
import re

note = "2026-02-10: Serum creatinine 2.1 mg/dL. Started Furosemide 40 mg IV. Denies orthopnea."
meds = re.findall(r"([A-Z][a-z]+)\\s+(\\d+\\s*mg)\\s+(IV|PO|IM)", note)
labs = re.findall(r"(creatinine|lactate|glucose)\\s+(\\d+\\.\\d+\\s*mg/dL)", note, re.I)
negated = re.findall(r"(?:Denies|No)\\s+([a-z]+)", note, re.I)
print("Medications:", meds, "| Labs:", labs, "| Negated:", negated)
```"""
            },
        ],
    },
    "dl-m5-t7-ehr-representation": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m5-t7-1", "title": "EHR Encoding & Dense Patient Embeddings", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t7-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "One-Hot, Multi-Hot, Matrix, Graph & Dense Patient Embeddings",
                "formula_latex": "e_c = E^T v_c \\in \\mathbb{R}^d, \\qquad z_{\\text{norm}} = \\frac{x - \\mu}{\\sigma}",
                "linked_diagram_id": "diag-dl-m5-t7-1",
                "content_markdown": """Raw EHR events must be converted into numerical geometries before neural networks can process them:

- **One-Hot vs. Multi-Hot Encoding:** One-hot encodes a *single* mutually exclusive category (e.g., Sex: `[1, 0]`); **Multi-Hot** marks *all* co-occurring diagnoses in a visit (`[1, 0, 1, 0]` for Hypertension + Diabetes). Both suffer extreme sparsity across 70,000 ICD codes.
- **Dense Medical Concept Embeddings:** Learns compact $d$-dimensional vectors ($d = 64\\text{–}256$) where clinically related codes (e.g., *Type 2 Diabetes* and *Metformin*) cluster nearby.
- **Matrix / Temporal Sequence Representation:** Stacks visit vectors across time ($T \\times d$ matrix) for CNN/RNN/Transformer ingestion.
- **Graph Representation:** Models patients, visits, diagnoses, and medications as heterogeneous nodes so Graph Neural Networks (GNNs) capture co-morbidity hierarchies.
- **Autoencoder & Transformer Contextual Embeddings:** Compress multimodal patient timelines into fixed-length patient representations.

### Solved Multi-Hot & Normalization Example
Vocabulary: `[Hypertension, Diabetes, Asthma, CKD]`. Patient A has Hypertension + CKD and Age = 65 (cohort $\\mu = 50, \\sigma = 10$):
- Multi-Hot vector = `[1, 0, 0, 1]`
- Normalized Age = $\\frac{65 - 50}{10} = +1.5$
- Combined Feature Vector = `[1, 0, 0, 1, 1.5]`

```python
import numpy as np

vocab = {"HTN": 0, "DM": 1, "Asthma": 2, "CKD": 3}
patient_codes = ["HTN", "CKD"]
multi_hot = np.zeros(len(vocab), dtype=int)
for c in patient_codes:
    multi_hot[vocab[c]] = 1
print("Multi-hot diagnosis vector:", multi_hot.tolist())
```"""
            },
        ],
    },
    "dl-m5-t8-evaluation-representation": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m5-t8-1", "title": "EHR Representation Intrinsic & Extrinsic Evaluation Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m5-t8-sec-1",
                "section_number": 1,
                "section_type": "numericals",
                "title": "Intrinsic vs Extrinsic Evaluation, Solved Similarity Numericals & Metrics",
                "formula_latex": "\\cos(\\theta) = \\frac{u \\cdot v}{\\|u\\|\\|v\\|}, \\qquad d_{\\text{Euc}}(u, v) = \\sqrt{\\sum_{i=1}^d (u_i - v_i)^2}",
                "linked_diagram_id": "diag-dl-m5-t8-1",
                "content_markdown": """How do we prove an EHR embedding actually preserves clinical meaning? We combine **Intrinsic Evaluation** (properties of the embedding space itself) and **Extrinsic Evaluation** (performance on downstream clinical tasks).

- **Intrinsic Evaluation:** Cosine/Euclidean semantic similarity between known medical pairs, Autoencoder reconstruction MSE, clustering quality (Silhouette score), and 2D UMAP/t-SNE visualization.
- **Extrinsic Evaluation:** Training a linear probe on frozen embeddings for readmission/mortality prediction measured via **AUROC**, **AUPRC** (crucial for rare outcomes!), **F1-score**, Precision, Recall, and external multi-hospital generalization.

### Solved Representation Evaluation Numericals
Given two patient embeddings $u = [3, 4]$ and $v = [6, 8]$, and an Autoencoder reconstruction $\\hat{x} = [0.9, 0.2]$ of $x = [1.0, 0.0]$:
1. **Cosine Similarity:** $u \\cdot v = 3(6) + 4(8) = 50$, $\\|u\\| = 5$, $\\|v\\| = 10 \\implies \\cos(\\theta) = \\frac{50}{5 \\times 10} = 1.000$ (identical clinical direction!).
2. **Euclidean Distance:** $d_{\\text{Euc}}(u, v) = \\sqrt{(6-3)^2 + (8-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5.0$.
3. **Reconstruction MSE:** $\\frac{(1.0 - 0.9)^2 + (0.0 - 0.2)^2}{2} = \\frac{0.01 + 0.04}{2} = 0.025$.

```python
import numpy as np
from sklearn.metrics import roc_auc_score, average_precision_score

u, v = np.array([3.0, 4.0]), np.array([6.0, 8.0])
cos_sim = np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))
euc_dist = np.linalg.norm(u - v)
print(f"Cosine Similarity = {cos_sim:.4f}, Euclidean Distance = {euc_dist:.4f}")

# Downstream extrinsic evaluation on imbalanced clinical cohort
y_true = np.array([0, 0, 0, 1, 0, 1, 0, 0, 1, 0])
y_prob = np.array([0.1, 0.2, 0.15, 0.85, 0.3, 0.72, 0.05, 0.4, 0.91, 0.22])
print(f"AUROC = {roc_auc_score(y_true, y_prob):.4f}, AUPRC = {average_precision_score(y_true, y_prob):.4f}")
```"""
            },
        ],
    },
}
