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
- **DenseNet-based MRI Segmentation (FC-DenseNet / Tiramisu)** keeps the DenseNet encoder (extracting multi-scale MRI context from $C_{\\text{in}} = 4$ input channels: T1, T2, FLAIR, T1c) and attaches a **symmetric Segmentation Decoder** using **transposed convolutions / bilinear upsampling** + **skip connections** from encoder dense blocks to recover full-resolution pixel-level logits `(B, C_out, H, W)`.

```python
import torch
import torch.nn as nn

class DenseLayer(nn.Module):
    def __init__(self, in_ch: int, growth_rate: int = 12):
        super().__init__()
        self.net = nn.Sequential(
            nn.BatchNorm2d(in_ch), nn.ReLU(inplace=True),
            nn.Conv2d(in_ch, growth_rate, kernel_size=3, padding=1, bias=False),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return torch.cat([x, self.net(x)], dim=1)  # Concatenate along channel axis

class MiniFCDenseNet(nn.Module):
    def __init__(self, in_mri_channels: int = 4, num_seg_classes: int = 4, k: int = 12):
        super().__init__()
        self.stem = nn.Conv2d(in_mri_channels, 24, kernel_size=3, padding=1)
        self.enc_dense = nn.Sequential(DenseLayer(24, k), DenseLayer(24 + k, k))  # -> 48 ch
        self.down = nn.MaxPool2d(2)
        self.bottleneck = DenseLayer(48, k)                                       # -> 60 ch
        self.up = nn.ConvTranspose2d(60, 32, kernel_size=2, stride=2)
        self.head = nn.Conv2d(32 + 48, num_seg_classes, kernel_size=1)            # Skip concat!

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        s0 = self.enc_dense(self.stem(x))                 # (B, 48, H, W)
        b = self.bottleneck(self.down(s0))                # (B, 60, H/2, W/2)
        u = torch.cat([self.up(b), s0], dim=1)            # (B, 80, H, W)
        return self.head(u)                               # (B, 4, H, W) pixel logits

net = MiniFCDenseNet()
mri_slice = torch.randn(2, 4, 128, 128)  # 4 sequences: T1, T2, FLAIR, T1c
print("Segmentation output mask logits:", tuple(net(mri_slice).shape))
```"""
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

```python
import torch
import torch.nn as nn

def soft_dice_loss(logits: torch.Tensor, targets: torch.Tensor, eps: float = 1e-6) -> torch.Tensor:
    probs = torch.sigmoid(logits)
    num = 2.0 * (probs * targets).sum(dim=(1, 2, 3)) + eps
    den = probs.sum(dim=(1, 2, 3)) + targets.sum(dim=(1, 2, 3)) + eps
    return (1.0 - num / den).mean()

bce = nn.BCEWithLogitsLoss()
# Example batch in a properly structured segmentation training step
logits = torch.randn(2, 1, 64, 64, requires_grad=True)
mask = torch.randint(0, 2, (2, 1, 64, 64)).float()
total_loss = 0.5 * bce(logits, mask) + 0.5 * soft_dice_loss(logits, mask)
total_loss.backward()
print("Combined BCE + Dice segmentation loss:", round(total_loss.item(), 4))
```"""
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
1. **Load Best Checkpoint (`model.eval()` + `torch.no_grad()`):** Run inference on unseen test volumes without dropout or BatchNorm updates.
2. **Thresholding / Argmax:** Apply `probs > 0.5` for binary masks or `argmax(probs, dim=1)` for multi-region tumor masks.
3. **Postprocessing:** Remove isolated tiny false-positive speckles via connected-component filtering and fill small interior holes before generating translucent color overlays on T1c/FLAIR slices.
4. **Boundary Sensitivity (Hausdorff Distance 95%):** Overlap metrics (Dice/IoU) miss thin boundary spikes; **HD95** measures the 95th-percentile surface distance (in mm) between predicted and ground-truth contours.

### Solved Pixel-Level Segmentation Evaluation Numerical
A $10\\times 10 = 100$-pixel MRI patch has ground truth tumor area ($TP + FN = 20$) and predicted tumor pixels ($TP + FP = 18$), with $TP = 15$, $FN = 5$, $FP = 3$, $TN = 77$:
1. **Dice Coefficient:** $\\frac{2(15)}{2(15) + 3 + 5} = \\frac{30}{38} \\approx 0.7895\\;(78.95\\%)$
2. **IoU (Jaccard Index):** $\\frac{15}{15 + 3 + 5} = \\frac{15}{23} \\approx 0.6522\\;(65.22\\%)$
3. **Pixel Accuracy:** $\\frac{15 + 77}{100} = 0.9200\\;(92.0\\%)$ *(Note how background $TN=77$ inflates Pixel Accuracy!)*
4. **Precision:** $\\frac{15}{15 + 3} = \\frac{15}{18} \\approx 0.8333$
5. **Recall (Sensitivity):** $\\frac{15}{15 + 5} = \\frac{15}{20} = 0.7500$

```python
import numpy as np

def evaluate_mask(pred_probs: np.ndarray, gt_mask: np.ndarray, thresh: float = 0.5):
    pred = (pred_probs >= thresh).astype(np.int32)
    gt = gt_mask.astype(np.int32)
    tp = int(np.sum((pred == 1) & (gt == 1)))
    fp = int(np.sum((pred == 1) & (gt == 0)))
    fn = int(np.sum((pred == 0) & (gt == 1)))
    tn = int(np.sum((pred == 0) & (gt == 0)))
    dice = (2 * tp) / max(2 * tp + fp + fn, 1)
    iou = tp / max(tp + fp + fn, 1)
    return {"Dice": round(dice, 4), "IoU": round(iou, 4), "PixAcc": round((tp + tn) / pred.size, 4)}

gt = np.array([[0, 1, 1], [0, 1, 1], [0, 0, 0]])
probs = np.array([[0.1, 0.9, 0.8], [0.2, 0.7, 0.3], [0.6, 0.1, 0.0]])
print(evaluate_mask(probs, gt))
```"""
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
3. **Evaluation:** Report AUROC, Sensitivity (catching HGG reliably), Specificity, Confusion Matrix, and predictive uncertainty.

```python
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, roc_auc_score

# Educational classifier using ROI-derived imaging features [enhancing_ratio, edema_vol, texture_entropy]
rng = np.random.default_rng(42)
X_roi = np.vstack([
    rng.normal([0.15, 12.0, 2.1], 0.3, size=(30, 3)),  # Synthetic LGG-like ROI features
    rng.normal([0.65, 38.0, 4.3], 0.4, size=(30, 3)),  # Synthetic HGG-like ROI features
])
y_grade = np.array([0]*30 + [1]*30)

clf = LogisticRegression().fit(X_roi[:40], y_grade[:40])
probs = clf.predict_proba(X_roi[40:])[:, 1]
print("Test AUROC:", round(roc_auc_score(y_grade[40:], probs), 4))
print("Confusion Matrix:\\n", confusion_matrix(y_grade[40:], (probs >= 0.5).astype(int)))
```

**Exam Point:** **MRI findings and automated tumor segmentation alone do not definitively establish tumor grade.** Definitive glioma grading requires **histopathology and molecular/genetic testing** (e.g., IDH status)—MRI models provide non-invasive preoperative decision support only."""
            },
        ],
    },
}
