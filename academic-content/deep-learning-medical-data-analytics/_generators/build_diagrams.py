"""Generates 25 accessible, light/dark-compatible SVG diagrams for AIDS 12804.1."""
from pathlib import Path
import html

OUT_DIR = Path(__file__).resolve().parent.parent / "assets" / "diagrams"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def svg_wrap(title: str, desc: str, body: str, width: int = 760, height: int = 340) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
        f'role="img" aria-labelledby="title desc" style="width:100%;height:auto;font-family:system-ui,sans-serif;color:#0f172a">\n'
        f'  <title id="title">{html.escape(title)}</title>\n'
        f'  <desc id="desc">{html.escape(desc)}</desc>\n'
        f'  <defs>\n'
        f'    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">\n'
        f'      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />\n'
        f'    </marker>\n'
        f'  </defs>\n'
        f'  <rect x="2" y="2" width="{width-4}" height="{height-4}" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />\n'
        f'  <text x="{width//2}" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">{html.escape(title)}</text>\n'
        f'{body}\n'
        f'</svg>\n'
    )


def box(x: int, y: int, w: int, h: int, label: str, sub: str = "", fill: str = "#e0f2fe", stroke: str = "#0284c7") -> str:
    cx = x + w // 2
    cy = y + h // 2 - (7 if sub else 0)
    parts = [
        f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="2" />',
        f'  <text x="{cx}" y="{cy + 4}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">{html.escape(label)}</text>',
    ]
    if sub:
        parts.append(f'  <text x="{cx}" y="{cy + 22}" text-anchor="middle" font-size="11" fill="#334155">{html.escape(sub)}</text>')
    return "\n".join(parts)


def arrow(x1: int, y1: int, x2: int, y2: int, label: str = "") -> str:
    s = f'  <line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow)" />'
    if label:
        mx, my = (x1 + x2) // 2, (y1 + y2) // 2 - 8
        s += f'\n  <text x="{mx}" y="{my}" text-anchor="middle" font-size="11" font-weight="600" fill="#0369a1">{html.escape(label)}</text>'
    return s


