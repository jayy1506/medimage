# -*- coding: utf-8 -*-
"""Module 6: Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning (8 Hours, 3 Official Topics + 3 Prescribed Subtopics under 6.1)."""

MODULE_6_TOPICS = {
    "dl-m6-t1-health-monitoring-sensors": {
        "read_time_minutes": 65,
        "diagrams": [
            {"id": "diag-dl-m6-t1-1", "title": "Biomedical Sensor-to-Microcontroller Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"},
            {"id": "diag-dl-m6-t1-2", "title": "Wheatstone Bridge & HX711 Load Cell Acquisition", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/wheatstone-hx711.svg"},
            {"id": "diag-dl-m6-t1-3", "title": "Pulse Oximeter (Red/IR PPG) Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/pulse-oximeter-ppg.svg"},
        ],
        "sections": [
            {
                "id": "dl-m6-t1-sec-1",
                "section_number": 1,
                "section_type": "overview",
                "title": "Biomedical Sensor Fundamentals, Signal Conditioning & ADC",
                "formula_latex": "\\text{LSB Resolution} = \\frac{V_{\\text{ref}}}{2^N}",
                "linked_diagram_id": "diag-dl-m6-t1-1",
                "content_markdown": """Continuous patient monitoring relies on **biomedical sensors (transducers)** that convert physiological quantities (body temperature, weight, arterial oxygen saturation) into conditioned electrical signals sampled by a microcontroller for ML/DL analytics.

### Key Sensor Metrology & Acquisition Concepts
- **Accuracy vs. Precision:** Accuracy measures closeness to the true physiological value; Precision measures repeatability across repeated readings.
- **Resolution & Sensitivity:** Resolution is the smallest detectable change (set by ADC bit-depth $N$, e.g., $10$-bit = $1024$ levels, $12$-bit = $4096$ levels); Sensitivity is output change per unit physiological input ($\\Delta V / \\Delta x$).
- **Calibration & Noise:** Periodic calibration removes offset/gain drift; **signal conditioning** (instrumentation amplification + analog low-pass/notch filtering) removes 50/60 Hz mains hum and aliasing before **Analog-to-Digital Conversion (ADC)** at sampling rate $f_s \\ge 2 f_{\\max}$ (Nyquist theorem).
- **Patient Safety:** Medical sensors require galvanic isolation, leakage-current limits, and fail-safe disconnected-lead alerts."""
            },
            {
                "id": "dl-m6-t1-sec-2",
                "section_number": 2,
                "section_type": "architecture",
                "title": "Subtopic 6.1.1 — Temperature Sensor",
                "formula_latex": "\\frac{1}{T} = \\frac{1}{T_0} + \\frac{1}{B}\\ln\\left(\\frac{R}{R_0}\\right), \\qquad T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32",
                "linked_diagram_id": "diag-dl-m6-t1-1",
                "content_markdown": """### Subtopic 6.1.1 — Temperature Sensor

Continuous temperature tracking detects early postoperative infection, sepsis-associated fever spikes, or neonatal hypothermia.

#### Sensing Technologies Compared
- **Thermistors (NTC):** Semiconductor resistors whose resistance drops sharply as temperature rises (nonlinear, high sensitivity, low cost; modeled via Beta / Steinhart–Hart equation).
- **RTDs (e.g., Pt100):** Platinum resistance elements with near-linear positive slope and high stability.
- **Thermocouples:** Seebeck-effect junctions covering wide industrial ranges, lower sensitivity near $37^\\circ\\text{C}$.
- **Digital IC & Non-Contact IR Sensors:** `DS18B20` (1-Wire digital probe, $\\pm 0.5^\\circ\\text{C}$) and `MLX90614` (infrared thermopile over I2C for non-contact forehead screening).

#### Acquisition, Filtering & Solved Temperature Numerical
1. **ADC & Filtering:** An NTC voltage divider feeds a microcontroller ADC; a rolling **moving-average filter** suppresses transient contact noise before fever thresholding ($> 38.0^\\circ\\text{C}$).
2. **Solved Numerical:** Convert a fever reading of $38.5^\\circ\\text{C}$ to Fahrenheit and Kelvin:
   - $T(^\\circ\\text{F}) = \\frac{9}{5}(38.5) + 32 = 69.3 + 32 = 101.3^\\circ\\text{F}$
   - $T(\\text{K}) = 38.5 + 273.15 = 311.65\\text{ K}$
3. **Noise Filtering Interpretation:** If raw ADC readings briefly spike to $39.8^\\circ\\text{C}$ due to probe movement between steady readings of $36.9^\\circ\\text{C}$ and $37.0^\\circ\\text{C}$, a 3-point moving average smooths the transient outlier ($\\frac{36.9 + 37.0 + 39.8}{3} = 37.9^\\circ\\text{C}$), preventing a false fever alarm.
4. **Limitations:** Ambient drafts, probe placement looseness, and IR emissivity shifts on sweaty skin cause measurement error."""
            },
            {
                "id": "dl-m6-t1-sec-3",
                "section_number": 3,
                "section_type": "architecture",
                "title": "Subtopic 6.1.2 — Weight Sensor",
                "formula_latex": "\\text{Weight (kg)} = \\frac{\\text{Raw\\_ADC} - \\text{Tare\\_Offset}}{\\text{Calibration\\_Factor}}",
                "linked_diagram_id": "diag-dl-m6-t1-2",
                "content_markdown": """### Subtopic 6.1.2 — Weight Sensor

Daily automated patient weight tracking is vital in congestive heart failure (detecting sudden fluid retention), dialysis fluid balance, and pediatric growth monitoring.

#### Load Cells, Strain Gauges, Wheatstone Bridge & HX711
- **Strain Gauge & Load Cell:** Mechanical deformation bends an aluminum beam, stretching bonded resistive foil gauges and changing resistance linearly with applied force.
- **Wheatstone Bridge:** Four strain gauges wired in a diamond bridge convert millivolt resistance imbalances ($\\sim 1\\text{–}2\\text{ mV/V}$) into a differential voltage while canceling thermal drift.
- **HX711 24-Bit ADC Amplifier:** Amplifies the tiny microvolt bridge output (programmable gain $128\\times$) and outputs 24-bit digital counts over a 2-wire clock/data bus to a microcontroller.
- **Tare & Calibration:** **Tare** records the unloaded baseline count; placing a known reference mass $M_{\\text{cal}}$ yields $\\text{Scale} = (\\text{Reading}_{\\text{cal}} - \\text{Tare})/M_{\\text{cal}}$.

#### Solved Calibration Numerical & Playground Simulation
Suppose Tare = `102,400` counts. Placing a known $5.0\\text{ kg}$ calibration weight reads `207,400` counts:
- $\\text{Calibration Factor} = \\frac{207,400 - 102,400}{5.0} = \\frac{105,000}{5.0} = 21,000\\text{ counts/kg}$.
- If a patient stands on the scale and reads `1,467,400` counts:
  $$\\text{Weight} = \\frac{1,467,400 - 102,400}{21,000} = \\frac{1,365,000}{21,000} = 65.0\\text{ kg}$$
- **Clinical Interpretation:** Tracking calibrated daily weight differences (e.g., an abrupt $> 1.5\\text{ kg}$ 24-hour gain from $65.0\\text{ kg}$ to $67.1\\text{ kg}$) provides an early hemodynamic fluid-retention signal in heart-failure telemonitoring.
- **Limitations:** Off-center foot placement, floor vibration, and mechanical creep in aluminum load-cell beams introduce measurement drift requiring periodic zero-tare recalibration."""
            },
            {
                "id": "dl-m6-t1-sec-4",
                "section_number": 4,
                "section_type": "architecture",
                "title": "Subtopic 6.1.3 — Oxygen Level Monitoring Sensor",
                "formula_latex": "R = \\frac{\\text{AC}_{\\text{Red}} / \\text{DC}_{\\text{Red}}}{\\text{AC}_{\\text{IR}} / \\text{DC}_{\\text{IR}}}",
                "linked_diagram_id": "diag-dl-m6-t1-3",
                "content_markdown": """### Subtopic 6.1.3 — Oxygen Level Monitoring Sensor

Pulse oximetry non-invasively estimates **peripheral arterial oxygen saturation ($\\text{SpO}_2$)** and pulse rate using **Photoplethysmography (PPG)**.

#### Optical Physics, PPG Waveform & Ratio-of-Ratios ($R$)
- **Dual-Wavelength Illumination:** Oxygenated hemoglobin ($\\text{HbO}_2$) absorbs more **Infrared (~940 nm)** light, whereas deoxygenated hemoglobin ($\\text{Hb}$) absorbs more **Red (~660 nm)** light.
- **AC vs. DC Components:** As arterial blood pulses during systole, light absorption fluctuates slightly (**AC** pulsatile component) on top of steady absorption by venous blood, bone, and tissue (**DC** baseline).
- **Ratio-of-Ratios ($R$):** Normalizing AC by DC at both wavelengths cancels LED brightness and skin thickness differences:
$$R = \\frac{\\text{AC}_{660} / \\text{DC}_{660}}{\\text{AC}_{940} / \\text{DC}_{940}}$$
- **Educational Hardware Examples:** Integrated modules like **MAX30100** and **MAX30102** combine Red/IR LEDs, a photodetector, ambient light cancellation, and an I2C ADC FIFO for microcontroller prototyping.

#### Measurement Uncertainty & Clinical Safety Caveat
- **Artifacts & Limitations:** Motion artifacts, cold peripheral vasoconstriction, nail polish, ambient fluorescent flicker, and darker skin-tone calibration bias degrade accuracy.
- **Mandatory Scientific Accuracy Note:** Commercial pulse oximeters rely on **device-specific empirical calibration curves** validated against invasive arterial blood gas ($\\text{SaO}_2$) co-oximetry cohorts. **Do not treat any simplified textbook linear approximation of $R$ as a universal clinically accurate $\\text{SpO}_2$ formula.**
- **Solved Ratio-of-Ratios Conceptual Calculation:** Suppose $\\text{AC}_{660} = 12.0$, $\\text{DC}_{660} = 1000.0$, $\\text{AC}_{940} = 28.0$, and $\\text{DC}_{940} = 1200.0$. Then $\\frac{\\text{AC}_{660}}{\\text{DC}_{660}} = 0.0120$ and $\\frac{\\text{AC}_{940}}{\\text{DC}_{940}} = 0.0233$, giving normalized ratio $R = \\frac{0.0120}{0.0233} \\approx 0.514$—which is mapped to an estimated saturation percentage via the manufacturer's validated lookup table.
- **References:** Webster, *Design of Pulse Oximeters* (IOP Publishing, 1997); Jubran, *Pulse Oximetry* (Crit. Care, 2015)."""
            },
        ],
    },
    "dl-m6-t2-patient-monitoring-dashboard": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m6-t2-1", "title": "Patient Health Monitoring Dashboard & Alert Architecture", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"},
        ],
        "sections": [
            {
                "id": "dl-m6-t2-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "Dashboard Architecture, Real-Time Streams, Threshold vs ML Alerts & Privacy",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m6-t2-1",
                "content_markdown": """A **Patient Health Monitoring Dashboard** unifies streaming temperature, weight, and $\\text{SpO}_2$ telemetry into actionable longitudinal views for clinicians and caregivers.

### End-to-End Dashboard Data Pipeline
1. **Sensor Ingestion & Validation:** Edge gateways publish JSON payloads (`patient_id`, `timestamp`, `temp_c`, `weight_kg`, `spo2_pct`) over MQTT/HTTPS; backend validators reject physiologically impossible dropouts (`temp < 25°C` or `spo2 == 0` probe-off events).
2. **Storage & Time-Series Charts:** Clean telemetry streams into an encrypted hosted database with real-time WebSocket/SSE chart updates and historical trend queries.
3. **Hybrid Alert Generation:**
   - **Rule-Based Thresholds:** Instant flags for sustained hypoxia ($\\text{SpO}_2 < 92\\%$) or fever ($T > 38.0^\\circ\\text{C}$), using persistence windows (e.g., 3 consecutive readings) to suppress transient motion spikes and prevent **alarm fatigue**.
   - **ML Anomaly Detection:** Multivariate models (Isolation Forest / Autoencoder) detect subtle combined shifts (rising temperature + dropping $\\text{SpO}_2$ + weight gain) before single static thresholds trip.
4. **Access Control & Privacy:** Enforce RBAC (`patient_id` ownership and assigned-faculty/clinician scoping), TLS encryption, and audit logging.

### Conceptual Multi-Sensor Anomaly Example
Suppose a patient's baseline vitals hover around $T = 36.8^\\circ\\text{C}$, Weight $= 65.1\\text{ kg}$, and $\\text{SpO}_2 = 98\\%$. If a single reading shifts simultaneously to $T = 38.9^\\circ\\text{C}$, Weight $= 67.4\\text{ kg}$, and $\\text{SpO}_2 = 90\\%$, an unsupervised multivariate anomaly detector (such as Isolation Forest) flags the combined physiological drift immediately alongside persistence-windowed threshold alerts.
- **References:** Topol, *High-Performance Medicine: The Convergence of Human and Artificial Intelligence* (Nature Medicine, 2019)."""
            },
        ],
    },
    "dl-m6-t3-iiot-integration": {
        "read_time_minutes": 40,
        "diagrams": [
            {"id": "diag-dl-m6-t3-1", "title": "Industrial & Healthcare IIoT + Machine Learning Stack", "diagram_type": "svg", "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"},
        ],
        "sections": [
            {
                "id": "dl-m6-t3-sec-1",
                "section_number": 1,
                "section_type": "architecture",
                "title": "IIoT-Enabled Healthcare Systems, Edge vs Cloud ML & Deployment",
                "formula_latex": None,
                "linked_diagram_id": "diag-dl-m6-t3-1",
                "content_markdown": """The **Internet of Medical Things (IoMT / Healthcare IIoT)** connects wearable sensors, smart infusion pumps, and ICU telemetry gateways to machine learning inference pipelines across four architectural tiers:

1. **Perception / Sensor Layer:** Temperature, HX711 weight, and PPG/SpO2 transducers plus microcontrollers.
2. **Network & Gateway Layer:** Bluetooth Low Energy (BLE), Wi-Fi, LoRaWAN, and MQTT brokers buffering packets reliably during network drops.
3. **Edge vs. Cloud Processing Layer:**
   - **Edge ML (TinyML / Microcontrollers):** Runs quantized anomaly filters locally in milliseconds with zero internet dependence and stronger data privacy.
   - **Cloud ML:** Trains deep population models, stores longitudinal EHR cohorts, and manages fleet-wide model updates.
4. **Application & Clinical Action Layer:** Hospital command centers, remote chronic-care alerts, and predictive maintenance of medical imaging hardware (CT tube thermal drift).

### Real-World Risks & Safeguards
- **Cybersecurity & Device Tampering:** Enforce mutual TLS, signed firmware updates, and strict network segmentation for bedside IoMT devices.
- **Concept Drift & Connectivity Loss:** Continuously monitor sensor dropout rates and distribution shift over time; fallback safely to local bedside threshold alarms whenever cloud connectivity fails.
- **Solved Edge Anomaly Calculation:** Given a patient's resting $\\text{SpO}_2$ baseline mean $\\mu = 97.8\\%$ and standard deviation $\\sigma = 0.7\\%$, a sudden reading of $x = 92.0\\%$ yields $z = \\frac{92.0 - 97.8}{0.7} = -8.29$, crossing the $|z| > 3.0$ edge-gateway alert threshold in milliseconds without requiring cloud round-trip latency.
- **References:** Al-Fuqaha et al., *Internet of Things: A Survey on Enabling Technologies, Protocols, and Applications* (IEEE Comm. Surveys, 2015)."""
            },
        ],
    },
}
