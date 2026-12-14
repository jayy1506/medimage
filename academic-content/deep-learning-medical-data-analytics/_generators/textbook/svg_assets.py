# -*- coding: utf-8 -*-
"""Generate crisp educational SVG diagrams missing from the initial DLMDA asset set."""

from pathlib import Path


def _svg_wrapper(title: str, subtitle: str, body: str, width: int = 860, height: int = 420) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-label="{title}">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0B2545"/>
    </marker>
    <style>
      .bg {{ fill: #F8FAFC; }}
      .card {{ fill: #FFFFFF; stroke: #CBD5E1; stroke-width: 1.5; rx: 12; }}
      .navy {{ fill: #0B2545; }}
      .cyan {{ fill: #0077B6; }}
      .purple {{ fill: #662D91; }}
      .teal {{ fill: #0D9488; }}
      .amber {{ fill: #D97706; }}
      .rose {{ fill: #E11D48; }}
      .title {{ font: 700 18px system-ui, -apple-system, sans-serif; fill: #0B2545; }}
      .sub {{ font: 500 12px system-ui, -apple-system, sans-serif; fill: #475569; }}
      .lbl {{ font: 700 13px system-ui, -apple-system, sans-serif; fill: #FFFFFF; }}
      .darklbl {{ font: 700 12px system-ui, -apple-system, sans-serif; fill: #0F172A; }}
      .small {{ font: 500 11px system-ui, -apple-system, sans-serif; fill: #334155; }}
      .edge {{ stroke: #0B2545; stroke-width: 2; fill: none; marker-end: url(#arrow); }}
    </style>
  </defs>
  <rect class="bg" x="0" y="0" width="{width}" height="{height}" rx="16"/>
  <text x="28" y="34" class="title">{title}</text>
  <text x="28" y="54" class="sub">{subtitle}</text>
  {body}
</svg>
"""


SVG_DIAGRAMS = {
    "biological-vs-artificial-neuron.svg": _svg_wrapper(
        "Biological Neuron vs. Artificial Neuron (Perceptron)",
        "Structural and functional analogy from synaptic inputs to weighted activation output",
        """
  <rect class="card" x="28" y="76" width="380" height="312" rx="12"/>
  <text x="48" y="102" class="darklbl">Biological Neuron</text>
  <circle cx="150" cy="220" r="44" fill="#E0F2FE" stroke="#0077B6" stroke-width="2.5"/>
  <text x="150" y="216" text-anchor="middle" class="darklbl">Soma</text>
  <text x="150" y="232" text-anchor="middle" class="small">(Cell Body)</text>
  <line x1="64" y1="170" x2="112" y2="198" class="edge"/>
  <line x1="64" y1="220" x2="106" y2="220" class="edge"/>
  <line x1="64" y1="270" x2="112" y2="242" class="edge"/>
  <text x="48" y="156" class="small">Dendrites &amp; Synapses</text>
  <line x1="194" y1="220" x2="340" y2="220" class="edge"/>
  <text x="268" y="208" text-anchor="middle" class="small">Axon (Action Potential)</text>
  <text x="218" y="356" text-anchor="middle" class="small">Fires when electrochemical potential exceeds threshold</text>

  <rect class="card" x="452" y="76" width="380" height="312" rx="12"/>
  <text x="472" y="102" class="darklbl">Artificial Neuron</text>
  <rect x="472" y="154" width="56" height="28" rx="6" class="cyan"/><text x="500" y="172" text-anchor="middle" class="lbl">x1, w1</text>
  <rect x="472" y="206" width="56" height="28" rx="6" class="cyan"/><text x="500" y="224" text-anchor="middle" class="lbl">x2, w2</text>
  <rect x="472" y="258" width="56" height="28" rx="6" class="cyan"/><text x="500" y="276" text-anchor="middle" class="lbl">x3, w3</text>
  <circle cx="626" cy="220" r="38" fill="#F3E8FF" stroke="#662D91" stroke-width="2.5"/>
  <text x="626" y="216" text-anchor="middle" class="darklbl">Sum + b</text>
  <text x="626" y="232" text-anchor="middle" class="small">z = Wx + b</text>
  <rect x="706" y="198" width="102" height="44" rx="8" class="navy"/>
  <text x="757" y="218" text-anchor="middle" class="lbl">f(z)</text>
  <text x="757" y="234" text-anchor="middle" class="lbl">ReLU / Sigmoid</text>
  <line x1="528" y1="168" x2="592" y2="202" class="edge"/>
  <line x1="528" y1="220" x2="588" y2="220" class="edge"/>
  <line x1="528" y1="272" x2="592" y2="238" class="edge"/>
  <line x1="664" y1="220" x2="706" y2="220" class="edge"/>
  <text x="642" y="356" text-anchor="middle" class="small">Output y_hat = f(sum(w_i * x_i) + b)</text>
        """
    ),
    "ml-workflow-confusion-matrix.svg": _svg_wrapper(
        "Healthcare Machine Learning Workflow & Confusion Matrix",
        "Patient-level splitting, model fitting, and clinical evaluation metrics",
        """
  <rect x="28" y="92" width="142" height="58" rx="10" class="navy"/><text x="99" y="118" text-anchor="middle" class="lbl">1. Patient Data</text><text x="99" y="135" text-anchor="middle" class="lbl">EHR / Labs</text>
  <line x1="170" y1="121" x2="206" y2="121" class="edge"/>
  <rect x="206" y="92" width="166" height="58" rx="10" class="cyan"/><text x="289" y="118" text-anchor="middle" class="lbl">2. Patient-Level Split</text><text x="289" y="135" text-anchor="middle" class="lbl">Train / Val / Test</text>
  <line x1="372" y1="121" x2="408" y2="121" class="edge"/>
  <rect x="408" y="92" width="174" height="58" rx="10" class="purple"/><text x="495" y="118" text-anchor="middle" class="lbl">3. Model Training</text><text x="495" y="135" text-anchor="middle" class="lbl">LogReg / RF / SVM</text>
  <line x1="582" y1="121" x2="618" y2="121" class="edge"/>
  <rect x="618" y="92" width="212" height="58" rx="10" class="teal"/><text x="724" y="118" text-anchor="middle" class="lbl">4. Clinical Evaluation</text><text x="724" y="135" text-anchor="middle" class="lbl">Sensitivity, Spec, F1</text>

  <rect class="card" x="28" y="182" width="802" height="206" rx="12"/>
  <text x="52" y="210" class="darklbl">Confusion Matrix (Actual vs. Predicted)</text>
  <rect x="210" y="230" width="145" height="62" rx="6" fill="#DCFCE7" stroke="#16A34A"/><text x="282" y="258" text-anchor="middle" class="darklbl">TP (True Pos)</text><text x="282" y="276" text-anchor="middle" class="small">Disease Caught</text>
  <rect x="365" y="230" width="145" height="62" rx="6" fill="#FEE2E2" stroke="#DC2626"/><text x="437" y="258" text-anchor="middle" class="darklbl">FN (False Neg)</text><text x="437" y="276" text-anchor="middle" class="small">Missed Case!</text>
  <rect x="210" y="302" width="145" height="62" rx="6" fill="#FEF3C7" stroke="#D97706"/><text x="282" y="330" text-anchor="middle" class="darklbl">FP (False Pos)</text><text x="282" y="348" text-anchor="middle" class="small">False Alarm</text>
  <rect x="365" y="302" width="145" height="62" rx="6" fill="#DBEAFE" stroke="#2563EB"/><text x="437" y="330" text-anchor="middle" class="darklbl">TN (True Neg)</text><text x="437" y="348" text-anchor="middle" class="small">Healthy Cleared</text>
  <text x="545" y="254" class="darklbl">Sensitivity = TP / (TP + FN)</text>
  <text x="545" y="282" class="darklbl">Specificity = TN / (TN + FP)</text>
  <text x="545" y="310" class="darklbl">Precision = TP / (TP + FP)</text>
  <text x="545" y="338" class="darklbl">F1 = 2 * Prec * Rec / (Prec + Rec)</text>
        """
    ),
    "resnet-unet-transformer.svg": _svg_wrapper(
        "Core Healthcare Deep Architectures: ResNet, U-Net & Transformer",
        "Identity skip blocks (classification), encoder-decoder skips (segmentation), self-attention (text/EHR)",
        """
  <rect class="card" x="28" y="80" width="248" height="304" rx="12"/>
  <text x="152" y="108" text-anchor="middle" class="darklbl">ResNet Residual Block</text>
  <rect x="92" y="138" width="120" height="44" rx="8" class="cyan"/><text x="152" y="165" text-anchor="middle" class="lbl">Conv -> BN -> ReLU</text>
  <rect x="92" y="214" width="120" height="44" rx="8" class="cyan"/><text x="152" y="241" text-anchor="middle" class="lbl">Conv -> BN</text>
  <path d="M 152 120 L 242 120 L 242 294 L 170 294" class="edge"/>
  <circle cx="152" cy="294" r="18" class="navy"/><text x="152" y="299" text-anchor="middle" class="lbl">+</text>
  <text x="152" y="352" text-anchor="middle" class="small">y = F(x) + x prevents vanishing gradients</text>

  <rect class="card" x="304" y="80" width="252" height="304" rx="12"/>
  <text x="430" y="108" text-anchor="middle" class="darklbl">U-Net Encoder-Decoder</text>
  <rect x="328" y="138" width="76" height="40" rx="8" class="navy"/><text x="366" y="162" text-anchor="middle" class="lbl">Enc 1</text>
  <rect x="348" y="204" width="76" height="40" rx="8" class="navy"/><text x="386" y="228" text-anchor="middle" class="lbl">Enc 2</text>
  <rect x="388" y="270" width="84" height="38" rx="8" class="purple"/><text x="430" y="293" text-anchor="middle" class="lbl">Bottleneck</text>
  <rect x="456" y="138" width="76" height="40" rx="8" class="teal"/><text x="494" y="162" text-anchor="middle" class="lbl">Dec 1</text>
  <rect x="436" y="204" width="76" height="40" rx="8" class="teal"/><text x="474" y="228" text-anchor="middle" class="lbl">Dec 2</text>
  <line x1="404" y1="158" x2="456" y2="158" class="edge"/>
  <line x1="424" y1="224" x2="436" y2="224" class="edge"/>
  <text x="430" y="352" text-anchor="middle" class="small">Skip concatenations preserve lesion borders</text>

  <rect class="card" x="584" y="80" width="248" height="304" rx="12"/>
  <text x="708" y="108" text-anchor="middle" class="darklbl">Transformer Self-Attention</text>
  <rect x="614" y="142" width="188" height="44" rx="8" class="purple"/><text x="708" y="169" text-anchor="middle" class="lbl">Queries (Q), Keys (K), Values (V)</text>
  <rect x="614" y="216" width="188" height="48" rx="8" class="amber"/><text x="708" y="244" text-anchor="middle" class="lbl">Softmax(QK^T / sqrt(d)) V</text>
  <line x1="708" y1="186" x2="708" y2="216" class="edge"/>
  <text x="708" y="352" text-anchor="middle" class="small">Global context for BioBERT &amp; EHR events</text>
        """
    ),
    "mri-sequences-segmentation.svg": _svg_wrapper(
        "Multi-Sequence Brain MRI Input Channels & Tumor Segmentation Mask",
        "Four co-registered MRI sequences (T1, T2, FLAIR, T1c) mapped to pixel-level tumor labels",
        """
  <rect class="card" x="28" y="88" width="136" height="120" rx="10"/><rect x="48" y="104" width="96" height="68" rx="8" fill="#1E293B"/><text x="96" y="142" text-anchor="middle" class="lbl">T1w</text><text x="96" y="194" text-anchor="middle" class="small">Anatomy</text>
  <rect class="card" x="180" y="88" width="136" height="120" rx="10"/><rect x="200" y="104" width="96" height="68" rx="8" fill="#334155"/><text x="248" y="142" text-anchor="middle" class="lbl">T2w</text><text x="248" y="194" text-anchor="middle" class="small">Whole Fluid</text>
  <rect class="card" x="28" y="226" width="136" height="120" rx="10"/><rect x="48" y="242" width="96" height="68" rx="8" fill="#0F172A"/><text x="96" y="280" text-anchor="middle" class="lbl">FLAIR</text><text x="96" y="332" text-anchor="middle" class="small">Edema (CSF Dark)</text>
  <rect class="card" x="180" y="226" width="136" height="120" rx="10"/><rect x="200" y="242" width="96" height="68" rx="8" fill="#475569"/><text x="248" y="280" text-anchor="middle" class="lbl">T1c (Gad)</text><text x="248" y="332" text-anchor="middle" class="small">Enhancing Rim</text>
  <line x1="330" y1="216" x2="394" y2="216" class="edge"/>
  <rect x="394" y="162" width="194" height="108" rx="12" class="navy"/>
  <text x="491" y="206" text-anchor="middle" class="lbl">4-Channel Encoder-Decoder</text>
  <text x="491" y="228" text-anchor="middle" class="lbl">(FC-DenseNet / U-Net)</text>
  <line x1="588" y1="216" x2="640" y2="216" class="edge"/>
  <rect class="card" x="640" y="114" width="190" height="206" rx="12"/>
  <text x="735" y="142" text-anchor="middle" class="darklbl">Predicted Mask</text>
  <rect x="676" y="158" width="118" height="110" rx="10" fill="#0F172A"/>
  <circle cx="735" cy="212" r="34" fill="#F59E0B" opacity="0.85"/>
  <circle cx="735" cy="212" r="20" fill="#EF4444"/>
  <circle cx="735" cy="212" r="10" fill="#38BDF8"/>
  <text x="735" y="294" text-anchor="middle" class="small">Red: Enhancing | Amber: Edema</text>
        """
    ),
    "ehr-multimodal-fusion.svg": _svg_wrapper(
        "Multimodal Deep EHR Representation & Temporal Attention",
        "Fusing structured codes, irregular lab time-series, and clinical notes into patient embeddings",
        """
  <rect x="28" y="96" width="210" height="58" rx="10" class="cyan"/><text x="133" y="122" text-anchor="middle" class="lbl">ICD / RxNorm Codes</text><text x="133" y="140" text-anchor="middle" class="lbl">Multi-Hot -> Embedding</text>
  <rect x="28" y="182" width="210" height="58" rx="10" class="navy"/><text x="133" y="208" text-anchor="middle" class="lbl">Vitals &amp; Labs (Irregular)</text><text x="133" y="226" text-anchor="middle" class="lbl">LSTM / Time-Decay</text>
  <rect x="28" y="268" width="210" height="58" rx="10" class="purple"/><text x="133" y="294" text-anchor="middle" class="lbl">Clinical Notes</text><text x="133" y="312" text-anchor="middle" class="lbl">BioBERT Encoder</text>
  <line x1="238" y1="125" x2="348" y2="200" class="edge"/>
  <line x1="238" y1="211" x2="348" y2="211" class="edge"/>
  <line x1="238" y1="297" x2="348" y2="222" class="edge"/>
  <rect x="348" y="168" width="204" height="86" rx="12" class="teal"/>
  <text x="450" y="204" text-anchor="middle" class="lbl">Temporal Attention &amp;</text>
  <text x="450" y="226" text-anchor="middle" class="lbl">Multimodal Fusion</text>
  <line x1="552" y1="211" x2="616" y2="211" class="edge"/>
  <rect class="card" x="616" y="140" width="214" height="142" rx="12"/>
  <text x="723" y="176" text-anchor="middle" class="darklbl">Patient Representation z</text>
  <text x="723" y="206" text-anchor="middle" class="small">- 30-Day Readmission Risk</text>
  <text x="723" y="228" text-anchor="middle" class="small">- Sepsis Early Warning</text>
  <text x="723" y="250" text-anchor="middle" class="small">- Cosine / AUROC Eval</text>
        """
    ),
    "wheatstone-hx711.svg": _svg_wrapper(
        "Weight Sensor Architecture: Load Cell, Wheatstone Bridge & HX711",
        "Converting microvolt strain-gauge bridge output into calibrated digital mass readings",
        """
  <rect x="28" y="156" width="160" height="84" rx="10" class="navy"/><text x="108" y="192" text-anchor="middle" class="lbl">Load Cell Beam</text><text x="108" y="212" text-anchor="middle" class="lbl">4 Strain Gauges</text>
  <line x1="188" y1="198" x2="238" y2="198" class="edge"/>
  <rect x="238" y="142" width="174" height="112" rx="10" class="cyan"/><text x="325" y="182" text-anchor="middle" class="lbl">Wheatstone Bridge</text><text x="325" y="204" text-anchor="middle" class="lbl">Differential mV</text><text x="325" y="224" text-anchor="middle" class="lbl">(Temp Compensated)</text>
  <line x1="412" y1="198" x2="462" y2="198" class="edge"/>
  <rect x="462" y="142" width="174" height="112" rx="10" class="purple"/><text x="549" y="182" text-anchor="middle" class="lbl">HX711 Module</text><text x="549" y="204" text-anchor="middle" class="lbl">128x PGA +</text><text x="549" y="224" text-anchor="middle" class="lbl">24-Bit ADC</text>
  <line x1="636" y1="198" x2="682" y2="198" class="edge"/>
  <rect x="682" y="156" width="148" height="84" rx="10" class="teal"/><text x="756" y="192" text-anchor="middle" class="lbl">MCU &amp; Tare</text><text x="756" y="212" text-anchor="middle" class="lbl">Mass (kg)</text>
  <text x="430" y="340" text-anchor="middle" class="darklbl">Weight (kg) = (Raw_ADC - Tare_Offset) / Calibration_Factor</text>
        """
    ),
    "pulse-oximeter-ppg.svg": _svg_wrapper(
        "Pulse Oximetry (MAX30102) & PPG Ratio-of-Ratios Pipeline",
        "Dual-wavelength Red (660 nm) & Infrared (940 nm) optical absorption for SpO2 monitoring",
        """
  <rect x="28" y="122" width="176" height="132" rx="10" class="rose"/><text x="116" y="166" text-anchor="middle" class="lbl">Dual LEDs</text><text x="116" y="188" text-anchor="middle" class="lbl">Red (660 nm)</text><text x="116" y="210" text-anchor="middle" class="lbl">IR (940 nm)</text>
  <line x1="204" y1="188" x2="246" y2="188" class="edge"/>
  <rect class="card" x="246" y="122" width="170" height="132" rx="10"/><text x="331" y="166" text-anchor="middle" class="darklbl">Finger Tissue</text><text x="331" y="190" text-anchor="middle" class="small">AC: Pulsatile Artery</text><text x="331" y="212" text-anchor="middle" class="small">DC: Venous / Bone</text>
  <line x1="416" y1="188" x2="458" y2="188" class="edge"/>
  <rect x="458" y="122" width="176" height="132" rx="10" class="navy"/><text x="546" y="166" text-anchor="middle" class="lbl">Photodetector</text><text x="546" y="188" text-anchor="middle" class="lbl">&amp; I2C ADC FIFO</text><text x="546" y="210" text-anchor="middle" class="lbl">(MAX30100/102)</text>
  <line x1="634" y1="188" x2="672" y2="188" class="edge"/>
  <rect x="672" y="122" width="158" height="132" rx="10" class="teal"/><text x="751" y="166" text-anchor="middle" class="lbl">Bandpass Filter</text><text x="751" y="188" text-anchor="middle" class="lbl">&amp; Ratio R</text><text x="751" y="210" text-anchor="middle" class="lbl">Empirical Lookup</text>
  <text x="430" y="340" text-anchor="middle" class="darklbl">Note: Clinical SpO2 requires device-specific empirical calibration (no unvalidated universal formula)</text>
        """
    ),
}


def write_missing_svgs(repo_root: Path) -> list[str]:
    pub_dir = repo_root / "frontend" / "public" / "diagrams" / "dlmda"
    asset_dir = repo_root / "academic-content" / "deep-learning-medical-data-analytics" / "assets" / "diagrams"
    pub_dir.mkdir(parents=True, exist_ok=True)
    asset_dir.mkdir(parents=True, exist_ok=True)

    written = []
    for fname, content in SVG_DIAGRAMS.items():
        (pub_dir / fname).write_text(content, encoding="utf-8")
        (asset_dir / fname).write_text(content, encoding="utf-8")
        written.append(fname)
    return written