def pipeline(filename: str, title: str, desc: str, stages: list[tuple[str, str]]) -> None:
    n = len(stages)
    margin = 30
    gap = 36
    w = (760 - 2 * margin - (n - 1) * gap) // n
    y, h = 115, 110
    elems = []
    colors = [("#e0f2fe", "#0284c7"), ("#ede9fe", "#7c3aed"), ("#dcfce7", "#16a34a"), ("#fef3c7", "#d97706"), ("#fce7f3", "#db2777")]
    for i, (lbl, sub) in enumerate(stages):
        x = margin + i * (w + gap)
        fill, stroke = colors[i % len(colors)]
        elems.append(box(x, y, w, h, lbl, sub, fill, stroke))
        if i < n - 1:
            elems.append(arrow(x + w, y + h // 2, x + w + gap - 2, y + h // 2))
    (OUT_DIR / filename).write_text(svg_wrap(title, desc, "\n".join(elems)), encoding="utf-8")


def main() -> None:
    # 1. AI / ML / DL hierarchy (concentric)
    b1 = (
        '  <ellipse cx="380" cy="185" rx="290" ry="120" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />\n'
        '  <text x="380" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">Artificial Intelligence (AI) — Rule-based &amp; Learning Systems</text>\n'
        '  <ellipse cx="380" cy="202" rx="220" ry="86" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" />\n'
        '  <text x="380" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">Machine Learning (ML) — Statistical Pattern Learning</text>\n'
        '  <ellipse cx="380" cy="220" rx="145" ry="52" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />\n'
        '  <text x="380" y="216" text-anchor="middle" font-size="14" font-weight="700" fill="#14532d">Deep Learning (DL)</text>\n'
        '  <text x="380" y="236" text-anchor="middle" font-size="11" fill="#166534">Multi-layer Representation Learning</text>'
    )
    (OUT_DIR / "ai-ml-dl-hierarchy.svg").write_text(
        svg_wrap("AI, Machine Learning, and Deep Learning Hierarchy", "Nested Venn diagram showing AI containing ML containing Deep Learning.", b1),
        encoding="utf-8",
    )

    # 2. Artificial Neuron
    b2 = "\n".join([
        box(40, 75, 110, 48, "Input x1", "Weight w1"),
        box(40, 150, 110, 48, "Input x2", "Weight w2"),
        box(40, 225, 110, 48, "Input x3", "Weight w3"),
        box(240, 130, 145, 90, "Weighted Sum", "z = sum(wi*xi) + b", "#ede9fe", "#7c3aed"),
        box(445, 130, 135, 90, "Activation f(z)", "ReLU / Sigmoid", "#dcfce7", "#16a34a"),
        box(630, 145, 90, 60, "Output y_hat", "Prediction", "#fef3c7", "#d97706"),
        arrow(150, 99, 240, 160, "w1"),
        arrow(150, 174, 240, 175, "w2"),
        arrow(150, 249, 240, 190, "w3"),
        arrow(385, 175, 445, 175, "z"),
        arrow(580, 175, 630, 175, "a"),
    ])
    (OUT_DIR / "artificial-neuron.svg").write_text(
        svg_wrap("Artificial Neuron Computation Model", "Inputs multiplied by weights, summed with bias, passed through activation function.", b2),
        encoding="utf-8",
    )

    # Remaining 23 diagrams via clean structured stage/architecture generators
    specs = [
        ("artificial-neural-network.svg", "Artificial Neural Network (MLP)", "Input layer, hidden layer, and output layer fully connected.", [("Input Layer", "Clinical Features x"), ("Hidden Layer", "Dense + Activation"), ("Output Layer", "Risk Score y_hat")]),
        ("deep-neural-network.svg", "Deep Neural Network (DNN)", "Multiple stacked hidden layers extracting hierarchical features.", [("Input Layer", "Raw / Tabular Data"), ("Hidden L1-L2", "Low-level Features"), ("Hidden L3-L4", "High-level Abstractions"), ("Output Head", "Softmax / Sigmoid")]),
        ("cnn-architecture.svg", "Convolutional Neural Network (CNN)", "Feature extraction via conv/pool blocks followed by dense classifier.", [("Input Image", "H x W x C"), ("Conv + ReLU", "Feature Maps"), ("Pooling", "Spatial Downsampling"), ("Flatten + FC", "Diagnosis Logits")]),
        ("convolution-operation.svg", "2D Convolution Operation", "Kernel sliding over input patch with dot product.", [("Input Patch", "3x3 Pixel Region"), ("Filter Kernel", "Learnable Weights K"), ("Elementwise Prod", "Sum + Bias b"), ("Feature Map", "Output Pixel")]),
        ("max-pooling.svg", "2x2 Max Pooling (Stride 2)", "Retains maximum activation in each 2x2 window.", [("4x4 Feature Map", "Spatial Activations"), ("2x2 Window", "Max Selection"), ("2x2 Output", "Translation Invariance")]),
        ("rnn-architecture.svg", "Recurrent Neural Network (RNN)", "Sequential hidden state recurrence across time steps.", [("Step t-1", "x_{t-1}, h_{t-1}"), ("Step t", "h_t = tanh(Wh+Ux)"), ("Step t+1", "x_{t+1}, h_{t+1}"), ("Sequence Out", "Clinical Trend")]),
        ("lstm-architecture.svg", "Long Short-Term Memory (LSTM) Cell", "Forget, input, and output gates controlling cell state.", [("Forget Gate", "f_t = sig(Wf[h,x])"), ("Input Gate", "i_t & candidate C~_t"), ("Cell State", "C_t = f*C_{t-1} + i*C~"), ("Output Gate", "h_t = o_t * tanh(C_t)")]),
        ("gru-architecture.svg", "Gated Recurrent Unit (GRU)", "Update and reset gates merging cell and hidden state.", [("Reset Gate r_t", "Controls past memory"), ("Update Gate z_t", "Blend old vs new"), ("Candidate h~_t", "tanh(W[r*h, x])"), ("Hidden State h_t", "(1-z)*h + z*h~")]),
        ("restricted-boltzmann-machine.svg", "Restricted Boltzmann Machine (RBM)", "Bipartite undirected visible and hidden layers.", [("Visible Units v", "Observed Data"), ("Symmetric Weights W", "No intra-layer edges"), ("Hidden Units h", "Latent Factors")]),
        ("deep-belief-network.svg", "Deep Belief Network (DBN)", "Stacked RBMs pretrained layer-wise and fine-tuned.", [("Visible Layer", "Input Vector"), ("RBM Stack 1", "Greedy Pretraining"), ("RBM Stack 2", "Higher Features"), ("Fine-Tune Head", "Supervised Classifier")]),
        ("gan-architecture.svg", "Generative Adversarial Network (GAN)", "Minimax game between Generator and Discriminator.", [("Latent Noise z", "Prior p(z)"), ("Generator G(z)", "Synthetic Scan"), ("Discriminator D", "Real vs Synthetic"), ("Adversarial Loss", "Updates G & D")]),
        ("forward-propagation.svg", "Forward Propagation Flow", "Layer-by-layer affine and activation computation to loss.", [("Input X", "Batch Features"), ("Affine z=WX+b", "Linear Transform"), ("Activation a=f(z)", "Non-linearity"), ("Loss L(y, y_hat)", "Scalar Error")]),
        ("backpropagation.svg", "Backpropagation Gradient Flow", "Chain-rule gradients flowing backward to update weights.", [("Loss L", "dL/dy_hat"), ("Output Grad", "dL/dz_L"), ("Hidden Grads", "Chain Rule dL/dW"), ("Optimizer Step", "W <- W - eta*grad")]),
        ("xray-disease-detection-pipeline.svg", "X-Ray Disease Detection Pipeline", "End-to-end chest radiograph deep learning classification workflow.", [("Chest X-Ray", "DICOM / PNG"), ("Preprocessing", "Resize & Normalize"), ("Backbone CNN", "ResNet / DenseNet"), ("Probabilities", "Thoracic Findings")]),
        ("gradcam-workflow.svg", "Grad-CAM Explainability Workflow", "Global average pooling of target class gradients over last conv maps.", [("Input Scan", "Forward Pass"), ("Last Conv Maps A^k", "Spatial Features"), ("Class Gradient", "dy^c / dA^k"), ("Heatmap Overlay", "ReLU(sum alpha_k A^k)")]),
        ("densenet-dense-connections.svg", "DenseNet Dense Block Connections", "Each layer receives concatenated feature maps from all preceding layers.", [("Layer L0", "x0 Features"), ("Layer L1", "H1([x0])"), ("Layer L2", "H2([x0, x1])"), ("Layer L3", "H3([x0, x1, x2])")]),
        ("mri-segmentation-architecture.svg", "DenseNet-Based MRI Segmentation Architecture", "Dense encoder coupled with upsampling decoder and skip connections.", [("MRI Slice", "T1/T2/FLAIR"), ("Dense Encoder", "Multi-scale Features"), ("Skip Connections", "Spatial Detail"), ("Decoder Head", "Pixel Mask y_hat")]),
        ("brain-tumor-segmentation-pipeline.svg", "Brain Tumor Segmentation Pipeline", "MRI preprocessing, 2D/3D CNN segmentation, and Dice evaluation.", [("Multimodal MRI", "T1, T1ce, T2, FLAIR"), ("Preprocess", "Skull-strip & Z-norm"), ("Seg Network", "Encoder-Decoder"), ("Tumor Mask + Metrics", "Dice & IoU")]),
        ("ehr-data-processing-architecture.svg", "EHR Data Processing Architecture", "Ingestion of structured codes, vitals, and unstructured clinical notes.", [("Raw EHR Sources", "ICD, Labs, Notes"), ("De-ID & Cleaning", "Impute & Normalize"), ("Representation", "Embeddings / Time-seq"), ("Risk Prediction", "Clinical Decision Support")]),
        ("nlp-clinical-extraction.svg", "NLP Clinical Information Extraction", "Tokenization, clinical NER, relation extraction, and coding.", [("Clinical Note", "Unstructured Text"), ("Tokenization", "Subword / Sentence"), ("Clinical NER", "Disease / Drug / Dose"), ("Structured Output", "ICD / SNOMED Concepts")]),
        ("healthcare-sensor-architecture.svg", "Healthcare Sensor Architecture", "Physiological sensing, ADC conditioning, filtering, and telemetry.", [("Biosensors", "Temp, SpO2, Weight"), ("Signal Conditioning", "Amplify & ADC"), ("Edge Filter", "Noise Removal"), ("Telemetry Stream", "MQTT / HTTPS")]),
        ("iiot-healthcare-integration.svg", "Industrial IoT (IIoT) Healthcare Integration", "Edge gateway, cloud ingestion, ML inference, and clinical alerts.", [("Ward Sensors", "Edge Devices"), ("IoT Gateway", "Secure Aggregation"), ("Cloud ML Engine", "Anomaly Detection"), ("Clinician Alert", "Escalation Dashboard")]),
        ("patient-monitoring-system.svg", "Smart Patient Health Monitoring System", "Continuous vitals acquisition, ML risk scoring, and clinician dashboard.", [("Patient Vitals", "HR, SpO2, Temp, Wt"), ("Stream Buffer", "Windowed Features"), ("ML Risk Model", "Early Warning Score"), ("Live Dashboard", "Trends & Alerts")]),
    ]
    for fn, title, desc, stages in specs:
        pipeline(fn, title, desc, stages)

    print(f"Generated {len(list(OUT_DIR.glob('*.svg')))} SVG diagrams in {OUT_DIR}")


if __name__ == "__main__":
    main()
