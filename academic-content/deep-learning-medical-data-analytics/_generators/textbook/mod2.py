# -*- coding: utf-8 -*-
"""Module 2: Deep Learning Models (7 Hours, 7 Official Topics)."""

MODULE_2_TOPICS = {
    "dl-m2-t1-interpretation-medical-images": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m2-t1-1", "title": "Grad-CAM Explainability Generation Workflow", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/gradcam-workflow.svg"},
            {"id": "diag-dl-m2-t1-2", "title": "CNN Feature Map Extraction & Classification", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t1-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Black-Box Opacity, Explainable AI (XAI) & Local vs Global Methods",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m2-t1-1",
                "content_markdown": """Deep neural networks often contain millions of interacting weights, earning the label **black-box models** because their internal decision logic is opaque to human clinicians. **Model interpretability** and **Explainable AI (XAI)** bridge this gap so radiologists and physicians can audit *why* a prediction was made, build calibrated **clinical trust**, and catch spurious shortcuts.

### Local vs. Global Explanations
- **Global Explanations:** Describe what the model has learned across the entire dataset (e.g., SHAP summary feature rankings across an EHR cohort, or visualizing what concepts neurons in layer 4 detect).
- **Local Explanations:** Explain why the model predicted a specific outcome for *one individual patient scan* (e.g., a Grad-CAM heatmap on Patient X's chest radiograph).

### Taxonomy of Medical Image Interpretation Methods
- **Feature Visualization & Feature Maps:** Inspecting intermediate convolutional activations $A^k$ to verify early layers detect edges/lung borders and deeper layers respond to texture/nodules.
- **Saliency Maps (Input Gradients):** Compute $\\left|\\frac{\\partial y^c}{\\partial X_{i,j}}\\right|$ to see which input pixels most change class score $y^c$; often noisy in practice.
- **Class Activation Mapping (CAM):** Combines Global Average Pooling (GAP) over final feature maps with linear classifier weights, requiring architectural modification.
- **Grad-CAM (Gradient-weighted CAM):** Generalizes CAM to *any* CNN without retraining by weighting final convolutional feature maps by their average class gradients.
- **Occlusion Sensitivity:** Systematically slides a gray patch over the image and measures how much the predicted disease probability drops—intuitive and model-agnostic, though computationally slow.
- **LIME & SHAP:** Perturbation/game-theoretic local surrogates that attribute prediction shifts to superpixels (in images) or clinical variables (in EHR)."""
            },
            {
                "id": "dl-m2-t1-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Grad-CAM Mathematics, Python Demonstration & Clinical Limitations",
                "formula_latex": "\\alpha_k^c = \\frac{1}{Z} \\sum_i \\sum_j \\frac{\\partial y^c}{\\partial A_{i,j}^k}, \\qquad L_{\\text{Grad-CAM}}^c = \\text{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right)",
                "linked_diagram_id": "diag-dl-m2-t1-1",
                "content_markdown": """### Mathematical Formulation of Grad-CAM
Given a target class score $y^c$ (before Softmax) and final convolutional feature maps $A^k \\in \\mathbb{R}^{u \\times v}$ (with $Z = u \\cdot v$ spatial positions):
1. **Neuron Importance Weight $\\alpha_k^c$:** Compute the global average of the gradient of $y^c$ with respect to each spatial pixel $(i, j)$ in feature map $k$:
$$\\alpha_k^c = \\frac{1}{Z} \\sum_{i=1}^{u} \\sum_{j=1}^{v} \\frac{\\partial y^c}{\\partial A_{i,j}^k}$$
2. **Weighted Combination & ReLU:** Take a weighted sum of feature maps and apply $\\text{ReLU}$ so only features with a *positive* influence on class $c$ are retained:
$$L_{\\text{Grad-CAM}}^c = \\text{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right)$$
3. **Overlay:** Bilinearly upsample $L_{\\text{Grad-CAM}}^c$ to the original image resolution and overlay as a translucent heatmap over the anatomical scan.

```python
import numpy as np

# Educational Grad-CAM computation over 2 feature maps (3x3)
A = np.array([
    [[0.2, 0.8, 0.9], [0.1, 0.7, 0.8], [0.0, 0.2, 0.3]],  # Feature map k=0
    [[0.5, 0.1, 0.0], [0.4, 0.2, 0.1], [0.6, 0.3, 0.1]],  # Feature map k=1
])
grads = np.array([
    [[0.10, 0.40, 0.50], [0.10, 0.30, 0.40], [0.05, 0.10, 0.10]],
    [[-0.2, -0.1, 0.0], [-0.1, -0.1, 0.0], [-0.2, -0.1, 0.0]],
])

alpha = grads.mean(axis=(1, 2))               # Global average pooling of gradients
cam = np.maximum(0.0, np.tensordot(alpha, A, axes=(0, 0)))
cam_norm = cam / (cam.max() + 1e-8)

print("Channel weights alpha:", np.round(alpha, 4))
print("Normalized Grad-CAM (3x3):\\n", np.round(cam_norm, 3))
```

### Common Explanation Failures, Model Uncertainty & Clinical Safety
- **Coarse Spatial Resolution:** Final CNN feature maps (e.g., $7 \\times 7$) blur small lesions when upsampled to $512 \\times 512$.
- **Confirmation Bias & Spurious Shortcuts:** A heatmap highlighting a portable X-ray text marker (`"PORTABLE"`) instead of the lung field exposes shortcut learning; conversely, a plausible-looking heatmap does not prove causal clinical reasoning.
- **Model Uncertainty:** Even with a clean heatmap, high predictive entropy or out-of-distribution inputs require clinician review.

**Exam Point:** Highlighted heatmap regions (Grad-CAM, Saliency, LIME) are **visual decision-support aids only**—they **do not** independently establish a clinical diagnosis or replace radiologist/pathologist interpretation."""
            },
        ],
    },
    "dl-m2-t2-cnn": {
        "read_time_minutes": 50,
        "diagrams": [
            {"id": "diag-dl-m2-t2-1", "title": "Complete Convolutional Neural Network Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"},
            {"id": "diag-dl-m2-t2-2", "title": "Sliding 2D Convolution Operation & Feature Map", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/convolution-operation.svg"},
            {"id": "diag-dl-m2-t2-3", "title": "Max Pooling & Spatial Downsampling", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/max-pooling.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t2-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Images as Tensors, Convolution, Padding, Stride & Receptive Field",
                "formula_latex": "O = \\left\\lfloor \\frac{N + 2P - K}{S} \\right\\rfloor + 1, \\qquad \\text{Params} = (K_h \\cdot K_w \\cdot C_{\\text{in}} + 1) \\cdot C_{\\text{out}}",
                "linked_diagram_id": "diag-dl-m2-t2-2",
                "content_markdown": """Convolutional Neural Networks (CNNs) are specialized neural architectures designed for grid-structured data like 2D radiographs and 3D MRI volumes. Unlike flattened MLPs—which destroy 2D spatial neighborhood relationships and explode in parameter count—CNNs exploit **local receptive fields** and **weight sharing**.

### Core CNN Building Blocks
- **Images as Tensors:** A grayscale chest X-ray is a 3D tensor $(H \\times W \\times 1)$; an RGB dermatology photograph is $(H \\times W \\times 3)$; a multi-sequence brain MRI slice (T1, T2, FLAIR, T1c) is $(H \\times W \\times 4)$.
- **Filters / Kernels & Feature Maps:** A small learnable filter $(K \\times K \\times C_{\\text{in}})$ slides across the image computing dot products to produce a 2D **feature map** highlighting edges, textures, or lesion boundaries.
- **Padding ($P$):** Adding zeros around image borders (`Same` padding preserves spatial size; `Valid` uses $P=0$).
- **Stride ($S$):** Step size of the kernel; $S=2$ halves spatial width and height.
- **Receptive Field:** The region of the original input image that influences a given neuron; stacking $3 \\times 3$ conv layers expands the effective receptive field efficiently with fewer parameters.
- **Pooling (Max vs. Average):** Max pooling takes the strongest local activation (preserves sharp edges/nodule peaks), while average pooling smooths local intensity; both reduce spatial resolution and add translation invariance.
- **Batch Normalization, Flattening & Softmax:** BatchNorm stabilizes layer distributions during training; Flattening (or Global Average Pooling) converts feature maps into a vector for Fully Connected (FC) layers and **Softmax** class probabilities."""
            },
            {
                "id": "dl-m2-t2-sec-2",
                "section_number": 2,
                "section_type": "numericals",
                "title": "Five Solved CNN Numericals & Annotated Python CNN Implementation",
                "formula_latex": "(I * K)(i, j) = \\sum_{m}\\sum_{n} I(i+m, j+n)K(m, n)",
                "linked_diagram_id": "diag-dl-m2-t2-1",
                "content_markdown": """### Five Solved CNN Numerical Examples

1. **Output Feature Map Size (No Padding):** Input $N = 224 \\times 224$, kernel $K = 5$, padding $P = 0$, stride $S = 1$.
$$O = \\left\\lfloor \\frac{224 + 2(0) - 5}{1} \\right\\rfloor + 1 = 220 \\implies 220 \\times 220$$

2. **Output Feature Map Size (With Padding & Stride):** Input $N = 128 \\times 128$, $K = 3$, $P = 1$, $S = 2$.
$$O = \\left\\lfloor \\frac{128 + 2(1) - 3}{2} \\right\\rfloor + 1 = \\left\\lfloor \\frac{127}{2} \\right\\rfloor + 1 = 63 + 1 = 64 \\implies 64 \\times 64$$

3. **2D Convolution Patch Dot Product:** Compute single output cell for $3 \\times 3$ image patch $I = \\begin{bmatrix} 10 & 20 & 10 \\\\ 0 & 50 & 0 \\\\ 10 & 20 & 10 \\end{bmatrix}$ and kernel $K = \\begin{bmatrix} 0 & -1 & 0 \\\\ -1 & 4 & -1 \\\\ 0 & -1 & 0 \\end{bmatrix}$ (Laplacian edge filter).
$$(I * K) = (20)(-1) + (0)(-1) + (50)(4) + (0)(-1) + (20)(-1) = -20 + 200 - 20 = 160$$

4. **Max & Average Pooling Output Dimensions:** Input feature map $64 \\times 64 \\times 32$, pooling window $K_p = 2 \\times 2$, stride $S = 2$.
$$O_{\\text{pool}} = \\left\\lfloor \\frac{64 - 2}{2} \\right\\rfloor + 1 = 32 \\implies 32 \\times 32 \\times 32$$
*(Channels remain $32$; pooling operates independently per channel.)*

5. **CNN Trainable Parameter Count:** A `Conv2D` layer has $C_{\\text{in}} = 3$ input channels, $C_{\\text{out}} = 32$ filters of size $3 \\times 3$ with bias.
$$\\text{Params} = (3 \\times 3 \\times 3 + 1) \\times 32 = 28 \\times 32 = 896\\text{ parameters}$$

```python
import torch
import torch.nn as nn

class MedicalImageCNN(nn.Module):
    def __init__(self, num_classes: int = 2):
        super().__init__()
        # Block 1: 3x3 conv learns low-level edges -> BatchNorm -> ReLU -> MaxPool halves H,W
        self.features = nn.Sequential(
            nn.Conv2d(in_channels=1, out_channels=16, kernel_size=3, padding=1),
            nn.BatchNorm2d(16),
            nn.ReLU(),
            nn.MaxPool2d(kernel_size=2, stride=2),
            # Block 2: 32 filters combine edges into anatomical textures
            nn.Conv2d(in_channels=16, out_channels=32, kernel_size=3, padding=1),
            nn.BatchNorm2d(32),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d((1, 1)),  # Global pooling shrinks 32xHxW -> 32x1x1
        )
        # Classifier maps 32 pooled features to class logits
        self.classifier = nn.Linear(32, num_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x = self.features(x)
        x = torch.flatten(x, start_dim=1)
        return self.classifier(x)

model = MedicalImageCNN(num_classes=2)
sample_xray = torch.randn(4, 1, 128, 128)  # Batch of 4 grayscale scans
logits = model(sample_xray)
print("Output logits shape:", tuple(logits.shape))
```"""
            },
        ],
    },
    "dl-m2-t3-rnn": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m2-t3-1", "title": "Folded vs Unrolled Recurrent Neural Network", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/rnn-architecture.svg"},
            {"id": "diag-dl-m2-t3-2", "title": "LSTM Cell (Forget, Input, Output Gates)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/lstm-architecture.svg"},
            {"id": "diag-dl-m2-t3-3", "title": "GRU Cell (Update & Reset Gates)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/gru-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t3-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Sequential Data, RNN Unrolling, Sequence Topologies & BPTT",
                "formula_latex": "h_t = \\tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h), \\qquad \\hat{y}_t = \\text{softmax}(W_{hy} h_t + b_y)",
                "linked_diagram_id": "diag-dl-m2-t3-1",
                "content_markdown": """Feedforward networks assume independent fixed-length inputs and cannot natively carry memory from past time steps. **Recurrent Neural Networks (RNNs)** maintain a hidden state vector $h_t$ updated recursively at each time step $t$, making them ideal for **sequential clinical data** such as ECG waveforms, ICU vitals trajectories, and clinical note tokens.

### Sequence Input–Output Topologies
- **One-to-One:** Fixed input to fixed output (standard classifier).
- **One-to-Many:** Single image to sequence (radiology image-to-report captioning).
- **Many-to-One:** Sequence to single outcome (24-hour ICU vitals $\\rightarrow$ sepsis risk score).
- **Many-to-Many:** Sequence to sequence (token-level clinical NER tagging, or continuous bedside arrhythmia classification).

### Backpropagation Through Time (BPTT) & Gradient Pathologies
Unrolling an RNN across $T$ steps reveals shared weights $W_{hh}$ multiplied repeatedly along the chain rule:
- **Vanishing Gradients:** If singular values of $W_{hh}$ or $\\tanh'$ are $< 1$, gradients decay exponentially over long gaps, causing the RNN to forget early patient events (e.g., an allergy noted 40 steps earlier).
- **Exploding Gradients:** If singular values $> 1$, gradients blow up to `NaN`—mitigated via **gradient clipping** (`clip_grad_norm_`)."""
            },
            {
                "id": "dl-m2-t3-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "LSTM & GRU Gates, Comparison, Numerical Example & Python Code",
                "formula_latex": "f_t = \\sigma(W_f [h_{t-1}, x_t] + b_f), \\quad c_t = f_t \\odot c_{t-1} + i_t \\odot \\tilde{c}_t",
                "linked_diagram_id": "diag-dl-m2-t3-2",
                "content_markdown": """### RNN vs. LSTM vs. GRU Comparison

| Architecture | Memory Mechanism | Gates Used | Parameters | Best Healthcare Fit |
| :--- | :--- | :--- | :--- | :--- |
| **Vanilla RNN** | Single hidden state $h_t$ | None | Lowest | Very short sequences ($< 10$ steps) |
| **LSTM** | Separate cell state $c_t$ ("constant error carousel") + hidden state $h_t$ | **Forget ($f_t$), Input ($i_t$), Output ($o_t$)** | Highest ($4\\times$ RNN) | Long ICU stays, multi-year EHR trajectories, complex ECG strips |
| **GRU** | Merges cell and hidden state into $h_t$ | **Update ($z_t$), Reset ($r_t$)** | Medium ($3\\times$ RNN) | Moderate-length clinical time series with smaller datasets |

### Solved Hidden-State Numerical Example
For a 1D vanilla RNN at step $t=1$: $h_0 = 0.0$, input $x_1 = 0.5$, weights $W_{xh} = 0.8$, $W_{hh} = 0.6$, bias $b_h = 0.1$:
$$h_1 = \\tanh(0.6 \\cdot 0.0 + 0.8 \\cdot 0.5 + 0.1) = \\tanh(0.50) \\approx 0.4621$$
At step $t=2$ with $x_2 = 1.0$:
$$h_2 = \\tanh(0.6 \\cdot 0.4621 + 0.8 \\cdot 1.0 + 0.1) = \\tanh(1.1773) \\approx 0.8266$$

```python
import torch
import torch.nn as nn

class ClinicalLSTMClassifier(nn.Module):
    def __init__(self, input_features: int = 4, hidden_dim: int = 16):
        super().__init__()
        self.lstm = nn.LSTM(input_features, hidden_dim, batch_first=True)
        self.head = nn.Linear(hidden_dim, 1)

    def forward(self, seq: torch.Tensor) -> torch.Tensor:
        # seq shape: (batch, time_steps, features) e.g., (8, 24, 4) for 24h ICU vitals
        _, (h_last, _) = self.lstm(seq)
        return torch.sigmoid(self.head(h_last[-1]))

model = ClinicalLSTMClassifier()
vitals_seq = torch.randn(8, 24, 4)
print("Risk probability shape:", tuple(model(vitals_seq).shape))
```"""
            },
        ],
    },
    "dl-m2-t4-rbm": {
        "read_time_minutes": 35,
        "diagrams": [
            {"id": "diag-dl-m2-t4-1", "title": "Restricted Boltzmann Machine (Bipartite Architecture & CD-k)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/restricted-boltzmann-machine.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t4-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Energy-Based Models, RBM Architecture & Energy Equation",
                "formula_latex": "E(v, h) = -\\sum_{i} a_i v_i - \\sum_{j} b_j h_j - \\sum_{i, j} v_i W_{ij} h_j, \\qquad P(v, h) = \\frac{e^{-E(v, h)}}{Z}",
                "linked_diagram_id": "diag-dl-m2-t4-1",
                "content_markdown": """A **Restricted Boltzmann Machine (RBM)** is an undirected **energy-based generative stochastic neural network** consisting of two layers: a **visible layer** $v \\in \\{0, 1\\}^m$ (representing observed clinical inputs) and a **hidden layer** $h \\in \\{0, 1\\}^n$ (representing latent factors).

### Why "Restricted"?
- A general **Boltzmann Machine** permits all-to-all connections (visible–visible and hidden–hidden), making exact inference intractable.
- An **RBM restricts connections strictly to a bipartite graph**: every visible unit connects to every hidden unit, with **zero intra-layer connections**. This makes hidden units conditionally independent given visible units ($P(h\\mid v) = \\prod_j P(h_j\\mid v)$) and vice versa!

### Term-by-Term Explanation of the Energy Equation
$$E(v, h) = -a^T v - b^T h - v^T W h$$
- $v_i$: Binary state of visible unit $i$ (e.g., presence of symptom $i$).
- $h_j$: Binary state of latent hidden unit $j$ (e.g., underlying syndrome factor).
- $a_i, b_j$: Visible and hidden bias vectors controlling baseline activation propensity.
- $W_{ij}$: Symmetric connection weight between visible unit $i$ and hidden unit $j$.
- $Z = \\sum_{v,h} e^{-E(v,h)}$: Partition function normalizing $P(v, h) = e^{-E(v, h)} / Z$ so low-energy states have high probability."""
            },
            {
                "id": "dl-m2-t4-sec-2",
                "section_number": 2,
                "section_type": "training",
                "title": "Gibbs Sampling, Contrastive Divergence (CD-k), Healthcare Uses & Demo",
                "formula_latex": "\\Delta W_{ij} = \\eta \\left( \\langle v_i h_j \\rangle_{\\text{data}} - \\langle v_i h_j \\rangle_{\\text{recon}} \\right)",
                "linked_diagram_id": "diag-dl-m2-t4-1",
                "content_markdown": """### Training via Contrastive Divergence (CD-$k$)
Exact computation of the partition function $Z$ is exponential in size. Hinton's **Contrastive Divergence** approximates the log-likelihood gradient in 4 fast steps:
1. **Positive Phase:** Clamp training data $v^{(0)}$ and sample hidden probabilities $P(h_j=1\\mid v^{(0)}) = \\sigma(b_j + \\sum_i v_i^{(0)} W_{ij})$.
2. **Reconstruction (Gibbs Step):** Sample binary $h^{(0)}$, then reconstruct visible probabilities $v^{(1)}$ via $P(v_i=1\\mid h^{(0)}) = \\sigma(a_i + \\sum_j W_{ij} h_j^{(0)})$.
3. **Negative Phase:** Sample $h^{(1)}$ from $v^{(1)}$.
4. **Weight Update:** $\\Delta W = \\eta (v^{(0)} h^{(0)T} - v^{(1)} h^{(1)T})$.

- **Healthcare Applications & Limitations:** Unsupervised feature extraction from unlabeled MRI patches, missing-value imputation in sparse symptom questionnaires, and pretraining DBNs. Limited in modern pipelines because CD-$k$ mixes slowly on high-resolution images compared to CNNs/VAEs/Diffusion models.

```python
import numpy as np

def sigmoid(x):
    return 1.0 / (1.0 + np.exp(-x))

# Tiny 4-visible -> 2-hidden RBM Contrastive Divergence (CD-1) demonstration
rng = np.random.default_rng(7)
v0 = np.array([[1.0, 1.0, 0.0, 0.0]])  # Synthetic binary symptom vector
W = rng.normal(0, 0.1, size=(4, 2))
a = np.zeros((1, 4))
b = np.zeros((1, 2))

p_h0 = sigmoid(v0 @ W + b)
h0 = (rng.random(p_h0.shape) < p_h0).astype(float)
p_v1 = sigmoid(h0 @ W.T + a)
p_h1 = sigmoid(p_v1 @ W + b)

W_updated = W + 0.1 * (v0.T @ p_h0 - p_v1.T @ p_h1)
print("Reconstruction error:", round(float(np.mean((v0 - p_v1) ** 2)), 4))
```"""
            },
        ],
    },
    "dl-m2-t5-dbn": {
        "read_time_minutes": 35,
        "diagrams": [
            {"id": "diag-dl-m2-t5-1", "title": "Deep Belief Network (Stacked RBM Pretraining + Fine-Tuning)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/deep-belief-network.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t5-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "DBN Architecture, Stacked RBM Pretraining & Fine-Tuning",
                "formula_latex": "P(v, h^1, h^2, h^3) = P(v\\mid h^1) P(h^1\\mid h^2) P(h^2, h^3)",
                "linked_diagram_id": "diag-dl-m2-t5-1",
                "content_markdown": """A **Deep Belief Network (DBN)** is a hybrid probabilistic generative model formed by stacking multiple RBMs so that the hidden activations of one layer serve as the visible inputs for the next layer.

### Crucial Architectural Distinction
- **During Pretraining:** Layers are trained **bottom-up as individual undirected RBMs** using greedy layer-wise Contrastive Divergence (unsupervised).
- **Final DBN Probabilistic Model:** Once stacked, the **top two layers form an undirected RBM** (associative memory), while all **lower connections become directed top-down generative edges** ($h^2 \\rightarrow h^1 \\rightarrow v$).

### Two-Stage DBN Training Workflow
1. **Stage 1 — Greedy Layer-Wise Unsupervised Pretraining:** Train $\\text{RBM}_1$ on raw unlabeled medical scans/EHR vectors. Freeze $\\text{RBM}_1$ weights, transform data into $h^{(1)}$, and train $\\text{RBM}_2$ on $h^{(1)}$. Repeat upward to initialize deep weights near a good basin of attraction.
2. **Stage 2 — Supervised Fine-Tuning:** Append a Softmax/Sigmoid classification layer and fine-tune all weights end-to-end with backpropagation on labeled patient cases.

### DBN vs. RBM vs. Standard DNN

| Property | Single RBM | Deep Belief Network (DBN) | Standard DNN (MLP) |
| :--- | :--- | :--- | :--- |
| **Depth** | Shallow (1 hidden layer) | Deep (stacked hierarchy) | Deep (arbitrary layers) |
| **Initialization** | Random | Greedy unsupervised RBM pretraining | Random (Xavier / He) |
| **Directedness** | Undirected bipartite | Top 2 undirected; lower directed | Strictly directed feedforward |
| **Best Use Case** | Simple feature encoding | Scarce labeled medical data + large unlabeled pool | Large labeled datasets with BatchNorm/ReLU |

```python
import numpy as np

# Educational 2-stage greedy pretraining representation flow (shapes only)
X_unlabeled = np.random.binomial(1, 0.5, size=(10, 8)).astype(float)
W1 = np.random.normal(0, 0.1, size=(8, 4))
W2 = np.random.normal(0, 0.1, size=(4, 2))
sig = lambda z: 1.0 / (1.0 + np.exp(-z))

h1_features = sig(X_unlabeled @ W1)   # Output of RBM-1 becomes input to RBM-2
h2_features = sig(h1_features @ W2)   # Deep hierarchical representation
print("DBN hierarchical shapes:", X_unlabeled.shape, "->", h1_features.shape, "->", h2_features.shape)
```"""
            },
        ],
    },
    "dl-m2-t6-dnn": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m2-t6-1", "title": "Multilayer Deep Neural Network Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"},
            {"id": "diag-dl-m2-t6-2", "title": "Forward & Backpropagation Optimization Loop", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/backpropagation.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t6-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "DNN Depth, Width, Training Hyperparameters & Regularization",
                "formula_latex": "\\mathcal{L}_{\\text{MSE}} = \\frac{1}{N}\\sum_{i=1}^N (y_i - \\hat{y}_i)^2, \\qquad \\mathcal{L}_{\\text{BCE}} = -\\big[y\\log\\hat{y} + (1-y)\\log(1-\\hat{y})\\big]",
                "linked_diagram_id": "diag-dl-m2-t6-1",
                "content_markdown": """A **Deep Neural Network (DNN)** stacks an input layer, multiple dense hidden layers (**depth** = number of layers; **width** = neurons per layer), and a task-specific output layer.

### Training Mechanics & Regularization
- **Epoch vs. Batch Size:** An **epoch** is one full pass over the entire training cohort; **batch size** (e.g., 32 patients) is the subset processed per gradient step.
- **Learning Rate ($\\eta$) & Optimizers:** $\\eta$ scales weight updates; optimizers like **SGD with Momentum** and **Adam** adapt step sizes for faster convergence.
- **Dropout & Batch Normalization:** **Dropout** randomly zeroes hidden units (e.g., $p=0.3$) during training to prevent co-adaptation/overfitting; **BatchNorm** normalizes layer activations per mini-batch, stabilizing deep gradient flow."""
            },
            {
                "id": "dl-m2-t6-sec-2",
                "section_number": 2,
                "section_type": "numericals",
                "title": "Solved DNN Numericals (Forward, Loss, GD Update, Params) & Code",
                "formula_latex": "w_{\\text{new}} = w_{\\text{old}} - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}",
                "linked_diagram_id": "diag-dl-m2-t6-2",
                "content_markdown": """### Solved Step-by-Step Numericals
1. **Forward Propagation:** Input $x = 2.0$, weight $w = 0.4$, bias $b = 0.2$ $\\implies z = 0.4(2.0) + 0.2 = 1.0$, $\\hat{y} = \\sigma(1.0) \\approx 0.7311$.
2. **Mean Squared Error (MSE):** If $y = 1.0$, $\\mathcal{L}_{\\text{MSE}} = (1.0 - 0.7311)^2 = (0.2689)^2 \\approx 0.0723$.
3. **Binary Cross-Entropy (BCE):** For $y = 1$, $\\mathcal{L}_{\\text{BCE}} = -\\ln(0.7311) \\approx 0.3132$.
4. **Gradient Descent Weight Update:** Given $w = 0.4$, gradient $\\frac{\\partial \\mathcal{L}}{\\partial w} = -0.5378$, and $\\eta = 0.1$:
$$w_{\\text{new}} = 0.4 - (0.1)(-0.5378) = 0.4538$$
5. **Parameter Calculation:** A `10 -> 32 -> 16 -> 1` DNN has $(10\\cdot 32 + 32) + (32\\cdot 16 + 16) + (16\\cdot 1 + 1) = 352 + 528 + 17 = 897$ trainable parameters.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neural_network import MLPClassifier

X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
scaler = StandardScaler().fit(X_tr)

dnn = MLPClassifier(hidden_layer_sizes=(64, 32), activation="relu", max_iter=300, random_state=42)
dnn.fit(scaler.transform(X_tr), y_tr)
print(f"Held-out test accuracy: {dnn.score(scaler.transform(X_te), y_te):.4f}")
```"""
            },
        ],
    },
    "dl-m2-t7-gan": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m2-t7-1", "title": "Generative Adversarial Network (Adversarial Minimax Loop)", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/gan-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m2-t7-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Generative vs Discriminative, Adversarial Minimax Objective & Variants",
                "formula_latex": "\\min_G \\max_D V(D, G) = \\mathbb{E}_{x \\sim p_{\\text{data}}}[\\log D(x)] + \\mathbb{E}_{z \\sim p_z}[\\log(1 - D(G(z)))]",
                "linked_diagram_id": "diag-dl-m2-t7-1",
                "content_markdown": """- **Discriminative Models** learn $P(y\\mid x)$ to separate classes (e.g., normal vs. tumor).
- **Generative Models** learn $P(x)$ or $P(x\\mid y)$ to synthesize realistic new samples.

### GAN Components & Minimax Game
A **Generative Adversarial Network (GAN)** pits two neural networks against each other in a zero-sum game:
- **Generator $G(z)$:** Maps random latent noise $z \\sim \\mathcal{N}(0, I)$ into a synthetic image $G(z)$ trying to fool $D$.
- **Discriminator $D(x)$:** Outputs the probability that input $x$ came from real hospital scans rather than $G$.
- **Minimax Objective:** $D$ maximizes $\\log D(x) + \\log(1 - D(G(z)))$ (correctly spotting real vs. fake), while $G$ minimizes $\\log(1 - D(G(z)))$ (maximizing fake realism). At Nash equilibrium, $p_g = p_{\\text{data}}$ and $D(x) = 0.5$.

### Variants, Training Pathologies & Medical Applications
- **DCGAN:** Replaces dense layers with strided/transposed convolutions and BatchNorm for sharp 2D images.
- **Conditional GAN (cGAN):** Conditions $G(z, y)$ on class labels or segmentation masks (e.g., generating MRI with a desired tumor mask).
- **Training Challenges:** **Mode collapse** (generator produces only a few repetitive lesion patterns) and oscillating **training instability** between $G$ and $D$.
- **Medical Applications:** Data augmentation for rare diseases, CT-to-MRI cross-modality image translation, and low-dose CT / accelerated MRI image reconstruction."""
            },
            {
                "id": "dl-m2-t7-sec-2",
                "section_number": 2,
                "section_type": "safety",
                "title": "Educational GAN Demo & Ethical/Clinical Validity Boundaries",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m2-t7-1",
                "content_markdown": """```python
import torch
import torch.nn as nn

# Lightweight educational GAN step on 16-dim synthetic vectors
G = nn.Sequential(nn.Linear(8, 16), nn.ReLU(), nn.Linear(16, 16), nn.Tanh())
D = nn.Sequential(nn.Linear(16, 16), nn.LeakyReLU(0.2), nn.Linear(16, 1), nn.Sigmoid())
bce = nn.BCELoss()

real_batch = torch.randn(4, 16)
noise = torch.randn(4, 8)
fake_batch = G(noise)

d_loss = bce(D(real_batch), torch.ones(4, 1)) + bce(D(fake_batch.detach()), torch.zeros(4, 1))
g_loss = bce(D(fake_batch), torch.ones(4, 1))
print(f"Demo step -> D_loss={d_loss.item():.4f}, G_loss={g_loss.item():.4f}")
```

**Exam Point:** Synthetic medical images generated by GANs may look visually convincing yet hallucinate missing vessels or alter tumor margins. **Never claim synthetic medical images are clinically valid without quantitative radiologist evaluation and downstream diagnostic verification.**"""
            },
        ],
    },
}
