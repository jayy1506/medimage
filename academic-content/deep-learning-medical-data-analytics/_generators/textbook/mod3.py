# -*- coding: utf-8 -*-
"""Module 3: Deep Neural Network Architecture and Applications in Healthcare (7 Hours, 3 Official Topics)."""

MODULE_3_TOPICS = {
    "dl-m3-t1-dnn": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m3-t1-1", "title": "Deep Neural Network Computational Graph & Backpropagation", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/backpropagation.svg"},
            {"id": "diag-dl-m3-t1-2", "title": "Forward Propagation & Optimization Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/forward-propagation.svg"},
        ],
        "sections": [
            {
                "id": "dl-m3-t1-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Architecture Design, Initialization, Chain Rule & Optimizers",
                "formula_latex": "\\frac{\\partial \\mathcal{L}}{\\partial w_{ij}^{(1)}} = \\frac{\\partial \\mathcal{L}}{\\partial \\hat{y}} \\cdot \\frac{\\partial \\hat{y}}{\\partial z^{(2)}} \\cdot \\frac{\\partial z^{(2)}}{\\partial a^{(1)}} \\cdot \\frac{\\partial a^{(1)}}{\\partial z^{(1)}} \\cdot x_i",
                "linked_diagram_id": "diag-dl-m3-t1-1",
                "content_markdown": """Building an effective deep neural network for clinical tabular or multi-omic data requires principled choices across **depth, width, weight initialization, optimization, and regularization**—going beyond basic perceptrons to reliable end-to-end training.

### Architectural & Initialization Decisions
- **Input & Output Design:** Input neurons match normalized clinical predictors ($d_{\\text{in}}$); output design depends on the clinical task (1 linear neuron for length-of-stay regression, 1 Sigmoid for binary risk, $C$ Softmax neurons for disease staging).
- **Hidden Layer Width & Depth:** Funnel widths (e.g., `64 -> 32 -> 16`) compress high-dimensional biomarkers into compact patient risk manifolds.
- **Weight Initialization:** Zero initialization fails due to symmetry breaking! Use **He (Kaiming) initialization** ($\\text{Var}(W) = 2/n_{\\text{in}}$) with **ReLU** and **Xavier (Glorot) initialization** ($\\text{Var}(W) = 2/(n_{\\text{in}} + n_{\\text{out}})$) with **Sigmoid/Tanh** to prevent vanishing/exploding variance at epoch 0.

### Optimization Algorithms Compared
- **SGD:** $w_{t+1} = w_t - \\eta g_t$. Simple, noisy mini-batch updates can help generalization but oscillate in narrow loss valleys.
- **SGD with Momentum:** $v_t = \\beta v_{t-1} + (1 - \\beta) g_t$; accumulates velocity across consistent gradients to accelerate through plateaus.
- **Adam Optimizer:** Combines momentum ($m_t$, first moment) and RMSProp ($v_t$, adaptive per-parameter second moment) with bias correction—the standard default optimizer for clinical deep learning.

### Generalization & Hyperparameter Tuning
- **L2 Weight Decay, Dropout, and Early Stopping:** Halt training when validation loss rises for $k$ patience epochs, restoring the best checkpoint.
- **Tuning:** Search learning rate ($10^{-4}$ to $10^{-2}$), dropout rate, and hidden sizes on the **validation** split only."""
            },
            {
                "id": "dl-m3-t1-sec-2",
                "section_number": 2,
                "section_type": "numericals",
                "title": "End-to-End Solved Backpropagation Numericals & PyTorch Training Loop",
                "formula_latex": "m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\qquad v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2",
                "linked_diagram_id": "diag-dl-m3-t1-2",
                "content_markdown": """### Complete Solved Numerical (Forward -> Loss -> Backprop -> Weight Update -> Params)
Consider a 2-layer scalar network `1 -> 1 -> 1` with **ReLU** in hidden layer 1 and **Sigmoid** output:
Input $x = 1.5$, target $y = 1.0$, initial weights $w_1 = 0.5, b_1 = 0.1$, $w_2 = 0.8, b_2 = -0.2$, learning rate $\\eta = 0.1$.

1. **Forward Propagation:**
   - Hidden logit: $z_1 = w_1 x + b_1 = (0.5)(1.5) + 0.1 = 0.85$
   - Hidden activation: $a_1 = \\text{ReLU}(0.85) = 0.85$
   - Output logit: $z_2 = w_2 a_1 + b_2 = (0.8)(0.85) - 0.2 = 0.48$
   - Output probability: $\\hat{y} = \\sigma(0.48) = \\frac{1}{1 + e^{-0.48}} \\approx 0.6177$
2. **Binary Cross-Entropy Loss:**
   - $\\mathcal{L} = -\\ln(0.6177) \\approx 0.4817$
3. **Backpropagation (Chain Rule):**
   - For BCE + Sigmoid, $\\frac{\\partial \\mathcal{L}}{\\partial z_2} = \\hat{y} - y = 0.6177 - 1.0 = -0.3823$
   - Gradient wrt $w_2$: $\\frac{\\partial \\mathcal{L}}{\\partial w_2} = (\\hat{y} - y)\\cdot a_1 = (-0.3823)(0.85) \\approx -0.3250$
   - Gradient wrt $a_1$: $\\frac{\\partial \\mathcal{L}}{\\partial a_1} = (-0.3823)(0.8) = -0.3058$
   - Since $z_1 > 0$, $\\text{ReLU}'(z_1) = 1 \\implies \\frac{\\partial \\mathcal{L}}{\\partial w_1} = (-0.3058)(1)(1.5) = -0.4587$
4. **Weight Updates ($\\eta = 0.1$):**
   - $w_{2,\\text{new}} = 0.8 - (0.1)(-0.3250) = 0.8325$
   - $w_{1,\\text{new}} = 0.5 - (0.1)(-0.4587) = 0.5459$
5. **Trainable Parameter Count (`20 -> 64 -> 32 -> 1`):**
   - $(20\\cdot 64 + 64) + (64\\cdot 32 + 32) + (32\\cdot 1 + 1) = 1344 + 2080 + 33 = 3,457$ parameters.

### Conceptual Training Loop & Convergence Summary
In each training epoch, mini-batches of normalized patient records pass forward through the network, BCE loss evaluates prediction error, backpropagation computes gradients layer-by-layer via the chain rule, and Adam updates weights with L2 weight decay to curb overfitting. Training halts automatically via **early stopping** when validation loss plateaus, preserving the checkpoint with strongest generalization.
- **References:** Kingma & Ba, *Adam: A Method for Stochastic Optimization* (ICLR, 2015); He et al., *Delving Deep into Rectifiers* (ICCV, 2015)."""
            },
        ],
    },
    "dl-m3-t2-dl-architectures-healthcare": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m3-t2-1", "title": "DenseNet Dense Connectivity & Feature Reuse", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"},
            {"id": "diag-dl-m3-t2-2", "title": "ResNet, U-Net & Transformer Healthcare Architectures", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/resnet-unet-transformer.svg"},
            {"id": "diag-dl-m3-t2-3", "title": "MRI / Biomedical Segmentation Encoder-Decoder", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"},
        ],
        "sections": [
            {
                "id": "dl-m3-t2-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Comprehensive Healthcare Deep Learning Architecture Comparison",
                "formula_latex": "y_{\\text{ResNet}} = \\mathcal{F}(x) + x, \\qquad x_{\\ell}^{\\text{DenseNet}} = H_{\\ell}([x_0, x_1, \\dots, x_{\\ell-1}])",
                "linked_diagram_id": "diag-dl-m3-t2-2",
                "content_markdown": """Selecting the right neural architecture in medical AI depends directly on **data modality, dataset size, spatial/temporal structure, compute budget, and clinical interpretability requirements**.

### Master Architecture Comparison Table

| Architecture | Input Data | Core Working Principle | Healthcare Applications | Advantages | Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **MLP / DNN** | Tabular EHR, biomarkers | Dense weighted affine transforms + nonlinear activations | Mortality, readmission, sepsis risk scoring | Simple, fast, works on curated tables | Ignores spatial/temporal order |
| **CNN** | 2D/3D medical images | Local sliding kernels + pooling hierarchy | Chest X-ray screening, dermatology | Translation equivariant, parameter-efficient | Struggles with long-range global context |
| **ResNet** | 2D/3D medical scans | Residual identity skip connections ($\\mathcal{F}(x) + x$) | CheXNet-style triage, fracture detection | Trains very deep networks without gradient decay | Larger parameter count than DenseNet |
| **DenseNet** | Radiographs, MRI patches | Concatenates all prior feature maps ($[x_0, \\dots, x_{\\ell-1}]$) | CheXNet pneumonia detection, MRI classification | Strong feature reuse, compact parameters | Higher activation memory during backprop |
| **U-Net** | CT/MRI slices & volumes | Symmetric encoder–decoder + high-res skip concatenations | Brain tumor, cardiac, lung segmentation | Precise pixel-level localization with few scans | Fixed patch receptive field without attention |
| **RNN / LSTM / GRU** | ECG, ICU vitals, EHR timelines | Recurrent hidden state + gating over time steps | ICU deterioration, arrhythmia classification | Captures variable-length temporal dynamics | Sequential steps slower to parallelize |
| **Autoencoder** | High-dim EHR / images | Bottleneck encoder–decoder reconstructing inputs | Denoising low-dose CT, anomaly detection | Unsupervised representation learning | Blurs sharp anatomical textures |
| **GAN** | Latent noise + masks | Generator vs. Discriminator minimax game | Data augmentation, MRI-to-CT synthesis | Realistic visual synthesis | Mode collapse; unvalidated clinical anatomy |
| **Transformer** | Clinical text, ViT patches, EHR | Multi-head self-attention across all tokens | BioBERT NER, clinical summarization, multimodal fusion | Captures long-range dependencies cleanly | Quadratic $O(N^2)$ attention cost; data-hungry |"""
            },
            {
                "id": "dl-m3-t2-sec-2",
                "section_number": 2,
                "section_type": "applications",
                "title": "Transfer Learning, Architecture Selection & Clinical Case Studies",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m3-t2-1",
                "content_markdown": """### Transfer Learning & Architecture Selection Workflow
Because annotated medical datasets are often limited ($10^3$–$10^4$ scans rather than millions), **Transfer Learning** initializes a ResNet or DenseNet backbone with pretrained weights (e.g., ImageNet or RadImageNet), replaces the final classifier head, and either **freezes early edge detectors** (feature extraction) or **fine-tunes all layers** with a small learning rate ($10^{-4}$).

**Clinical Case:** **Case Study 1 — Thoracic Triage (DenseNet-121 + Transfer Learning):** A radiology worklist triage tool uses DenseNet-121 pretrained weights fine-tuned on frontal chest radiographs with multi-label binary cross-entropy to flag pneumothorax and pleural effusion for rapid radiologist review.

**Clinical Case:** **Case Study 2 — Automated Organ Contouring (3D U-Net):** In radiotherapy planning, a U-Net segments organs-at-risk on planning CT volumes to assist dosimetrists, who still inspect and refine every contour slice-by-slice before treatment."""
            },
        ],
    },
    "dl-m3-t3-disease-detection-xray": {
        "read_time_minutes": 45,
        "diagrams": [
            {"id": "diag-dl-m3-t3-1", "title": "Complete X-Ray Disease Detection & Grad-CAM Pipeline", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"},
            {"id": "diag-dl-m3-t3-2", "title": "Evaluation Metrics & Confusion Matrix", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"},
        ],
        "sections": [
            {
                "id": "dl-m3-t3-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "X-Ray Preprocessing, Dataset Leakage & Transfer Learning Formulations",
                "formula_latex": "\\mathcal{L}_{\\text{multi-label}} = -\\frac{1}{C}\\sum_{c=1}^{C} \\big[ y_c\\log(\\hat{y}_c) + (1-y_c)\\log(1-\\hat{y}_c) \\big]",
                "linked_diagram_id": "diag-dl-m3-t3-1",
                "content_markdown": """Chest radiography (X-ray) is the most frequently ordered medical imaging exam worldwide. Digital radiographs store 12-to-16-bit grayscale intensities (often DICOM) capturing differential X-ray attenuation across air-filled lungs, soft tissue, and dense bone.

### Dataset Preparation & Preventing Data Leakage
1. **Resizing & Normalization:** Resize radiographs consistently (e.g., $224 \\times 224$ or $512 \\times 512$) and normalize intensities to match pretrained backbone statistics.
2. **Clinically Safe Augmentation:** Apply small rotations ($\\pm 10^\\circ$), brightness/contrast jitter, and horizontal flips *only when anatomical laterality does not invalidate the label* (never horizontally flip situs inversus or dextrocardia!).
3. **Patient-Level Splitting (Mandatory!):** A single ICU patient often has 5–10 repeat daily chest X-rays. Splitting at the *image level* leaks identical anatomy, chest tubes, and ECG leads into both train and test sets—artificially inflating accuracy! Always group-split by **`patient_id`**.

### Classification Formulations
- **Binary Classification:** Single finding (Normal vs. Pneumonia) with 1 Sigmoid output.
- **Multiclass Classification:** Mutually exclusive labels (Normal vs. Bacterial vs. Viral) with Softmax.
- **Multilabel Classification:** Co-occurring thoracic findings (e.g., Cardiomegaly + Pleural Effusion + Atelectasis simultaneously) using $C$ independent **Sigmoid** outputs trained with summed BCE loss."""
            },
            {
                "id": "dl-m3-t3-sec-2",
                "section_number": 2,
                "section_type": "numericals",
                "title": "Solved X-Ray Evaluation Numerical, PyTorch Transfer Learning & Safety",
                "formula_latex": "\\text{Sensitivity} = \\frac{TP}{TP+FN}, \\quad \\text{Specificity} = \\frac{TN}{TN+FP}, \\quad F_1 = \\frac{2TP}{2TP+FP+FN}",
                "linked_diagram_id": "diag-dl-m3-t3-2",
                "content_markdown": """### Solved Chest X-Ray Triage Numerical
On an external hospital test set of **250 patients**: $TP = 54$, $FN = 6$, $FP = 20$, $TN = 170$.
- **Accuracy:** $\\frac{54 + 170}{250} = \\frac{224}{250} = 0.896\\;(89.6\\%)$
- **Precision:** $\\frac{54}{54 + 20} = \\frac{54}{74} \\approx 0.7297\\;(72.97\\%)$
- **Recall / Sensitivity:** $\\frac{54}{54 + 6} = \\frac{54}{60} = 0.900\\;(90.0\\%)$
- **Specificity:** $\\frac{170}{170 + 20} = \\frac{170}{190} \\approx 0.8947\\;(89.47\\%)$
- **F1-Score:** $\\frac{2(54)}{2(54) + 20 + 6} = \\frac{108}{134} \\approx 0.8060\\;(80.60\\%)$

### Conceptual Transfer Learning Architecture for Chest X-Rays
1. **Pretrained Feature Backbone:** Initialize a DenseNet-121 or ResNet-50 convolutional encoder with weights learned on large natural or radiographic image corpora.
2. **Classifier Head Replacement:** Replace the original 1000-class head with a compact $C$-neuron layer (e.g., $C = 3$ for Effusion, Consolidation, Pneumothorax) using independent **Sigmoid** activations for multi-label co-occurrence.
3. **Two-Phase Fine-Tuning:** First freeze early edge/texture layers while training the new clinical head; then unfreeze upper dense blocks with a small learning rate ($10^{-4}$) to adapt to radiographic contrast.

### External Validation, Dataset Bias & Clinical Safety
- **Dataset Bias:** Models frequently latch onto hospital site tokens, projection type (AP portable ICU vs. PA upright outpatient), or chest drains rather than lung parenchymal pathology. Pair predictions with **Grad-CAM** overlays and test on **external multi-center cohorts**.
- **Educational Scope Notice:** Educational models built in coursework are for learning architecture and validation methodology—**never** present an uncalibrated academic prototype as a clinically validated diagnostic device.
- **References:** Rajpurkar et al., *CheXNet: Radiologist-Level Pneumonia Detection on Chest X-Rays* (2017); Oakden-Rayner, *Exploring Large-Scale Public Medical Image Datasets* (Acad. Radiol., 2020)."""
            },
        ],
    },
}
