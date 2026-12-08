# -*- coding: utf-8 -*-
"""Module 4: Segmentation of MRI Images using Convolutional Neural Networks (8 Hours, 5 Official Topics)."""

MODULE_4_TOPICS = {
    "dl-m4-t1-introduction": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m4-t1-1", "title": "Brain MRI Contrast Sequences & Segmentation Task", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/mri-sequences-segmentation.svg"},
            {"id": "diag-dl-m4-t1-2", "title": "Brain Tumor Segmentation Pipeline Overview", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"},
        ],
        "sections": [
            {
                "id": "dl-m4-t1-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "MRI Physics Principles & Four Standard Brain MRI Sequences",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m4-t1-1",
                "content_markdown": """**Magnetic Resonance Imaging (MRI)** produces high-contrast soft-tissue images without ionizing radiation. Inside a strong static magnetic field ($B_0$, typically 1.5T or 3.0T), hydrogen protons in tissue align and are perturbed by **radiofrequency (RF) pulses**; as protons relax back to equilibrium, receiver coils measure tissue-specific relaxation times ($T_1$ and $T_2$) to reconstruct 3D voxel volumes.

### Four Essential Brain Tumor MRI Sequences

| MRI Sequence | CSF Appearance | Tumor / Edema Appearance | Primary Clinical Segmentation Role |
| :--- | :--- | :--- | :--- |
| **T1-Weighted (T1w)** | Dark | Hypointense (dark) core | Baseline anatomical reference (gray vs. white matter) |
| **T2-Weighted (T2w)** | Bright | Hyperintense (bright) tumor + surrounding fluid | Sensitive to overall fluid and whole-tumor extent |
| **FLAIR** | **Dark** (CSF suppressed) | Bright peritumoral **edema** | Separates infiltrative edema cleanly from bright ventricles |
| **T1 Contrast-Enhanced (T1c)** | Dark | Bright **enhancing tumor rim** (gadolinium leakage) | Delineates active blood–brain barrier breakdown and necrotic core |"""
            },
            {
                "id": "dl-m4-t1-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Classification vs Detection vs Semantic/Instance Segmentation & MRI Challenges",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m4-t1-2",
                "content_markdown": """### Vision Task Hierarchy in Brain MRI
- **Classification:** Assigns one label to an entire slice/volume (*"Tumor Present"* vs. *"Normal"*).
- **Object Detection:** Draws a coarse rectangular **bounding box** around the lesion.
- **Semantic Segmentation:** Assigns a **pixel/voxel-level class label** (e.g., `0 = Background`, `1 = Necrotic Core`, `2 = Edema`, `3 = Enhancing Tumor`) producing a **ground truth mask** aligned voxel-for-voxel with the MRI volume.
- **Instance Segmentation:** Further distinguishes separate individual lesion instances of the same class (e.g., counting discrete brain metastases).

### Challenges Unique to Brain MRI Segmentation
1. **Multi-Sequence Co-Registration:** T1, T2, FLAIR, and T1c must be spatially aligned into the exact same voxel grid.
2. **Non-Standard Intensity Scales:** Unlike CT Hounsfield Units, raw MRI pixel values are arbitrary across scanners—requiring per-volume z-score normalization ($\\frac{I - \\mu}{\\sigma}$).
3. **Severe Class Imbalance:** Tumor voxels often occupy $< 2\\%$ of the 3D brain volume, biasing naive cross-entropy toward background."""
            },
        ],
    },
    "dl-m4-t2-densenet-mri-segmentation": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m4-t2-1", "title": "DenseNet Dense Block & Feature Concatenation", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"},
            {"id": "diag-dl-m4-t2-2", "title": "FC-DenseNet Encoder-Decoder for MRI Segmentation", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m4-t2-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "DenseNet Dense Blocks, Growth Rate & Transition Layers",
                "formula_latex": "x_{\\ell} = H_{\\ell}\\big([x_0, x_1, \\dots, x_{\\ell-1}]\\big), \\qquad C_{\\ell} = C_0 + \\ell \\cdot k",
                "linked_diagram_id": "diag-dl-m4-t2-1",
                "content_markdown": """### DenseNet Fundamentals & Concatenation Formula
In a standard DenseNet **Dense Block**, layer $\\ell$ receives the **channel-wise concatenation** (not addition!) of feature maps from *all* preceding layers inside the block:
$$x_{\\ell} = H_{\\ell}([x_0, x_1, \\dots, x_{\\ell-1}])$$
where $H_{\\ell}(\\cdot)$ is a composite **BatchNorm $\\rightarrow$ ReLU $\\rightarrow$ $3\\times 3$ Conv** operation producing $k$ new feature maps, and **$k$ is the growth rate** (e.g., $k = 12$ or $k = 16$).
- **Feature Reuse:** Earlier low-level MRI boundary features remain directly accessible to deeper layers without re-learning redundant filters.
- **Solved Growth-Rate Calculation:** If a Dense Block starts with $C_0 = 48$ channels, has $L = 4$ layers, and growth rate $k = 12$, the output channels are $C_4 = 48 + 4(12) = 96$ channels.
- **Transition Layers:** Between dense blocks, a Transition Layer (`BatchNorm -> 1x1 Conv -> 2x2 AvgPool`) compresses channels (by factor $\\theta = 0.5$) and halves spatial $H \\times W$ resolution to control memory."""
            },
            {
                "id": "dl-m4-t2-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "FC-DenseNet Encoder–Decoder Architecture & PyTorch Segmentation Network",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m4-t2-2",
                "content_markdown": """### Crucial Architectural Distinction: Classifier vs. Segmentation Network
**Do not confuse a standard DenseNet classifier with a pixel-level segmentation network!**
- A **standard DenseNet classifier** ends with Global Average Pooling + Softmax, discarding spatial coordinates to output a single class vector `(B, C)`.
- **DenseNet-based MRI Segmentation (FC-DenseNet / Tiramisu)** keeps the DenseNet encoder (extracting multi-scale MRI context from $C_{\\text{in}} = 4$ input channels: T1, T2, FLAIR, T1c) and attaches a **symmetric Segmentation Decoder** using **transposed convolutions / bilinear upsampling** + **skip connections** from encoder dense blocks to recover full-resolution pixel-level logits of shape `(Batch, Classes, Height, Width)`.

### Step-by-Step Tensor Flow Through FC-DenseNet
1. **Multi-Sequence Input:** Co-registered `(4, 128, 128)` axial MRI slices enter a $3\\times 3$ stem convolution expanding to $24$ feature maps.
2. **Encoder Dense Blocks & Transitions:** Each dense block concatenates $k$ new feature maps per layer (e.g., $24 \\rightarrow 36 \\rightarrow 48$), and Transition downsampling halves spatial resolution ($128\\times 128 \\rightarrow 64\\times 64$).
3. **Bottleneck & Symmetric Decoder:** After the deepest dense block, transposed convolutions upsample spatial dimensions back to $128\\times 128$ and **concatenate skip connections** from matching encoder blocks to restore sharp tumor boundaries.
4. **Pixel-Wise Classification Head:** A $1\\times 1$ convolution projects each voxel to $4$ class probabilities (*Background, Necrotic Core, Edema, Enhancing Tumor*).
- **References:** Jégou et al., *The One Hundred Layers Tiramisu: Fully Convolutional DenseNets for Semantic Segmentation* (CVPRW, 2017); Huang et al., *Densely Connected Convolutional Networks* (CVPR, 2017)."""
            },
        ],
    },
    "dl-m4-t3-training-brain-tumor": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m4-t3-1", "title": "Brain Tumor MRI Segmentation Training & Loss Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"},
        ],
        "sections": [
            {
                "id": "dl-m4-t3-sec-1",
                "section_number": 1,
                "section_type": "training",
                "title": "MRI Dataset Pipeline, Class Imbalance, Dice Loss & Training Loop",
                "formula_latex": "\\mathcal{L}_{\\text{Dice}} = 1 - \\frac{2\\sum_{i} p_i g_i + \\epsilon}{\\sum_{i} p_i + \\sum_{i} g_i + \\epsilon}, \\qquad \\mathcal{L}_{\\text{Total}} = 0.5\\,\\mathcal{L}_{\\text{CE}} + 0.5\\,\\mathcal{L}_{\\text{Dice}}",
                "linked_diagram_id": "diag-dl-m4-t3-1",
                "content_markdown": """### MRI Dataset Preparation & Reproducibility
1. **Image–Mask Pairing & Registration:** Pair every multi-channel MRI volume `(4, H, W, D)` with its neuroradiologist-verified ground truth mask `(H, W, D)` after skull stripping, spatial registration, and isotropic voxel resampling (e.g., $1\\times 1\\times 1\\text{ mm}^3$).
2. **Per-Patient Brain Z-Score Normalization:** Normalize non-zero brain voxels to zero mean and unit variance inside each sequence.
3. **Patient-Level Split (Never Slice-Level!):** Adjacent axial slices from the same patient look nearly identical; splitting slices randomly causes severe data leakage. Split strictly by **`patient_id`** into Train / Val / Test.
4. **Synchronized Data Augmentation:** Apply identical geometric transforms (random flip, rotation, elastic deformation) to *both* the MRI slice and its segmentation mask.

### Handling Class Imbalance with Combined Loss
Because tumor voxels are tiny relative to healthy brain background, **Cross-Entropy** alone under-penalizes small tumor misses. **Soft Dice Loss** directly optimizes spatial overlap!

### Solved Dice Loss Numerical
For 4 tumor pixels with predicted probabilities $p = [0.9, 0.8, 0.2, 0.1]$ and ground truth $g = [1, 1, 0, 0]$ (with $\\epsilon = 0$):
- Intersection $\\sum p_i g_i = 0.9(1) + 0.8(1) + 0 + 0 = 1.7$
- Sum $\\sum p_i + \\sum g_i = (0.9 + 0.8 + 0.2 + 0.1) + (1 + 1 + 0 + 0) = 2.0 + 2.0 = 4.0$
- **Dice Score** $= \\frac{2(1.7)}{4.0} = 0.85$ $\\implies$ **Dice Loss** $= 1 - 0.85 = 0.15$.

### Conceptual Segmentation Training Loop & Checkpointing
During each epoch, paired MRI volumes and ground-truth masks undergo synchronized augmentation, pass forward through the encoder–decoder, and compute combined **Cross-Entropy + Soft Dice Loss** ($0.5\\,\\mathcal{L}_{\\text{CE}} + 0.5\\,\\mathcal{L}_{\\text{Dice}}$) so both per-pixel calibration and global tumor overlap improve together. Validation Dice is monitored at epoch end to save the highest-performing checkpoint and trigger early stopping on overfitting.
- **References:** Milletari et al., *V-Net: Fully Convolutional Neural Networks for Volumetric Medical Image Segmentation* (3DV, 2016); Menze et al., *BraTS Benchmark* (IEEE TMI, 2015)."""
            },
        ],
    },
    "dl-m4-t4-testing-segmented-images": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m4-t4-1", "title": "Segmentation Inference, Thresholding & Evaluation Metrics", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m4-t4-sec-1",
                "section_number": 1,
                "section_type": "numericals",
                "title": "Checkpoint Inference, Postprocessing, Metrics & Solved Numerical",
                "formula_latex": "\\text{Dice} = \\frac{2TP}{2TP + FP + FN}, \\qquad \\text{IoU (Jaccard)} = \\frac{TP}{TP + FP + FN}",
                "linked_diagram_id": "diag-dl-m4-t4-1",
                "content_markdown": """### From Checkpoint Inference to Clinical Overlay
1. **Load Best Checkpoint in Evaluation Mode:** Freeze weights, disable Dropout, and use saved BatchNorm running statistics so test-time inference is deterministic across unseen MRI volumes.
2. **Thresholding / Argmax:** Apply probability thresholding ($p \\ge 0.5$) for binary masks or argmax across class channels for multi-region tumor masks.
3. **Postprocessing:** Remove isolated tiny false-positive speckles via connected-component filtering and fill small interior holes before generating translucent color overlays on T1c/FLAIR slices.
4. **Boundary Sensitivity (Hausdorff Distance 95%):** Overlap metrics (Dice/IoU) miss thin boundary spikes; **HD95** measures the 95th-percentile surface distance (in mm) between predicted and ground-truth contours.

### Solved Pixel-Level Segmentation Evaluation Numerical
A $10\\times 10 = 100$-pixel MRI patch has ground truth tumor area ($TP + FN = 20$) and predicted tumor pixels ($TP + FP = 18$), with $TP = 15$, $FN = 5$, $FP = 3$, $TN = 77$:
1. **Dice Coefficient:** $\\frac{2(15)}{2(15) + 3 + 5} = \\frac{30}{38} \\approx 0.7895\\;(78.95\\%)$
2. **IoU (Jaccard Index):** $\\frac{15}{15 + 3 + 5} = \\frac{15}{23} \\approx 0.6522\\;(65.22\\%)$
3. **Pixel Accuracy:** $\\frac{15 + 77}{100} = 0.9200\\;(92.0\\%)$ *(Note how background $TN=77$ inflates Pixel Accuracy!)*
4. **Precision:** $\\frac{15}{15 + 3} = \\frac{15}{18} \\approx 0.8333$
5. **Recall (Sensitivity):** $\\frac{15}{15 + 5} = \\frac{15}{20} = 0.7500$

**Interpretation & Common Misconception:** Notice that Pixel Accuracy ($92.0\\%$) appears substantially higher than IoU ($65.22\\%$) because $77$ correctly predicted background pixels dominate the denominator. In medical image segmentation, **Dice and IoU are mandatory** because background dominance hides boundary errors.
- **References:** Taha & Hanbury, *Metrics for Evaluating 3D Medical Image Segmentation* (BMC Med. Imaging, 2015)."""
            },
        ],
    },
    "dl-m4-t5-hgg-classification": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m4-t5-1", "title": "MRI-Based High-Grade Glioma (HGG) Classification Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"},
        ],
        "sections": [
            {
                "id": "dl-m4-t5-sec-1",
                "section_number": 1,
                "section_type": "applications",
                "title": "Glioma Grading (HGG vs LGG), ROI Extraction & Clinical Limitations",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m4-t5-1",
                "content_markdown": """### Glioma Fundamentals & Historical vs. Contemporary Grading
Gliomas are primary brain tumors graded by aggressiveness. Historical benchmark datasets (such as BraTS) labeled scans into **Low-Grade Glioma (LGG, WHO Grades II)** and **High-Grade Glioma (HGG, WHO Grades III–IV)** based on imaging features like ring contrast enhancement, central necrosis, and irregular infiltrative margins. Contemporary WHO CNS5 guidelines integrate **histopathology and molecular markers** (such as *IDH* mutation and *1p/19q* codeletion) alongside radiology.

### Segmentation-Guided Classification Pipeline
1. **MRI Preprocessing & Tumor ROI Extraction:** Run the trained MRI segmentation network to isolate the bounding ROI around the tumor core and edema, reducing irrelevant healthy-brain background clutter.
2. **Feature Extraction & Classification:** Feed the cropped multi-sequence ROI (T1, T2, FLAIR, T1c) into a **DenseNet / 3D CNN** classifier using Global Average Pooling to output HGG vs. LGG probabilities.
3. **Evaluation:** Report AUROC, Sensitivity (catching HGG reliably), Specificity, Confusion Matrix, and predictive uncertainty (e.g., Shannon entropy over predicted probabilities).

### Worked Conceptual ROI Classification Example
Compare two segmented gliomas: **Case A** shows a thick irregular gadolinium-enhancing rim ($65\\%$ of core), central non-enhancing necrosis, and extensive FLAIR edema ($38\\text{ cm}^3$); **Case B** shows minimal enhancement ($15\\%$) and limited edema ($12\\text{ cm}^3$). An ROI-guided classifier assigns higher HGG likelihood to Case A, yet final grading still awaits surgical biopsy and *IDH* molecular testing.

**Exam Point:** **MRI findings and automated tumor segmentation alone do not definitively establish tumor grade.** Definitive glioma grading requires **histopathology and molecular/genetic testing** (e.g., IDH status)—MRI models provide non-invasive preoperative decision support only.
- **References:** Louis et al., *The 2021 WHO Classification of Tumors of the Central Nervous System* (Neuro-Oncology, 2021)."""
            },
        ],
    },
}
