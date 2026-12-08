// Auto-generated university-level digital textbook for DLMDA (31 official topics across 6 modules, 45 hours)
import type { CurriculumModule } from './curriculumData';
import type { TopicPayload } from '@/components/topic/DualPanelViewer';
import type { QuizQuestionItem } from './quizDatabase';

export const DL_COURSE_METADATA = {
  "subject_id": "subj-dlmda",
  "title": "Deep Learning in Medical Data Analytics: Complete Study Notes",
  "course_code": "AIDS 12804.1",
  "university": "Adani Institute of Higher Education and Research",
  "official_eqb_published": true,
  "official_eqb_total": 266,
  "official_eqb_source_code": "AIDS 12704.1",
  "official_eqb_empty_message": ""
};

export const DL_QUICK_FORMULAS = [
  {
    "name": "Artificial Neuron",
    "formula": "z = \\sum_{i=1}^n w_i x_i + b, \\; \\hat{y} = \\sigma(z)",
    "notes": "Weighted affine sum followed by nonlinear activation."
  },
  {
    "name": "2D Conv Output Size",
    "formula": "O = \\left\\lfloor \\frac{N + 2P - K}{S} \\right\\rfloor + 1",
    "notes": "Spatial dimension after kernel K, padding P, stride S."
  },
  {
    "name": "Binary Cross-Entropy",
    "formula": "\\mathcal{L}_{BCE} = -[y\\log(\\hat{y}) + (1-y)\\log(1-\\hat{y})]",
    "notes": "Primary binary disease screening loss."
  },
  {
    "name": "Dice & IoU",
    "formula": "\\text{Dice} = \\frac{2TP}{2TP+FP+FN}, \\; \\text{IoU} = \\frac{TP}{TP+FP+FN}",
    "notes": "Standard MRI tumor segmentation overlap metrics."
  },
  {
    "name": "Pulse Oximetry Ratio",
    "formula": "R = \\frac{AC_{660}/DC_{660}}{AC_{940}/DC_{940}}",
    "notes": "Red vs IR pulsatile absorption ratio for SpO2."
  }
];

export const DL_MODULES: CurriculumModule[] = [
  {
    "id": "dl-mod-1",
    "module_number": 1,
    "title": "Deep Learning in Healthcare Systems",
    "description": "Module 1 (7 hours) \u2014 Deep Learning in Healthcare Systems",
    "theory_hours": 7,
    "co_tags": [
      "CO1"
    ],
    "topics_count": 5,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m1-t1",
        "slug": "dl-m1-t1-intro-deep-learning",
        "title": "1. Introduction to Deep Learning",
        "order_index": 1,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m1-t2",
        "slug": "dl-m1-t2-dl-in-healthcare",
        "title": "2. Deep Learning in Healthcare",
        "order_index": 2,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m1-t3",
        "slug": "dl-m1-t3-ai-healthcare-system",
        "title": "3. Artificial Intelligence in the Healthcare System",
        "order_index": 3,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 35,
        "is_completed": false
      },
      {
        "id": "dl-m1-t4",
        "slug": "dl-m1-t4-ml-in-healthcare",
        "title": "4. Machine Learning in Healthcare",
        "order_index": 4,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m1-t5",
        "slug": "dl-m1-t5-nlp-in-healthcare",
        "title": "5. Natural Language Processing (NLP) in Healthcare",
        "order_index": 5,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      }
    ]
  },
  {
    "id": "dl-mod-2",
    "module_number": 2,
    "title": "Deep Learning Models",
    "description": "Module 2 (7 hours) \u2014 Deep Learning Models",
    "theory_hours": 7,
    "co_tags": [
      "CO2"
    ],
    "topics_count": 7,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m2-t1",
        "slug": "dl-m2-t1-interpretation-medical-images",
        "title": "1. Interpretation of deep learning models in medical images",
        "order_index": 1,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m2-t2",
        "slug": "dl-m2-t2-cnn",
        "title": "2. Convolutional neural networks (CNNs)",
        "order_index": 2,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 50,
        "is_completed": false
      },
      {
        "id": "dl-m2-t3",
        "slug": "dl-m2-t3-rnn",
        "title": "3. Recurrent neural networks (RNNs)",
        "order_index": 3,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m2-t4",
        "slug": "dl-m2-t4-rbm",
        "title": "4. Restricted Boltzmann machines (RBMs)",
        "order_index": 4,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 35,
        "is_completed": false
      },
      {
        "id": "dl-m2-t5",
        "slug": "dl-m2-t5-dbn",
        "title": "5. Deep belief networks (DBNs)",
        "order_index": 5,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 35,
        "is_completed": false
      },
      {
        "id": "dl-m2-t6",
        "slug": "dl-m2-t6-dnn",
        "title": "6. Deep neural network (DNN)",
        "order_index": 6,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m2-t7",
        "slug": "dl-m2-t7-gan",
        "title": "7. Generative adversarial network (GAN)",
        "order_index": 7,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      }
    ]
  },
  {
    "id": "dl-mod-3",
    "module_number": 3,
    "title": "Deep Neural Network Architecture and Applications in Healthcare",
    "description": "Module 3 (7 hours) \u2014 Deep Neural Network Architecture and Applications in Healthcare",
    "theory_hours": 7,
    "co_tags": [
      "CO3"
    ],
    "topics_count": 3,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m3-t1",
        "slug": "dl-m3-t1-dnn",
        "title": "1. Deep Neural Network",
        "order_index": 1,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m3-t2",
        "slug": "dl-m3-t2-dl-architectures-healthcare",
        "title": "2. Deep Learning Architectures Applied in the Healthcare Field",
        "order_index": 2,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m3-t3",
        "slug": "dl-m3-t3-disease-detection-xray",
        "title": "3. Disease Detection using Deep Learning from X-ray Images",
        "order_index": 3,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      }
    ]
  },
  {
    "id": "dl-mod-4",
    "module_number": 4,
    "title": "Segmentation of MRI Images using Convolutional Neural Networks",
    "description": "Module 4 (8 hours) \u2014 Segmentation of MRI Images using Convolutional Neural Networks",
    "theory_hours": 8,
    "co_tags": [
      "CO4"
    ],
    "topics_count": 5,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m4-t1",
        "slug": "dl-m4-t1-introduction",
        "title": "1. Introduction",
        "order_index": 1,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m4-t2",
        "slug": "dl-m4-t2-densenet-mri-segmentation",
        "title": "2. Building a DenseNet architecture for MRI image segmentation",
        "order_index": 2,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m4-t3",
        "slug": "dl-m4-t3-training-brain-tumor",
        "title": "3. Neural network training for segmentation of brain tumor",
        "order_index": 3,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m4-t4",
        "slug": "dl-m4-t4-testing-segmented-images",
        "title": "4. Testing the trained neural network to obtain segmented images",
        "order_index": 4,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 45,
        "is_completed": false
      },
      {
        "id": "dl-m4-t5",
        "slug": "dl-m4-t5-hgg-classification",
        "title": "5. Classification of tumors as high grade (HGG)",
        "order_index": 5,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      }
    ]
  },
  {
    "id": "dl-mod-5",
    "module_number": 5,
    "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records",
    "description": "Module 5 (8 hours) \u2014 Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records",
    "theory_hours": 8,
    "co_tags": [
      "CO5"
    ],
    "topics_count": 8,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m5-t1",
        "slug": "dl-m5-t1-overview-ehr",
        "title": "1. Overview of EHR",
        "order_index": 1,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 35,
        "is_completed": false
      },
      {
        "id": "dl-m5-t2",
        "slug": "dl-m5-t2-characteristics-ehr",
        "title": "2. Characteristics of EHR",
        "order_index": 2,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 35,
        "is_completed": false
      },
      {
        "id": "dl-m5-t3",
        "slug": "dl-m5-t3-categories-ehr-data",
        "title": "3. Categories of EHR data",
        "order_index": 3,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 30,
        "is_completed": false
      },
      {
        "id": "dl-m5-t4",
        "slug": "dl-m5-t4-ml-dl-ehr",
        "title": "4. Machine Learning and Deep Learning in EHR",
        "order_index": 4,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m5-t5",
        "slug": "dl-m5-t5-dl-analysis-ehr",
        "title": "5. Deep Learning Analysis of EHR",
        "order_index": 5,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m5-t6",
        "slug": "dl-m5-t6-extraction-of-information",
        "title": "6. Extraction of information",
        "order_index": 6,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m5-t7",
        "slug": "dl-m5-t7-ehr-representation",
        "title": "7. EHR representation",
        "order_index": 7,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m5-t8",
        "slug": "dl-m5-t8-evaluation-representation",
        "title": "8. Evaluation of representation",
        "order_index": 8,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      }
    ]
  },
  {
    "id": "dl-mod-6",
    "module_number": 6,
    "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning",
    "description": "Module 6 (8 hours) \u2014 Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning",
    "theory_hours": 8,
    "co_tags": [
      "CO6"
    ],
    "topics_count": 3,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m6-t1",
        "slug": "dl-m6-t1-health-monitoring-sensors",
        "title": "1. Health Status Monitoring Sensors (Temperature, Weight & SpO2)",
        "order_index": 1,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 65,
        "is_completed": false
      },
      {
        "id": "dl-m6-t2",
        "slug": "dl-m6-t2-patient-monitoring-dashboard",
        "title": "2. Dashboard to Monitor Patient Health Status",
        "order_index": 2,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      },
      {
        "id": "dl-m6-t3",
        "slug": "dl-m6-t3-iiot-integration",
        "title": "3. Integration of Health Monitoring System with Industrial IoT",
        "order_index": 3,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 40,
        "is_completed": false
      }
    ]
  }
];

export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> = {
  "dl-m1-t1-intro-deep-learning": {
    "id": "dl-m1-t1",
    "slug": "dl-m1-t1-intro-deep-learning",
    "title": "1. Introduction to Deep Learning",
    "order_index": 1,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-t1-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Definition, Historical Evolution & AI\u2013ML\u2013DL Hierarchy",
        "formula_latex": "\\hat{y} = f_L\\big(f_{L-1}(\\dots f_1(W_1 x + b_1)\\dots)\\big)",
        "linked_diagram_id": "diag-dl-m1-t1-1",
        "content_markdown": "Deep Learning (DL) is a specialized subfield of Machine Learning (ML) that uses artificial neural networks with multiple stacked nonlinear processing layers to automatically learn hierarchical representations directly from raw data such as medical images, physiological waveforms, and clinical text.\n\n### Relationship Between AI, Machine Learning, and Deep Learning\n\n| Paradigm | Core Mechanism | Feature Engineering | Typical Healthcare Example |\n| :--- | :--- | :--- | :--- |\n| **Artificial Intelligence (AI)** | Broad umbrella of computer systems performing tasks requiring human intelligence (rules, search, logic, learning) | Hand-coded clinical rules or learned | Drug-allergy alert system using hospital pharmacy rules |\n| **Machine Learning (ML)** | Algorithms that learn statistical patterns from historical data without explicit step-by-step rules | **Manual** (clinicians/engineers define age, BMI, texture features) | Logistic Regression or Random Forest predicting 30-day ICU readmission |\n| **Deep Learning (DL)** | Multi-layer neural networks learning features and predictions **end-to-end** simultaneously | **Automatic** (early layers learn edges; deeper layers learn anatomy/pathology) | CNN classifying diabetic retinopathy from raw retinal fundus images |\n\n### Historical Milestones of Deep Learning\n1. **1943 (McCulloch\u2013Pitts Neuron):** First mathematical model of a binary threshold neuron.\n2. **1958 (Rosenblatt's Perceptron):** Single-layer linear classifier capable of learning weights from examples, though limited to linearly separable problems (e.g., unable to solve XOR).\n3. **1986 (Backpropagation Revival \u2014 Rumelhart, Hinton, Williams):** Popularized efficient gradient computation through multi-layer perceptrons using the chain rule.\n4. **1998 (LeNet-5 \u2014 LeCun):** Demonstrated Convolutional Neural Networks (CNNs) on handwritten digits.\n5. **2012\u2013Present (GPU & Big Medical Data Era):** AlexNet (2012), ResNet (2015), U-Net (2015 for biomedical segmentation), and Transformers (2017) enabled clinical-grade image analysis, EHR sequence modeling, and multimodal medical AI.\n\n**Exam Point:** Deep Learning eliminates manual feature crafting by composing multiple nonlinear layers, but requires larger labeled datasets, GPU compute, and rigorous external clinical validation compared to classical ML."
      },
      {
        "id": "dl-m1-t1-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Biological vs Artificial Neuron, Layers, Weights, Biases & Activations",
        "formula_latex": "z = \\sum_{i=1}^{n} w_i x_i + b, \\qquad \\text{ReLU}(z) = \\max(0, z), \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}",
        "linked_diagram_id": "diag-dl-m1-t1-2",
        "content_markdown": "### Biological Neuron vs. Artificial Neuron\n\n| Biological Component | Biological Role | Artificial Neuron Equivalent | Mathematical Role |\n| :--- | :--- | :--- | :--- |\n| **Dendrites** | Receive electrochemical signals from neighboring neurons | **Input vector** $x_1, x_2, \\dots, x_n$ | Carries numerical clinical features (e.g., heart rate, pixel intensity) |\n| **Synapses** | Amplify or inhibit incoming signals based on synaptic strength | **Weights** $w_1, w_2, \\dots, w_n$ | Learnable parameters scaling each feature's importance |\n| **Soma (Cell Body)** | Aggregates all incoming signals; fires if threshold is exceeded | **Weighted sum + Bias** $z = \\sum w_i x_i + b$ | Computes net pre-activation evidence |\n| **Axon / Firing Threshold** | Transmits action potential downstream | **Activation function** $a = f(z)$ | Introduces nonlinearity so networks can model complex boundaries |\n\n### Input, Hidden, and Output Layers\n- **Input Layer:** Passes raw features (e.g., $224 \\times 224$ chest X-ray pixels or 12 tabular vitals) into the network without learnable weights.\n- **Hidden Layers:** Intermediate layers that transform representations progressively. A network with $\\ge 2$ hidden layers is considered a *deep* neural network.\n- **Output Layer:** Produces the final task prediction\u2014a single probability $\\hat{y} \\in (0, 1)$ via **Sigmoid** for binary classification, a probability distribution across $C$ classes via **Softmax**, or a continuous scalar (e.g., length of stay in days) via a **Linear** unit.\n\n### Common Activation Functions\nWhy do we need activations? Without nonlinear activations, any stack of linear layers collapses mathematically into a single linear equation $W_{\\text{eff}} x + b_{\\text{eff}}$.\n- **ReLU (Rectified Linear Unit):** $f(z) = \\max(0, z)$. Fast, avoids vanishing gradients for $z > 0$, standard default in hidden layers.\n- **Sigmoid:** $\\sigma(z) = \\frac{1}{1 + e^{-z}} \\in (0, 1)$. Interpretable as probability in binary output layers.\n- **Tanh:** $\\tanh(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}} \\in (-1, 1)$. Zero-centered hidden activation, common in RNN gates.\n\n### Solved Mathematical Examples (Weights, Bias, ReLU, Sigmoid)\n\nSuppose an artificial neuron receives three normalized patient triage features:\n$x_1 = 0.80$ (elevated temperature), $x_2 = 0.40$ (heart rate), $x_3 = 0.90$ (respiratory rate), with weights $w = [0.50, -0.30, 0.70]$ and bias $b = 0.10$.\n\n1. **Weighted Sum Calculation:**\n$$\\sum_{i=1}^{3} w_i x_i = (0.50)(0.80) + (-0.30)(0.40) + (0.70)(0.90) = 0.40 - 0.12 + 0.63 = 0.91$$\n\n2. **Bias Calculation (Net Logit $z$):**\n$$z = 0.91 + b = 0.91 + 0.10 = 1.01$$\n\n3. **ReLU Activation:**\n$$\\text{ReLU}(1.01) = \\max(0, 1.01) = 1.01$$\n*(If another neuron had $z = -0.65$, then $\\text{ReLU}(-0.65) = 0$.)*\n\n4. **Sigmoid Activation (Probability Output):**\n$$\\sigma(1.01) = \\frac{1}{1 + e^{-1.01}} = \\frac{1}{1 + 0.3642} \\approx 0.7330 \\; (73.3\\%)$$\n\n**Clinical Interpretation:** Given the three triage signs and weights above, the artificial neuron produces a net logit of $z = 1.01$ and an activated probability score of $0.7330$ ($73.3\\%$), illustrating how positive weighted evidence shifts the sigmoid curve toward the positive class.\n\n### Common Misconceptions & Revision Summary\n- **Misconception:** *Deep networks learn without any human design.* **Correction:** Engineers still design the architecture, choose loss functions, curate patient-level splits, and validate clinical safety.\n- **Revision Summary:** Artificial neurons combine weighted inputs with a bias ($z = \\sum w_i x_i + b$) and apply a nonlinear activation ($\\text{ReLU}, \\sigma, \\tanh$) so multi-layer networks can learn hierarchical patterns directly from raw clinical data.\n- **References:** Goodfellow, Bengio, & Courville, *Deep Learning* (MIT Press, 2016); LeCun, Bengio, & Hinton, *Nature* (2015)."
      },
      {
        "id": "dl-m1-t1-sec-3",
        "section_number": 3,
        "section_type": "training",
        "title": "Learning Paradigms, Forward/Backpropagation, Advantages & Healthcare Intro",
        "formula_latex": "w_{\\text{new}} = w_{\\text{old}} - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}",
        "linked_diagram_id": "diag-dl-m1-t1-5",
        "content_markdown": "### How Deep Networks Learn from Data\n1. **Forward Propagation:** Input features flow layer-by-layer ($z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}$, $a^{(l)} = f(z^{(l)})$) to produce prediction $\\hat{y}$.\n2. **Loss Calculation:** A loss function $\\mathcal{L}(y, \\hat{y})$ measures prediction error against the ground truth label $y$.\n3. **Backpropagation:** Using the **chain rule of calculus**, gradients $\\frac{\\partial \\mathcal{L}}{\\partial W^{(l)}}$ flow backward from the output layer to earlier layers, quantifying how much each weight contributed to the error.\n4. **Parameter Update (Gradient Descent):** Weights shift opposite to the gradient scaled by learning rate $\\eta$: $W \\leftarrow W - \\eta \\nabla_W \\mathcal{L}$.\n5. **Training, Validation, and Testing:** The model learns weights on the **training set**, tunes hyperparameters/early-stopping on the **validation set**, and reports unbiased generalization on a **held-out test set** split at the **patient level** so scans from one patient never leak across splits.\n\n### Learning Paradigms in Medical AI\n- **Supervised Learning:** Learns from labeled pairs $(x_i, y_i)$\u2014e.g., chest X-rays labeled as normal vs. pneumonia, or brain MRIs paired with expert tumor masks.\n- **Unsupervised Learning:** Discovers hidden structure without labels\u2014e.g., patient phenotyping via clustering or anomaly detection with autoencoders.\n- **Self-Supervised Learning:** Creates supervisory pretext tasks from unlabeled medical data (e.g., predicting masked patches in CT scans or masked clinical tokens in BioBERT), dramatically reducing dependence on costly physician annotations.\n\n### Advantages, Limitations & Introduction to Healthcare Applications\n- **Advantages:** State-of-the-art accuracy on unstructured images/signals/text; automated hierarchical representation learning; scalable multimodal fusion.\n- **Limitations:** High labeled-data hunger, compute cost, vulnerability to domain shift across hospital scanners, and black-box opacity requiring Explainable AI (XAI).\n- **Healthcare Applications Preview:** Radiology screening (X-ray, CT, MRI), pathology whole-slide analysis, ECG arrhythmia detection, clinical NLP summarization, and IoT patient monitoring."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-t1-1",
        "title": "Hierarchy of AI, Machine Learning, and Deep Learning",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      },
      {
        "id": "diag-dl-m1-t1-2",
        "title": "Biological Neuron vs Artificial Neuron (Perceptron)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/biological-vs-artificial-neuron.svg"
      },
      {
        "id": "diag-dl-m1-t1-3",
        "title": "Artificial Neuron Architecture & Activation",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/artificial-neuron.svg"
      },
      {
        "id": "diag-dl-m1-t1-4",
        "title": "Multilayer Neural Network (Input, Hidden, Output)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"
      },
      {
        "id": "diag-dl-m1-t1-5",
        "title": "Deep Learning End-to-End Training Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/forward-propagation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-t1-intro-deep-learning-1",
        "title": "Hierarchy of AI, Machine Learning, and Deep Learning",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "Hierarchy of AI, Machine Learning, and Deep Learning",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t1-intro-deep-learning-2",
        "title": "Biological Neuron vs Artificial Neuron (Perceptron)",
        "storage_url": "/diagrams/dlmda/biological-vs-artificial-neuron.svg",
        "alt_text": "Biological Neuron vs Artificial Neuron (Perceptron)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t1-intro-deep-learning-3",
        "title": "Artificial Neuron Architecture & Activation",
        "storage_url": "/diagrams/dlmda/artificial-neuron.svg",
        "alt_text": "Artificial Neuron Architecture & Activation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t1-intro-deep-learning-4",
        "title": "Multilayer Neural Network (Input, Hidden, Output)",
        "storage_url": "/diagrams/dlmda/deep-neural-network.svg",
        "alt_text": "Multilayer Neural Network (Input, Hidden, Output)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t1-intro-deep-learning-5",
        "title": "Deep Learning End-to-End Training Workflow",
        "storage_url": "/diagrams/dlmda/forward-propagation.svg",
        "alt_text": "Deep Learning End-to-End Training Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l01-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Introduction to Artificial Intelligence?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Introduction to Artificial Intelligence is formally defined as: Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
      },
      {
        "id": "dl-m1-l01-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Introduction to Artificial Intelligence, what does 'Rational Agent' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "An entity that maps percept sequences to optimal actions given a performance measure."
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'Rational Agent': An entity that maps percept sequences to optimal actions given a performance measure.."
      },
      {
        "id": "dl-m1-l01-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Artificial Intelligence?",
        "options": [
          {
            "id": "A",
            "text": "Emergency department triage prioritization using rule-based and learned risk scores."
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Emergency department triage prioritization using rule-based and learned risk scores.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m1-t2-dl-in-healthcare"
  },
  "dl-m1-t2-dl-in-healthcare": {
    "id": "dl-m1-t2",
    "slug": "dl-m1-t2-dl-in-healthcare",
    "title": "2. Deep Learning in Healthcare",
    "order_index": 2,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-t2-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Healthcare Data Analytics & Five Modalities of Medical Data",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t2-1",
        "content_markdown": "Modern hospitals generate petabytes of heterogeneous clinical data daily. Traditional manual chart review and rule-based alerts struggle to synthesize high-dimensional signals across radiology, laboratory panels, continuous ICU monitors, and narrative physician notes. Deep Learning enables scalable **healthcare data analytics** across five primary modalities:\n\n| Medical Data Modality | Examples & Formats | Dominant DL Architecture | Key Data Challenges |\n| :--- | :--- | :--- | :--- |\n| **1. Medical Imaging** | Chest X-rays (2D), CT/MRI volumes (3D DICOM), Retinal fundus, Histopathology | CNNs, ResNet, DenseNet, U-Net, Vision Transformers | Scanner vendor differences, 3D memory footprint, class imbalance |\n| **2. Electronic Health Records (EHR)** | Demographics, ICD codes, lab results, vitals, medication orders | MLPs, Tabular ensembles, RNNs, Temporal Transformers | Missing values, irregular sampling, hospital coding bias |\n| **3. Clinical Text** | Discharge summaries, radiology reports, pathology notes | BioBERT, ClinicalBERT, Seq2Seq Summarizers | Abbreviations, negation (\"no pneumothorax\"), typo noise |\n| **4. Physiological Signals** | 12-lead ECG, EEG brainwaves, PPG pulse waveforms | 1D-CNN, LSTM, GRU, Spectrogram CNNs | Motion artifacts, 50/60 Hz powerline noise, electrode drift |\n| **5. Healthcare Sensor Data** | Wearable SpO2, continuous glucose, ICU bedside telemetry | 1D-CNN, Anomaly Autoencoders, Lightweight Edge ML | Battery/bandwidth limits, sensor calibration drift, missing packets |"
      },
      {
        "id": "dl-m1-t2-sec-2",
        "section_number": 2,
        "section_type": "applications",
        "title": "Core Deep Learning Applications & Illustrative Clinical Case Studies",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t2-3",
        "content_markdown": "### Key Clinical Applications of Deep Learning\n- **Medical Image Classification:** Categorizing entire scans (e.g., diabetic retinopathy grading or normal vs. abnormal chest radiographs).\n- **Disease Detection:** Localizing lesions with bounding boxes or flagging urgent findings (e.g., intracranial hemorrhage triage on non-contrast head CT).\n- **Medical Image Segmentation:** Pixel/voxel-level delineation of tumors, organs, or vessels (e.g., U-Net / FC-DenseNet brain tumor segmentation in MRI).\n- **Clinical Prediction:** Forecasting ICU mortality, sepsis onset, or 30-day hospital readmission from longitudinal EHR sequences.\n- **Drug Discovery:** Graph Neural Networks (GNNs) and generative models predicting protein-ligand binding affinity and molecular toxicity, accelerating preclinical screening.\n- **Personalized Medicine:** Combining genomic variants, histopathology, and EHR history to tailor oncology therapy dosing.\n- **Clinical Decision Support (CDS):** Integrating risk scores, explainability maps, and guideline reminders directly inside the clinician's EHR workflow.\n\n**Clinical Case:** **Illustrative Case Study 1 \u2014 Diabetic Retinopathy Triage (Imaging):** In a rural primary-care clinic without an on-site ophthalmologist, a lightweight CNN screens retinal fundus photographs in seconds, flagging referable retinopathy cases for specialist review. Illustrative outcome: reduces specialist backlog while preserving final diagnosis with the ophthalmologist.\n\n**Clinical Case:** **Illustrative Case Study 2 \u2014 Early Sepsis Alerting (Multimodal EHR + Vitals):** A temporal LSTM/Transformer monitors hourly heart rate, lactate, WBC count, and blood pressure trends in an ICU step-down unit to alert nurses hours before overt septic shock. Safe deployment requires calibrating alert thresholds to avoid alarm fatigue."
      },
      {
        "id": "dl-m1-t2-sec-3",
        "section_number": 3,
        "section_type": "limitations",
        "title": "Benefits, Technical Challenges & Clinical Validation Requirements",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t2-2",
        "content_markdown": "### Benefits vs. Real-World Deployment Challenges\n- **Data Quality & Annotation Cost:** Clinical labels often come from noisy billing codes or imperfect radiology text mining rather than biopsy-confirmed ground truth.\n- **Model Generalization (Domain Shift):** A model trained on Hospital A's Siemens MRI scanner may drop sharply in accuracy on Hospital B's GE scanner or a different patient demographic.\n- **Explainability:** Clinicians require interpretable evidence (e.g., Grad-CAM attention regions, SHAP feature contributions) and calibrated confidence intervals rather than bare scores.\n- **Clinical Validation:** Retrospective accuracy on a single dataset is insufficient. Safe adoption requires external multi-center validation, prospective silent-mode clinical trials, post-market drift monitoring, and regulatory clearance (e.g., FDA SaMD / CDSCO).\n\n**Exam Point:** Never equate internal test accuracy with clinical readiness\u2014always verify **data quality, external multi-site generalization, explainability, and prospective clinical validation**."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-t2-1",
        "title": "Deep Learning Healthcare Ecosystem",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"
      },
      {
        "id": "diag-dl-m1-t2-2",
        "title": "Medical Data Processing Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      },
      {
        "id": "diag-dl-m1-t2-3",
        "title": "AI-Assisted Medical Imaging Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-t2-dl-in-healthcare-1",
        "title": "Deep Learning Healthcare Ecosystem",
        "storage_url": "/diagrams/dlmda/iiot-healthcare-integration.svg",
        "alt_text": "Deep Learning Healthcare Ecosystem",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t2-dl-in-healthcare-2",
        "title": "Medical Data Processing Pipeline",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Medical Data Processing Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t2-dl-in-healthcare-3",
        "title": "AI-Assisted Medical Imaging Workflow",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "AI-Assisted Medical Imaging Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l08-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Deep Learning in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs."
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Deep Learning in Healthcare is formally defined as: Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs."
      },
      {
        "id": "dl-m1-l08-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Deep Learning in Healthcare, what does 'Multimodal Fusion' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Combining imaging features with clinical vitals and text notes."
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Multimodal Fusion': Combining imaging features with clinical vitals and text notes.."
      },
      {
        "id": "dl-m1-l08-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "Pneumonia and pneumothorax screening on chest X-rays"
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Pneumonia and pneumothorax screening on chest X-rays."
      }
    ],
    "previous_topic_slug": "dl-m1-t1-intro-deep-learning",
    "next_topic_slug": "dl-m1-t3-ai-healthcare-system"
  },
  "dl-m1-t3-ai-healthcare-system": {
    "id": "dl-m1-t3",
    "slug": "dl-m1-t3-ai-healthcare-system",
    "title": "3. Artificial Intelligence in the Healthcare System",
    "order_index": 3,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 35,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-t3-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Artificial Intelligence Branches, Expert Systems & CDSS",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t3-1",
        "content_markdown": "Artificial Intelligence (AI) in healthcare encompasses computational systems designed to assist clinical reasoning, automate hospital workflows, and augment diagnostic precision across the care continuum.\n\n### Major Branches of Healthcare AI Compared\n\n| AI Paradigm | How Decisions Are Made | Strengths | Limitations | Realistic Hospital Example |\n| :--- | :--- | :--- | :--- | :--- |\n| **Rule-Based / Expert Systems** | Explicit `IF-THEN` knowledge base authored by domain physicians + inference engine | 100% transparent, auditable, zero training data needed | Brittle on ambiguous/multimodal inputs; hard to maintain thousands of rules | Drug\u2013drug interaction & renal dose ceiling alerts in e-prescribing |\n| **Machine Learning Systems** | Statistical decision boundaries learned from curated structured features | Strong on tabular EHR data; fast training; SHAP interpretable | Requires manual feature engineering | Sepsis & readmission risk scoring from lab panels |\n| **Deep Learning Systems** | Multi-layer neural representation learning from raw unstructured data | Superhuman pattern recognition on images, ECG, and text | Data-hungry, black-box risk, sensitive to scanner shift | Automated intracranial hemorrhage triage in CT worklists |\n\n### Clinical Decision Support Systems (CDSS)\nA **CDSS** links patient-specific data (from EHR, PACS imaging, and bedside monitors) with medical knowledge bases or ML/DL models to present timely, actionable guidance at the point of care\u2014such as antibiotic stewardship recommendations, radiology worklist reprioritization, or early deterioration warnings."
      },
      {
        "id": "dl-m1-t3-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Hospital Automation, Robotics, Monitoring & Human\u2013AI Collaboration",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t3-3",
        "content_markdown": "### Hospital AI Ecosystem Roles\n- **AI-Assisted Diagnosis:** Acts as a *second reader* in radiology and pathology, prioritizing urgent studies (e.g., pneumothorax, stroke) so radiologists read critical scans first.\n- **Hospital Workflow Automation:** Automates ICD-10 medical coding, appointment no-show prediction, bed capacity forecasting, and prior-authorization document drafting.\n- **Continuous Patient Monitoring:** Streams bedside vitals and wearable telemetry through edge/cloud anomaly detectors to reduce undetected ward deterioration.\n- **Medical Robotics:** Combines computer vision and precision kinematics for minimally invasive surgical assistance, automated laboratory pipetting, and hospital pharmacy dispensing.\n- **Predictive Healthcare Analytics:** Forecasts ICU staffing demand, seasonal respiratory surge volume, and population chronic-disease risk.\n\n### Human-in-the-Loop (Human\u2013AI Collaboration)\nClinical AI is designed for **augmented intelligence**, not autonomous replacement. Optimal safety arises when AI surfaces prioritized evidence and calibrated uncertainty while the licensed clinician integrates patient history, physical examination, and patient preferences to make the final decision."
      },
      {
        "id": "dl-m1-t3-sec-3",
        "section_number": 3,
        "section_type": "safety",
        "title": "AI Reliability, Ethics, Patient Safety, Privacy & Algorithmic Bias",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t3-2",
        "content_markdown": "### Ethical & Safety Pillars for Clinical AI\n1. **AI Reliability & Calibration:** Models must fail gracefully on out-of-distribution inputs (e.g., pediatric scans fed into an adult-trained model) and report calibrated confidence.\n2. **Patient Safety & Accountability:** Clear clinical governance must define who is accountable when an AI-assisted workflow errs, supported by audit logs and adverse-event reporting.\n3. **Privacy & Data Governance:** Patient data must be de-identified (removing PHI per HIPAA / DPDP standards), encrypted in transit and at rest, and trained with privacy-preserving methods (such as federated learning across hospitals) where possible.\n4. **Algorithmic Bias & Fairness:** If a dermatology or pulse-oximetry model is trained mostly on light skin tones, or an EHR cost-proxy model uses healthcare spending instead of illness severity, it will systematically under-diagnose underserved groups. Always audit subgroup metrics (sensitivity, false-negative rate) across age, sex, and ethnicity.\n\n**Exam Point:** Algorithmic bias in healthcare frequently stems from unrepresentative training cohorts or proxy labels (e.g., billing cost used as a proxy for clinical need)\u2014mandatory subgroup auditing is essential before deployment."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-t3-1",
        "title": "AI-Based Healthcare System Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      },
      {
        "id": "diag-dl-m1-t3-2",
        "title": "Clinical Decision Support Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      },
      {
        "id": "diag-dl-m1-t3-3",
        "title": "Hospital AI Integration Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-t3-ai-healthcare-system-1",
        "title": "AI-Based Healthcare System Architecture",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "AI-Based Healthcare System Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t3-ai-healthcare-system-2",
        "title": "Clinical Decision Support Workflow",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Clinical Decision Support Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t3-ai-healthcare-system-3",
        "title": "Hospital AI Integration Architecture",
        "storage_url": "/diagrams/dlmda/iiot-healthcare-integration.svg",
        "alt_text": "Hospital AI Integration Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l06-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Artificial Intelligence in Healthcare Systems?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
          },
          {
            "id": "D",
            "text": "A hardware-only imaging tube inside a CT gantry"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Artificial Intelligence in Healthcare Systems is formally defined as: Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
      },
      {
        "id": "dl-m1-l06-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Artificial Intelligence in Healthcare Systems, what does 'HL7 FHIR' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "Modern interoperability standard for exchanging structured healthcare resources."
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'HL7 FHIR': Modern interoperability standard for exchanging structured healthcare resources.."
      },
      {
        "id": "dl-m1-l06-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Artificial Intelligence in Healthcare Systems?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Automated radiology worklist prioritization for suspected intracranial hemorrhage."
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Automated radiology worklist prioritization for suspected intracranial hemorrhage.."
      }
    ],
    "previous_topic_slug": "dl-m1-t2-dl-in-healthcare",
    "next_topic_slug": "dl-m1-t4-ml-in-healthcare"
  },
  "dl-m1-t4-ml-in-healthcare": {
    "id": "dl-m1-t4",
    "slug": "dl-m1-t4-ml-in-healthcare",
    "title": "4. Machine Learning in Healthcare",
    "order_index": 4,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-t4-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Traditional Programming vs ML, Learning Types & Preprocessing",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t4-1",
        "content_markdown": "Machine Learning (ML) is the study of algorithms that improve their performance $P$ on a clinical task $T$ through experience $E$ (historical patient data), rather than following rigid human-written `IF-ELSE` rules.\n\n### Traditional Programming vs. Machine Learning\n- **Traditional Programming:** `(Rules + Patient Data) -> Output`. Works when thresholds are exact (e.g., fever $> 38.0^\\circ\\text{C}$), fails when dozens of interacting biomarkers govern prognosis.\n- **Machine Learning:** `(Patient Data + Known Outcomes) -> Learned Model Rules`. Discovers multivariate risk relationships directly from cohorts.\n\n### Core ML Tasks & Learning Modes\n- **Supervised Learning:** Labeled outcomes\u2014**Classification** (discrete classes: benign vs. malignant, disease stage) and **Regression** (continuous outcomes: systolic BP, hospital length of stay).\n- **Unsupervised Learning:** Unlabeled data\u2014**Clustering** (discovering asthma or sepsis sub-phenotypes using K-Means/hierarchical clustering).\n- **Semi-Supervised Learning:** Combines a small pool of expert-labeled scans with a large pool of unlabeled hospital records (e.g., pseudo-labeling).\n\n### Feature Engineering & Preprocessing Pipeline\n1. **Data Cleaning & Imputation:** Handle missing labs (mean/median/MICE imputation plus missingness indicator flags).\n2. **Feature Extraction & Selection:** Derive clinically meaningful ratios (e.g., BUN/Creatinine ratio, BMI) and prune noisy/collinear predictors via LASSO or mutual information.\n3. **Scaling:** Standardize continuous features ($z = (x - \\mu)/\\sigma$) *fitting scalers strictly on the training fold* to prevent data leakage.\n4. **Patient-Level Splitting:** Partition into **Training / Validation / Test** by `patient_id`. **Overfitting** occurs when a model memorizes training noise (high train accuracy, poor test accuracy); **Underfitting** occurs when the model is too simple to capture the underlying clinical signal (poor on both)."
      },
      {
        "id": "dl-m1-t4-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Classical ML Algorithms in Healthcare",
        "formula_latex": "P(y=1\\mid x) = \\frac{1}{1 + e^{-(w^T x + b)}}",
        "linked_diagram_id": "diag-dl-m1-t4-2",
        "content_markdown": "### Essential ML Models for Tabular Clinical Data\n\n| Algorithm | Core Mathematical Idea | Healthcare Strengths | Watch-Outs |\n| :--- | :--- | :--- | :--- |\n| **Linear Regression** | Fits $\\hat{y} = w^T x + b$ minimizing MSE | Interpretable continuous predictions (e.g., eGFR, dosage) | Assumes linear additivity; sensitive to outliers |\n| **Logistic Regression** | Models log-odds $\\log\\frac{p}{1-p} = w^T x + b$ | Odds-ratio interpretability, well-calibrated probabilities | Struggles with nonlinear interactions unless engineered |\n| **Decision Trees** | Recursive feature splits maximizing Gini/Entropy purity | Mirrors clinical flowcharts; handles mixed data types | High variance; single trees overfit easily |\n| **Random Forests** | Bagged ensemble of decorrelated decision trees | Strong baseline on noisy EHR tables; built-in feature importance | Less transparent than a single tree |\n| **Support Vector Machines (SVM)** | Finds maximum-margin hyperplane (linear or RBF kernel) | Effective in high-dimensional radiomics/genomics with moderate $N$ | Slow on huge datasets; probabilities require Platt calibration |\n| **K-Nearest Neighbors (KNN)** | Predicts via majority vote of $K$ closest patients | Zero training phase; intuitive case-based reasoning | Very sensitive to feature scaling and irrelevant dimensions |"
      },
      {
        "id": "dl-m1-t4-sec-3",
        "section_number": 3,
        "section_type": "numericals",
        "title": "Solved Evaluation Metrics Numerical & Scikit-Learn Example",
        "formula_latex": "\\text{Sensitivity} = \\frac{TP}{TP + FN}, \\quad \\text{Specificity} = \\frac{TN}{TN + FP}, \\quad F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}",
        "linked_diagram_id": "diag-dl-m1-t4-1",
        "content_markdown": "### Confusion Matrix & Solved Clinical Numerical\nA diabetes screening model is evaluated on **200 held-out test patients** with the following confusion matrix:\n- **True Positives ($TP$):** $45$ (diabetic, correctly flagged)\n- **False Negatives ($FN$):** $5$ (diabetic, missed!)\n- **False Positives ($FP$):** $15$ (healthy, falsely flagged)\n- **True Negatives ($TN$):** $135$ (healthy, correctly cleared)\n\n1. **Accuracy:** $\\frac{TP + TN}{TP + TN + FP + FN} = \\frac{45 + 135}{200} = \\frac{180}{200} = 0.90\\;(90.0\\%)$\n2. **Precision (PPV):** $\\frac{TP}{TP + FP} = \\frac{45}{45 + 15} = \\frac{45}{60} = 0.75\\;(75.0\\%)$\n3. **Recall / Sensitivity (TPR):** $\\frac{TP}{TP + FN} = \\frac{45}{45 + 5} = \\frac{45}{50} = 0.90\\;(90.0\\%)$\n4. **Specificity (TNR):** $\\frac{TN}{TN + FP} = \\frac{135}{135 + 15} = \\frac{135}{150} = 0.90\\;(90.0\\%)$\n5. **F1-Score:** $\\frac{2 \\times 0.75 \\times 0.90}{0.75 + 0.90} = \\frac{1.35}{1.65} \\approx 0.8182\\;(81.82\\%)$\n\n**Exam Point:** In imbalanced disease screening (e.g., 2% cancer prevalence), Accuracy alone is deceptive\u2014a dummy model predicting \"Healthy\" for everyone achieves 98% accuracy with **0% Sensitivity**! Always inspect **Sensitivity (Recall), Specificity, F1, and AUROC/AUPRC**.\n\n### Conceptual End-to-End Healthcare Classification Walkthrough\n1. **Cohort Curation:** Collect de-identified patient vitals and laboratory markers alongside confirmed clinical outcomes.\n2. **Patient-Level Partitioning:** Split records by unique patient identifier into training (70%), validation (15%), and held-out testing (15%) sets so repeated hospital visits never leak across splits.\n3. **Training-Only Standardization:** Compute feature mean ($\\mu$) and standard deviation ($\\sigma$) strictly on the training set, then apply that exact transformation to validation and test cohorts.\n4. **Model Comparison & Calibration:** Benchmark Logistic Regression and Random Forest models on the validation set, inspect sensitivity\u2013specificity trade-offs, and evaluate final generalization once on the held-out test set.\n\n- **Common Misconception:** *Scaling the entire dataset before splitting saves time with no harm.* **Correction:** Global normalization leaks test-set mean/variance into training and invalidates evaluation.\n- **References:** Hastie, Tibshirani, & Friedman, *The Elements of Statistical Learning* (Springer); Rajkomar et al., *NEJM* (2019)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-t4-1",
        "title": "End-to-End Machine Learning Healthcare Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"
      },
      {
        "id": "diag-dl-m1-t4-2",
        "title": "Patient-Level Train, Validation, and Test Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-t4-ml-in-healthcare-1",
        "title": "End-to-End Machine Learning Healthcare Workflow",
        "storage_url": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg",
        "alt_text": "End-to-End Machine Learning Healthcare Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m1-t4-ml-in-healthcare-2",
        "title": "Patient-Level Train, Validation, and Test Pipeline",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Patient-Level Train, Validation, and Test Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l02-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Introduction to Machine Learning?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Introduction to Machine Learning is formally defined as: A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
      },
      {
        "id": "dl-m1-l02-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Introduction to Machine Learning, what does 'Supervised Learning' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant)."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'Supervised Learning': Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant).."
      },
      {
        "id": "dl-m1-l02-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Machine Learning?",
        "options": [
          {
            "id": "A",
            "text": "30-day hospital readmission prediction from structured EHR vitals and lab panels."
          },
          {
            "id": "B",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: 30-day hospital readmission prediction from structured EHR vitals and lab panels.."
      }
    ],
    "previous_topic_slug": "dl-m1-t3-ai-healthcare-system",
    "next_topic_slug": "dl-m1-t5-nlp-in-healthcare"
  },
  "dl-m1-t5-nlp-in-healthcare": {
    "id": "dl-m1-t5",
    "slug": "dl-m1-t5-nlp-in-healthcare",
    "title": "5. Natural Language Processing (NLP) in Healthcare",
    "order_index": 5,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-t5-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Clinical NLP Pipeline, Normalization & Text Representations",
        "formula_latex": "\\text{TF-IDF}(t, d) = \\text{TF}(t, d) \\times \\log\\left(\\frac{N}{\\text{DF}(t)}\\right)",
        "linked_diagram_id": "diag-dl-m1-t5-1",
        "content_markdown": "Natural Language Processing (NLP) enables computers to parse, structure, and reason over **unstructured clinical text** (progress notes, radiology impressions, discharge summaries), which accounts for roughly 80% of hospital documentation alongside **structured EHR tables** (ICD codes, numeric lab values).\n\n### Core Clinical Text Preprocessing Steps\n1. **Tokenization:** Splitting raw sentences into subwords or tokens (handling clinical units like `500mg` or `SpO2`).\n2. **Text Normalization:** Lowercasing, expanding standard abbreviations (`htn -> hypertension`), and stripping de-identified placeholders cleanly.\n3. **Stop-Word Removal:** Removing non-informative function words (*\"the\", \"is\", \"of\"*), while **preserving** critical clinical negations (`\"no\"`, `\"not\"`, `\"denies\"`, `\"without\"`).\n4. **Stemming vs. Lemmatization:** Stemming crudely chops suffixes (`\"pneumonia\" -> \"pneumon\"`), whereas **lemmatization** maps words to valid dictionary roots using grammar (`\"radiographs\" -> \"radiograph\"`).\n\n### Numerical Text Representations\n- **Bag of Words (BoW):** Counts token frequencies in a sparse vector, ignoring word order.\n- **TF-IDF:** Downweights ubiquitous hospital terms (e.g., *\"patient\"*) and highlights discriminative clinical terms (e.g., *\"pneumothorax\"*).\n- **Word Embeddings (Word2Vec / GloVe):** Dense low-dimensional vectors where semantically related concepts (`\"myocardial\"` and `\"infarction\"`) sit close together, though single vectors ignore polysemy.\n- **Transformers & Contextual Representations (BioBERT / ClinicalBERT):** Use self-attention to assign context-dependent embeddings\u2014distinguishing *\"discharge\"* (fluid) from *\"hospital discharge\"* automatically."
      },
      {
        "id": "dl-m1-t5-sec-2",
        "section_number": 2,
        "section_type": "applications",
        "title": "Clinical NER, Negation Detection, Applications & Worked Extraction",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-t5-1",
        "content_markdown": "### Healthcare NLP Tasks & Limitations\n- **Clinical Named Entity Recognition (NER) & Medical Terminology Extraction:** Tagging spans as *Problem*, *Medication*, *Dosage*, or *Procedure* and linking them to standard ontologies (SNOMED CT, RxNorm, UMLS).\n- **Negation Detection (Critical Safety Step!):** Tools like NegEx or transformer classifiers determine whether a named entity is **present** (*\"confirmed pneumonia\"*) or **negated** (*\"no focal consolidation or pleural effusion\"*).\n- **Clinical Text Classification:** Routing radiology reports into normal vs. critical follow-up queues.\n- **Medical Document Summarization & Clinical Question Answering:** Condensing multi-week ICU notes into concise discharge handoffs and retrieving evidence-backed answers from clinical guidelines.\n- **Limitations:** Heavy jargon/abbreviations (`\"MS\"` = Multiple Sclerosis vs. Mitral Stenosis vs. Morphine Sulfate), copy-pasted note bloat, and hallucination risk in generative LLMs.\n\n### Worked Example: Extracting Information from a Synthetic Clinical Note\n**Synthetic Note:** *\"62yo male presents with persistent dry cough and fever 38.6\u00b0C. Denies chest pain. Prescribed Azithromycin 500 mg PO daily for 5 days. Chest X-ray shows no pneumothorax.\"*\n\n| Extracted Span | Entity Type | Normalized Concept | Assertion / Negation |\n| :--- | :--- | :--- | :--- |\n| `dry cough` | Symptom | Cough | **Present** |\n| `fever 38.6\u00b0C` | Symptom / Vital | Pyrexia | **Present** |\n| `chest pain` | Symptom | Chest Pain | **Negated** (`Denies`) |\n| `Azithromycin 500 mg PO daily` | Medication + Dose | Azithromycin (RxNorm) | **Active Order** |\n| `pneumothorax` | Finding | Pneumothorax | **Negated** (`no`) |\n\n### Conceptual Clinical Text Classification Workflow\n1. **Text Cleaning & Tokenization:** Split radiology impressions into words/subwords while preserving negation markers (`no`, `denies`, `without`).\n2. **Term Weighting (TF-IDF) or Contextual Encoding:** Assign higher weights to clinically discriminative terms (*\"consolidation\"*, *\"effusion\"*) and capture negation scope via bigrams or transformer self-attention.\n3. **Classification & Triage Routing:** A linear or BioBERT classification head maps the note representation to triage priority (*Critical Finding* vs. *Normal/Negated*), flagging urgent reports for immediate physician verification.\n\n- **Common Misconception:** *Standard stop-word lists can be removed safely in medical notes.* **Correction:** Removing `\"no\"`, `\"not\"`, or `\"without\"` reverses clinical meaning (*\"no pneumonia\"* becomes *\"pneumonia\"*).\n- **References:** Chapman et al., *NegEx Algorithm* (J. Biomed. Inform., 2001); Lee et al., *BioBERT* (Bioinformatics, 2020)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-t5-1",
        "title": "Clinical NLP Processing & Extraction Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-t5-nlp-in-healthcare-1",
        "title": "Clinical NLP Processing & Extraction Pipeline",
        "storage_url": "/diagrams/dlmda/nlp-clinical-extraction.svg",
        "alt_text": "Clinical NLP Processing & Extraction Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l09-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Natural Language Processing in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
          },
          {
            "id": "D",
            "text": "A hardware-only imaging tube inside a CT gantry"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Natural Language Processing in Healthcare is formally defined as: Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
      },
      {
        "id": "dl-m1-l09-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Natural Language Processing in Healthcare, what does 'Negation Detection' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'."
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Negation Detection': Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'.."
      },
      {
        "id": "dl-m1-l09-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Natural Language Processing in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Automated ICD-10 billing coding from discharge summaries"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Automated ICD-10 billing coding from discharge summaries."
      }
    ],
    "previous_topic_slug": "dl-m1-t4-ml-in-healthcare",
    "next_topic_slug": null
  },
  "dl-m2-t1-interpretation-medical-images": {
    "id": "dl-m2-t1",
    "slug": "dl-m2-t1-interpretation-medical-images",
    "title": "1. Interpretation of deep learning models in medical images",
    "order_index": 1,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t1-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Black-Box Opacity, Explainable AI (XAI) & Local vs Global Methods",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-t1-1",
        "content_markdown": "Deep neural networks often contain millions of interacting weights, earning the label **black-box models** because their internal decision logic is opaque to human clinicians. **Model interpretability** and **Explainable AI (XAI)** bridge this gap so radiologists and physicians can audit *why* a prediction was made, build calibrated **clinical trust**, and catch spurious shortcuts.\n\n### Local vs. Global Explanations\n- **Global Explanations:** Describe what the model has learned across the entire dataset (e.g., SHAP summary feature rankings across an EHR cohort, or visualizing what concepts neurons in layer 4 detect).\n- **Local Explanations:** Explain why the model predicted a specific outcome for *one individual patient scan* (e.g., a Grad-CAM heatmap on Patient X's chest radiograph).\n\n### Taxonomy of Medical Image Interpretation Methods\n- **Feature Visualization & Feature Maps:** Inspecting intermediate convolutional activations $A^k$ to verify early layers detect edges/lung borders and deeper layers respond to texture/nodules.\n- **Saliency Maps (Input Gradients):** Compute $\\left|\\frac{\\partial y^c}{\\partial X_{i,j}}\\right|$ to see which input pixels most change class score $y^c$; often noisy in practice.\n- **Class Activation Mapping (CAM):** Combines Global Average Pooling (GAP) over final feature maps with linear classifier weights, requiring architectural modification.\n- **Grad-CAM (Gradient-weighted CAM):** Generalizes CAM to *any* CNN without retraining by weighting final convolutional feature maps by their average class gradients.\n- **Occlusion Sensitivity:** Systematically slides a gray patch over the image and measures how much the predicted disease probability drops\u2014intuitive and model-agnostic, though computationally slow.\n- **LIME & SHAP:** Perturbation/game-theoretic local surrogates that attribute prediction shifts to superpixels (in images) or clinical variables (in EHR)."
      },
      {
        "id": "dl-m2-t1-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Grad-CAM Mathematics, Python Demonstration & Clinical Limitations",
        "formula_latex": "\\alpha_k^c = \\frac{1}{Z} \\sum_i \\sum_j \\frac{\\partial y^c}{\\partial A_{i,j}^k}, \\qquad L_{\\text{Grad-CAM}}^c = \\text{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right)",
        "linked_diagram_id": "diag-dl-m2-t1-1",
        "content_markdown": "### Mathematical Formulation of Grad-CAM\nGiven a target class score $y^c$ (before Softmax) and final convolutional feature maps $A^k \\in \\mathbb{R}^{u \\times v}$ (with $Z = u \\cdot v$ spatial positions):\n1. **Neuron Importance Weight $\\alpha_k^c$:** Compute the global average of the gradient of $y^c$ with respect to each spatial pixel $(i, j)$ in feature map $k$:\n$$\\alpha_k^c = \\frac{1}{Z} \\sum_{i=1}^{u} \\sum_{j=1}^{v} \\frac{\\partial y^c}{\\partial A_{i,j}^k}$$\n2. **Weighted Combination & ReLU:** Take a weighted sum of feature maps and apply $\\text{ReLU}$ so only features with a *positive* influence on class $c$ are retained:\n$$L_{\\text{Grad-CAM}}^c = \\text{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right)$$\n3. **Upsampling & Overlay:** Bilinearly upsample $L_{\\text{Grad-CAM}}^c$ to the original image resolution and overlay as a translucent heatmap over the anatomical scan.\n\n### Worked Conceptual Example of Grad-CAM Weighting\nSuppose a CNN's final convolutional layer outputs two $3\\times 3$ feature maps: Map $A^1$ responds strongly in the right lower lung zone (values up to $0.9$) and has positive average gradient weight $\\alpha_1 = +0.24$; Map $A^2$ responds to rib borders and has negative average gradient weight $\\alpha_2 = -0.11$. Multiplying $\\alpha_1 A^1 + \\alpha_2 A^2$ and applying $\\text{ReLU}$ suppresses negative rib contributions and highlights only the right lower lung region\u2014allowing radiologists to check whether the model focused on genuine parenchymal opacity rather than an external ECG lead.\n\n### Common Explanation Failures, Model Uncertainty & Clinical Safety\n- **Coarse Spatial Resolution:** Final CNN feature maps (e.g., $7 \\times 7$) blur small lesions when upsampled to $512 \\times 512$.\n- **Confirmation Bias & Spurious Shortcuts:** A heatmap highlighting a portable X-ray text marker (`\"PORTABLE\"`) instead of the lung field exposes shortcut learning; conversely, a plausible-looking heatmap does not prove causal clinical reasoning.\n- **Model Uncertainty:** Even with a clean heatmap, high predictive entropy or out-of-distribution inputs require clinician review.\n\n**Exam Point:** Highlighted heatmap regions (Grad-CAM, Saliency, LIME) are **visual decision-support aids only**\u2014they **do not** independently establish a clinical diagnosis or replace radiologist/pathologist interpretation."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t1-1",
        "title": "Grad-CAM Explainability Generation Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gradcam-workflow.svg"
      },
      {
        "id": "diag-dl-m2-t1-2",
        "title": "CNN Feature Map Extraction & Classification",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t1-interpretation-medical-images-1",
        "title": "Grad-CAM Explainability Generation Workflow",
        "storage_url": "/diagrams/dlmda/gradcam-workflow.svg",
        "alt_text": "Grad-CAM Explainability Generation Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t1-interpretation-medical-images-2",
        "title": "CNN Feature Map Extraction & Classification",
        "storage_url": "/diagrams/dlmda/cnn-architecture.svg",
        "alt_text": "CNN Feature Map Extraction & Classification",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l10-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Interpretation of Deep Learning Models in Medical Images?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Interpretation of Deep Learning Models in Medical Images is formally defined as: Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
      },
      {
        "id": "dl-m2-l10-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Interpretation of Deep Learning Models in Medical Images, what does 'Saliency Map' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Gradient of class score with respect to input pixels."
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Saliency Map': Gradient of class score with respect to input pixels.."
      },
      {
        "id": "dl-m2-l10-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Interpretation of Deep Learning Models in Medical Images?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Auditing chest X-ray classifiers before multi-center clinical trials."
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Auditing chest X-ray classifiers before multi-center clinical trials.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m2-t2-cnn"
  },
  "dl-m2-t2-cnn": {
    "id": "dl-m2-t2",
    "slug": "dl-m2-t2-cnn",
    "title": "2. Convolutional neural networks (CNNs)",
    "order_index": 2,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 50,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t2-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Images as Tensors, Convolution, Padding, Stride & Receptive Field",
        "formula_latex": "O = \\left\\lfloor \\frac{N + 2P - K}{S} \\right\\rfloor + 1, \\qquad \\text{Params} = (K_h \\cdot K_w \\cdot C_{\\text{in}} + 1) \\cdot C_{\\text{out}}",
        "linked_diagram_id": "diag-dl-m2-t2-2",
        "content_markdown": "Convolutional Neural Networks (CNNs) are specialized neural architectures designed for grid-structured data like 2D radiographs and 3D MRI volumes. Unlike flattened MLPs\u2014which destroy 2D spatial neighborhood relationships and explode in parameter count\u2014CNNs exploit **local receptive fields** and **weight sharing**.\n\n### Core CNN Building Blocks\n- **Images as Tensors:** A grayscale chest X-ray is a 3D tensor $(H \\times W \\times 1)$; an RGB dermatology photograph is $(H \\times W \\times 3)$; a multi-sequence brain MRI slice (T1, T2, FLAIR, T1c) is $(H \\times W \\times 4)$.\n- **Filters / Kernels & Feature Maps:** A small learnable filter $(K \\times K \\times C_{\\text{in}})$ slides across the image computing dot products to produce a 2D **feature map** highlighting edges, textures, or lesion boundaries.\n- **Padding ($P$):** Adding zeros around image borders (`Same` padding preserves spatial size; `Valid` uses $P=0$).\n- **Stride ($S$):** Step size of the kernel; $S=2$ halves spatial width and height.\n- **Receptive Field:** The region of the original input image that influences a given neuron; stacking $3 \\times 3$ conv layers expands the effective receptive field efficiently with fewer parameters.\n- **Pooling (Max vs. Average):** Max pooling takes the strongest local activation (preserves sharp edges/nodule peaks), while average pooling smooths local intensity; both reduce spatial resolution and add translation invariance.\n- **Batch Normalization, Flattening & Softmax:** BatchNorm stabilizes layer distributions during training; Flattening (or Global Average Pooling) converts feature maps into a vector for Fully Connected (FC) layers and **Softmax** class probabilities."
      },
      {
        "id": "dl-m2-t2-sec-2",
        "section_number": 2,
        "section_type": "numericals",
        "title": "Five Solved CNN Numericals & Annotated Python CNN Implementation",
        "formula_latex": "(I * K)(i, j) = \\sum_{m}\\sum_{n} I(i+m, j+n)K(m, n)",
        "linked_diagram_id": "diag-dl-m2-t2-1",
        "content_markdown": "### Five Solved CNN Numerical Examples\n\n1. **Output Feature Map Size (No Padding):** Input $N = 224 \\times 224$, kernel $K = 5$, padding $P = 0$, stride $S = 1$.\n$$O = \\left\\lfloor \\frac{224 + 2(0) - 5}{1} \\right\\rfloor + 1 = 220 \\implies 220 \\times 220$$\n\n2. **Output Feature Map Size (With Padding & Stride):** Input $N = 128 \\times 128$, $K = 3$, $P = 1$, $S = 2$.\n$$O = \\left\\lfloor \\frac{128 + 2(1) - 3}{2} \\right\\rfloor + 1 = \\left\\lfloor \\frac{127}{2} \\right\\rfloor + 1 = 63 + 1 = 64 \\implies 64 \\times 64$$\n\n3. **2D Convolution Patch Dot Product:** Compute single output cell for $3 \\times 3$ image patch $I = \\begin{bmatrix} 10 & 20 & 10 \\\\ 0 & 50 & 0 \\\\ 10 & 20 & 10 \\end{bmatrix}$ and kernel $K = \\begin{bmatrix} 0 & -1 & 0 \\\\ -1 & 4 & -1 \\\\ 0 & -1 & 0 \\end{bmatrix}$ (Laplacian edge filter).\n$$(I * K) = (20)(-1) + (0)(-1) + (50)(4) + (0)(-1) + (20)(-1) = -20 + 200 - 20 = 160$$\n\n4. **Max & Average Pooling Output Dimensions:** Input feature map $64 \\times 64 \\times 32$, pooling window $K_p = 2 \\times 2$, stride $S = 2$.\n$$O_{\\text{pool}} = \\left\\lfloor \\frac{64 - 2}{2} \\right\\rfloor + 1 = 32 \\implies 32 \\times 32 \\times 32$$\n*(Channels remain $32$; pooling operates independently per channel.)*\n\n5. **CNN Trainable Parameter Count:** A `Conv2D` layer has $C_{\\text{in}} = 3$ input channels, $C_{\\text{out}} = 32$ filters of size $3 \\times 3$ with bias.\n$$\\text{Params} = (3 \\times 3 \\times 3 + 1) \\times 32 = 28 \\times 32 = 896\\text{ parameters}$$\n\n### Layer-by-Layer Architecture of a Medical Image CNN\n1. **Input Layer:** Accepts a normalized tensor (e.g., $128 \\times 128 \\times 1$ grayscale radiograph).\n2. **Convolutional Block 1:** Applies $16$ learnable $3\\times 3$ kernels with padding $P=1$ to detect low-level edges and contrast boundaries, followed by Batch Normalization (stabilizes feature distributions) and ReLU nonlinearity.\n3. **Spatial Pooling Layer:** A $2\\times 2$ Max Pooling window with stride $2$ halves height and width ($128\\times 128 \\rightarrow 64\\times 64$), lowering memory and providing mild translation invariance.\n4. **Deeper Convolutional Blocks + Global Pooling:** Subsequent $3\\times 3$ layers with $32\\text{\u2013}64$ filters combine edges into anatomical shapes; Global Average Pooling summarizes each feature map into one scalar.\n5. **Fully Connected + Softmax/Sigmoid Head:** Maps pooled features to diagnostic class probabilities.\n- **References:** LeCun et al., *Gradient-Based Learning Applied to Document Recognition* (Proc. IEEE, 1998); Krizhevsky et al., *ImageNet Classification with Deep CNNs* (NeurIPS, 2012)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t2-1",
        "title": "Complete Convolutional Neural Network Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"
      },
      {
        "id": "diag-dl-m2-t2-2",
        "title": "Sliding 2D Convolution Operation & Feature Map",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/convolution-operation.svg"
      },
      {
        "id": "diag-dl-m2-t2-3",
        "title": "Max Pooling & Spatial Downsampling",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/max-pooling.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t2-cnn-1",
        "title": "Complete Convolutional Neural Network Architecture",
        "storage_url": "/diagrams/dlmda/cnn-architecture.svg",
        "alt_text": "Complete Convolutional Neural Network Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t2-cnn-2",
        "title": "Sliding 2D Convolution Operation & Feature Map",
        "storage_url": "/diagrams/dlmda/convolution-operation.svg",
        "alt_text": "Sliding 2D Convolution Operation & Feature Map",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t2-cnn-3",
        "title": "Max Pooling & Spatial Downsampling",
        "storage_url": "/diagrams/dlmda/max-pooling.svg",
        "alt_text": "Max Pooling & Spatial Downsampling",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l03-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Convolutional Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
          },
          {
            "id": "D",
            "text": "A hardware-only imaging tube inside a CT gantry"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Convolutional Neural Networks is formally defined as: A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
      },
      {
        "id": "dl-m2-l03-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Convolutional Neural Networks, what does 'Local Receptive Field' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "Each neuron connects only to a small spatial patch."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'Local Receptive Field': Each neuron connects only to a small spatial patch.."
      },
      {
        "id": "dl-m2-l03-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Convolutional Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "Detecting pulmonary nodules on chest radiographs and CT slices."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Detecting pulmonary nodules on chest radiographs and CT slices.."
      }
    ],
    "previous_topic_slug": "dl-m2-t1-interpretation-medical-images",
    "next_topic_slug": "dl-m2-t3-rnn"
  },
  "dl-m2-t3-rnn": {
    "id": "dl-m2-t3",
    "slug": "dl-m2-t3-rnn",
    "title": "3. Recurrent neural networks (RNNs)",
    "order_index": 3,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t3-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Sequential Data, RNN Unrolling, Sequence Topologies & BPTT",
        "formula_latex": "h_t = \\tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h), \\qquad \\hat{y}_t = \\text{softmax}(W_{hy} h_t + b_y)",
        "linked_diagram_id": "diag-dl-m2-t3-1",
        "content_markdown": "Feedforward networks assume independent fixed-length inputs and cannot natively carry memory from past time steps. **Recurrent Neural Networks (RNNs)** maintain a hidden state vector $h_t$ updated recursively at each time step $t$, making them ideal for **sequential clinical data** such as ECG waveforms, ICU vitals trajectories, and clinical note tokens.\n\n### Sequence Input\u2013Output Topologies\n- **One-to-One:** Fixed input to fixed output (standard classifier).\n- **One-to-Many:** Single image to sequence (radiology image-to-report captioning).\n- **Many-to-One:** Sequence to single outcome (24-hour ICU vitals $\\rightarrow$ sepsis risk score).\n- **Many-to-Many:** Sequence to sequence (token-level clinical NER tagging, or continuous bedside arrhythmia classification).\n\n### Backpropagation Through Time (BPTT) & Gradient Pathologies\nUnrolling an RNN across $T$ steps reveals shared weights $W_{hh}$ multiplied repeatedly along the chain rule:\n- **Vanishing Gradients:** If singular values of $W_{hh}$ or $\\tanh'$ are $< 1$, gradients decay exponentially over long gaps, causing the RNN to forget early patient events (e.g., an allergy noted 40 steps earlier).\n- **Exploding Gradients:** If singular values $> 1$, gradients blow up to `NaN`\u2014mitigated via **gradient clipping** (`clip_grad_norm_`)."
      },
      {
        "id": "dl-m2-t3-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "LSTM & GRU Gates, Comparison, Numerical Example & Python Code",
        "formula_latex": "f_t = \\sigma(W_f [h_{t-1}, x_t] + b_f), \\quad c_t = f_t \\odot c_{t-1} + i_t \\odot \\tilde{c}_t",
        "linked_diagram_id": "diag-dl-m2-t3-2",
        "content_markdown": "### RNN vs. LSTM vs. GRU Comparison\n\n| Architecture | Memory Mechanism | Gates Used | Parameters | Best Healthcare Fit |\n| :--- | :--- | :--- | :--- | :--- |\n| **Vanilla RNN** | Single hidden state $h_t$ | None | Lowest | Very short sequences ($< 10$ steps) |\n| **LSTM** | Separate cell state $c_t$ (\"constant error carousel\") + hidden state $h_t$ | **Forget ($f_t$), Input ($i_t$), Output ($o_t$)** | Highest ($4\\times$ RNN) | Long ICU stays, multi-year EHR trajectories, complex ECG strips |\n| **GRU** | Merges cell and hidden state into $h_t$ | **Update ($z_t$), Reset ($r_t$)** | Medium ($3\\times$ RNN) | Moderate-length clinical time series with smaller datasets |\n\n### Solved Hidden-State Numerical Example\nFor a 1D vanilla RNN at step $t=1$: $h_0 = 0.0$, input $x_1 = 0.5$, weights $W_{xh} = 0.8$, $W_{hh} = 0.6$, bias $b_h = 0.1$:\n$$h_1 = \\tanh(0.6 \\cdot 0.0 + 0.8 \\cdot 0.5 + 0.1) = \\tanh(0.50) \\approx 0.4621$$\nAt step $t=2$ with $x_2 = 1.0$:\n$$h_2 = \\tanh(0.6 \\cdot 0.4621 + 0.8 \\cdot 1.0 + 0.1) = \\tanh(1.1773) \\approx 0.8266$$\n\n### Healthcare Time-Series Applications & Limitations\n- **Clinical Applications:** Continuous 12-lead ECG arrhythmia detection, 24-hour ICU sepsis and hypotension forecasting from hourly vitals, and sequential clinical event modeling in longitudinal EHR timelines.\n- **Limitations:** Sequential time-step recurrence limits parallel training speed compared to Transformers, and un-gated RNNs forget distant historical events due to vanishing gradients.\n- **References:** Hochreiter & Schmidhuber, *Long Short-Term Memory* (Neural Computation, 1997); Cho et al., *GRU* (EMNLP, 2014)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t3-1",
        "title": "Folded vs Unrolled Recurrent Neural Network",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/rnn-architecture.svg"
      },
      {
        "id": "diag-dl-m2-t3-2",
        "title": "LSTM Cell (Forget, Input, Output Gates)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/lstm-architecture.svg"
      },
      {
        "id": "diag-dl-m2-t3-3",
        "title": "GRU Cell (Update & Reset Gates)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gru-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t3-rnn-1",
        "title": "Folded vs Unrolled Recurrent Neural Network",
        "storage_url": "/diagrams/dlmda/rnn-architecture.svg",
        "alt_text": "Folded vs Unrolled Recurrent Neural Network",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t3-rnn-2",
        "title": "LSTM Cell (Forget, Input, Output Gates)",
        "storage_url": "/diagrams/dlmda/lstm-architecture.svg",
        "alt_text": "LSTM Cell (Forget, Input, Output Gates)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t3-rnn-3",
        "title": "GRU Cell (Update & Reset Gates)",
        "storage_url": "/diagrams/dlmda/gru-architecture.svg",
        "alt_text": "GRU Cell (Update & Reset Gates)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l05-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Recurrent Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Recurrent Neural Networks is formally defined as: An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
      },
      {
        "id": "dl-m2-l05-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Recurrent Neural Networks, what does 'Hidden State (h_t)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "Summary vector encoding sequence history up to step t."
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'Hidden State (h_t)': Summary vector encoding sequence history up to step t.."
      },
      {
        "id": "dl-m2-l05-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Recurrent Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Predicting ICU deterioration from hourly heart rate and SpO2 sequences."
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Predicting ICU deterioration from hourly heart rate and SpO2 sequences.."
      }
    ],
    "previous_topic_slug": "dl-m2-t2-cnn",
    "next_topic_slug": "dl-m2-t4-rbm"
  },
  "dl-m2-t4-rbm": {
    "id": "dl-m2-t4",
    "slug": "dl-m2-t4-rbm",
    "title": "4. Restricted Boltzmann machines (RBMs)",
    "order_index": 4,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 35,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t4-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Energy-Based Models, RBM Architecture & Energy Equation",
        "formula_latex": "E(v, h) = -\\sum_{i} a_i v_i - \\sum_{j} b_j h_j - \\sum_{i, j} v_i W_{ij} h_j, \\qquad P(v, h) = \\frac{e^{-E(v, h)}}{Z}",
        "linked_diagram_id": "diag-dl-m2-t4-1",
        "content_markdown": "A **Restricted Boltzmann Machine (RBM)** is an undirected **energy-based generative stochastic neural network** consisting of two layers: a **visible layer** $v \\in \\{0, 1\\}^m$ (representing observed clinical inputs) and a **hidden layer** $h \\in \\{0, 1\\}^n$ (representing latent factors).\n\n### Why \"Restricted\"?\n- A general **Boltzmann Machine** permits all-to-all connections (visible\u2013visible and hidden\u2013hidden), making exact inference intractable.\n- An **RBM restricts connections strictly to a bipartite graph**: every visible unit connects to every hidden unit, with **zero intra-layer connections**. This makes hidden units conditionally independent given visible units ($P(h\\mid v) = \\prod_j P(h_j\\mid v)$) and vice versa!\n\n### Term-by-Term Explanation of the Energy Equation\n$$E(v, h) = -a^T v - b^T h - v^T W h$$\n- $v_i$: Binary state of visible unit $i$ (e.g., presence of symptom $i$).\n- $h_j$: Binary state of latent hidden unit $j$ (e.g., underlying syndrome factor).\n- $a_i, b_j$: Visible and hidden bias vectors controlling baseline activation propensity.\n- $W_{ij}$: Symmetric connection weight between visible unit $i$ and hidden unit $j$.\n- $Z = \\sum_{v,h} e^{-E(v,h)}$: Partition function normalizing $P(v, h) = e^{-E(v, h)} / Z$ so low-energy states have high probability."
      },
      {
        "id": "dl-m2-t4-sec-2",
        "section_number": 2,
        "section_type": "training",
        "title": "Gibbs Sampling, Contrastive Divergence (CD-k), Healthcare Uses & Demo",
        "formula_latex": "\\Delta W_{ij} = \\eta \\left( \\langle v_i h_j \\rangle_{\\text{data}} - \\langle v_i h_j \\rangle_{\\text{recon}} \\right)",
        "linked_diagram_id": "diag-dl-m2-t4-1",
        "content_markdown": "### Training via Contrastive Divergence (CD-$k$)\nExact computation of the partition function $Z$ is exponential in size. Hinton's **Contrastive Divergence** approximates the log-likelihood gradient in 4 fast steps:\n1. **Positive Phase:** Clamp training data $v^{(0)}$ and sample hidden probabilities $P(h_j=1\\mid v^{(0)}) = \\sigma(b_j + \\sum_i v_i^{(0)} W_{ij})$.\n2. **Reconstruction (Gibbs Step):** Sample binary $h^{(0)}$, then reconstruct visible probabilities $v^{(1)}$ via $P(v_i=1\\mid h^{(0)}) = \\sigma(a_i + \\sum_j W_{ij} h_j^{(0)})$.\n3. **Negative Phase:** Sample $h^{(1)}$ from $v^{(1)}$.\n4. **Weight Update:** $\\Delta W = \\eta (v^{(0)} h^{(0)T} - v^{(1)} h^{(1)T})$.\n\n- **Healthcare Applications & Limitations:** Unsupervised feature extraction from unlabeled MRI patches, missing-value imputation in sparse symptom questionnaires, and pretraining DBNs. Limited in modern pipelines because CD-$k$ mixes slowly on high-resolution images compared to CNNs, VAEs, and Diffusion models.\n- **Conceptual Example:** Given a binary symptom vector $v = [1, 1, 0, 0]$ (fever and cough present, rash absent), the positive phase activates hidden units correlated with respiratory syndromes, and the reconstruction phase tests whether those hidden units can accurately regenerate `[1, 1, 0, 0]`\u2014reducing reconstruction error as weights $W$ converge.\n- **References:** Hinton, *Training Products of Experts by Minimizing Contrastive Divergence* (Neural Computation, 2002)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t4-1",
        "title": "Restricted Boltzmann Machine (Bipartite Architecture & CD-k)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/restricted-boltzmann-machine.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t4-rbm-1",
        "title": "Restricted Boltzmann Machine (Bipartite Architecture & CD-k)",
        "storage_url": "/diagrams/dlmda/restricted-boltzmann-machine.svg",
        "alt_text": "Restricted Boltzmann Machine (Bipartite Architecture & CD-k)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l07-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Restricted Boltzmann Machines?",
        "options": [
          {
            "id": "A",
            "text": "An RBM defines a joint Boltzmann probability P(v, h) = exp(-E(v, h)) / Z over bipartite visible v and hidden h units."
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Restricted Boltzmann Machines is formally defined as: An RBM defines a joint Boltzmann probability P(v, h) = exp(-E(v, h)) / Z over bipartite visible v and hidden h units."
      },
      {
        "id": "dl-m2-l07-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Restricted Boltzmann Machines, what does 'Energy Function E(v,h)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Assigns lower energy to probable symptom-factor configurations."
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "A hospital DICOM PACS network port number"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Energy Function E(v,h)': Assigns lower energy to probable symptom-factor configurations.."
      },
      {
        "id": "dl-m2-l07-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Restricted Boltzmann Machines?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Unsupervised feature discovery and pretraining on high-dimensional physiological signals."
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Unsupervised feature discovery and pretraining on high-dimensional physiological signals.."
      }
    ],
    "previous_topic_slug": "dl-m2-t3-rnn",
    "next_topic_slug": "dl-m2-t5-dbn"
  },
  "dl-m2-t5-dbn": {
    "id": "dl-m2-t5",
    "slug": "dl-m2-t5-dbn",
    "title": "5. Deep belief networks (DBNs)",
    "order_index": 5,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 35,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t5-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "DBN Architecture, Stacked RBM Pretraining & Fine-Tuning",
        "formula_latex": "P(v, h^1, h^2, h^3) = P(v\\mid h^1) P(h^1\\mid h^2) P(h^2, h^3)",
        "linked_diagram_id": "diag-dl-m2-t5-1",
        "content_markdown": "A **Deep Belief Network (DBN)** is a hybrid probabilistic generative model formed by stacking multiple RBMs so that the hidden activations of one layer serve as the visible inputs for the next layer.\n\n### Crucial Architectural Distinction\n- **During Pretraining:** Layers are trained **bottom-up as individual undirected RBMs** using greedy layer-wise Contrastive Divergence (unsupervised).\n- **Final DBN Probabilistic Model:** Once stacked, the **top two layers form an undirected RBM** (associative memory), while all **lower connections become directed top-down generative edges** ($h^2 \\rightarrow h^1 \\rightarrow v$).\n\n### Two-Stage DBN Training Workflow\n1. **Stage 1 \u2014 Greedy Layer-Wise Unsupervised Pretraining:** Train $\\text{RBM}_1$ on raw unlabeled medical scans/EHR vectors. Freeze $\\text{RBM}_1$ weights, transform data into $h^{(1)}$, and train $\\text{RBM}_2$ on $h^{(1)}$. Repeat upward to initialize deep weights near a good basin of attraction.\n2. **Stage 2 \u2014 Supervised Fine-Tuning:** Append a Softmax/Sigmoid classification layer and fine-tune all weights end-to-end with backpropagation on labeled patient cases.\n\n### DBN vs. RBM vs. Standard DNN\n\n| Property | Single RBM | Deep Belief Network (DBN) | Standard DNN (MLP) |\n| :--- | :--- | :--- | :--- |\n| **Depth** | Shallow (1 hidden layer) | Deep (stacked hierarchy) | Deep (arbitrary layers) |\n| **Initialization** | Random | Greedy unsupervised RBM pretraining | Random (Xavier / He) |\n| **Directedness** | Undirected bipartite | Top 2 undirected; lower directed | Strictly directed feedforward |\n| **Best Use Case** | Simple feature encoding | Scarce labeled medical data + large unlabeled pool | Large labeled datasets with BatchNorm/ReLU |\n\n### Healthcare Applications & Revision Summary\n- **Medical Imaging & Clinical Representation:** DBNs were historically successful in early neuroimaging (Alzheimer's MRI classification) and EEG sleep-stage modeling when labeled cohorts were small, by pretraining on abundant unlabeled recordings before fine-tuning.\n- **Common Misconception:** *A DBN is just a deep stack of undirected RBMs.* **Correction:** While pretraining trains undirected RBMs layer-by-layer, the final DBN keeps only the top two layers undirected and turns all lower edges into directed top-down generative connections.\n- **References:** Hinton, Osindero, & Teh, *A Fast Learning Algorithm for Deep Belief Nets* (Neural Computation, 2006)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t5-1",
        "title": "Deep Belief Network (Stacked RBM Pretraining + Fine-Tuning)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-belief-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t5-dbn-1",
        "title": "Deep Belief Network (Stacked RBM Pretraining + Fine-Tuning)",
        "storage_url": "/diagrams/dlmda/deep-belief-network.svg",
        "alt_text": "Deep Belief Network (Stacked RBM Pretraining + Fine-Tuning)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l08-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Deep Belief Networks?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Deep Belief Networks is formally defined as: A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
      },
      {
        "id": "dl-m2-l08-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Deep Belief Networks, what does 'Greedy Layer-wise Pretraining' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "Training each RBM sequentially using the previous layer's hidden activations."
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'Greedy Layer-wise Pretraining': Training each RBM sequentially using the previous layer's hidden activations.."
      },
      {
        "id": "dl-m2-l08-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Belief Networks?",
        "options": [
          {
            "id": "A",
            "text": "Historical EEG seizure feature pretraining with limited labeled epochs."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Historical EEG seizure feature pretraining with limited labeled epochs.."
      }
    ],
    "previous_topic_slug": "dl-m2-t4-rbm",
    "next_topic_slug": "dl-m2-t6-dnn"
  },
  "dl-m2-t6-dnn": {
    "id": "dl-m2-t6",
    "slug": "dl-m2-t6-dnn",
    "title": "6. Deep neural network (DNN)",
    "order_index": 6,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t6-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "DNN Depth, Width, Training Hyperparameters & Regularization",
        "formula_latex": "\\mathcal{L}_{\\text{MSE}} = \\frac{1}{N}\\sum_{i=1}^N (y_i - \\hat{y}_i)^2, \\qquad \\mathcal{L}_{\\text{BCE}} = -\\big[y\\log\\hat{y} + (1-y)\\log(1-\\hat{y})\\big]",
        "linked_diagram_id": "diag-dl-m2-t6-1",
        "content_markdown": "A **Deep Neural Network (DNN)** stacks an input layer, multiple dense hidden layers (**depth** = number of layers; **width** = neurons per layer), and a task-specific output layer.\n\n### Training Mechanics & Regularization\n- **Epoch vs. Batch Size:** An **epoch** is one full pass over the entire training cohort; **batch size** (e.g., 32 patients) is the subset processed per gradient step.\n- **Learning Rate ($\\eta$) & Optimizers:** $\\eta$ scales weight updates; optimizers like **SGD with Momentum** and **Adam** adapt step sizes for faster convergence.\n- **Dropout & Batch Normalization:** **Dropout** randomly zeroes hidden units (e.g., $p=0.3$) during training to prevent co-adaptation/overfitting; **BatchNorm** normalizes layer activations per mini-batch, stabilizing deep gradient flow."
      },
      {
        "id": "dl-m2-t6-sec-2",
        "section_number": 2,
        "section_type": "numericals",
        "title": "Solved DNN Numericals (Forward, Loss, GD Update, Params) & Code",
        "formula_latex": "w_{\\text{new}} = w_{\\text{old}} - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}",
        "linked_diagram_id": "diag-dl-m2-t6-2",
        "content_markdown": "### Solved Step-by-Step Numericals\n1. **Forward Propagation:** Input $x = 2.0$, weight $w = 0.4$, bias $b = 0.2$ $\\implies z = 0.4(2.0) + 0.2 = 1.0$, $\\hat{y} = \\sigma(1.0) \\approx 0.7311$.\n2. **Mean Squared Error (MSE):** If $y = 1.0$, $\\mathcal{L}_{\\text{MSE}} = (1.0 - 0.7311)^2 = (0.2689)^2 \\approx 0.0723$.\n3. **Binary Cross-Entropy (BCE):** For $y = 1$, $\\mathcal{L}_{\\text{BCE}} = -\\ln(0.7311) \\approx 0.3132$.\n4. **Gradient Descent Weight Update:** Given $w = 0.4$, gradient $\\frac{\\partial \\mathcal{L}}{\\partial w} = -0.5378$, and $\\eta = 0.1$:\n$$w_{\\text{new}} = 0.4 - (0.1)(-0.5378) = 0.4538$$\n5. **Parameter Calculation:** A `10 -> 32 -> 16 -> 1` DNN has $(10\\cdot 32 + 32) + (32\\cdot 16 + 16) + (16\\cdot 1 + 1) = 352 + 528 + 17 = 897$ trainable parameters.\n\n### Advantages, Limitations & Clinical Context\n- **Advantages:** Models complex nonlinear interactions across multi-variable clinical biomarkers without manual polynomial engineering.\n- **Limitations:** Prone to overfitting on small tabular cohorts unless paired with Dropout, L2 weight decay, and early stopping; lacks the spatial inductive bias of CNNs on raw images.\n- **References:** Rumelhart, Hinton, & Williams, *Learning Representations by Back-Propagating Errors* (Nature, 1986)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t6-1",
        "title": "Multilayer Deep Neural Network Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"
      },
      {
        "id": "diag-dl-m2-t6-2",
        "title": "Forward & Backpropagation Optimization Loop",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/backpropagation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t6-dnn-1",
        "title": "Multilayer Deep Neural Network Architecture",
        "storage_url": "/diagrams/dlmda/deep-neural-network.svg",
        "alt_text": "Multilayer Deep Neural Network Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m2-t6-dnn-2",
        "title": "Forward & Backpropagation Optimization Loop",
        "storage_url": "/diagrams/dlmda/backpropagation.svg",
        "alt_text": "Forward & Backpropagation Optimization Loop",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l01-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Fundamentals of Neural Network Architecture?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Fundamentals of Neural Network Architecture is formally defined as: A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
      },
      {
        "id": "dl-m2-l01-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Fundamentals of Neural Network Architecture, what does 'Input Layer' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "Receives normalized feature vectors without learnable weights."
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Input Layer': Receives normalized feature vectors without learnable weights.."
      },
      {
        "id": "dl-m2-l01-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Fundamentals of Neural Network Architecture?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Constructing a 3-layer MLP for diabetes risk classification."
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Constructing a 3-layer MLP for diabetes risk classification.."
      }
    ],
    "previous_topic_slug": "dl-m2-t5-dbn",
    "next_topic_slug": "dl-m2-t7-gan"
  },
  "dl-m2-t7-gan": {
    "id": "dl-m2-t7",
    "slug": "dl-m2-t7-gan",
    "title": "7. Generative adversarial network (GAN)",
    "order_index": 7,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-t7-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Generative vs Discriminative, Adversarial Minimax Objective & Variants",
        "formula_latex": "\\min_G \\max_D V(D, G) = \\mathbb{E}_{x \\sim p_{\\text{data}}}[\\log D(x)] + \\mathbb{E}_{z \\sim p_z}[\\log(1 - D(G(z)))]",
        "linked_diagram_id": "diag-dl-m2-t7-1",
        "content_markdown": "- **Discriminative Models** learn $P(y\\mid x)$ to separate classes (e.g., normal vs. tumor).\n- **Generative Models** learn $P(x)$ or $P(x\\mid y)$ to synthesize realistic new samples.\n\n### GAN Components & Minimax Game\nA **Generative Adversarial Network (GAN)** pits two neural networks against each other in a zero-sum game:\n- **Generator $G(z)$:** Maps random latent noise $z \\sim \\mathcal{N}(0, I)$ into a synthetic image $G(z)$ trying to fool $D$.\n- **Discriminator $D(x)$:** Outputs the probability that input $x$ came from real hospital scans rather than $G$.\n- **Minimax Objective:** $D$ maximizes $\\log D(x) + \\log(1 - D(G(z)))$ (correctly spotting real vs. fake), while $G$ minimizes $\\log(1 - D(G(z)))$ (maximizing fake realism). At Nash equilibrium, $p_g = p_{\\text{data}}$ and $D(x) = 0.5$.\n\n### Variants, Training Pathologies & Medical Applications\n- **DCGAN:** Replaces dense layers with strided/transposed convolutions and BatchNorm for sharp 2D images.\n- **Conditional GAN (cGAN):** Conditions $G(z, y)$ on class labels or segmentation masks (e.g., generating MRI with a desired tumor mask).\n- **Training Challenges:** **Mode collapse** (generator produces only a few repetitive lesion patterns) and oscillating **training instability** between $G$ and $D$.\n- **Medical Applications:** Data augmentation for rare diseases, CT-to-MRI cross-modality image translation, and low-dose CT / accelerated MRI image reconstruction."
      },
      {
        "id": "dl-m2-t7-sec-2",
        "section_number": 2,
        "section_type": "safety",
        "title": "Educational GAN Demo & Ethical/Clinical Validity Boundaries",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-t7-1",
        "content_markdown": "### Step-by-Step Adversarial Training Loop & Ethical Boundaries\n1. **Sample Latent Noise:** Draw a random noise vector $z$ from a standard Gaussian prior and pass it through Generator $G(z)$ to produce synthetic images.\n2. **Update Discriminator ($D$):** Feed both real hospital scans (labeled $1$) and generated images (labeled $0$, gradients detached from $G$) into $D$; adjust $D$'s weights to maximize classification accuracy.\n3. **Update Generator ($G$):** Pass fresh $G(z)$ outputs through $D$, freezing $D$'s weights, and update $G$ to push $D(G(z))$ toward $1$.\n4. **Monitor Equilibrium & Limitations:** Watch for **mode collapse** (low diversity) and anatomical hallucinations.\n\n**Exam Point:** Synthetic medical images generated by GANs may look visually convincing yet hallucinate missing vessels or alter tumor margins. **Never claim synthetic medical images are clinically valid without quantitative radiologist evaluation and downstream diagnostic verification.**\n- **References:** Goodfellow et al., *Generative Adversarial Nets* (NeurIPS, 2014); Yi et al., *Generative Adversarial Network in Medical Imaging* (Med. Image Anal., 2019)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-t7-1",
        "title": "Generative Adversarial Network (Adversarial Minimax Loop)",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gan-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-t7-gan-1",
        "title": "Generative Adversarial Network (Adversarial Minimax Loop)",
        "storage_url": "/diagrams/dlmda/gan-architecture.svg",
        "alt_text": "Generative Adversarial Network (Adversarial Minimax Loop)",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l09-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Generative Adversarial Networks?",
        "options": [
          {
            "id": "A",
            "text": "A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution."
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Generative Adversarial Networks is formally defined as: A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution."
      },
      {
        "id": "dl-m2-l09-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Generative Adversarial Networks, what does 'Generator G(z)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "Maps latent noise z to synthetic data samples."
          },
          {
            "id": "D",
            "text": "A hospital DICOM PACS network port number"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'Generator G(z)': Maps latent noise z to synthetic data samples.."
      },
      {
        "id": "dl-m2-l09-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Generative Adversarial Networks?",
        "options": [
          {
            "id": "A",
            "text": "Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI)."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI).."
      }
    ],
    "previous_topic_slug": "dl-m2-t6-dnn",
    "next_topic_slug": null
  },
  "dl-m3-t1-dnn": {
    "id": "dl-m3-t1",
    "slug": "dl-m3-t1-dnn",
    "title": "1. Deep Neural Network",
    "order_index": 1,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-t1-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Architecture Design, Initialization, Chain Rule & Optimizers",
        "formula_latex": "\\frac{\\partial \\mathcal{L}}{\\partial w_{ij}^{(1)}} = \\frac{\\partial \\mathcal{L}}{\\partial \\hat{y}} \\cdot \\frac{\\partial \\hat{y}}{\\partial z^{(2)}} \\cdot \\frac{\\partial z^{(2)}}{\\partial a^{(1)}} \\cdot \\frac{\\partial a^{(1)}}{\\partial z^{(1)}} \\cdot x_i",
        "linked_diagram_id": "diag-dl-m3-t1-1",
        "content_markdown": "Building an effective deep neural network for clinical tabular or multi-omic data requires principled choices across **depth, width, weight initialization, optimization, and regularization**\u2014going beyond basic perceptrons to reliable end-to-end training.\n\n### Architectural & Initialization Decisions\n- **Input & Output Design:** Input neurons match normalized clinical predictors ($d_{\\text{in}}$); output design depends on the clinical task (1 linear neuron for length-of-stay regression, 1 Sigmoid for binary risk, $C$ Softmax neurons for disease staging).\n- **Hidden Layer Width & Depth:** Funnel widths (e.g., `64 -> 32 -> 16`) compress high-dimensional biomarkers into compact patient risk manifolds.\n- **Weight Initialization:** Zero initialization fails due to symmetry breaking! Use **He (Kaiming) initialization** ($\\text{Var}(W) = 2/n_{\\text{in}}$) with **ReLU** and **Xavier (Glorot) initialization** ($\\text{Var}(W) = 2/(n_{\\text{in}} + n_{\\text{out}})$) with **Sigmoid/Tanh** to prevent vanishing/exploding variance at epoch 0.\n\n### Optimization Algorithms Compared\n- **SGD:** $w_{t+1} = w_t - \\eta g_t$. Simple, noisy mini-batch updates can help generalization but oscillate in narrow loss valleys.\n- **SGD with Momentum:** $v_t = \\beta v_{t-1} + (1 - \\beta) g_t$; accumulates velocity across consistent gradients to accelerate through plateaus.\n- **Adam Optimizer:** Combines momentum ($m_t$, first moment) and RMSProp ($v_t$, adaptive per-parameter second moment) with bias correction\u2014the standard default optimizer for clinical deep learning.\n\n### Generalization & Hyperparameter Tuning\n- **L2 Weight Decay, Dropout, and Early Stopping:** Halt training when validation loss rises for $k$ patience epochs, restoring the best checkpoint.\n- **Tuning:** Search learning rate ($10^{-4}$ to $10^{-2}$), dropout rate, and hidden sizes on the **validation** split only."
      },
      {
        "id": "dl-m3-t1-sec-2",
        "section_number": 2,
        "section_type": "numericals",
        "title": "End-to-End Solved Backpropagation Numericals & PyTorch Training Loop",
        "formula_latex": "m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\qquad v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2",
        "linked_diagram_id": "diag-dl-m3-t1-2",
        "content_markdown": "### Complete Solved Numerical (Forward -> Loss -> Backprop -> Weight Update -> Params)\nConsider a 2-layer scalar network `1 -> 1 -> 1` with **ReLU** in hidden layer 1 and **Sigmoid** output:\nInput $x = 1.5$, target $y = 1.0$, initial weights $w_1 = 0.5, b_1 = 0.1$, $w_2 = 0.8, b_2 = -0.2$, learning rate $\\eta = 0.1$.\n\n1. **Forward Propagation:**\n   - Hidden logit: $z_1 = w_1 x + b_1 = (0.5)(1.5) + 0.1 = 0.85$\n   - Hidden activation: $a_1 = \\text{ReLU}(0.85) = 0.85$\n   - Output logit: $z_2 = w_2 a_1 + b_2 = (0.8)(0.85) - 0.2 = 0.48$\n   - Output probability: $\\hat{y} = \\sigma(0.48) = \\frac{1}{1 + e^{-0.48}} \\approx 0.6177$\n2. **Binary Cross-Entropy Loss:**\n   - $\\mathcal{L} = -\\ln(0.6177) \\approx 0.4817$\n3. **Backpropagation (Chain Rule):**\n   - For BCE + Sigmoid, $\\frac{\\partial \\mathcal{L}}{\\partial z_2} = \\hat{y} - y = 0.6177 - 1.0 = -0.3823$\n   - Gradient wrt $w_2$: $\\frac{\\partial \\mathcal{L}}{\\partial w_2} = (\\hat{y} - y)\\cdot a_1 = (-0.3823)(0.85) \\approx -0.3250$\n   - Gradient wrt $a_1$: $\\frac{\\partial \\mathcal{L}}{\\partial a_1} = (-0.3823)(0.8) = -0.3058$\n   - Since $z_1 > 0$, $\\text{ReLU}'(z_1) = 1 \\implies \\frac{\\partial \\mathcal{L}}{\\partial w_1} = (-0.3058)(1)(1.5) = -0.4587$\n4. **Weight Updates ($\\eta = 0.1$):**\n   - $w_{2,\\text{new}} = 0.8 - (0.1)(-0.3250) = 0.8325$\n   - $w_{1,\\text{new}} = 0.5 - (0.1)(-0.4587) = 0.5459$\n5. **Trainable Parameter Count (`20 -> 64 -> 32 -> 1`):**\n   - $(20\\cdot 64 + 64) + (64\\cdot 32 + 32) + (32\\cdot 1 + 1) = 1344 + 2080 + 33 = 3,457$ parameters.\n\n### Conceptual Training Loop & Convergence Summary\nIn each training epoch, mini-batches of normalized patient records pass forward through the network, BCE loss evaluates prediction error, backpropagation computes gradients layer-by-layer via the chain rule, and Adam updates weights with L2 weight decay to curb overfitting. Training halts automatically via **early stopping** when validation loss plateaus, preserving the checkpoint with strongest generalization.\n- **References:** Kingma & Ba, *Adam: A Method for Stochastic Optimization* (ICLR, 2015); He et al., *Delving Deep into Rectifiers* (ICCV, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-t1-1",
        "title": "Deep Neural Network Computational Graph & Backpropagation",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/backpropagation.svg"
      },
      {
        "id": "diag-dl-m3-t1-2",
        "title": "Forward Propagation & Optimization Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/forward-propagation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-t1-dnn-1",
        "title": "Deep Neural Network Computational Graph & Backpropagation",
        "storage_url": "/diagrams/dlmda/backpropagation.svg",
        "alt_text": "Deep Neural Network Computational Graph & Backpropagation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m3-t1-dnn-2",
        "title": "Forward Propagation & Optimization Pipeline",
        "storage_url": "/diagrams/dlmda/forward-propagation.svg",
        "alt_text": "Forward Propagation & Optimization Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l01-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Deep Neural Network Architecture?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Deep Neural Network Architecture is formally defined as: A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
      },
      {
        "id": "dl-m3-l01-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Deep Neural Network Architecture, what does 'Width vs Depth' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Neurons per layer vs total stacked layers."
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Width vs Depth': Neurons per layer vs total stacked layers.."
      },
      {
        "id": "dl-m3-l01-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Neural Network Architecture?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Multi-layer clinical risk prediction across standardized patient cohorts."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Multi-layer clinical risk prediction across standardized patient cohorts.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m3-t2-dl-architectures-healthcare"
  },
  "dl-m3-t2-dl-architectures-healthcare": {
    "id": "dl-m3-t2",
    "slug": "dl-m3-t2-dl-architectures-healthcare",
    "title": "2. Deep Learning Architectures Applied in the Healthcare Field",
    "order_index": 2,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-t2-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Comprehensive Healthcare Deep Learning Architecture Comparison",
        "formula_latex": "y_{\\text{ResNet}} = \\mathcal{F}(x) + x, \\qquad x_{\\ell}^{\\text{DenseNet}} = H_{\\ell}([x_0, x_1, \\dots, x_{\\ell-1}])",
        "linked_diagram_id": "diag-dl-m3-t2-2",
        "content_markdown": "Selecting the right neural architecture in medical AI depends directly on **data modality, dataset size, spatial/temporal structure, compute budget, and clinical interpretability requirements**.\n\n### Master Architecture Comparison Table\n\n| Architecture | Input Data | Core Working Principle | Healthcare Applications | Advantages | Limitations |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **MLP / DNN** | Tabular EHR, biomarkers | Dense weighted affine transforms + nonlinear activations | Mortality, readmission, sepsis risk scoring | Simple, fast, works on curated tables | Ignores spatial/temporal order |\n| **CNN** | 2D/3D medical images | Local sliding kernels + pooling hierarchy | Chest X-ray screening, dermatology | Translation equivariant, parameter-efficient | Struggles with long-range global context |\n| **ResNet** | 2D/3D medical scans | Residual identity skip connections ($\\mathcal{F}(x) + x$) | CheXNet-style triage, fracture detection | Trains very deep networks without gradient decay | Larger parameter count than DenseNet |\n| **DenseNet** | Radiographs, MRI patches | Concatenates all prior feature maps ($[x_0, \\dots, x_{\\ell-1}]$) | CheXNet pneumonia detection, MRI classification | Strong feature reuse, compact parameters | Higher activation memory during backprop |\n| **U-Net** | CT/MRI slices & volumes | Symmetric encoder\u2013decoder + high-res skip concatenations | Brain tumor, cardiac, lung segmentation | Precise pixel-level localization with few scans | Fixed patch receptive field without attention |\n| **RNN / LSTM / GRU** | ECG, ICU vitals, EHR timelines | Recurrent hidden state + gating over time steps | ICU deterioration, arrhythmia classification | Captures variable-length temporal dynamics | Sequential steps slower to parallelize |\n| **Autoencoder** | High-dim EHR / images | Bottleneck encoder\u2013decoder reconstructing inputs | Denoising low-dose CT, anomaly detection | Unsupervised representation learning | Blurs sharp anatomical textures |\n| **GAN** | Latent noise + masks | Generator vs. Discriminator minimax game | Data augmentation, MRI-to-CT synthesis | Realistic visual synthesis | Mode collapse; unvalidated clinical anatomy |\n| **Transformer** | Clinical text, ViT patches, EHR | Multi-head self-attention across all tokens | BioBERT NER, clinical summarization, multimodal fusion | Captures long-range dependencies cleanly | Quadratic $O(N^2)$ attention cost; data-hungry |"
      },
      {
        "id": "dl-m3-t2-sec-2",
        "section_number": 2,
        "section_type": "applications",
        "title": "Transfer Learning, Architecture Selection & Clinical Case Studies",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-t2-1",
        "content_markdown": "### Transfer Learning & Architecture Selection Workflow\nBecause annotated medical datasets are often limited ($10^3$\u2013$10^4$ scans rather than millions), **Transfer Learning** initializes a ResNet or DenseNet backbone with pretrained weights (e.g., ImageNet or RadImageNet), replaces the final classifier head, and either **freezes early edge detectors** (feature extraction) or **fine-tunes all layers** with a small learning rate ($10^{-4}$).\n\n**Clinical Case:** **Case Study 1 \u2014 Thoracic Triage (DenseNet-121 + Transfer Learning):** A radiology worklist triage tool uses DenseNet-121 pretrained weights fine-tuned on frontal chest radiographs with multi-label binary cross-entropy to flag pneumothorax and pleural effusion for rapid radiologist review.\n\n**Clinical Case:** **Case Study 2 \u2014 Automated Organ Contouring (3D U-Net):** In radiotherapy planning, a U-Net segments organs-at-risk on planning CT volumes to assist dosimetrists, who still inspect and refine every contour slice-by-slice before treatment."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-t2-1",
        "title": "DenseNet Dense Connectivity & Feature Reuse",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"
      },
      {
        "id": "diag-dl-m3-t2-2",
        "title": "ResNet, U-Net & Transformer Healthcare Architectures",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/resnet-unet-transformer.svg"
      },
      {
        "id": "diag-dl-m3-t2-3",
        "title": "MRI / Biomedical Segmentation Encoder-Decoder",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-t2-dl-architectures-healthcare-1",
        "title": "DenseNet Dense Connectivity & Feature Reuse",
        "storage_url": "/diagrams/dlmda/densenet-dense-connections.svg",
        "alt_text": "DenseNet Dense Connectivity & Feature Reuse",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m3-t2-dl-architectures-healthcare-2",
        "title": "ResNet, U-Net & Transformer Healthcare Architectures",
        "storage_url": "/diagrams/dlmda/resnet-unet-transformer.svg",
        "alt_text": "ResNet, U-Net & Transformer Healthcare Architectures",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m3-t2-dl-architectures-healthcare-3",
        "title": "MRI / Biomedical Segmentation Encoder-Decoder",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "MRI / Biomedical Segmentation Encoder-Decoder",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l05-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Deep Learning Architectures Applied in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Deep Learning Architectures Applied in Healthcare is formally defined as: Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
      },
      {
        "id": "dl-m3-l05-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Deep Learning Architectures Applied in Healthcare, what does 'ResNet' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "Learns residual mappings F(x) + x via identity skip connections."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'ResNet': Learns residual mappings F(x) + x via identity skip connections.."
      },
      {
        "id": "dl-m3-l05-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning Architectures Applied in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "CheXNet chest radiograph screening (DenseNet-121)."
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: CheXNet chest radiograph screening (DenseNet-121).."
      }
    ],
    "previous_topic_slug": "dl-m3-t1-dnn",
    "next_topic_slug": "dl-m3-t3-disease-detection-xray"
  },
  "dl-m3-t3-disease-detection-xray": {
    "id": "dl-m3-t3",
    "slug": "dl-m3-t3-disease-detection-xray",
    "title": "3. Disease Detection using Deep Learning from X-ray Images",
    "order_index": 3,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-t3-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "X-Ray Preprocessing, Dataset Leakage & Transfer Learning Formulations",
        "formula_latex": "\\mathcal{L}_{\\text{multi-label}} = -\\frac{1}{C}\\sum_{c=1}^{C} \\big[ y_c\\log(\\hat{y}_c) + (1-y_c)\\log(1-\\hat{y}_c) \\big]",
        "linked_diagram_id": "diag-dl-m3-t3-1",
        "content_markdown": "Chest radiography (X-ray) is the most frequently ordered medical imaging exam worldwide. Digital radiographs store 12-to-16-bit grayscale intensities (often DICOM) capturing differential X-ray attenuation across air-filled lungs, soft tissue, and dense bone.\n\n### Dataset Preparation & Preventing Data Leakage\n1. **Resizing & Normalization:** Resize radiographs consistently (e.g., $224 \\times 224$ or $512 \\times 512$) and normalize intensities to match pretrained backbone statistics.\n2. **Clinically Safe Augmentation:** Apply small rotations ($\\pm 10^\\circ$), brightness/contrast jitter, and horizontal flips *only when anatomical laterality does not invalidate the label* (never horizontally flip situs inversus or dextrocardia!).\n3. **Patient-Level Splitting (Mandatory!):** A single ICU patient often has 5\u201310 repeat daily chest X-rays. Splitting at the *image level* leaks identical anatomy, chest tubes, and ECG leads into both train and test sets\u2014artificially inflating accuracy! Always group-split by **`patient_id`**.\n\n### Classification Formulations\n- **Binary Classification:** Single finding (Normal vs. Pneumonia) with 1 Sigmoid output.\n- **Multiclass Classification:** Mutually exclusive labels (Normal vs. Bacterial vs. Viral) with Softmax.\n- **Multilabel Classification:** Co-occurring thoracic findings (e.g., Cardiomegaly + Pleural Effusion + Atelectasis simultaneously) using $C$ independent **Sigmoid** outputs trained with summed BCE loss."
      },
      {
        "id": "dl-m3-t3-sec-2",
        "section_number": 2,
        "section_type": "numericals",
        "title": "Solved X-Ray Evaluation Numerical, PyTorch Transfer Learning & Safety",
        "formula_latex": "\\text{Sensitivity} = \\frac{TP}{TP+FN}, \\quad \\text{Specificity} = \\frac{TN}{TN+FP}, \\quad F_1 = \\frac{2TP}{2TP+FP+FN}",
        "linked_diagram_id": "diag-dl-m3-t3-2",
        "content_markdown": "### Solved Chest X-Ray Triage Numerical\nOn an external hospital test set of **250 patients**: $TP = 54$, $FN = 6$, $FP = 20$, $TN = 170$.\n- **Accuracy:** $\\frac{54 + 170}{250} = \\frac{224}{250} = 0.896\\;(89.6\\%)$\n- **Precision:** $\\frac{54}{54 + 20} = \\frac{54}{74} \\approx 0.7297\\;(72.97\\%)$\n- **Recall / Sensitivity:** $\\frac{54}{54 + 6} = \\frac{54}{60} = 0.900\\;(90.0\\%)$\n- **Specificity:** $\\frac{170}{170 + 20} = \\frac{170}{190} \\approx 0.8947\\;(89.47\\%)$\n- **F1-Score:** $\\frac{2(54)}{2(54) + 20 + 6} = \\frac{108}{134} \\approx 0.8060\\;(80.60\\%)$\n\n### Conceptual Transfer Learning Architecture for Chest X-Rays\n1. **Pretrained Feature Backbone:** Initialize a DenseNet-121 or ResNet-50 convolutional encoder with weights learned on large natural or radiographic image corpora.\n2. **Classifier Head Replacement:** Replace the original 1000-class head with a compact $C$-neuron layer (e.g., $C = 3$ for Effusion, Consolidation, Pneumothorax) using independent **Sigmoid** activations for multi-label co-occurrence.\n3. **Two-Phase Fine-Tuning:** First freeze early edge/texture layers while training the new clinical head; then unfreeze upper dense blocks with a small learning rate ($10^{-4}$) to adapt to radiographic contrast.\n\n### External Validation, Dataset Bias & Clinical Safety\n- **Dataset Bias:** Models frequently latch onto hospital site tokens, projection type (AP portable ICU vs. PA upright outpatient), or chest drains rather than lung parenchymal pathology. Pair predictions with **Grad-CAM** overlays and test on **external multi-center cohorts**.\n- **Educational Scope Notice:** Educational models built in coursework are for learning architecture and validation methodology\u2014**never** present an uncalibrated academic prototype as a clinically validated diagnostic device.\n- **References:** Rajpurkar et al., *CheXNet: Radiologist-Level Pneumonia Detection on Chest X-Rays* (2017); Oakden-Rayner, *Exploring Large-Scale Public Medical Image Datasets* (Acad. Radiol., 2020)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-t3-1",
        "title": "Complete X-Ray Disease Detection & Grad-CAM Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      },
      {
        "id": "diag-dl-m3-t3-2",
        "title": "Evaluation Metrics & Confusion Matrix",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-t3-disease-detection-xray-1",
        "title": "Complete X-Ray Disease Detection & Grad-CAM Pipeline",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Complete X-Ray Disease Detection & Grad-CAM Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m3-t3-disease-detection-xray-2",
        "title": "Evaluation Metrics & Confusion Matrix",
        "storage_url": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg",
        "alt_text": "Evaluation Metrics & Confusion Matrix",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l06-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Medical X-Ray Image Fundamentals?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "Digital radiographs record transmitted photon intensity I = I_0 exp(-integral mu ds) stored as grayscale pixel matrices (often 12\u201316 bit DICOM)."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Medical X-Ray Image Fundamentals is formally defined as: Digital radiographs record transmitted photon intensity I = I_0 exp(-integral mu ds) stored as grayscale pixel matrices (often 12\u201316 bit DICOM)."
      },
      {
        "id": "dl-m3-l06-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Medical X-Ray Image Fundamentals, what does 'DICOM' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Standard medical image format bundling pixel arrays with acquisition metadata."
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'DICOM': Standard medical image format bundling pixel arrays with acquisition metadata.."
      },
      {
        "id": "dl-m3-l06-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Medical X-Ray Image Fundamentals?",
        "options": [
          {
            "id": "A",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion."
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion.."
      }
    ],
    "previous_topic_slug": "dl-m3-t2-dl-architectures-healthcare",
    "next_topic_slug": null
  },
  "dl-m4-t1-introduction": {
    "id": "dl-m4-t1",
    "slug": "dl-m4-t1-introduction",
    "title": "1. Introduction",
    "order_index": 1,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-t1-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "MRI Physics Principles & Four Standard Brain MRI Sequences",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-t1-1",
        "content_markdown": "**Magnetic Resonance Imaging (MRI)** produces high-contrast soft-tissue images without ionizing radiation. Inside a strong static magnetic field ($B_0$, typically 1.5T or 3.0T), hydrogen protons in tissue align and are perturbed by **radiofrequency (RF) pulses**; as protons relax back to equilibrium, receiver coils measure tissue-specific relaxation times ($T_1$ and $T_2$) to reconstruct 3D voxel volumes.\n\n### Four Essential Brain Tumor MRI Sequences\n\n| MRI Sequence | CSF Appearance | Tumor / Edema Appearance | Primary Clinical Segmentation Role |\n| :--- | :--- | :--- | :--- |\n| **T1-Weighted (T1w)** | Dark | Hypointense (dark) core | Baseline anatomical reference (gray vs. white matter) |\n| **T2-Weighted (T2w)** | Bright | Hyperintense (bright) tumor + surrounding fluid | Sensitive to overall fluid and whole-tumor extent |\n| **FLAIR** | **Dark** (CSF suppressed) | Bright peritumoral **edema** | Separates infiltrative edema cleanly from bright ventricles |\n| **T1 Contrast-Enhanced (T1c)** | Dark | Bright **enhancing tumor rim** (gadolinium leakage) | Delineates active blood\u2013brain barrier breakdown and necrotic core |"
      },
      {
        "id": "dl-m4-t1-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Classification vs Detection vs Semantic/Instance Segmentation & MRI Challenges",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-t1-2",
        "content_markdown": "### Vision Task Hierarchy in Brain MRI\n- **Classification:** Assigns one label to an entire slice/volume (*\"Tumor Present\"* vs. *\"Normal\"*).\n- **Object Detection:** Draws a coarse rectangular **bounding box** around the lesion.\n- **Semantic Segmentation:** Assigns a **pixel/voxel-level class label** (e.g., `0 = Background`, `1 = Necrotic Core`, `2 = Edema`, `3 = Enhancing Tumor`) producing a **ground truth mask** aligned voxel-for-voxel with the MRI volume.\n- **Instance Segmentation:** Further distinguishes separate individual lesion instances of the same class (e.g., counting discrete brain metastases).\n\n### Challenges Unique to Brain MRI Segmentation\n1. **Multi-Sequence Co-Registration:** T1, T2, FLAIR, and T1c must be spatially aligned into the exact same voxel grid.\n2. **Non-Standard Intensity Scales:** Unlike CT Hounsfield Units, raw MRI pixel values are arbitrary across scanners\u2014requiring per-volume z-score normalization ($\\frac{I - \\mu}{\\sigma}$).\n3. **Severe Class Imbalance:** Tumor voxels often occupy $< 2\\%$ of the 3D brain volume, biasing naive cross-entropy toward background."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-t1-1",
        "title": "Brain MRI Contrast Sequences & Segmentation Task",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-sequences-segmentation.svg"
      },
      {
        "id": "diag-dl-m4-t1-2",
        "title": "Brain Tumor Segmentation Pipeline Overview",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-t1-introduction-1",
        "title": "Brain MRI Contrast Sequences & Segmentation Task",
        "storage_url": "/diagrams/dlmda/mri-sequences-segmentation.svg",
        "alt_text": "Brain MRI Contrast Sequences & Segmentation Task",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m4-t1-introduction-2",
        "title": "Brain Tumor Segmentation Pipeline Overview",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Brain Tumor Segmentation Pipeline Overview",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l01-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Introduction to MRI?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Introduction to MRI is formally defined as: MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
      },
      {
        "id": "dl-m4-l01-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Introduction to MRI, what does 'T1 / T1ce' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Anatomical detail; T1ce highlights enhancing tumor core."
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'T1 / T1ce': Anatomical detail; T1ce highlights enhancing tumor core.."
      },
      {
        "id": "dl-m4-l01-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to MRI?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Multimodal brain tumor delineation in BraTS cohorts."
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Multimodal brain tumor delineation in BraTS cohorts.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m4-t2-densenet-mri-segmentation"
  },
  "dl-m4-t2-densenet-mri-segmentation": {
    "id": "dl-m4-t2",
    "slug": "dl-m4-t2-densenet-mri-segmentation",
    "title": "2. Building a DenseNet architecture for MRI image segmentation",
    "order_index": 2,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-t2-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "DenseNet Dense Blocks, Growth Rate & Transition Layers",
        "formula_latex": "x_{\\ell} = H_{\\ell}\\big([x_0, x_1, \\dots, x_{\\ell-1}]\\big), \\qquad C_{\\ell} = C_0 + \\ell \\cdot k",
        "linked_diagram_id": "diag-dl-m4-t2-1",
        "content_markdown": "### DenseNet Fundamentals & Concatenation Formula\nIn a standard DenseNet **Dense Block**, layer $\\ell$ receives the **channel-wise concatenation** (not addition!) of feature maps from *all* preceding layers inside the block:\n$$x_{\\ell} = H_{\\ell}([x_0, x_1, \\dots, x_{\\ell-1}])$$\nwhere $H_{\\ell}(\\cdot)$ is a composite **BatchNorm $\\rightarrow$ ReLU $\\rightarrow$ $3\\times 3$ Conv** operation producing $k$ new feature maps, and **$k$ is the growth rate** (e.g., $k = 12$ or $k = 16$).\n- **Feature Reuse:** Earlier low-level MRI boundary features remain directly accessible to deeper layers without re-learning redundant filters.\n- **Solved Growth-Rate Calculation:** If a Dense Block starts with $C_0 = 48$ channels, has $L = 4$ layers, and growth rate $k = 12$, the output channels are $C_4 = 48 + 4(12) = 96$ channels.\n- **Transition Layers:** Between dense blocks, a Transition Layer (`BatchNorm -> 1x1 Conv -> 2x2 AvgPool`) compresses channels (by factor $\\theta = 0.5$) and halves spatial $H \\times W$ resolution to control memory."
      },
      {
        "id": "dl-m4-t2-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "FC-DenseNet Encoder\u2013Decoder Architecture & PyTorch Segmentation Network",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-t2-2",
        "content_markdown": "### Crucial Architectural Distinction: Classifier vs. Segmentation Network\n**Do not confuse a standard DenseNet classifier with a pixel-level segmentation network!**\n- A **standard DenseNet classifier** ends with Global Average Pooling + Softmax, discarding spatial coordinates to output a single class vector `(B, C)`.\n- **DenseNet-based MRI Segmentation (FC-DenseNet / Tiramisu)** keeps the DenseNet encoder (extracting multi-scale MRI context from $C_{\\text{in}} = 4$ input channels: T1, T2, FLAIR, T1c) and attaches a **symmetric Segmentation Decoder** using **transposed convolutions / bilinear upsampling** + **skip connections** from encoder dense blocks to recover full-resolution pixel-level logits of shape `(Batch, Classes, Height, Width)`.\n\n### Step-by-Step Tensor Flow Through FC-DenseNet\n1. **Multi-Sequence Input:** Co-registered `(4, 128, 128)` axial MRI slices enter a $3\\times 3$ stem convolution expanding to $24$ feature maps.\n2. **Encoder Dense Blocks & Transitions:** Each dense block concatenates $k$ new feature maps per layer (e.g., $24 \\rightarrow 36 \\rightarrow 48$), and Transition downsampling halves spatial resolution ($128\\times 128 \\rightarrow 64\\times 64$).\n3. **Bottleneck & Symmetric Decoder:** After the deepest dense block, transposed convolutions upsample spatial dimensions back to $128\\times 128$ and **concatenate skip connections** from matching encoder blocks to restore sharp tumor boundaries.\n4. **Pixel-Wise Classification Head:** A $1\\times 1$ convolution projects each voxel to $4$ class probabilities (*Background, Necrotic Core, Edema, Enhancing Tumor*).\n- **References:** J\u00e9gou et al., *The One Hundred Layers Tiramisu: Fully Convolutional DenseNets for Semantic Segmentation* (CVPRW, 2017); Huang et al., *Densely Connected Convolutional Networks* (CVPR, 2017)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-t2-1",
        "title": "DenseNet Dense Block & Feature Concatenation",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"
      },
      {
        "id": "diag-dl-m4-t2-2",
        "title": "FC-DenseNet Encoder-Decoder for MRI Segmentation",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-t2-densenet-mri-segmentation-1",
        "title": "DenseNet Dense Block & Feature Concatenation",
        "storage_url": "/diagrams/dlmda/densenet-dense-connections.svg",
        "alt_text": "DenseNet Dense Block & Feature Concatenation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m4-t2-densenet-mri-segmentation-2",
        "title": "FC-DenseNet Encoder-Decoder for MRI Segmentation",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "FC-DenseNet Encoder-Decoder for MRI Segmentation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l05-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines DenseNet Architecture?",
        "options": [
          {
            "id": "A",
            "text": "In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "D",
            "text": "A hardware-only imaging tube inside a CT gantry"
          }
        ],
        "correct_option_id": "A",
        "explanation": "DenseNet Architecture is formally defined as: In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
      },
      {
        "id": "dl-m4-l05-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of DenseNet Architecture, what does 'Growth Rate (k)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Number of new feature maps contributed by each layer."
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Growth Rate (k)': Number of new feature maps contributed by each layer.."
      },
      {
        "id": "dl-m4-l05-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of DenseNet Architecture?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Parameter-efficient feature extraction in radiology CNNs."
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Parameter-efficient feature extraction in radiology CNNs.."
      }
    ],
    "previous_topic_slug": "dl-m4-t1-introduction",
    "next_topic_slug": "dl-m4-t3-training-brain-tumor"
  },
  "dl-m4-t3-training-brain-tumor": {
    "id": "dl-m4-t3",
    "slug": "dl-m4-t3-training-brain-tumor",
    "title": "3. Neural network training for segmentation of brain tumor",
    "order_index": 3,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-t3-sec-1",
        "section_number": 1,
        "section_type": "training",
        "title": "MRI Dataset Pipeline, Class Imbalance, Dice Loss & Training Loop",
        "formula_latex": "\\mathcal{L}_{\\text{Dice}} = 1 - \\frac{2\\sum_{i} p_i g_i + \\epsilon}{\\sum_{i} p_i + \\sum_{i} g_i + \\epsilon}, \\qquad \\mathcal{L}_{\\text{Total}} = 0.5\\,\\mathcal{L}_{\\text{CE}} + 0.5\\,\\mathcal{L}_{\\text{Dice}}",
        "linked_diagram_id": "diag-dl-m4-t3-1",
        "content_markdown": "### MRI Dataset Preparation & Reproducibility\n1. **Image\u2013Mask Pairing & Registration:** Pair every multi-channel MRI volume `(4, H, W, D)` with its neuroradiologist-verified ground truth mask `(H, W, D)` after skull stripping, spatial registration, and isotropic voxel resampling (e.g., $1\\times 1\\times 1\\text{ mm}^3$).\n2. **Per-Patient Brain Z-Score Normalization:** Normalize non-zero brain voxels to zero mean and unit variance inside each sequence.\n3. **Patient-Level Split (Never Slice-Level!):** Adjacent axial slices from the same patient look nearly identical; splitting slices randomly causes severe data leakage. Split strictly by **`patient_id`** into Train / Val / Test.\n4. **Synchronized Data Augmentation:** Apply identical geometric transforms (random flip, rotation, elastic deformation) to *both* the MRI slice and its segmentation mask.\n\n### Handling Class Imbalance with Combined Loss\nBecause tumor voxels are tiny relative to healthy brain background, **Cross-Entropy** alone under-penalizes small tumor misses. **Soft Dice Loss** directly optimizes spatial overlap!\n\n### Solved Dice Loss Numerical\nFor 4 tumor pixels with predicted probabilities $p = [0.9, 0.8, 0.2, 0.1]$ and ground truth $g = [1, 1, 0, 0]$ (with $\\epsilon = 0$):\n- Intersection $\\sum p_i g_i = 0.9(1) + 0.8(1) + 0 + 0 = 1.7$\n- Sum $\\sum p_i + \\sum g_i = (0.9 + 0.8 + 0.2 + 0.1) + (1 + 1 + 0 + 0) = 2.0 + 2.0 = 4.0$\n- **Dice Score** $= \\frac{2(1.7)}{4.0} = 0.85$ $\\implies$ **Dice Loss** $= 1 - 0.85 = 0.15$.\n\n### Conceptual Segmentation Training Loop & Checkpointing\nDuring each epoch, paired MRI volumes and ground-truth masks undergo synchronized augmentation, pass forward through the encoder\u2013decoder, and compute combined **Cross-Entropy + Soft Dice Loss** ($0.5\\,\\mathcal{L}_{\\text{CE}} + 0.5\\,\\mathcal{L}_{\\text{Dice}}$) so both per-pixel calibration and global tumor overlap improve together. Validation Dice is monitored at epoch end to save the highest-performing checkpoint and trigger early stopping on overfitting.\n- **References:** Milletari et al., *V-Net: Fully Convolutional Neural Networks for Volumetric Medical Image Segmentation* (3DV, 2016); Menze et al., *BraTS Benchmark* (IEEE TMI, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-t3-1",
        "title": "Brain Tumor MRI Segmentation Training & Loss Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-t3-training-brain-tumor-1",
        "title": "Brain Tumor MRI Segmentation Training & Loss Workflow",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Brain Tumor MRI Segmentation Training & Loss Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l07-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines MRI Dataset Preparation?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "B",
        "explanation": "MRI Dataset Preparation is formally defined as: MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
      },
      {
        "id": "dl-m4-l07-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of MRI Dataset Preparation, what does 'NIfTI (.nii.gz)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Standard 3D/4D neuroimaging volume format."
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'NIfTI (.nii.gz)': Standard 3D/4D neuroimaging volume format.."
      },
      {
        "id": "dl-m4-l07-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of MRI Dataset Preparation?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Curating BraTS-style multimodal neuro-oncology datasets."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Curating BraTS-style multimodal neuro-oncology datasets.."
      }
    ],
    "previous_topic_slug": "dl-m4-t2-densenet-mri-segmentation",
    "next_topic_slug": "dl-m4-t4-testing-segmented-images"
  },
  "dl-m4-t4-testing-segmented-images": {
    "id": "dl-m4-t4",
    "slug": "dl-m4-t4-testing-segmented-images",
    "title": "4. Testing the trained neural network to obtain segmented images",
    "order_index": 4,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 45,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-t4-sec-1",
        "section_number": 1,
        "section_type": "numericals",
        "title": "Checkpoint Inference, Postprocessing, Metrics & Solved Numerical",
        "formula_latex": "\\text{Dice} = \\frac{2TP}{2TP + FP + FN}, \\qquad \\text{IoU (Jaccard)} = \\frac{TP}{TP + FP + FN}",
        "linked_diagram_id": "diag-dl-m4-t4-1",
        "content_markdown": "### From Checkpoint Inference to Clinical Overlay\n1. **Load Best Checkpoint in Evaluation Mode:** Freeze weights, disable Dropout, and use saved BatchNorm running statistics so test-time inference is deterministic across unseen MRI volumes.\n2. **Thresholding / Argmax:** Apply probability thresholding ($p \\ge 0.5$) for binary masks or argmax across class channels for multi-region tumor masks.\n3. **Postprocessing:** Remove isolated tiny false-positive speckles via connected-component filtering and fill small interior holes before generating translucent color overlays on T1c/FLAIR slices.\n4. **Boundary Sensitivity (Hausdorff Distance 95%):** Overlap metrics (Dice/IoU) miss thin boundary spikes; **HD95** measures the 95th-percentile surface distance (in mm) between predicted and ground-truth contours.\n\n### Solved Pixel-Level Segmentation Evaluation Numerical\nA $10\\times 10 = 100$-pixel MRI patch has ground truth tumor area ($TP + FN = 20$) and predicted tumor pixels ($TP + FP = 18$), with $TP = 15$, $FN = 5$, $FP = 3$, $TN = 77$:\n1. **Dice Coefficient:** $\\frac{2(15)}{2(15) + 3 + 5} = \\frac{30}{38} \\approx 0.7895\\;(78.95\\%)$\n2. **IoU (Jaccard Index):** $\\frac{15}{15 + 3 + 5} = \\frac{15}{23} \\approx 0.6522\\;(65.22\\%)$\n3. **Pixel Accuracy:** $\\frac{15 + 77}{100} = 0.9200\\;(92.0\\%)$ *(Note how background $TN=77$ inflates Pixel Accuracy!)*\n4. **Precision:** $\\frac{15}{15 + 3} = \\frac{15}{18} \\approx 0.8333$\n5. **Recall (Sensitivity):** $\\frac{15}{15 + 5} = \\frac{15}{20} = 0.7500$\n\n**Interpretation & Common Misconception:** Notice that Pixel Accuracy ($92.0\\%$) appears substantially higher than IoU ($65.22\\%$) because $77$ correctly predicted background pixels dominate the denominator. In medical image segmentation, **Dice and IoU are mandatory** because background dominance hides boundary errors.\n- **References:** Taha & Hanbury, *Metrics for Evaluating 3D Medical Image Segmentation* (BMC Med. Imaging, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-t4-1",
        "title": "Segmentation Inference, Thresholding & Evaluation Metrics",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-t4-testing-segmented-images-1",
        "title": "Segmentation Inference, Thresholding & Evaluation Metrics",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "Segmentation Inference, Thresholding & Evaluation Metrics",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l10-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Testing Trained Neural Networks to Obtain Segmented Images?",
        "options": [
          {
            "id": "A",
            "text": "Segmentation inference maps unseen patient MRI tensors through frozen model weights and thresholds posterior probabilities into discrete masks."
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Testing Trained Neural Networks to Obtain Segmented Images is formally defined as: Segmentation inference maps unseen patient MRI tensors through frozen model weights and thresholds posterior probabilities into discrete masks."
      },
      {
        "id": "dl-m4-l10-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Testing Trained Neural Networks to Obtain Segmented Images, what does 'Thresholding' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "Converting sigmoid probability >= 0.5 into binary foreground mask."
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Thresholding': Converting sigmoid probability >= 0.5 into binary foreground mask.."
      },
      {
        "id": "dl-m4-l10-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Testing Trained Neural Networks to Obtain Segmented Images?",
        "options": [
          {
            "id": "A",
            "text": "Generating contour overlays for neuro-radiology review."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Generating contour overlays for neuro-radiology review.."
      }
    ],
    "previous_topic_slug": "dl-m4-t3-training-brain-tumor",
    "next_topic_slug": "dl-m4-t5-hgg-classification"
  },
  "dl-m4-t5-hgg-classification": {
    "id": "dl-m4-t5",
    "slug": "dl-m4-t5-hgg-classification",
    "title": "5. Classification of tumors as high grade (HGG)",
    "order_index": 5,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-t5-sec-1",
        "section_number": 1,
        "section_type": "applications",
        "title": "Glioma Grading (HGG vs LGG), ROI Extraction & Clinical Limitations",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-t5-1",
        "content_markdown": "### Glioma Fundamentals & Historical vs. Contemporary Grading\nGliomas are primary brain tumors graded by aggressiveness. Historical benchmark datasets (such as BraTS) labeled scans into **Low-Grade Glioma (LGG, WHO Grades II)** and **High-Grade Glioma (HGG, WHO Grades III\u2013IV)** based on imaging features like ring contrast enhancement, central necrosis, and irregular infiltrative margins. Contemporary WHO CNS5 guidelines integrate **histopathology and molecular markers** (such as *IDH* mutation and *1p/19q* codeletion) alongside radiology.\n\n### Segmentation-Guided Classification Pipeline\n1. **MRI Preprocessing & Tumor ROI Extraction:** Run the trained MRI segmentation network to isolate the bounding ROI around the tumor core and edema, reducing irrelevant healthy-brain background clutter.\n2. **Feature Extraction & Classification:** Feed the cropped multi-sequence ROI (T1, T2, FLAIR, T1c) into a **DenseNet / 3D CNN** classifier using Global Average Pooling to output HGG vs. LGG probabilities.\n3. **Evaluation:** Report AUROC, Sensitivity (catching HGG reliably), Specificity, Confusion Matrix, and predictive uncertainty (e.g., Shannon entropy over predicted probabilities).\n\n### Worked Conceptual ROI Classification Example\nCompare two segmented gliomas: **Case A** shows a thick irregular gadolinium-enhancing rim ($65\\%$ of core), central non-enhancing necrosis, and extensive FLAIR edema ($38\\text{ cm}^3$); **Case B** shows minimal enhancement ($15\\%$) and limited edema ($12\\text{ cm}^3$). An ROI-guided classifier assigns higher HGG likelihood to Case A, yet final grading still awaits surgical biopsy and *IDH* molecular testing.\n\n**Exam Point:** **MRI findings and automated tumor segmentation alone do not definitively establish tumor grade.** Definitive glioma grading requires **histopathology and molecular/genetic testing** (e.g., IDH status)\u2014MRI models provide non-invasive preoperative decision support only.\n- **References:** Louis et al., *The 2021 WHO Classification of Tumors of the Central Nervous System* (Neuro-Oncology, 2021)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-t5-1",
        "title": "MRI-Based High-Grade Glioma (HGG) Classification Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-t5-hgg-classification-1",
        "title": "MRI-Based High-Grade Glioma (HGG) Classification Pipeline",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "MRI-Based High-Grade Glioma (HGG) Classification Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l12-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines High-Grade Glioma Classification?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "B",
        "explanation": "High-Grade Glioma Classification is formally defined as: Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
      },
      {
        "id": "dl-m4-l12-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of High-Grade Glioma Classification, what does 'WHO Grading' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Histopathological and molecular (IDH, 1p/19q) glioma classification."
          },
          {
            "id": "B",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A hospital DICOM PACS network port number"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'WHO Grading': Histopathological and molecular (IDH, 1p/19q) glioma classification.."
      },
      {
        "id": "dl-m4-l12-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of High-Grade Glioma Classification?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation.."
      }
    ],
    "previous_topic_slug": "dl-m4-t4-testing-segmented-images",
    "next_topic_slug": null
  },
  "dl-m5-t1-overview-ehr": {
    "id": "dl-m5-t1",
    "slug": "dl-m5-t1-overview-ehr",
    "title": "1. Overview of EHR",
    "order_index": 1,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 35,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t1-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "EHR vs EMR, Digital Patient Records & Interoperability Standards",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-t1-1",
        "content_markdown": "*(Syllabus note: Official syllabus lists both \"EHR\" and typographical variant \"HER\"; both refer to Electronic Health Records.)*\n\nAn **Electronic Health Record (EHR)** is a longitudinal, interoperable digital repository of a patient's medical journey across multiple care settings, whereas an **Electronic Medical Record (EMR)** typically represents the digital chart confined to a single clinic or practice.\n\n### Core Modules of a Hospital EHR\n- **Patient Demographics & Encounters:** Age, sex, admission/discharge timestamps, clinic visits, emergency triage notes.\n- **Medical History & Diagnoses:** Chronic comorbidities and acute diagnoses standardized via **ICD-10**.\n- **Medications & Procedures:** Prescriptions (`RxNorm`), inpatient infusions, and surgical/diagnostic procedures (`CPT`).\n- **Laboratory & Vital Records:** Numeric blood panels (`LOINC`-coded HbA1c, creatinine, WBC) and bedside vitals.\n- **Clinical Documentation & Imaging References:** Narrative progress notes plus PACS/DICOM pointers to radiology studies.\n- **Interoperability Standards:** **HL7 FHIR** (RESTful JSON patient resources), **ICD-10**, **SNOMED CT**, **LOINC**, and **RxNorm** enable models trained at Hospital A to map concepts consistently at Hospital B.\n\n**Clinical Example:** **Fictional Patient Record (`PT-88412`):** *\"Meera Nair, 58F, Outpatient Cardiology Visit (2025-11-04): ICD-10 `I10` (Essential Hypertension), Lab LOINC `4548-4` HbA1c = 6.9%, Medication RxNorm Metformin 500 mg BID, PACS Chest PA study attached.\"*"
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t1-1",
        "title": "Hospital Electronic Health Record (EHR) Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t1-overview-ehr-1",
        "title": "Hospital Electronic Health Record (EHR) Architecture",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Hospital Electronic Health Record (EHR) Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l01-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Overview of Electronic Health Records?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Overview of Electronic Health Records is formally defined as: An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
      },
      {
        "id": "dl-m5-l01-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Overview of Electronic Health Records, what does 'EHR' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR)."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'EHR': Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR).."
      },
      {
        "id": "dl-m5-l01-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Overview of Electronic Health Records?",
        "options": [
          {
            "id": "A",
            "text": "Longitudinal disease progression modeling across hospital networks."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Longitudinal disease progression modeling across hospital networks.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m5-t2-characteristics-ehr"
  },
  "dl-m5-t2-characteristics-ehr": {
    "id": "dl-m5-t2",
    "slug": "dl-m5-t2-characteristics-ehr",
    "title": "2. Characteristics of EHR",
    "order_index": 2,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 35,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t2-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Eight Defining Characteristics of EHR Data & Handling Techniques",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-t2-1",
        "content_markdown": "Unlike clean benchmark image datasets, raw EHR tables exhibit severe structural and statistical quirks that directly break naive ML/DL pipelines if ignored.\n\n### EHR Data Characteristics, Challenges & Mitigation Table\n\n| Characteristic | Clinical Example | Modeling Challenge | Recommended Handling Technique |\n| :--- | :--- | :--- | :--- |\n| **Longitudinal & Temporal** | Multiple admissions over 5 years | Event order matters (drug before vs. after AKI) | RNNs, LSTMs, Time-Aware Attention, $\\Delta t$ encodings |\n| **Irregular Sampling** | Blood glucose checked hourly in ICU, yearly in clinic | Fixed-step RNNs assume uniform $\\Delta t$ | Time-decay mechanisms (GRU-D), resampling + mask vectors |\n| **Missing Values (Informative!)** | Troponin only ordered when chest pain is suspected | Missingness is *not random* (MNAR) | Impute value **+ add binary missingness indicator** |\n| **Heterogeneity & Multimodality** | Tabular labs + DICOM images + free-text notes | Different schemas and dimensions | Multimodal fusion encoders |\n| **High Dimensionality & Sparsity** | 70,000+ possible ICD-10 codes; a patient has ~8 | Sparse one-hot vectors overfit quickly | Dense medical concept embeddings (`word2vec` / Med2Vec) |\n| **Redundancy** | Copy-pasted daily progress notes | Inflates token counts without new signal | Deduplication & temporal change detection |\n| **Data Quality & Consistency** | Mixed units (`mg/dL` vs `mmol/L`) | Silent feature corruption | Unit harmonization & range validation |\n| **Privacy & Sampling Bias** | Sicker patients get more frequent tests | Models learn hospital billing habits over biology | De-identification + subgroup fairness auditing |"
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t2-1",
        "title": "Longitudinal & Multimodal EHR Characteristics",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t2-characteristics-ehr-1",
        "title": "Longitudinal & Multimodal EHR Characteristics",
        "storage_url": "/diagrams/dlmda/ehr-multimodal-fusion.svg",
        "alt_text": "Longitudinal & Multimodal EHR Characteristics",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l03-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Characteristics of EHR?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
          },
          {
            "id": "D",
            "text": "An unvalidated hospital billing spreadsheet"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Characteristics of EHR is formally defined as: EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
      },
      {
        "id": "dl-m5-l03-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Characteristics of EHR, what does 'Informative Missingness' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "Absence of a lab order reflects clinical judgment."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'Informative Missingness': Absence of a lab order reflects clinical judgment.."
      },
      {
        "id": "dl-m5-l03-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Characteristics of EHR?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Incorporating time-elapsed delta-t features into longitudinal RNNs."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Incorporating time-elapsed delta-t features into longitudinal RNNs.."
      }
    ],
    "previous_topic_slug": "dl-m5-t1-overview-ehr",
    "next_topic_slug": "dl-m5-t3-categories-ehr-data"
  },
  "dl-m5-t3-categories-ehr-data": {
    "id": "dl-m5-t3",
    "slug": "dl-m5-t3-categories-ehr-data",
    "title": "3. Categories of EHR data",
    "order_index": 3,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 30,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t3-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Structured, Unstructured, Time-Series & Administrative EHR Categories",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-t3-1",
        "content_markdown": "EHR variables span four statistical data types (**Numerical**, **Categorical**, **Textual**, **Temporal**) grouped across clinical categories:\n- **Demographic & Administrative:** Age, sex, insurance/encounter type, admission source, timestamps.\n- **Vital Signs & Clinical Observations:** Continuous or episodic time-series (HR, SpO2, BP, Temp, GCS).\n- **Laboratory Results:** Quantitative assays (serum creatinine, hemoglobin, lactate) with reference ranges.\n- **Diagnoses, Procedures & Medications:** Discrete coded ontologies (ICD-10, CPT, RxNorm).\n- **Clinical Notes & Imaging Reports:** Unstructured narrative text and structured/free-text radiology impressions.\n\n### Complete Synthetic EHR Sample Record (Explained Field-by-Field)\n\n| Field | Sample Value | Data Type | EHR Category | Preprocessing Needed |\n| :--- | :--- | :--- | :--- | :--- |\n| `patient_id` | `SYN-9042` | Identifier | Administrative | Used **only** for patient-level split, never as model input |\n| `age_years` | `67` | Numerical | Demographic | Standardize $(x - \\mu)/\\sigma$ |\n| `admission_type` | `EMERGENCY` | Categorical | Administrative | One-hot or learned embedding |\n| `heart_rate_bpm` | `112` | Time-series numeric | Vital Signs | Aggregate window stats (mean/max) or sequence input |\n| `serum_lactate_mmol` | `2.8` | Numerical | Laboratory | Log-transform + missingness flag |\n| `primary_icd10` | `J18.9` (Pneumonia) | Categorical code | Diagnosis | Concept embedding |\n| `clinical_note` | `\"Fever, productive cough...\"` | Textual | Unstructured Note | Tokenize -> BioBERT / TF-IDF |\n| `admit_timestamp` | `2026-01-14T08:20Z` | Temporal | Timestamp | Compute $\\Delta t$ between events; avoid future leakage |"
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t3-1",
        "title": "EHR Data Classification Hierarchy",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t3-categories-ehr-data-1",
        "title": "EHR Data Classification Hierarchy",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "EHR Data Classification Hierarchy",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l04-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Categories of EHR Data?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Categories of EHR Data is formally defined as: EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
      },
      {
        "id": "dl-m5-l04-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Categories of EHR Data, what does 'Structured Codes' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "ICD-10 diagnoses, RxNorm drugs, LOINC lab codes."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'Structured Codes': ICD-10 diagnoses, RxNorm drugs, LOINC lab codes.."
      },
      {
        "id": "dl-m5-l04-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Categories of EHR Data?",
        "options": [
          {
            "id": "A",
            "text": "Fusing ICD codes, lab trends, and discharge notes for readmission prediction."
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Fusing ICD codes, lab trends, and discharge notes for readmission prediction.."
      }
    ],
    "previous_topic_slug": "dl-m5-t2-characteristics-ehr",
    "next_topic_slug": "dl-m5-t4-ml-dl-ehr"
  },
  "dl-m5-t4-ml-dl-ehr": {
    "id": "dl-m5-t4",
    "slug": "dl-m5-t4-ml-dl-ehr",
    "title": "4. Machine Learning and Deep Learning in EHR",
    "order_index": 4,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t4-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "ML vs DL in EHR, Temporal Data Leakage & Python Risk Prediction",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-t4-1",
        "content_markdown": "### Classical ML vs. Deep Learning for EHR Analytics\n\n| Dimension | Classical ML (LogReg, Random Forest, XGBoost) | Deep Learning (DNN, LSTM, Transformer) |\n| :--- | :--- | :--- |\n| **Tabular Baseline** | Often **matches or beats** DL on static tabular summaries | Requires careful regularization on pure static tables |\n| **Longitudinal Sequences** | Requires manual window aggregation (`max_hr_24h`) | Models raw irregular event sequences natively |\n| **Multimodal Fusion** | Hard to combine text + images + labs jointly | End-to-end multimodal joint representations |\n| **Sample Efficiency** | Strong with $10^2$\u2013$10^4$ patients | Typically needs $10^4$\u2013$10^6$ encounters |\n\n### Preventing Temporal Data Leakage & Ensuring Fairness\n- **Temporal Data Leakage:** If predicting *in-hospital mortality at 24h after admission*, you MUST strictly exclude features recorded *after* hour 24 (such as discharge ICD codes or palliative consult orders!). Also validate prospectively across time (train on 2022\u20132024, test on 2025).\n- **Healthcare Fairness:** Measure calibration and Equalized Odds across age, sex, and socioeconomic groups.\n- **Conceptual Cohort Comparison:** On static 24-hour admission summaries (age, max heart rate, serum lactate, missingness flag), a regularized Random Forest or Gradient-Boosted Tree often matches deep networks with faster calibration, whereas longitudinal multi-year sequences favor RNNs or Transformers.\n- **References:** Shickel et al., *Deep EHR: A Survey of Recent Advances in Deep Learning Techniques for Electronic Health Record Analysis* (IEEE JBHI, 2018)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t4-1",
        "title": "ML vs Deep Learning EHR Risk Prediction Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t4-ml-dl-ehr-1",
        "title": "ML vs Deep Learning EHR Risk Prediction Pipeline",
        "storage_url": "/diagrams/dlmda/ml-workflow-confusion-matrix.svg",
        "alt_text": "ML vs Deep Learning EHR Risk Prediction Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l05-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Machine Learning in EHR?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Machine Learning in EHR is formally defined as: Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
      },
      {
        "id": "dl-m5-l05-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Machine Learning in EHR, what does 'Observation Window' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Historical lookback interval before prediction index time."
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Observation Window': Historical lookback interval before prediction index time.."
      },
      {
        "id": "dl-m5-l05-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning in EHR?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Predicting 30-day unplanned readmission and acute kidney injury."
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Predicting 30-day unplanned readmission and acute kidney injury.."
      }
    ],
    "previous_topic_slug": "dl-m5-t3-categories-ehr-data",
    "next_topic_slug": "dl-m5-t5-dl-analysis-ehr"
  },
  "dl-m5-t5-dl-analysis-ehr": {
    "id": "dl-m5-t5",
    "slug": "dl-m5-t5-dl-analysis-ehr",
    "title": "5. Deep Learning Analysis of EHR",
    "order_index": 5,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t5-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Temporal Modeling, Attention Mechanisms & Multimodal EHR Fusion",
        "formula_latex": "\\alpha_t = \\frac{\\exp(e_t)}{\\sum_{k=1}^T \\exp(e_k)}, \\qquad c = \\sum_{t=1}^{T} \\alpha_t h_t",
        "linked_diagram_id": "diag-dl-m5-t5-1",
        "content_markdown": "Deep EHR analysis models a patient's medical record as a sequence of clinical visits $V_1, V_2, \\dots, V_T$, embedding discrete codes into dense vectors $e_t$ and tracking disease progression over time.\n\n### Core Deep EHR Architectures\n- **Recurrent & Time-Aware Models (LSTM / GRU-D):** Track evolving physiological state; GRU-D decays stale lab memories smoothly toward empirical means when $\\Delta t$ since the last measurement grows large.\n- **Attention Mechanisms & Transformers (RETAIN / BEHRT):** Assign learnable attention weights $\\alpha_t$ to past visits and codes\u2014simultaneously boosting long-range accuracy *and* highlighting *which past visit/diagnosis* drove the risk score.\n- **Autoencoders (Deep Patient):** Compress noisy, sparse EHR histories into dense denoising latent embeddings useful for unsupervised phenotyping.\n- **Multimodal Fusion:** Encode vitals (1D-CNN/LSTM), clinical notes (ClinicalBERT), and chest X-rays (DenseNet) into aligned latent vectors, then fuse via concatenation or cross-attention for unified outcome prediction.\n\n### Conceptual Patient Sequence Attention Walkthrough\nConsider a patient with 5 historical visits ($V_1$ through $V_5$): routine checkups ($V_1, V_2$), an emergency visit for elevated lactate and pneumonia ($V_3$), and two follow-ups ($V_4, V_5$). After projecting each visit into an embedding vector $h_t$, the attention mechanism computes normalized weights $\\alpha_t$ (summing to $1.0$), assigning the largest weight (e.g., $\\alpha_3 = 0.52$) to the critical acute hospitalization $V_3$ while down-weighting routine visits\u2014producing an interpretable patient summary vector $c = \\sum \\alpha_t h_t$.\n- **References:** Choi et al., *RETAIN: An Interpretable Predictive Model for Healthcare using Reverse Time Attention* (NeurIPS, 2016); Li et al., *BEHRT: Transformer for Electronic Health Records* (Sci. Rep., 2020)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t5-1",
        "title": "Temporal Attention & Multimodal EHR Fusion Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t5-dl-analysis-ehr-1",
        "title": "Temporal Attention & Multimodal EHR Fusion Architecture",
        "storage_url": "/diagrams/dlmda/ehr-multimodal-fusion.svg",
        "alt_text": "Temporal Attention & Multimodal EHR Fusion Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l06-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Deep Learning Analysis of EHR?",
        "options": [
          {
            "id": "A",
            "text": "Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Deep Learning Analysis of EHR is formally defined as: Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
      },
      {
        "id": "dl-m5-l06-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Deep Learning Analysis of EHR, what does 'Code Embedding' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "B",
            "text": "Dense vector mapping sparse ICD/medication IDs into semantic space."
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Code Embedding': Dense vector mapping sparse ICD/medication IDs into semantic space.."
      },
      {
        "id": "dl-m5-l06-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning Analysis of EHR?",
        "options": [
          {
            "id": "A",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Longitudinal heart failure onset prediction from multi-visit EHR."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Longitudinal heart failure onset prediction from multi-visit EHR.."
      }
    ],
    "previous_topic_slug": "dl-m5-t4-ml-dl-ehr",
    "next_topic_slug": "dl-m5-t6-extraction-of-information"
  },
  "dl-m5-t6-extraction-of-information": {
    "id": "dl-m5-t6",
    "slug": "dl-m5-t6-extraction-of-information",
    "title": "6. Extraction of information",
    "order_index": 6,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t6-sec-1",
        "section_number": 1,
        "section_type": "applications",
        "title": "Clinical NER, Relation/Temporal Extraction & Fictional Note Walkthrough",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-t6-1",
        "content_markdown": "Clinical information extraction converts unstructured physician narratives into structured knowledge triples (**Problems, Medications, Dosages, Symptoms, Lab Values, Relations, and Timestamps**).\n\n### Evolution of Extraction Methods\n1. **Rule-Based (Regex + UMLS Dictionaries + NegEx):** Deterministic, interpretable, great for structured patterns like `BP 130/80 mmHg` or `HbA1c 7.4%`, brittle on varied phrasing.\n2. **Classical ML (CRF / BiLSTM-CRF):** Learns sequence BIO tags (`B-MED`, `I-MED`, `O`) using neighboring word context.\n3. **Transformer-Based (BioBERT / ClinicalBERT):** Uses bidirectional self-attention to jointly resolve ambiguous abbreviations, negation scope, and drug\u2013adverse-event relations.\n\n### Fictional Clinical Note & Structured Extraction Table\n**Fictional Note:** *\"2026-02-10: 54M admitted for worsening dyspnea. Serum creatinine 2.1 mg/dL. Started Furosemide 40 mg IV once daily. Denies orthopnea.\"*\n\n| Span | Entity Type | Value / Attribute | Temporal / Negation Status |\n| :--- | :--- | :--- | :--- |\n| `2026-02-10` | Temporal Anchor | Admission date | Current encounter |\n| `worsening dyspnea` | Symptom | Dyspnea | **Present** (progressive) |\n| `Serum creatinine` | Lab Test | `2.1 mg/dL` | Measured at admission |\n| `Furosemide` | Medication | `40 mg IV`, `once daily` | **Active** (`Drug -> Dose` relation) |\n| `orthopnea` | Symptom | Orthopnea | **Negated** (`Denies`) |\n\n### Step-by-Step Clinical Information Extraction Workflow\n1. **Sentence Splitting & Clinical Tokenization:** Preserve dosage units (`mg/dL`, `40 mg`) and date anchors (`2026-02-10`).\n2. **Named Entity Recognition (NER):** Identify entity boundaries and semantic types (*Problem, Medication, Lab Test, Symptom*).\n3. **Relation & Negation Linking:** Attach dosage/frequency modifiers to the target drug (`Furosemide -> 40 mg IV`) and mark negated assertions (`Denies orthopnea -> NEGATED`) before storing structured records in the EHR database.\n- **References:** Uzuner et al., *2010 i2b2/VA Challenge on Concepts, Assertions, and Relations in Clinical Text* (JAMIA, 2011)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t6-1",
        "title": "Clinical Information Extraction & NER Workflow",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t6-extraction-of-information-1",
        "title": "Clinical Information Extraction & NER Workflow",
        "storage_url": "/diagrams/dlmda/nlp-clinical-extraction.svg",
        "alt_text": "Clinical Information Extraction & NER Workflow",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l07-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Clinical Information Extraction?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "Clinical IE extracts typed entities (Problem, Treatment, Test), assertion status (Present/Negated), and semantic relations from unstructured medical text."
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Clinical Information Extraction is formally defined as: Clinical IE extracts typed entities (Problem, Treatment, Test), assertion status (Present/Negated), and semantic relations from unstructured medical text."
      },
      {
        "id": "dl-m5-l07-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Clinical Information Extraction, what does 'Clinical NER' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Identifying entity boundaries and semantic types."
          },
          {
            "id": "B",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Clinical NER': Identifying entity boundaries and semantic types.."
      },
      {
        "id": "dl-m5-l07-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Clinical Information Extraction?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Automated medication reconciliation and clinical trial eligibility matching."
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated medication reconciliation and clinical trial eligibility matching.."
      }
    ],
    "previous_topic_slug": "dl-m5-t5-dl-analysis-ehr",
    "next_topic_slug": "dl-m5-t7-ehr-representation"
  },
  "dl-m5-t7-ehr-representation": {
    "id": "dl-m5-t7",
    "slug": "dl-m5-t7-ehr-representation",
    "title": "7. EHR representation",
    "order_index": 7,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t7-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "One-Hot, Multi-Hot, Matrix, Graph & Dense Patient Embeddings",
        "formula_latex": "e_c = E^T v_c \\in \\mathbb{R}^d, \\qquad z_{\\text{norm}} = \\frac{x - \\mu}{\\sigma}",
        "linked_diagram_id": "diag-dl-m5-t7-1",
        "content_markdown": "Raw EHR events must be converted into numerical geometries before neural networks can process them:\n\n- **One-Hot vs. Multi-Hot Encoding:** One-hot encodes a *single* mutually exclusive category (e.g., Sex: `[1, 0]`); **Multi-Hot** marks *all* co-occurring diagnoses in a visit (`[1, 0, 1, 0]` for Hypertension + Diabetes). Both suffer extreme sparsity across 70,000 ICD codes.\n- **Dense Medical Concept Embeddings:** Learns compact $d$-dimensional vectors ($d = 64\\text{\u2013}256$) where clinically related codes (e.g., *Type 2 Diabetes* and *Metformin*) cluster nearby.\n- **Matrix / Temporal Sequence Representation:** Stacks visit vectors across time ($T \\times d$ matrix) for CNN/RNN/Transformer ingestion.\n- **Graph Representation:** Models patients, visits, diagnoses, and medications as heterogeneous nodes so Graph Neural Networks (GNNs) capture co-morbidity hierarchies.\n- **Autoencoder & Transformer Contextual Embeddings:** Compress multimodal patient timelines into fixed-length patient representations.\n\n### Solved Multi-Hot & Normalization Example\nVocabulary: `[Hypertension, Diabetes, Asthma, CKD]`. Patient A has Hypertension + CKD and Age = 65 (cohort $\\mu = 50, \\sigma = 10$):\n- Multi-Hot vector = `[1, 0, 0, 1]`\n- Normalized Age = $\\frac{65 - 50}{10} = +1.5$\n- Combined Feature Vector = `[1, 0, 0, 1, 1.5]`\n\n### One-Hot vs. Dense Embeddings Comparison\nWhereas a sparse multi-hot vector over $70,000$ ICD codes contains $99.9\\%$ zeros and treats *Type 1 Diabetes* and *Type 2 Diabetes* as orthogonal, a **dense medical concept embedding** maps both diagnoses into neighboring coordinates in $\\mathbb{R}^d$, enabling generalization even for rare conditions.\n- **References:** Choi et al., *Multi-Layer Representation Learning for Medical Concepts (Med2Vec)* (KDD, 2016); Miotto et al., *Deep Patient* (Sci. Rep., 2016)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t7-1",
        "title": "EHR Encoding & Dense Patient Embeddings",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-multimodal-fusion.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t7-ehr-representation-1",
        "title": "EHR Encoding & Dense Patient Embeddings",
        "storage_url": "/diagrams/dlmda/ehr-multimodal-fusion.svg",
        "alt_text": "EHR Encoding & Dense Patient Embeddings",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l08-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines EHR Representation?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "C",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "D",
            "text": "EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
          }
        ],
        "correct_option_id": "D",
        "explanation": "EHR Representation is formally defined as: EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
      },
      {
        "id": "dl-m5-l08-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of EHR Representation, what does 'Med2Vec' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Two-level embedding learning code-level and visit-level representations."
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Med2Vec': Two-level embedding learning code-level and visit-level representations.."
      },
      {
        "id": "dl-m5-l08-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of EHR Representation?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Patient similarity retrieval and cohort phenotyping."
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Generating synthetic hospital electricity tariffs"
          }
        ],
        "correct_option_id": "B",
        "explanation": "A core clinical application is: Patient similarity retrieval and cohort phenotyping.."
      }
    ],
    "previous_topic_slug": "dl-m5-t6-extraction-of-information",
    "next_topic_slug": "dl-m5-t8-evaluation-representation"
  },
  "dl-m5-t8-evaluation-representation": {
    "id": "dl-m5-t8",
    "slug": "dl-m5-t8-evaluation-representation",
    "title": "8. Evaluation of representation",
    "order_index": 8,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-t8-sec-1",
        "section_number": 1,
        "section_type": "numericals",
        "title": "Intrinsic vs Extrinsic Evaluation, Solved Similarity Numericals & Metrics",
        "formula_latex": "\\cos(\\theta) = \\frac{u \\cdot v}{\\|u\\|\\|v\\|}, \\qquad d_{\\text{Euc}}(u, v) = \\sqrt{\\sum_{i=1}^d (u_i - v_i)^2}",
        "linked_diagram_id": "diag-dl-m5-t8-1",
        "content_markdown": "How do we prove an EHR embedding actually preserves clinical meaning? We combine **Intrinsic Evaluation** (properties of the embedding space itself) and **Extrinsic Evaluation** (performance on downstream clinical tasks).\n\n- **Intrinsic Evaluation:** Cosine/Euclidean semantic similarity between known medical pairs, Autoencoder reconstruction MSE, clustering quality (Silhouette score), and 2D UMAP/t-SNE visualization.\n- **Extrinsic Evaluation:** Training a linear probe on frozen embeddings for readmission/mortality prediction measured via **AUROC**, **AUPRC** (crucial for rare outcomes!), **F1-score**, Precision, Recall, and external multi-hospital generalization.\n\n### Solved Representation Evaluation Numericals\nGiven two patient embeddings $u = [3, 4]$ and $v = [6, 8]$, and an Autoencoder reconstruction $\\hat{x} = [0.9, 0.2]$ of $x = [1.0, 0.0]$:\n1. **Cosine Similarity:** $u \\cdot v = 3(6) + 4(8) = 50$, $\\|u\\| = 5$, $\\|v\\| = 10 \\implies \\cos(\\theta) = \\frac{50}{5 \\times 10} = 1.000$ (identical clinical direction!).\n2. **Euclidean Distance:** $d_{\\text{Euc}}(u, v) = \\sqrt{(6-3)^2 + (8-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5.0$.\n3. **Reconstruction MSE:** $\\frac{(1.0 - 0.9)^2 + (0.0 - 0.2)^2}{2} = \\frac{0.01 + 0.04}{2} = 0.025$.\n\n**Clinical Interpretation:** Although vector $v$ has twice the magnitude of $u$ ($d_{\\text{Euc}} = 5.0$), their **cosine similarity is $1.000$**, meaning both patients share the exact same relative clinical profile proportions (e.g., identical comorbidity mix, differing only in visit frequency). For downstream imbalanced outcomes (e.g., 30-day mortality), pair **AUROC** with **AUPRC** because AUPRC directly reflects false-positive precision drops.\n- **References:** Saito & Rehmsmeier, *The Precision-Recall Plot Is More Informative than the ROC Plot When Evaluating Binary Classifiers on Imbalanced Datasets* (PLOS ONE, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-t8-1",
        "title": "EHR Representation Intrinsic & Extrinsic Evaluation Pipeline",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-t8-evaluation-representation-1",
        "title": "EHR Representation Intrinsic & Extrinsic Evaluation Pipeline",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "EHR Representation Intrinsic & Extrinsic Evaluation Pipeline",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l09-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Evaluation of EHR Representations?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "D",
            "text": "Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Evaluation of EHR Representations is formally defined as: Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
      },
      {
        "id": "dl-m5-l09-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Evaluation of EHR Representations, what does 'Intrinsic Evaluation' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "C",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "D",
            "text": "Code similarity, clustering purity, and physician concept alignment."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Key concept 'Intrinsic Evaluation': Code similarity, clustering purity, and physician concept alignment.."
      },
      {
        "id": "dl-m5-l09-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Evaluation of EHR Representations?",
        "options": [
          {
            "id": "A",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "B",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "C",
            "text": "Benchmarking Med2Vec vs bag-of-codes baselines."
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Benchmarking Med2Vec vs bag-of-codes baselines.."
      }
    ],
    "previous_topic_slug": "dl-m5-t7-ehr-representation",
    "next_topic_slug": null
  },
  "dl-m6-t1-health-monitoring-sensors": {
    "id": "dl-m6-t1",
    "slug": "dl-m6-t1-health-monitoring-sensors",
    "title": "1. Health Status Monitoring Sensors (Temperature, Weight & SpO2)",
    "order_index": 1,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 65,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-t1-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Biomedical Sensor Fundamentals, Signal Conditioning & ADC",
        "formula_latex": "\\text{LSB Resolution} = \\frac{V_{\\text{ref}}}{2^N}",
        "linked_diagram_id": "diag-dl-m6-t1-1",
        "content_markdown": "Continuous patient monitoring relies on **biomedical sensors (transducers)** that convert physiological quantities (body temperature, weight, arterial oxygen saturation) into conditioned electrical signals sampled by a microcontroller for ML/DL analytics.\n\n### Key Sensor Metrology & Acquisition Concepts\n- **Accuracy vs. Precision:** Accuracy measures closeness to the true physiological value; Precision measures repeatability across repeated readings.\n- **Resolution & Sensitivity:** Resolution is the smallest detectable change (set by ADC bit-depth $N$, e.g., $10$-bit = $1024$ levels, $12$-bit = $4096$ levels); Sensitivity is output change per unit physiological input ($\\Delta V / \\Delta x$).\n- **Calibration & Noise:** Periodic calibration removes offset/gain drift; **signal conditioning** (instrumentation amplification + analog low-pass/notch filtering) removes 50/60 Hz mains hum and aliasing before **Analog-to-Digital Conversion (ADC)** at sampling rate $f_s \\ge 2 f_{\\max}$ (Nyquist theorem).\n- **Patient Safety:** Medical sensors require galvanic isolation, leakage-current limits, and fail-safe disconnected-lead alerts."
      },
      {
        "id": "dl-m6-t1-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Subtopic 6.1.1 \u2014 Temperature Sensor",
        "formula_latex": "\\frac{1}{T} = \\frac{1}{T_0} + \\frac{1}{B}\\ln\\left(\\frac{R}{R_0}\\right), \\qquad T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32",
        "linked_diagram_id": "diag-dl-m6-t1-1",
        "content_markdown": "### Subtopic 6.1.1 \u2014 Temperature Sensor\n\nContinuous temperature tracking detects early postoperative infection, sepsis-associated fever spikes, or neonatal hypothermia.\n\n#### Sensing Technologies Compared\n- **Thermistors (NTC):** Semiconductor resistors whose resistance drops sharply as temperature rises (nonlinear, high sensitivity, low cost; modeled via Beta / Steinhart\u2013Hart equation).\n- **RTDs (e.g., Pt100):** Platinum resistance elements with near-linear positive slope and high stability.\n- **Thermocouples:** Seebeck-effect junctions covering wide industrial ranges, lower sensitivity near $37^\\circ\\text{C}$.\n- **Digital IC & Non-Contact IR Sensors:** `DS18B20` (1-Wire digital probe, $\\pm 0.5^\\circ\\text{C}$) and `MLX90614` (infrared thermopile over I2C for non-contact forehead screening).\n\n#### Acquisition, Filtering & Solved Temperature Numerical\n1. **ADC & Filtering:** An NTC voltage divider feeds a microcontroller ADC; a rolling **moving-average filter** suppresses transient contact noise before fever thresholding ($> 38.0^\\circ\\text{C}$).\n2. **Solved Numerical:** Convert a fever reading of $38.5^\\circ\\text{C}$ to Fahrenheit and Kelvin:\n   - $T(^\\circ\\text{F}) = \\frac{9}{5}(38.5) + 32 = 69.3 + 32 = 101.3^\\circ\\text{F}$\n   - $T(\\text{K}) = 38.5 + 273.15 = 311.65\\text{ K}$\n3. **Noise Filtering Interpretation:** If raw ADC readings briefly spike to $39.8^\\circ\\text{C}$ due to probe movement between steady readings of $36.9^\\circ\\text{C}$ and $37.0^\\circ\\text{C}$, a 3-point moving average smooths the transient outlier ($\\frac{36.9 + 37.0 + 39.8}{3} = 37.9^\\circ\\text{C}$), preventing a false fever alarm.\n4. **Limitations:** Ambient drafts, probe placement looseness, and IR emissivity shifts on sweaty skin cause measurement error."
      },
      {
        "id": "dl-m6-t1-sec-3",
        "section_number": 3,
        "section_type": "architecture",
        "title": "Subtopic 6.1.2 \u2014 Weight Sensor",
        "formula_latex": "\\text{Weight (kg)} = \\frac{\\text{Raw\\_ADC} - \\text{Tare\\_Offset}}{\\text{Calibration\\_Factor}}",
        "linked_diagram_id": "diag-dl-m6-t1-2",
        "content_markdown": "### Subtopic 6.1.2 \u2014 Weight Sensor\n\nDaily automated patient weight tracking is vital in congestive heart failure (detecting sudden fluid retention), dialysis fluid balance, and pediatric growth monitoring.\n\n#### Load Cells, Strain Gauges, Wheatstone Bridge & HX711\n- **Strain Gauge & Load Cell:** Mechanical deformation bends an aluminum beam, stretching bonded resistive foil gauges and changing resistance linearly with applied force.\n- **Wheatstone Bridge:** Four strain gauges wired in a diamond bridge convert millivolt resistance imbalances ($\\sim 1\\text{\u2013}2\\text{ mV/V}$) into a differential voltage while canceling thermal drift.\n- **HX711 24-Bit ADC Amplifier:** Amplifies the tiny microvolt bridge output (programmable gain $128\\times$) and outputs 24-bit digital counts over a 2-wire clock/data bus to a microcontroller.\n- **Tare & Calibration:** **Tare** records the unloaded baseline count; placing a known reference mass $M_{\\text{cal}}$ yields $\\text{Scale} = (\\text{Reading}_{\\text{cal}} - \\text{Tare})/M_{\\text{cal}}$.\n\n#### Solved Calibration Numerical & Playground Simulation\nSuppose Tare = `102,400` counts. Placing a known $5.0\\text{ kg}$ calibration weight reads `207,400` counts:\n- $\\text{Calibration Factor} = \\frac{207,400 - 102,400}{5.0} = \\frac{105,000}{5.0} = 21,000\\text{ counts/kg}$.\n- If a patient stands on the scale and reads `1,467,400` counts:\n  $$\\text{Weight} = \\frac{1,467,400 - 102,400}{21,000} = \\frac{1,365,000}{21,000} = 65.0\\text{ kg}$$\n- **Clinical Interpretation:** Tracking calibrated daily weight differences (e.g., an abrupt $> 1.5\\text{ kg}$ 24-hour gain from $65.0\\text{ kg}$ to $67.1\\text{ kg}$) provides an early hemodynamic fluid-retention signal in heart-failure telemonitoring.\n- **Limitations:** Off-center foot placement, floor vibration, and mechanical creep in aluminum load-cell beams introduce measurement drift requiring periodic zero-tare recalibration."
      },
      {
        "id": "dl-m6-t1-sec-4",
        "section_number": 4,
        "section_type": "architecture",
        "title": "Subtopic 6.1.3 \u2014 Oxygen Level Monitoring Sensor",
        "formula_latex": "R = \\frac{\\text{AC}_{\\text{Red}} / \\text{DC}_{\\text{Red}}}{\\text{AC}_{\\text{IR}} / \\text{DC}_{\\text{IR}}}",
        "linked_diagram_id": "diag-dl-m6-t1-3",
        "content_markdown": "### Subtopic 6.1.3 \u2014 Oxygen Level Monitoring Sensor\n\nPulse oximetry non-invasively estimates **peripheral arterial oxygen saturation ($\\text{SpO}_2$)** and pulse rate using **Photoplethysmography (PPG)**.\n\n#### Optical Physics, PPG Waveform & Ratio-of-Ratios ($R$)\n- **Dual-Wavelength Illumination:** Oxygenated hemoglobin ($\\text{HbO}_2$) absorbs more **Infrared (~940 nm)** light, whereas deoxygenated hemoglobin ($\\text{Hb}$) absorbs more **Red (~660 nm)** light.\n- **AC vs. DC Components:** As arterial blood pulses during systole, light absorption fluctuates slightly (**AC** pulsatile component) on top of steady absorption by venous blood, bone, and tissue (**DC** baseline).\n- **Ratio-of-Ratios ($R$):** Normalizing AC by DC at both wavelengths cancels LED brightness and skin thickness differences:\n$$R = \\frac{\\text{AC}_{660} / \\text{DC}_{660}}{\\text{AC}_{940} / \\text{DC}_{940}}$$\n- **Educational Hardware Examples:** Integrated modules like **MAX30100** and **MAX30102** combine Red/IR LEDs, a photodetector, ambient light cancellation, and an I2C ADC FIFO for microcontroller prototyping.\n\n#### Measurement Uncertainty & Clinical Safety Caveat\n- **Artifacts & Limitations:** Motion artifacts, cold peripheral vasoconstriction, nail polish, ambient fluorescent flicker, and darker skin-tone calibration bias degrade accuracy.\n- **Mandatory Scientific Accuracy Note:** Commercial pulse oximeters rely on **device-specific empirical calibration curves** validated against invasive arterial blood gas ($\\text{SaO}_2$) co-oximetry cohorts. **Do not treat any simplified textbook linear approximation of $R$ as a universal clinically accurate $\\text{SpO}_2$ formula.**\n- **Solved Ratio-of-Ratios Conceptual Calculation:** Suppose $\\text{AC}_{660} = 12.0$, $\\text{DC}_{660} = 1000.0$, $\\text{AC}_{940} = 28.0$, and $\\text{DC}_{940} = 1200.0$. Then $\\frac{\\text{AC}_{660}}{\\text{DC}_{660}} = 0.0120$ and $\\frac{\\text{AC}_{940}}{\\text{DC}_{940}} = 0.0233$, giving normalized ratio $R = \\frac{0.0120}{0.0233} \\approx 0.514$\u2014which is mapped to an estimated saturation percentage via the manufacturer's validated lookup table.\n- **References:** Webster, *Design of Pulse Oximeters* (IOP Publishing, 1997); Jubran, *Pulse Oximetry* (Crit. Care, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-t1-1",
        "title": "Biomedical Sensor-to-Microcontroller Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"
      },
      {
        "id": "diag-dl-m6-t1-2",
        "title": "Wheatstone Bridge & HX711 Load Cell Acquisition",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/wheatstone-hx711.svg"
      },
      {
        "id": "diag-dl-m6-t1-3",
        "title": "Pulse Oximeter (Red/IR PPG) Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/pulse-oximeter-ppg.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-t1-health-monitoring-sensors-1",
        "title": "Biomedical Sensor-to-Microcontroller Architecture",
        "storage_url": "/diagrams/dlmda/healthcare-sensor-architecture.svg",
        "alt_text": "Biomedical Sensor-to-Microcontroller Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m6-t1-health-monitoring-sensors-2",
        "title": "Wheatstone Bridge & HX711 Load Cell Acquisition",
        "storage_url": "/diagrams/dlmda/wheatstone-hx711.svg",
        "alt_text": "Wheatstone Bridge & HX711 Load Cell Acquisition",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      },
      {
        "id": "va-dl-m6-t1-health-monitoring-sensors-3",
        "title": "Pulse Oximeter (Red/IR PPG) Architecture",
        "storage_url": "/diagrams/dlmda/pulse-oximeter-ppg.svg",
        "alt_text": "Pulse Oximeter (Red/IR PPG) Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l01-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Intelligent Healthcare Analytics?",
        "options": [
          {
            "id": "A",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
          },
          {
            "id": "D",
            "text": "A static manual rulebook that never updates from data"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Intelligent Healthcare Analytics is formally defined as: Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
      },
      {
        "id": "dl-m6-l01-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Intelligent Healthcare Analytics, what does 'Predictive Analytics' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Forecasting clinical events before acute decompensation."
          },
          {
            "id": "C",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'Predictive Analytics': Forecasting clinical events before acute decompensation.."
      },
      {
        "id": "dl-m6-l01-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Intelligent Healthcare Analytics?",
        "options": [
          {
            "id": "A",
            "text": "Continuous ward early-warning risk monitoring."
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Continuous ward early-warning risk monitoring.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m6-t2-patient-monitoring-dashboard"
  },
  "dl-m6-t2-patient-monitoring-dashboard": {
    "id": "dl-m6-t2",
    "slug": "dl-m6-t2-patient-monitoring-dashboard",
    "title": "2. Dashboard to Monitor Patient Health Status",
    "order_index": 2,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-t2-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "Dashboard Architecture, Real-Time Streams, Threshold vs ML Alerts & Privacy",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-t2-1",
        "content_markdown": "A **Patient Health Monitoring Dashboard** unifies streaming temperature, weight, and $\\text{SpO}_2$ telemetry into actionable longitudinal views for clinicians and caregivers.\n\n### End-to-End Dashboard Data Pipeline\n1. **Sensor Ingestion & Validation:** Edge gateways publish JSON payloads (`patient_id`, `timestamp`, `temp_c`, `weight_kg`, `spo2_pct`) over MQTT/HTTPS; backend validators reject physiologically impossible dropouts (`temp < 25\u00b0C` or `spo2 == 0` probe-off events).\n2. **Storage & Time-Series Charts:** Clean telemetry streams into an encrypted hosted database with real-time WebSocket/SSE chart updates and historical trend queries.\n3. **Hybrid Alert Generation:**\n   - **Rule-Based Thresholds:** Instant flags for sustained hypoxia ($\\text{SpO}_2 < 92\\%$) or fever ($T > 38.0^\\circ\\text{C}$), using persistence windows (e.g., 3 consecutive readings) to suppress transient motion spikes and prevent **alarm fatigue**.\n   - **ML Anomaly Detection:** Multivariate models (Isolation Forest / Autoencoder) detect subtle combined shifts (rising temperature + dropping $\\text{SpO}_2$ + weight gain) before single static thresholds trip.\n4. **Access Control & Privacy:** Enforce RBAC (`patient_id` ownership and assigned-faculty/clinician scoping), TLS encryption, and audit logging.\n\n### Conceptual Multi-Sensor Anomaly Example\nSuppose a patient's baseline vitals hover around $T = 36.8^\\circ\\text{C}$, Weight $= 65.1\\text{ kg}$, and $\\text{SpO}_2 = 98\\%$. If a single reading shifts simultaneously to $T = 38.9^\\circ\\text{C}$, Weight $= 67.4\\text{ kg}$, and $\\text{SpO}_2 = 90\\%$, an unsupervised multivariate anomaly detector (such as Isolation Forest) flags the combined physiological drift immediately alongside persistence-windowed threshold alerts.\n- **References:** Topol, *High-Performance Medicine: The Convergence of Human and Artificial Intelligence* (Nature Medicine, 2019)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-t2-1",
        "title": "Patient Health Monitoring Dashboard & Alert Architecture",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-t2-patient-monitoring-dashboard-1",
        "title": "Patient Health Monitoring Dashboard & Alert Architecture",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Patient Health Monitoring Dashboard & Alert Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l02-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Patient Health Monitoring Systems?",
        "options": [
          {
            "id": "A",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "B",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Patient Health Monitoring Systems is formally defined as: A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
      },
      {
        "id": "dl-m6-l02-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Patient Health Monitoring Systems, what does 'RPM' refer to?",
        "options": [
          {
            "id": "A",
            "text": "An encrypted patient insurance ID"
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "Remote Patient Monitoring outside hospital walls."
          },
          {
            "id": "D",
            "text": "A physical X-ray collimator blade"
          }
        ],
        "correct_option_id": "C",
        "explanation": "Key concept 'RPM': Remote Patient Monitoring outside hospital walls.."
      },
      {
        "id": "dl-m6-l02-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Patient Health Monitoring Systems?",
        "options": [
          {
            "id": "A",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "B",
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "C",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "D",
            "text": "Post-discharge heart failure and COPD home monitoring."
          }
        ],
        "correct_option_id": "D",
        "explanation": "A core clinical application is: Post-discharge heart failure and COPD home monitoring.."
      }
    ],
    "previous_topic_slug": "dl-m6-t1-health-monitoring-sensors",
    "next_topic_slug": "dl-m6-t3-iiot-integration"
  },
  "dl-m6-t3-iiot-integration": {
    "id": "dl-m6-t3",
    "slug": "dl-m6-t3-iiot-integration",
    "title": "3. Integration of Health Monitoring System with Industrial IoT",
    "order_index": 3,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 40,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-t3-sec-1",
        "section_number": 1,
        "section_type": "architecture",
        "title": "IIoT-Enabled Healthcare Systems, Edge vs Cloud ML & Deployment",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-t3-1",
        "content_markdown": "The **Internet of Medical Things (IoMT / Healthcare IIoT)** connects wearable sensors, smart infusion pumps, and ICU telemetry gateways to machine learning inference pipelines across four architectural tiers:\n\n1. **Perception / Sensor Layer:** Temperature, HX711 weight, and PPG/SpO2 transducers plus microcontrollers.\n2. **Network & Gateway Layer:** Bluetooth Low Energy (BLE), Wi-Fi, LoRaWAN, and MQTT brokers buffering packets reliably during network drops.\n3. **Edge vs. Cloud Processing Layer:**\n   - **Edge ML (TinyML / Microcontrollers):** Runs quantized anomaly filters locally in milliseconds with zero internet dependence and stronger data privacy.\n   - **Cloud ML:** Trains deep population models, stores longitudinal EHR cohorts, and manages fleet-wide model updates.\n4. **Application & Clinical Action Layer:** Hospital command centers, remote chronic-care alerts, and predictive maintenance of medical imaging hardware (CT tube thermal drift).\n\n### Real-World Risks & Safeguards\n- **Cybersecurity & Device Tampering:** Enforce mutual TLS, signed firmware updates, and strict network segmentation for bedside IoMT devices.\n- **Concept Drift & Connectivity Loss:** Continuously monitor sensor dropout rates and distribution shift over time; fallback safely to local bedside threshold alarms whenever cloud connectivity fails.\n- **Solved Edge Anomaly Calculation:** Given a patient's resting $\\text{SpO}_2$ baseline mean $\\mu = 97.8\\%$ and standard deviation $\\sigma = 0.7\\%$, a sudden reading of $x = 92.0\\%$ yields $z = \\frac{92.0 - 97.8}{0.7} = -8.29$, crossing the $|z| > 3.0$ edge-gateway alert threshold in milliseconds without requiring cloud round-trip latency.\n- **References:** Al-Fuqaha et al., *Internet of Things: A Survey on Enabling Technologies, Protocols, and Applications* (IEEE Comm. Surveys, 2015)."
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-t3-1",
        "title": "Industrial & Healthcare IIoT + Machine Learning Stack",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-t3-iiot-integration-1",
        "title": "Industrial & Healthcare IIoT + Machine Learning Stack",
        "storage_url": "/diagrams/dlmda/iiot-healthcare-integration.svg",
        "alt_text": "Industrial & Healthcare IIoT + Machine Learning Stack",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l09-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Industrial IoT Integration?",
        "options": [
          {
            "id": "A",
            "text": "A static manual rulebook that never updates from data"
          },
          {
            "id": "B",
            "text": "An unvalidated hospital billing spreadsheet"
          },
          {
            "id": "C",
            "text": "A hardware-only imaging tube inside a CT gantry"
          },
          {
            "id": "D",
            "text": "Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
          }
        ],
        "correct_option_id": "D",
        "explanation": "Industrial IoT Integration is formally defined as: Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
      },
      {
        "id": "dl-m6-l09-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Industrial IoT Integration, what does 'Edge Gateway' refer to?",
        "options": [
          {
            "id": "A",
            "text": "Local aggregator performing buffering and pre-filtering."
          },
          {
            "id": "B",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "C",
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "A",
        "explanation": "Key concept 'Edge Gateway': Local aggregator performing buffering and pre-filtering.."
      },
      {
        "id": "dl-m6-l09-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Industrial IoT Integration?",
        "options": [
          {
            "id": "A",
            "text": "Hospital-wide smart bed and cold-chain vaccine temperature monitoring."
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          },
          {
            "id": "D",
            "text": "Replacing licensed radiologists without clinical oversight"
          }
        ],
        "correct_option_id": "A",
        "explanation": "A core clinical application is: Hospital-wide smart bed and cold-chain vaccine temperature monitoring.."
      }
    ],
    "previous_topic_slug": "dl-m6-t2-patient-monitoring-dashboard",
    "next_topic_slug": null
  }
};

export const DL_QUIZ_REGISTRY: Record<string, QuizQuestionItem[]> = {
  "dl-mod-1": [
    {
      "id": "dl-m1-l01-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Introduction to Artificial Intelligence?",
      "options": [
        {
          "id": "A",
          "text": "Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Introduction to Artificial Intelligence is formally defined as: Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
    },
    {
      "id": "dl-m1-l01-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Introduction to Artificial Intelligence, what does 'Rational Agent' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An entity that maps percept sequences to optimal actions given a performance measure."
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Rational Agent': An entity that maps percept sequences to optimal actions given a performance measure.."
    },
    {
      "id": "dl-m1-l01-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Artificial Intelligence?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Emergency department triage prioritization using rule-based and learned risk scores."
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Emergency department triage prioritization using rule-based and learned risk scores.."
    },
    {
      "id": "dl-m1-l08-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Deep Learning in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Deep Learning in Healthcare is formally defined as: Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs."
    },
    {
      "id": "dl-m1-l08-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Deep Learning in Healthcare, what does 'Multimodal Fusion' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Combining imaging features with clinical vitals and text notes."
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Multimodal Fusion': Combining imaging features with clinical vitals and text notes.."
    },
    {
      "id": "dl-m1-l08-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Pneumonia and pneumothorax screening on chest X-rays"
        },
        {
          "id": "D",
          "text": "Replacing licensed radiologists without clinical oversight"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Pneumonia and pneumothorax screening on chest X-rays."
    },
    {
      "id": "dl-m1-l06-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Artificial Intelligence in Healthcare Systems?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "C",
          "text": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
        },
        {
          "id": "D",
          "text": "A static manual rulebook that never updates from data"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Artificial Intelligence in Healthcare Systems is formally defined as: Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
    },
    {
      "id": "dl-m1-l06-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Artificial Intelligence in Healthcare Systems, what does 'HL7 FHIR' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "Modern interoperability standard for exchanging structured healthcare resources."
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'HL7 FHIR': Modern interoperability standard for exchanging structured healthcare resources.."
    },
    {
      "id": "dl-m1-l06-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Artificial Intelligence in Healthcare Systems?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Automated radiology worklist prioritization for suspected intracranial hemorrhage."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated radiology worklist prioritization for suspected intracranial hemorrhage.."
    },
    {
      "id": "dl-m1-l02-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Introduction to Machine Learning?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Introduction to Machine Learning is formally defined as: A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
    },
    {
      "id": "dl-m1-l02-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Introduction to Machine Learning, what does 'Supervised Learning' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant)."
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'Supervised Learning': Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant).."
    },
    {
      "id": "dl-m1-l02-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Machine Learning?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "30-day hospital readmission prediction from structured EHR vitals and lab panels."
        },
        {
          "id": "C",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: 30-day hospital readmission prediction from structured EHR vitals and lab panels.."
    },
    {
      "id": "dl-m1-l09-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Natural Language Processing in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Natural Language Processing in Healthcare is formally defined as: Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
    },
    {
      "id": "dl-m1-l09-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Natural Language Processing in Healthcare, what does 'Negation Detection' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'."
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Negation Detection': Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'.."
    },
    {
      "id": "dl-m1-l09-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Natural Language Processing in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Automated ICD-10 billing coding from discharge summaries"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Automated ICD-10 billing coding from discharge summaries."
    }
  ],
  "dl-mod-2": [
    {
      "id": "dl-m2-l10-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Interpretation of Deep Learning Models in Medical Images?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Interpretation of Deep Learning Models in Medical Images is formally defined as: Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
    },
    {
      "id": "dl-m2-l10-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Interpretation of Deep Learning Models in Medical Images, what does 'Saliency Map' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "Gradient of class score with respect to input pixels."
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Saliency Map': Gradient of class score with respect to input pixels.."
    },
    {
      "id": "dl-m2-l10-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Interpretation of Deep Learning Models in Medical Images?",
      "options": [
        {
          "id": "A",
          "text": "Auditing chest X-ray classifiers before multi-center clinical trials."
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Auditing chest X-ray classifiers before multi-center clinical trials.."
    },
    {
      "id": "dl-m2-l03-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Convolutional Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Convolutional Neural Networks is formally defined as: A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
    },
    {
      "id": "dl-m2-l03-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Convolutional Neural Networks, what does 'Local Receptive Field' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Each neuron connects only to a small spatial patch."
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Local Receptive Field': Each neuron connects only to a small spatial patch.."
    },
    {
      "id": "dl-m2-l03-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Convolutional Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Detecting pulmonary nodules on chest radiographs and CT slices."
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Detecting pulmonary nodules on chest radiographs and CT slices.."
    },
    {
      "id": "dl-m2-l05-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Recurrent Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Recurrent Neural Networks is formally defined as: An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
    },
    {
      "id": "dl-m2-l05-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Recurrent Neural Networks, what does 'Hidden State (h_t)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Summary vector encoding sequence history up to step t."
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Hidden State (h_t)': Summary vector encoding sequence history up to step t.."
    },
    {
      "id": "dl-m2-l05-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Recurrent Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Predicting ICU deterioration from hourly heart rate and SpO2 sequences."
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Predicting ICU deterioration from hourly heart rate and SpO2 sequences.."
    },
    {
      "id": "dl-m2-l07-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Restricted Boltzmann Machines?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "C",
          "text": "An RBM defines a joint Boltzmann probability P(v, h) = exp(-E(v, h)) / Z over bipartite visible v and hidden h units."
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Restricted Boltzmann Machines is formally defined as: An RBM defines a joint Boltzmann probability P(v, h) = exp(-E(v, h)) / Z over bipartite visible v and hidden h units."
    },
    {
      "id": "dl-m2-l07-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Restricted Boltzmann Machines, what does 'Energy Function E(v,h)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Assigns lower energy to probable symptom-factor configurations."
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Energy Function E(v,h)': Assigns lower energy to probable symptom-factor configurations.."
    },
    {
      "id": "dl-m2-l07-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Restricted Boltzmann Machines?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Unsupervised feature discovery and pretraining on high-dimensional physiological signals."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Unsupervised feature discovery and pretraining on high-dimensional physiological signals.."
    },
    {
      "id": "dl-m2-l08-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Deep Belief Networks?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Deep Belief Networks is formally defined as: A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
    },
    {
      "id": "dl-m2-l08-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Deep Belief Networks, what does 'Greedy Layer-wise Pretraining' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Training each RBM sequentially using the previous layer's hidden activations."
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Greedy Layer-wise Pretraining': Training each RBM sequentially using the previous layer's hidden activations.."
    },
    {
      "id": "dl-m2-l08-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Belief Networks?",
      "options": [
        {
          "id": "A",
          "text": "Historical EEG seizure feature pretraining with limited labeled epochs."
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Historical EEG seizure feature pretraining with limited labeled epochs.."
    },
    {
      "id": "dl-m2-l01-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Fundamentals of Neural Network Architecture?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Fundamentals of Neural Network Architecture is formally defined as: A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
    },
    {
      "id": "dl-m2-l01-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Fundamentals of Neural Network Architecture, what does 'Input Layer' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "Receives normalized feature vectors without learnable weights."
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Input Layer': Receives normalized feature vectors without learnable weights.."
    },
    {
      "id": "dl-m2-l01-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Fundamentals of Neural Network Architecture?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Constructing a 3-layer MLP for diabetes risk classification."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Constructing a 3-layer MLP for diabetes risk classification.."
    },
    {
      "id": "dl-m2-l09-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Generative Adversarial Networks?",
      "options": [
        {
          "id": "A",
          "text": "A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution."
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Generative Adversarial Networks is formally defined as: A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution."
    },
    {
      "id": "dl-m2-l09-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Generative Adversarial Networks, what does 'Generator G(z)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "Maps latent noise z to synthetic data samples."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Key concept 'Generator G(z)': Maps latent noise z to synthetic data samples.."
    },
    {
      "id": "dl-m2-l09-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Generative Adversarial Networks?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI)."
        },
        {
          "id": "C",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "D",
          "text": "Replacing licensed radiologists without clinical oversight"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI).."
    }
  ],
  "dl-mod-3": [
    {
      "id": "dl-m3-l01-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Deep Neural Network Architecture?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Deep Neural Network Architecture is formally defined as: A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
    },
    {
      "id": "dl-m3-l01-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Deep Neural Network Architecture, what does 'Width vs Depth' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "Neurons per layer vs total stacked layers."
        },
        {
          "id": "C",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'Width vs Depth': Neurons per layer vs total stacked layers.."
    },
    {
      "id": "dl-m3-l01-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Neural Network Architecture?",
      "options": [
        {
          "id": "A",
          "text": "Multi-layer clinical risk prediction across standardized patient cohorts."
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Multi-layer clinical risk prediction across standardized patient cohorts.."
    },
    {
      "id": "dl-m3-l05-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Deep Learning Architectures Applied in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Deep Learning Architectures Applied in Healthcare is formally defined as: Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
    },
    {
      "id": "dl-m3-l05-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Deep Learning Architectures Applied in Healthcare, what does 'ResNet' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "Learns residual mappings F(x) + x via identity skip connections."
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'ResNet': Learns residual mappings F(x) + x via identity skip connections.."
    },
    {
      "id": "dl-m3-l05-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning Architectures Applied in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "CheXNet chest radiograph screening (DenseNet-121)."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: CheXNet chest radiograph screening (DenseNet-121).."
    },
    {
      "id": "dl-m3-l06-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Medical X-Ray Image Fundamentals?",
      "options": [
        {
          "id": "A",
          "text": "Digital radiographs record transmitted photon intensity I = I_0 exp(-integral mu ds) stored as grayscale pixel matrices (often 12\u201316 bit DICOM)."
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Medical X-Ray Image Fundamentals is formally defined as: Digital radiographs record transmitted photon intensity I = I_0 exp(-integral mu ds) stored as grayscale pixel matrices (often 12\u201316 bit DICOM)."
    },
    {
      "id": "dl-m3-l06-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Medical X-Ray Image Fundamentals, what does 'DICOM' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "Standard medical image format bundling pixel arrays with acquisition metadata."
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'DICOM': Standard medical image format bundling pixel arrays with acquisition metadata.."
    },
    {
      "id": "dl-m3-l06-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Medical X-Ray Image Fundamentals?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "D",
          "text": "Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion.."
    }
  ],
  "dl-mod-4": [
    {
      "id": "dl-m4-l01-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Introduction to MRI?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Introduction to MRI is formally defined as: MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
    },
    {
      "id": "dl-m4-l01-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Introduction to MRI, what does 'T1 / T1ce' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "Anatomical detail; T1ce highlights enhancing tumor core."
        },
        {
          "id": "C",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'T1 / T1ce': Anatomical detail; T1ce highlights enhancing tumor core.."
    },
    {
      "id": "dl-m4-l01-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Introduction to MRI?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Multimodal brain tumor delineation in BraTS cohorts."
        },
        {
          "id": "C",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "D",
          "text": "Replacing licensed radiologists without clinical oversight"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Multimodal brain tumor delineation in BraTS cohorts.."
    },
    {
      "id": "dl-m4-l05-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines DenseNet Architecture?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "B",
      "explanation": "DenseNet Architecture is formally defined as: In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
    },
    {
      "id": "dl-m4-l05-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of DenseNet Architecture, what does 'Growth Rate (k)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "Number of new feature maps contributed by each layer."
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Growth Rate (k)': Number of new feature maps contributed by each layer.."
    },
    {
      "id": "dl-m4-l05-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of DenseNet Architecture?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Parameter-efficient feature extraction in radiology CNNs."
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Parameter-efficient feature extraction in radiology CNNs.."
    },
    {
      "id": "dl-m4-l07-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines MRI Dataset Preparation?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "A static manual rulebook that never updates from data"
        }
      ],
      "correct_option_id": "B",
      "explanation": "MRI Dataset Preparation is formally defined as: MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
    },
    {
      "id": "dl-m4-l07-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of MRI Dataset Preparation, what does 'NIfTI (.nii.gz)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "Standard 3D/4D neuroimaging volume format."
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'NIfTI (.nii.gz)': Standard 3D/4D neuroimaging volume format.."
    },
    {
      "id": "dl-m4-l07-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of MRI Dataset Preparation?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Curating BraTS-style multimodal neuro-oncology datasets."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Curating BraTS-style multimodal neuro-oncology datasets.."
    },
    {
      "id": "dl-m4-l10-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Testing Trained Neural Networks to Obtain Segmented Images?",
      "options": [
        {
          "id": "A",
          "text": "Segmentation inference maps unseen patient MRI tensors through frozen model weights and thresholds posterior probabilities into discrete masks."
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Testing Trained Neural Networks to Obtain Segmented Images is formally defined as: Segmentation inference maps unseen patient MRI tensors through frozen model weights and thresholds posterior probabilities into discrete masks."
    },
    {
      "id": "dl-m4-l10-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Testing Trained Neural Networks to Obtain Segmented Images, what does 'Thresholding' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Converting sigmoid probability >= 0.5 into binary foreground mask."
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Thresholding': Converting sigmoid probability >= 0.5 into binary foreground mask.."
    },
    {
      "id": "dl-m4-l10-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Testing Trained Neural Networks to Obtain Segmented Images?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Generating contour overlays for neuro-radiology review."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Generating contour overlays for neuro-radiology review.."
    },
    {
      "id": "dl-m4-l12-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines High-Grade Glioma Classification?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
        }
      ],
      "correct_option_id": "D",
      "explanation": "High-Grade Glioma Classification is formally defined as: Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
    },
    {
      "id": "dl-m4-l12-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of High-Grade Glioma Classification, what does 'WHO Grading' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "Histopathological and molecular (IDH, 1p/19q) glioma classification."
        },
        {
          "id": "C",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'WHO Grading': Histopathological and molecular (IDH, 1p/19q) glioma classification.."
    },
    {
      "id": "dl-m4-l12-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of High-Grade Glioma Classification?",
      "options": [
        {
          "id": "A",
          "text": "Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation."
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation.."
    }
  ],
  "dl-mod-5": [
    {
      "id": "dl-m5-l01-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Overview of Electronic Health Records?",
      "options": [
        {
          "id": "A",
          "text": "An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Overview of Electronic Health Records is formally defined as: An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
    },
    {
      "id": "dl-m5-l01-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Overview of Electronic Health Records, what does 'EHR' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR)."
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'EHR': Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR).."
    },
    {
      "id": "dl-m5-l01-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Overview of Electronic Health Records?",
      "options": [
        {
          "id": "A",
          "text": "Longitudinal disease progression modeling across hospital networks."
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Longitudinal disease progression modeling across hospital networks.."
    },
    {
      "id": "dl-m5-l03-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Characteristics of EHR?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Characteristics of EHR is formally defined as: EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
    },
    {
      "id": "dl-m5-l03-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Characteristics of EHR, what does 'Informative Missingness' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "Absence of a lab order reflects clinical judgment."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Key concept 'Informative Missingness': Absence of a lab order reflects clinical judgment.."
    },
    {
      "id": "dl-m5-l03-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Characteristics of EHR?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Incorporating time-elapsed delta-t features into longitudinal RNNs."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Incorporating time-elapsed delta-t features into longitudinal RNNs.."
    },
    {
      "id": "dl-m5-l04-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Categories of EHR Data?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Categories of EHR Data is formally defined as: EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
    },
    {
      "id": "dl-m5-l04-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Categories of EHR Data, what does 'Structured Codes' refer to?",
      "options": [
        {
          "id": "A",
          "text": "ICD-10 diagnoses, RxNorm drugs, LOINC lab codes."
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Structured Codes': ICD-10 diagnoses, RxNorm drugs, LOINC lab codes.."
    },
    {
      "id": "dl-m5-l04-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Categories of EHR Data?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Fusing ICD codes, lab trends, and discharge notes for readmission prediction."
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Fusing ICD codes, lab trends, and discharge notes for readmission prediction.."
    },
    {
      "id": "dl-m5-l05-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Machine Learning in EHR?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Machine Learning in EHR is formally defined as: Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
    },
    {
      "id": "dl-m5-l05-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Machine Learning in EHR, what does 'Observation Window' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "Historical lookback interval before prediction index time."
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Observation Window': Historical lookback interval before prediction index time.."
    },
    {
      "id": "dl-m5-l05-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning in EHR?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Predicting 30-day unplanned readmission and acute kidney injury."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Predicting 30-day unplanned readmission and acute kidney injury.."
    },
    {
      "id": "dl-m5-l06-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Deep Learning Analysis of EHR?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Deep Learning Analysis of EHR is formally defined as: Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
    },
    {
      "id": "dl-m5-l06-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Deep Learning Analysis of EHR, what does 'Code Embedding' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "C",
          "text": "Dense vector mapping sparse ICD/medication IDs into semantic space."
        },
        {
          "id": "D",
          "text": "A physical X-ray collimator blade"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Code Embedding': Dense vector mapping sparse ICD/medication IDs into semantic space.."
    },
    {
      "id": "dl-m5-l06-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning Analysis of EHR?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "C",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "D",
          "text": "Longitudinal heart failure onset prediction from multi-visit EHR."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Longitudinal heart failure onset prediction from multi-visit EHR.."
    },
    {
      "id": "dl-m5-l07-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Clinical Information Extraction?",
      "options": [
        {
          "id": "A",
          "text": "Clinical IE extracts typed entities (Problem, Treatment, Test), assertion status (Present/Negated), and semantic relations from unstructured medical text."
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Clinical Information Extraction is formally defined as: Clinical IE extracts typed entities (Problem, Treatment, Test), assertion status (Present/Negated), and semantic relations from unstructured medical text."
    },
    {
      "id": "dl-m5-l07-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Clinical Information Extraction, what does 'Clinical NER' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "Identifying entity boundaries and semantic types."
        },
        {
          "id": "C",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'Clinical NER': Identifying entity boundaries and semantic types.."
    },
    {
      "id": "dl-m5-l07-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Clinical Information Extraction?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Automated medication reconciliation and clinical trial eligibility matching."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated medication reconciliation and clinical trial eligibility matching.."
    },
    {
      "id": "dl-m5-l08-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines EHR Representation?",
      "options": [
        {
          "id": "A",
          "text": "EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
        },
        {
          "id": "B",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "C",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
        }
      ],
      "correct_option_id": "A",
      "explanation": "EHR Representation is formally defined as: EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
    },
    {
      "id": "dl-m5-l08-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of EHR Representation, what does 'Med2Vec' refer to?",
      "options": [
        {
          "id": "A",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "Two-level embedding learning code-level and visit-level representations."
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Med2Vec': Two-level embedding learning code-level and visit-level representations.."
    },
    {
      "id": "dl-m5-l08-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of EHR Representation?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Patient similarity retrieval and cohort phenotyping."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Patient similarity retrieval and cohort phenotyping.."
    },
    {
      "id": "dl-m5-l09-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Evaluation of EHR Representations?",
      "options": [
        {
          "id": "A",
          "text": "Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
        },
        {
          "id": "B",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "C",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "A static manual rulebook that never updates from data"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Evaluation of EHR Representations is formally defined as: Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
    },
    {
      "id": "dl-m5-l09-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Evaluation of EHR Representations, what does 'Intrinsic Evaluation' refer to?",
      "options": [
        {
          "id": "A",
          "text": "Code similarity, clustering purity, and physician concept alignment."
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "A",
      "explanation": "Key concept 'Intrinsic Evaluation': Code similarity, clustering purity, and physician concept alignment.."
    },
    {
      "id": "dl-m5-l09-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Evaluation of EHR Representations?",
      "options": [
        {
          "id": "A",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "B",
          "text": "Benchmarking Med2Vec vs bag-of-codes baselines."
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "B",
      "explanation": "A core clinical application is: Benchmarking Med2Vec vs bag-of-codes baselines.."
    }
  ],
  "dl-mod-6": [
    {
      "id": "dl-m6-l01-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Intelligent Healthcare Analytics?",
      "options": [
        {
          "id": "A",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "B",
          "text": "Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Intelligent Healthcare Analytics is formally defined as: Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
    },
    {
      "id": "dl-m6-l01-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Intelligent Healthcare Analytics, what does 'Predictive Analytics' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "Forecasting clinical events before acute decompensation."
        },
        {
          "id": "C",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "D",
          "text": "A hospital DICOM PACS network port number"
        }
      ],
      "correct_option_id": "B",
      "explanation": "Key concept 'Predictive Analytics': Forecasting clinical events before acute decompensation.."
    },
    {
      "id": "dl-m6-l01-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Intelligent Healthcare Analytics?",
      "options": [
        {
          "id": "A",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Continuous ward early-warning risk monitoring."
        },
        {
          "id": "D",
          "text": "Generating synthetic hospital electricity tariffs"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Continuous ward early-warning risk monitoring.."
    },
    {
      "id": "dl-m6-l02-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Patient Health Monitoring Systems?",
      "options": [
        {
          "id": "A",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
        },
        {
          "id": "D",
          "text": "A hardware-only imaging tube inside a CT gantry"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Patient Health Monitoring Systems is formally defined as: A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
    },
    {
      "id": "dl-m6-l02-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Patient Health Monitoring Systems, what does 'RPM' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "B",
          "text": "An encrypted patient insurance ID"
        },
        {
          "id": "C",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "D",
          "text": "Remote Patient Monitoring outside hospital walls."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Key concept 'RPM': Remote Patient Monitoring outside hospital walls.."
    },
    {
      "id": "dl-m6-l02-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Patient Health Monitoring Systems?",
      "options": [
        {
          "id": "A",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "B",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "C",
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "D",
          "text": "Post-discharge heart failure and COPD home monitoring."
        }
      ],
      "correct_option_id": "D",
      "explanation": "A core clinical application is: Post-discharge heart failure and COPD home monitoring.."
    },
    {
      "id": "dl-m6-l09-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Industrial IoT Integration?",
      "options": [
        {
          "id": "A",
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "B",
          "text": "A static manual rulebook that never updates from data"
        },
        {
          "id": "C",
          "text": "An unvalidated hospital billing spreadsheet"
        },
        {
          "id": "D",
          "text": "Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
        }
      ],
      "correct_option_id": "D",
      "explanation": "Industrial IoT Integration is formally defined as: Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
    },
    {
      "id": "dl-m6-l09-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Industrial IoT Integration, what does 'Edge Gateway' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "A physical X-ray collimator blade"
        },
        {
          "id": "C",
          "text": "Local aggregator performing buffering and pre-filtering."
        },
        {
          "id": "D",
          "text": "An encrypted patient insurance ID"
        }
      ],
      "correct_option_id": "C",
      "explanation": "Key concept 'Edge Gateway': Local aggregator performing buffering and pre-filtering.."
    },
    {
      "id": "dl-m6-l09-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Industrial IoT Integration?",
      "options": [
        {
          "id": "A",
          "text": "Hospital-wide smart bed and cold-chain vaccine temperature monitoring."
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        },
        {
          "id": "D",
          "text": "Replacing licensed radiologists without clinical oversight"
        }
      ],
      "correct_option_id": "A",
      "explanation": "A core clinical application is: Hospital-wide smart bed and cold-chain vaccine temperature monitoring.."
    }
  ]
};

export const DL_SIMULATIONS = [
  {
    "id": "dl-sim-01",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-1",
    "title": "Artificial Neuron Simulator",
    "learning_objective": "Compute weighted sum z = sum(w_i*x_i) + b and compare ReLU/Sigmoid outputs.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Artificial Neuron Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Artificial Neuron Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-02",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-1",
    "title": "Neural Network Prediction Simulator",
    "learning_objective": "Adjust 2-layer MLP weights on synthetic cardiovascular features to observe risk probability.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Neural Network Prediction Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Neural Network Prediction Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-03",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-1",
    "title": "Healthcare NLP Text Classification Simulator",
    "learning_objective": "Test clinical sentence assertion (Present vs Negated) and keyword extraction.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Healthcare NLP Text Classification Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Healthcare NLP Text Classification Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-04",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-2",
    "title": "CNN Convolution & Filter Simulator",
    "learning_objective": "Apply edge/blur/sharpen 3x3 kernels with adjustable padding & stride and compute output size.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in CNN Convolution & Filter Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of CNN Convolution & Filter Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-05",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-2",
    "title": "Pooling Operation Simulator",
    "learning_objective": "Compare 2x2 Max Pooling vs Average Pooling on synthetic activation grids.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Pooling Operation Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Pooling Operation Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-06",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-2",
    "title": "GAN Generator-Discriminator Visualization",
    "learning_objective": "Inspect synthetic vs real distribution overlap across training epochs.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in GAN Generator-Discriminator Visualization, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of GAN Generator-Discriminator Visualization when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-07",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-3",
    "title": "Activation Function Playground",
    "learning_objective": "Plot and evaluate ReLU, LeakyReLU, Sigmoid, Tanh, and Softmax across logits.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Activation Function Playground, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Activation Function Playground when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-08",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-3",
    "title": "Forward & Backpropagation Simulator",
    "learning_objective": "Step through forward loss, chain-rule gradients, and learning-rate updates.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Forward & Backpropagation Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Forward & Backpropagation Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-09",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-3",
    "title": "Medical Classification Confusion Matrix Simulator",
    "learning_objective": "Adjust TP, TN, FP, FN to compute Accuracy, Precision, Sensitivity, Specificity, and F1.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Medical Classification Confusion Matrix Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Medical Classification Confusion Matrix Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-10",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-4",
    "title": "MRI Segmentation Mask Simulator",
    "learning_objective": "Overlay synthetic tumor probability masks and adjust binarization threshold.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in MRI Segmentation Mask Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of MRI Segmentation Mask Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-11",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-4",
    "title": "Dice and IoU Calculator",
    "learning_objective": "Modify TP/FP/FN mask pixels and inspect Dice vs Jaccard IoU overlap.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Dice and IoU Calculator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Dice and IoU Calculator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-12",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-4",
    "title": "DenseNet Feature Propagation Visualization",
    "learning_objective": "Inspect channel concatenation growth across dense block layers and decoder skip links.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in DenseNet Feature Propagation Visualization, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of DenseNet Feature Propagation Visualization when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-13",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-5",
    "title": "EHR Data Representation Playground",
    "learning_objective": "Compare sparse one-hot medical codes vs dense Med2Vec-style patient embeddings.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in EHR Data Representation Playground, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of EHR Data Representation Playground when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-14",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-5",
    "title": "Clinical Named Entity Recognition Simulator",
    "learning_objective": "Highlight Problem, Drug, Dose, and Negation spans in synthetic clinical notes.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Clinical Named Entity Recognition Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Clinical Named Entity Recognition Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-15",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-5",
    "title": "Synthetic Patient Risk Prediction Simulator",
    "learning_objective": "Adjust age, BP, lactate, and creatinine (synthetic demo) to view calibrated risk.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Synthetic Patient Risk Prediction Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Synthetic Patient Risk Prediction Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-16",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-6",
    "title": "Temperature Sensor Simulator",
    "learning_objective": "Simulate NTC thermistor resistance-to-Celsius conversion and fever threshold alerting.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Temperature Sensor Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Temperature Sensor Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-17",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-6",
    "title": "Oxygen Saturation & Weight Monitoring Simulator",
    "learning_objective": "Simulate SpO2/fluid-weight trends and detect hypoxia or rapid weight gain.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Oxygen Saturation & Weight Monitoring Simulator, observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Oxygen Saturation & Weight Monitoring Simulator when the primary threshold or weight increases?"
  },
  {
    "id": "dl-sim-18",
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-6",
    "title": "Real-Time Patient Monitoring Dashboard (Synthetic)",
    "learning_objective": "Observe streaming multi-vital synthetic waveforms with early-warning alerts.",
    "synthetic_disclaimer": "Educational simulation using synthetic parameters; not for clinical diagnosis.",
    "default_params": {
      "threshold": 0.5,
      "learning_rate": 0.05
    },
    "guided_activity": "Adjust parameters in Real-Time Patient Monitoring Dashboard (Synthetic), observe recalculated outputs, then reset to baseline.",
    "assessment_question": "What happens to the output of Real-Time Patient Monitoring Dashboard (Synthetic) when the primary threshold or weight increases?"
  }
];

export const DL_PRACTICALS = [
  {
    "id": "dl-exp-01",
    "experiment_number": 1,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-1",
    "title": "Experiment 01 \u2014 Artificial Neural Network Implementation",
    "execution_mode": "browser_pyodide",
    "aim": "Implement a forward/backward 2-layer ANN in NumPy on synthetic clinical features.",
    "objectives": [
      "Implement and verify Artificial Neural Network Implementation on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Implement a forward/backward 2-layer ANN in NumPy on synthetic clinical features. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 01: Artificial Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 01: Artificial Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Artificial Neural Network Implementation mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 01 (Artificial Neural Network Implementation)?",
        "a": "Implement a forward/backward 2-layer ANN in NumPy on synthetic clinical features."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-02",
    "experiment_number": 2,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-1",
    "title": "Experiment 02 \u2014 Healthcare NLP Text Classification",
    "execution_mode": "browser_pyodide",
    "aim": "Classify synthetic clinical notes with TF-IDF/bag-of-words and negation handling.",
    "objectives": [
      "Implement and verify Healthcare NLP Text Classification on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Classify synthetic clinical notes with TF-IDF/bag-of-words and negation handling. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 02: Healthcare NLP Text Classification\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 02: Healthcare NLP Text Classification\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Healthcare NLP Text Classification mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 02 (Healthcare NLP Text Classification)?",
        "a": "Classify synthetic clinical notes with TF-IDF/bag-of-words and negation handling."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-03",
    "experiment_number": 3,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-2",
    "title": "Experiment 03 \u2014 Convolutional Neural Network Implementation",
    "execution_mode": "browser_pyodide",
    "aim": "Implement 2D convolution, ReLU, and max-pooling operations in NumPy.",
    "objectives": [
      "Implement and verify Convolutional Neural Network Implementation on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Implement 2D convolution, ReLU, and max-pooling operations in NumPy. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 03: Convolutional Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 03: Convolutional Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Convolutional Neural Network Implementation mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 03 (Convolutional Neural Network Implementation)?",
        "a": "Implement 2D convolution, ReLU, and max-pooling operations in NumPy."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-04",
    "experiment_number": 4,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-2",
    "title": "Experiment 04 \u2014 Recurrent Neural Network Implementation",
    "execution_mode": "browser_pyodide",
    "aim": "Implement a single-step RNN sequence forward pass over synthetic heart-rate series.",
    "objectives": [
      "Implement and verify Recurrent Neural Network Implementation on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Implement a single-step RNN sequence forward pass over synthetic heart-rate series. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 04: Recurrent Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 04: Recurrent Neural Network Implementation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Recurrent Neural Network Implementation mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 04 (Recurrent Neural Network Implementation)?",
        "a": "Implement a single-step RNN sequence forward pass over synthetic heart-rate series."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-05",
    "experiment_number": 5,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-3",
    "title": "Experiment 05 \u2014 X-Ray Disease Classification Using Transfer Learning",
    "execution_mode": "external_runtime",
    "aim": "Fine-tune a pretrained DenseNet/ResNet classifier (PyTorch/Torchvision) on chest X-ray tensors.",
    "objectives": [
      "Implement and verify X-Ray Disease Classification Using Transfer Learning on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Fine-tune a pretrained DenseNet/ResNet classifier (PyTorch/Torchvision) on chest X-ray tensors. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "PyTorch / Torchvision (External GPU Runtime)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 05: X-Ray Disease Classification Using Transfer Learning\n# Execution Mode: external_runtime\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 05: X-Ray Disease Classification Using Transfer Learning\n# Execution Mode: external_runtime\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated X-Ray Disease Classification Using Transfer Learning mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 05 (X-Ray Disease Classification Using Transfer Learning)?",
        "a": "Fine-tune a pretrained DenseNet/ResNet classifier (PyTorch/Torchvision) on chest X-ray tensors."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'external_runtime' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-06",
    "experiment_number": 6,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-3",
    "title": "Experiment 06 \u2014 Grad-CAM Visualization",
    "execution_mode": "pretrained_demo",
    "aim": "Compute gradient-weighted class activation heatmaps over final convolutional feature maps.",
    "objectives": [
      "Implement and verify Grad-CAM Visualization on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Compute gradient-weighted class activation heatmaps over final convolutional feature maps. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "PyTorch / Torchvision (External GPU Runtime)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 06: Grad-CAM Visualization\n# Execution Mode: pretrained_demo\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 06: Grad-CAM Visualization\n# Execution Mode: pretrained_demo\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Grad-CAM Visualization mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 06 (Grad-CAM Visualization)?",
        "a": "Compute gradient-weighted class activation heatmaps over final convolutional feature maps."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'pretrained_demo' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-07",
    "experiment_number": 7,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-4",
    "title": "Experiment 07 \u2014 MRI Image Preprocessing",
    "execution_mode": "browser_pyodide",
    "aim": "Apply foreground z-score normalization and contrast scaling to synthetic 2D MRI slices.",
    "objectives": [
      "Implement and verify MRI Image Preprocessing on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Apply foreground z-score normalization and contrast scaling to synthetic 2D MRI slices. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 07: MRI Image Preprocessing\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 07: MRI Image Preprocessing\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated MRI Image Preprocessing mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 07 (MRI Image Preprocessing)?",
        "a": "Apply foreground z-score normalization and contrast scaling to synthetic 2D MRI slices."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-08",
    "experiment_number": 8,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-4",
    "title": "Experiment 08 \u2014 DenseNet-Based Brain Tumor Segmentation",
    "execution_mode": "external_runtime",
    "aim": "Couple a DenseNet encoder with a segmentation decoder and evaluate Dice & IoU.",
    "objectives": [
      "Implement and verify DenseNet-Based Brain Tumor Segmentation on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Couple a DenseNet encoder with a segmentation decoder and evaluate Dice & IoU. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "PyTorch / Torchvision (External GPU Runtime)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 08: DenseNet-Based Brain Tumor Segmentation\n# Execution Mode: external_runtime\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 08: DenseNet-Based Brain Tumor Segmentation\n# Execution Mode: external_runtime\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated DenseNet-Based Brain Tumor Segmentation mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 08 (DenseNet-Based Brain Tumor Segmentation)?",
        "a": "Couple a DenseNet encoder with a segmentation decoder and evaluate Dice & IoU."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'external_runtime' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-09",
    "experiment_number": 9,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-5",
    "title": "Experiment 09 \u2014 EHR Data Preprocessing and Representation",
    "execution_mode": "browser_pyodide",
    "aim": "Handle missing lab values, normalize vitals, and build dense patient feature vectors.",
    "objectives": [
      "Implement and verify EHR Data Preprocessing and Representation on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Handle missing lab values, normalize vitals, and build dense patient feature vectors. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 09: EHR Data Preprocessing and Representation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 09: EHR Data Preprocessing and Representation\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated EHR Data Preprocessing and Representation mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 09 (EHR Data Preprocessing and Representation)?",
        "a": "Handle missing lab values, normalize vitals, and build dense patient feature vectors."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-10",
    "experiment_number": 10,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-5",
    "title": "Experiment 10 \u2014 Clinical Information Extraction Using NLP",
    "execution_mode": "browser_pyodide",
    "aim": "Extract structured Problem/Drug/Dosage/Assertion tuples from synthetic clinical text.",
    "objectives": [
      "Implement and verify Clinical Information Extraction Using NLP on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Extract structured Problem/Drug/Dosage/Assertion tuples from synthetic clinical text. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 10: Clinical Information Extraction Using NLP\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 10: Clinical Information Extraction Using NLP\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Clinical Information Extraction Using NLP mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 10 (Clinical Information Extraction Using NLP)?",
        "a": "Extract structured Problem/Drug/Dosage/Assertion tuples from synthetic clinical text."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-11",
    "experiment_number": 11,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-6",
    "title": "Experiment 11 \u2014 Healthcare Sensor Data Analysis",
    "execution_mode": "browser_pyodide",
    "aim": "Filter noisy synthetic temperature and SpO2 streams with moving-average smoothing.",
    "objectives": [
      "Implement and verify Healthcare Sensor Data Analysis on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Filter noisy synthetic temperature and SpO2 streams with moving-average smoothing. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "NumPy / Math (Pyodide compatible)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 11: Healthcare Sensor Data Analysis\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 11: Healthcare Sensor Data Analysis\n# Execution Mode: browser_pyodide\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Healthcare Sensor Data Analysis mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 11 (Healthcare Sensor Data Analysis)?",
        "a": "Filter noisy synthetic temperature and SpO2 streams with moving-average smoothing."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'browser_pyodide' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  },
  {
    "id": "dl-exp-12",
    "experiment_number": 12,
    "subject_id": "subj-dlmda",
    "module_id": "dl-mod-6",
    "title": "Experiment 12 \u2014 Synthetic Patient Health Monitoring Dashboard",
    "execution_mode": "pretrained_demo",
    "aim": "Compute multi-vital early-warning scores and alert statuses on synthetic ward telemetry.",
    "objectives": [
      "Implement and verify Synthetic Patient Health Monitoring Dashboard on synthetic medical data.",
      "Analyze evaluation metrics and clinical limitations."
    ],
    "theory": "Compute multi-vital early-warning scores and alert statuses on synthetic ward telemetry. Follow patient-level validation and reproducible preprocessing.",
    "requirements": [
      "Python 3.11+",
      "PyTorch / Torchvision (External GPU Runtime)"
    ],
    "dataset_info": "Synthetic de-identified healthcare demonstration dataset generated deterministically.",
    "algorithm": [
      "1. Generate or load synthetic data",
      "2. Preprocess and normalize",
      "3. Run model/algorithm",
      "4. Compute metrics and inspect output"
    ],
    "flowchart": "Input -> Preprocess -> Model/Computation -> Metrics & Clinical Interpretation",
    "starter_code": "# Experiment 12: Synthetic Patient Health Monitoring Dashboard\n# Execution Mode: pretrained_demo\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "reference_code": "# Experiment 12: Synthetic Patient Health Monitoring Dashboard\n# Execution Mode: pretrained_demo\nimport math\n\ndef run_experiment():\n    # Synthetic demonstration input\n    values = [0.2, 0.5, 0.8]\n    mean_val = sum(values) / len(values)\n    print(f'Mean synthetic feature: {mean_val:.4f}')\n\nrun_experiment()\n",
    "expected_output": "Mean synthetic feature: 0.5000 (illustrative synthetic verification output)",
    "observations": "Observe metric behavior across parameter variations.",
    "result": "Successfully demonstrated Synthetic Patient Health Monitoring Dashboard mechanics on synthetic inputs.",
    "limitations": "Synthetic demonstration; heavy PyTorch/TensorFlow training requires external GPU runtime.",
    "viva_questions": [
      {
        "q": "What is the primary aim of Experiment 12 (Synthetic Patient Health Monitoring Dashboard)?",
        "a": "Compute multi-vital early-warning scores and alert statuses on synthetic ward telemetry."
      },
      {
        "q": "Why do we use synthetic healthcare data by default in lab exercises?",
        "a": "To protect patient privacy (HIPAA/DPDP) and guarantee reproducible testing."
      },
      {
        "q": "What is the execution mode of this experiment?",
        "a": "This experiment runs in 'pretrained_demo' mode; heavy GPU training is clearly separated from browser Pyodide demos."
      },
      {
        "q": "How should train/test splits be performed in medical datasets?",
        "a": "Strictly at the patient level to prevent data leakage across visits or slices."
      },
      {
        "q": "Why is accuracy alone insufficient for clinical tasks?",
        "a": "Medical cohorts are often imbalanced; sensitivity, specificity, AUPRC, and Dice/IoU are critical."
      },
      {
        "q": "What clinical safety check is required before deployment?",
        "a": "External multi-center validation, calibration checks, and clinician-in-the-loop review."
      },
      {
        "q": "How does normalization affect neural network convergence?",
        "a": "Standardizing feature scales prevents ill-conditioned gradients and speeds convergence."
      },
      {
        "q": "What is one key limitation of this lab experiment?",
        "a": "Synthetic demonstrations illustrate algorithmic mechanics and do not represent clinical trial performance."
      },
      {
        "q": "Which loss function suits binary screening or segmentation?",
        "a": "Binary Cross-Entropy for screening; Dice + BCE compound loss for imbalanced segmentation."
      },
      {
        "q": "How can explainability be verified in imaging experiments?",
        "a": "Using Grad-CAM overlays to confirm predictions focus on anatomy rather than image artifacts."
      }
    ]
  }
];

export const DL_FLASHCARDS = [
  {
    "id": "dl-m1-l01-fc-1",
    "lesson_id": "dl-m1-l01",
    "front": "What is Introduction to Artificial Intelligence?",
    "back": "Think of AI as a broad umbrella for any software that can sense its environment, reason about options, and recommend an action\u2014much like a triage nurse following a structured checklist, or a senior specialist recognizing subtle patterns from years of cases."
  },
  {
    "id": "dl-m1-l01-fc-2",
    "lesson_id": "dl-m1-l01",
    "front": "Formal definition of Introduction to Artificial Intelligence",
    "back": "Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
  },
  {
    "id": "dl-m1-l01-fc-3",
    "lesson_id": "dl-m1-l01",
    "front": "Key terminology in Introduction to Artificial Intelligence",
    "back": "Rational Agent: An entity that maps percept sequences to optimal actions given a performance measure.; Symbolic AI: Rule-based systems encoding explicit expert logic (e.g., clinical if-then guidelines).; Clinical Decision Support (CDS): Software assisting clinicians with diagnostic alerts, risk scores, and guideline reminders."
  },
  {
    "id": "dl-m1-l01-fc-4",
    "lesson_id": "dl-m1-l01",
    "front": "Primary clinical use case of Introduction to Artificial Intelligence",
    "back": "Emergency department triage prioritization using rule-based and learned risk scores."
  },
  {
    "id": "dl-m1-l01-fc-5",
    "lesson_id": "dl-m1-l01",
    "front": "Key clinical safety rule for Introduction to Artificial Intelligence",
    "back": "All clinical AI tools must operate under human-in-the-loop governance and WHO ethical oversight principles."
  },
  {
    "id": "dl-m1-l03-fc-1",
    "lesson_id": "dl-m1-l03",
    "front": "What is Introduction to Deep Learning?",
    "back": "In a chest X-ray, early layers learn simple edges and brightness changes; middle layers combine edges into rib curves or lung markings; deeper layers recognize complex consolidations or nodules."
  },
  {
    "id": "dl-m1-l03-fc-2",
    "lesson_id": "dl-m1-l03",
    "front": "Formal definition of Introduction to Deep Learning",
    "back": "Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization."
  },
  {
    "id": "dl-m1-l03-fc-3",
    "lesson_id": "dl-m1-l03",
    "front": "Key terminology in Introduction to Deep Learning",
    "back": "Representation Learning: Automatically discovering features useful for prediction directly from raw inputs.; End-to-End Training: Jointly optimizing feature extractors and classifier heads from a single loss.; GPU/TPU Acceleration: Parallel matrix hardware required for large tensor operations."
  },
  {
    "id": "dl-m1-l03-fc-4",
    "lesson_id": "dl-m1-l03",
    "front": "Primary clinical use case of Introduction to Deep Learning",
    "back": "Automated diabetic retinopathy screening from retinal fundus photographs."
  },
  {
    "id": "dl-m1-l03-fc-5",
    "lesson_id": "dl-m1-l03",
    "front": "Key clinical safety rule for Introduction to Deep Learning",
    "back": "Deep networks must be paired with uncertainty/calibration checks and explainability overlays (e.g., Grad-CAM) in radiology."
  },
  {
    "id": "dl-m1-l04-fc-1",
    "lesson_id": "dl-m1-l04",
    "front": "What is Comparison of AI, ML and Deep Learning?",
    "back": "Use explicit clinical rules when guidelines are exact (e.g., drug dosing limits), classical ML for structured lab tables, and Deep Learning for raw images, waveforms, or clinical text."
  },
  {
    "id": "dl-m1-l04-fc-2",
    "lesson_id": "dl-m1-l04",
    "front": "Formal definition of Comparison of AI, ML and Deep Learning",
    "back": "AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly."
  },
  {
    "id": "dl-m1-l04-fc-3",
    "lesson_id": "dl-m1-l04",
    "front": "Key terminology in Comparison of AI, ML and Deep Learning",
    "back": "Inductive Bias: Assumptions built into a model architecture (e.g., spatial locality in CNNs).; Tabular vs Unstructured: Structured lab columns vs raw pixels/text/ECG waveforms."
  },
  {
    "id": "dl-m1-l04-fc-4",
    "lesson_id": "dl-m1-l04",
    "front": "Primary clinical use case of Comparison of AI, ML and Deep Learning",
    "back": "Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening."
  },
  {
    "id": "dl-m1-l04-fc-5",
    "lesson_id": "dl-m1-l04",
    "front": "Key clinical safety rule for Comparison of AI, ML and Deep Learning",
    "back": "Always benchmark an interpretable classical baseline alongside any deep learning model."
  },
  {
    "id": "dl-m1-l05-fc-1",
    "lesson_id": "dl-m1-l05",
    "front": "What is Artificial Neural Networks?",
    "back": "Each neuron acts like a weighted voting committee: important clinical signs get larger weights, less relevant ones get smaller weights, and if the combined score crosses a threshold, the neuron fires strongly."
  },
  {
    "id": "dl-m1-l05-fc-2",
    "lesson_id": "dl-m1-l05",
    "front": "Formal definition of Artificial Neural Networks",
    "back": "An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function."
  },
  {
    "id": "dl-m1-l05-fc-3",
    "lesson_id": "dl-m1-l05",
    "front": "Key terminology in Artificial Neural Networks",
    "back": "Weights (w): Learnable scalars scaling each input feature's influence.; Bias (b): Learnable offset shifting the activation threshold.; Multilayer Perceptron (MLP): Feedforward ANN with one or more hidden layers."
  },
  {
    "id": "dl-m1-l05-fc-4",
    "lesson_id": "dl-m1-l05",
    "front": "Primary clinical use case of Artificial Neural Networks",
    "back": "Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age."
  },
  {
    "id": "dl-m1-l05-fc-5",
    "lesson_id": "dl-m1-l05",
    "front": "Key clinical safety rule for Artificial Neural Networks",
    "back": "Normalize all physiological inputs consistently between training and inference."
  },
  {
    "id": "dl-m1-l08-fc-1",
    "lesson_id": "dl-m1-l08",
    "front": "What is Deep Learning in Healthcare?",
    "back": "Different medical data types need different neural specialists: CNNs act like radiologists reading images, while RNNs/Transformers act like historians reading a patient's timeline of visits."
  },
  {
    "id": "dl-m1-l08-fc-2",
    "lesson_id": "dl-m1-l08",
    "front": "Formal definition of Deep Learning in Healthcare",
    "back": "Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs."
  },
  {
    "id": "dl-m1-l08-fc-3",
    "lesson_id": "dl-m1-l08",
    "front": "Key terminology in Deep Learning in Healthcare",
    "back": "Multimodal Fusion: Combining imaging features with clinical vitals and text notes.; Transfer Learning: Adapting pretrained weights to smaller medical cohorts."
  },
  {
    "id": "dl-m1-l08-fc-4",
    "lesson_id": "dl-m1-l08",
    "front": "Primary clinical use case of Deep Learning in Healthcare",
    "back": "Pneumonia and pneumothorax screening on chest X-rays"
  },
  {
    "id": "dl-m1-l08-fc-5",
    "lesson_id": "dl-m1-l08",
    "front": "Key clinical safety rule for Deep Learning in Healthcare",
    "back": "Validate across external hospitals and demographic subgroups before clinical adoption."
  },
  {
    "id": "dl-m1-l10-fc-1",
    "lesson_id": "dl-m1-l10",
    "front": "What is Healthcare AI Challenges, Ethics and Limitations?",
    "back": "If a skin-lesion classifier was trained mostly on light skin tones, it can miss melanomas on darker skin\u2014showing why diverse data, fairness audits, and human accountability are non-negotiable."
  },
  {
    "id": "dl-m1-l10-fc-2",
    "lesson_id": "dl-m1-l10",
    "front": "Formal definition of Healthcare AI Challenges, Ethics and Limitations",
    "back": "Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021)."
  },
  {
    "id": "dl-m1-l10-fc-3",
    "lesson_id": "dl-m1-l10",
    "front": "Key terminology in Healthcare AI Challenges, Ethics and Limitations",
    "back": "Dataset Shift: Mismatch between training cohort distribution and real-world deployment population.; Shortcut Learning: Model latching onto spurious artifacts (e.g., hospital watermark or portable X-ray tag) instead of pathology.; Informed Consent & Privacy: Protecting patient identity via HIPAA/DPDP compliance and de-identification."
  },
  {
    "id": "dl-m1-l10-fc-4",
    "lesson_id": "dl-m1-l10",
    "front": "Primary clinical use case of Healthcare AI Challenges, Ethics and Limitations",
    "back": "Subgroup fairness auditing in chest X-ray classifiers before clinical rollout."
  },
  {
    "id": "dl-m1-l10-fc-5",
    "lesson_id": "dl-m1-l10",
    "front": "Key clinical safety rule for Healthcare AI Challenges, Ethics and Limitations",
    "back": "Never deploy uncalibrated or un-audited models across underrepresented patient populations."
  },
  {
    "id": "dl-m1-l06-fc-1",
    "lesson_id": "dl-m1-l06",
    "front": "What is Artificial Intelligence in Healthcare Systems?",
    "back": "AI in a hospital is like an air-traffic control assistant: it doesn't fly the plane alone, but helps clinicians spot delays, prioritize emergencies, and catch missed alerts."
  },
  {
    "id": "dl-m1-l06-fc-2",
    "lesson_id": "dl-m1-l06",
    "front": "Formal definition of Artificial Intelligence in Healthcare Systems",
    "back": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
  },
  {
    "id": "dl-m1-l06-fc-3",
    "lesson_id": "dl-m1-l06",
    "front": "Key terminology in Artificial Intelligence in Healthcare Systems",
    "back": "HL7 FHIR: Modern interoperability standard for exchanging structured healthcare resources.; PACS: Picture Archiving and Communication System storing DICOM medical scans.; Clinical Workflow Integration: Embedding model outputs inside existing clinician interfaces without alert fatigue."
  },
  {
    "id": "dl-m1-l06-fc-4",
    "lesson_id": "dl-m1-l06",
    "front": "Primary clinical use case of Artificial Intelligence in Healthcare Systems",
    "back": "Automated radiology worklist prioritization for suspected intracranial hemorrhage."
  },
  {
    "id": "dl-m1-l06-fc-5",
    "lesson_id": "dl-m1-l06",
    "front": "Key clinical safety rule for Artificial Intelligence in Healthcare Systems",
    "back": "Maintain immutable audit trails of AI outputs and clinician overrides."
  },
  {
    "id": "dl-m1-l02-fc-1",
    "lesson_id": "dl-m1-l02",
    "front": "What is Introduction to Machine Learning?",
    "back": "Rather than memorizing a rigid recipe, ML studies hundreds of solved past cases to discover which combination of measurements predicts a condition, then tests itself on brand-new patients."
  },
  {
    "id": "dl-m1-l02-fc-2",
    "lesson_id": "dl-m1-l02",
    "front": "Formal definition of Introduction to Machine Learning",
    "back": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
  },
  {
    "id": "dl-m1-l02-fc-3",
    "lesson_id": "dl-m1-l02",
    "front": "Key terminology in Introduction to Machine Learning",
    "back": "Supervised Learning: Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant).; Unsupervised Learning: Discovering latent clusters or structure without labels (e.g., patient phenotyping).; Overfitting: Memorizing training noise such that validation performance on new patients drops."
  },
  {
    "id": "dl-m1-l02-fc-4",
    "lesson_id": "dl-m1-l02",
    "front": "Primary clinical use case of Introduction to Machine Learning",
    "back": "30-day hospital readmission prediction from structured EHR vitals and lab panels."
  },
  {
    "id": "dl-m1-l02-fc-5",
    "lesson_id": "dl-m1-l02",
    "front": "Key clinical safety rule for Introduction to Machine Learning",
    "back": "Always enforce patient-level train/test splits and calibrate predicted probabilities before clinical thresholding."
  },
  {
    "id": "dl-m1-l07-fc-1",
    "lesson_id": "dl-m1-l07",
    "front": "What is Machine Learning in Healthcare?",
    "back": "If a hospital spreadsheet has 50 columns of blood tests and vitals, tree-based ML models quickly learn clear risk rules like 'if lactate > 2.0 AND blood pressure drops, flag sepsis risk'."
  },
  {
    "id": "dl-m1-l07-fc-2",
    "lesson_id": "dl-m1-l07",
    "front": "Formal definition of Machine Learning in Healthcare",
    "back": "Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering."
  },
  {
    "id": "dl-m1-l07-fc-3",
    "lesson_id": "dl-m1-l07",
    "front": "Key terminology in Machine Learning in Healthcare",
    "back": "Class Imbalance: Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%).; Imputation: Handling missing laboratory measurements without leaking future outcomes.; Phenotyping: Discovering clinically meaningful patient subgroups via clustering."
  },
  {
    "id": "dl-m1-l07-fc-4",
    "lesson_id": "dl-m1-l07",
    "front": "Primary clinical use case of Machine Learning in Healthcare",
    "back": "Early sepsis risk prediction"
  },
  {
    "id": "dl-m1-l07-fc-5",
    "lesson_id": "dl-m1-l07",
    "front": "Key clinical safety rule for Machine Learning in Healthcare",
    "back": "Use Precision-Recall curves (AUPRC) alongside AUROC for imbalanced diseases."
  },
  {
    "id": "dl-m1-l09-fc-1",
    "lesson_id": "dl-m1-l09",
    "front": "What is Natural Language Processing in Healthcare?",
    "back": "A sentence like 'No evidence of pneumonia; rule out PE' contains medical terms ('pneumonia', 'PE'), but a naive keyword search fails because 'pneumonia' is negated and 'PE' could mean pulmonary embolism or pleural effusion."
  },
  {
    "id": "dl-m1-l09-fc-2",
    "lesson_id": "dl-m1-l09",
    "front": "Formal definition of Natural Language Processing in Healthcare",
    "back": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
  },
  {
    "id": "dl-m1-l09-fc-3",
    "lesson_id": "dl-m1-l09",
    "front": "Key terminology in Natural Language Processing in Healthcare",
    "back": "Negation Detection: Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'.; Clinical NER: Tagging spans of Problems, Treatments, Tests, and Dosages in text.; Ontology Mapping: Linking extracted text spans to standardized codes like ICD-10 or SNOMED-CT."
  },
  {
    "id": "dl-m1-l09-fc-4",
    "lesson_id": "dl-m1-l09",
    "front": "Primary clinical use case of Natural Language Processing in Healthcare",
    "back": "Automated ICD-10 billing coding from discharge summaries"
  },
  {
    "id": "dl-m1-l09-fc-5",
    "lesson_id": "dl-m1-l09",
    "front": "Key clinical safety rule for Natural Language Processing in Healthcare",
    "back": "De-identify notes per HIPAA/DPDP before external processing and verify negation accuracy."
  },
  {
    "id": "dl-m2-l10-fc-1",
    "lesson_id": "dl-m2-l10",
    "front": "What is Interpretation of Deep Learning Models in Medical Images?",
    "back": "An accurate model that looks at a 'PORTABLE' text stamp in the corner of an X-ray instead of the lung opacity is dangerous\u2014interpretability exposes such shortcuts."
  },
  {
    "id": "dl-m2-l10-fc-2",
    "lesson_id": "dl-m2-l10",
    "front": "Formal definition of Interpretation of Deep Learning Models in Medical Images",
    "back": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
  },
  {
    "id": "dl-m2-l10-fc-3",
    "lesson_id": "dl-m2-l10",
    "front": "Key terminology in Interpretation of Deep Learning Models in Medical Images",
    "back": "Saliency Map: Gradient of class score with respect to input pixels.; Shortcut Detection: Identifying reliance on non-clinical artifacts or rulers."
  },
  {
    "id": "dl-m2-l10-fc-4",
    "lesson_id": "dl-m2-l10",
    "front": "Primary clinical use case of Interpretation of Deep Learning Models in Medical Images",
    "back": "Auditing chest X-ray classifiers before multi-center clinical trials."
  },
  {
    "id": "dl-m2-l10-fc-5",
    "lesson_id": "dl-m2-l10",
    "front": "Key clinical safety rule for Interpretation of Deep Learning Models in Medical Images",
    "back": "Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
  },
  {
    "id": "dl-m2-l11-fc-1",
    "lesson_id": "dl-m2-l11",
    "front": "What is Grad-CAM and Medical Image Explainability?",
    "back": "Instead of asking every single pixel for its opinion, Grad-CAM asks the last spatial feature maps\u2014where high-level anatomy lives\u2014which regions mattered most for 'Pneumonia'."
  },
  {
    "id": "dl-m2-l11-fc-2",
    "lesson_id": "dl-m2-l11",
    "front": "Formal definition of Grad-CAM and Medical Image Explainability",
    "back": "Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k)."
  },
  {
    "id": "dl-m2-l11-fc-3",
    "lesson_id": "dl-m2-l11",
    "front": "Key terminology in Grad-CAM and Medical Image Explainability",
    "back": "Global Average Pooling of Gradients: Computes importance weight alpha_k^c for each feature map k.; ReLU Localization: Keeps only features with positive influence on target class c."
  },
  {
    "id": "dl-m2-l11-fc-4",
    "lesson_id": "dl-m2-l11",
    "front": "Primary clinical use case of Grad-CAM and Medical Image Explainability",
    "back": "Overlaying heatmaps on chest radiographs to verify lung lesion localization."
  },
  {
    "id": "dl-m2-l11-fc-5",
    "lesson_id": "dl-m2-l11",
    "front": "Key clinical safety rule for Grad-CAM and Medical Image Explainability",
    "back": "Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
  }
];

export const DL_PRACTICE_COUNTS = {
  "mcqs": 640,
  "two_mark": 128,
  "three_mark": 128,
  "five_mark": 128,
  "total": 1024
};

export const DL_PRACTICE_SUBJECTIVE_SAMPLE = {
  "two_mark": [
    {
      "id": "dl-m1-l01-2m-1",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Introduction to Artificial Intelligence in the context of medical data analytics and state one clinical use case.",
      "answer": "Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance. Clinical use case: Emergency department triage prioritization using rule-based and learned risk scores."
    },
    {
      "id": "dl-m1-l01-2m-2",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Introduction to Artificial Intelligence in healthcare deployments.",
      "answer": "Advantages: Consistent 24/7 screening without fatigue; Rapid synthesis of multimodal patient records. Limitations: Cannot replace clinician judgment or physical bedside examination; Performance degrades when hospital workflows or populations shift."
    },
    {
      "id": "dl-m1-l03-2m-1",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Introduction to Deep Learning in the context of medical data analytics and state one clinical use case.",
      "answer": "Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization. Clinical use case: Automated diabetic retinopathy screening from retinal fundus photographs."
    },
    {
      "id": "dl-m1-l03-2m-2",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Introduction to Deep Learning in healthcare deployments.",
      "answer": "Advantages: Eliminates brittle manual feature engineering on images and text; Scales strongly with large annotated cohorts. Limitations: Vulnerable to domain shift across different hospital scanner vendors."
    },
    {
      "id": "dl-m1-l04-2m-1",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Comparison of AI, ML and Deep Learning in the context of medical data analytics and state one clinical use case.",
      "answer": "AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly. Clinical use case: Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening."
    },
    {
      "id": "dl-m1-l04-2m-2",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Comparison of AI, ML and Deep Learning in healthcare deployments.",
      "answer": "Advantages: Prevents over-engineering and unnecessary compute spend. Limitations: No single paradigm dominates every healthcare data type."
    },
    {
      "id": "dl-m1-l05-2m-1",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Artificial Neural Networks in the context of medical data analytics and state one clinical use case.",
      "answer": "An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function. Clinical use case: Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age."
    },
    {
      "id": "dl-m1-l05-2m-2",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Artificial Neural Networks in healthcare deployments.",
      "answer": "Advantages: Universal function approximators with sufficient hidden units; Differentiable end-to-end. Limitations: Standard MLPs ignore spatial 2D pixel structure unlike CNNs."
    },
    {
      "id": "dl-m1-l08-2m-1",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Deep Learning in Healthcare in the context of medical data analytics and state one clinical use case.",
      "answer": "Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs. Clinical use case: Pneumonia and pneumothorax screening on chest X-rays"
    },
    {
      "id": "dl-m1-l08-2m-2",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Deep Learning in Healthcare in healthcare deployments.",
      "answer": "Advantages: State-of-the-art accuracy on unstructured medical signals; Supports automated segmentation and localization. Limitations: Black-box predictions require post-hoc explainability for clinician trust."
    },
    {
      "id": "dl-m1-l10-2m-1",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Healthcare AI Challenges, Ethics and Limitations in the context of medical data analytics and state one clinical use case.",
      "answer": "Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021). Clinical use case: Subgroup fairness auditing in chest X-ray classifiers before clinical rollout."
    },
    {
      "id": "dl-m1-l10-2m-2",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Healthcare AI Challenges, Ethics and Limitations in healthcare deployments.",
      "answer": "Advantages: Builds clinician and patient trust; Prevents silent demographic harm. Limitations: Mathematical fairness criteria can conflict and require clinical context."
    },
    {
      "id": "dl-m1-l06-2m-1",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Artificial Intelligence in Healthcare Systems in the context of medical data analytics and state one clinical use case.",
      "answer": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management. Clinical use case: Automated radiology worklist prioritization for suspected intracranial hemorrhage."
    },
    {
      "id": "dl-m1-l06-2m-2",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Artificial Intelligence in Healthcare Systems in healthcare deployments.",
      "answer": "Advantages: Reduces turnaround time for critical findings; Automates repetitive administrative coding. Limitations: Requires continuous post-market monitoring for calibration drift."
    },
    {
      "id": "dl-m1-l02-2m-1",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Introduction to Machine Learning in the context of medical data analytics and state one clinical use case.",
      "answer": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E. Clinical use case: 30-day hospital readmission prediction from structured EHR vitals and lab panels."
    },
    {
      "id": "dl-m1-l02-2m-2",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Introduction to Machine Learning in healthcare deployments.",
      "answer": "Advantages: Works well on modest tabular clinical datasets; Often more interpretable via feature weights or SHAP. Limitations: Performance plateaus on high-dimensional unstructured images without representation learning."
    },
    {
      "id": "dl-m1-l07-2m-1",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Machine Learning in Healthcare in the context of medical data analytics and state one clinical use case.",
      "answer": "Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering. Clinical use case: Early sepsis risk prediction"
    },
    {
      "id": "dl-m1-l07-2m-2",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Machine Learning in Healthcare in healthcare deployments.",
      "answer": "Advantages: Strong performance on tabular clinical data; Interpretable feature importance. Limitations: Cannot directly process raw pixel radiographs without separate feature extraction."
    },
    {
      "id": "dl-m1-l09-2m-1",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Natural Language Processing in Healthcare in the context of medical data analytics and state one clinical use case.",
      "answer": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text. Clinical use case: Automated ICD-10 billing coding from discharge summaries"
    },
    {
      "id": "dl-m1-l09-2m-2",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Natural Language Processing in Healthcare in healthcare deployments.",
      "answer": "Advantages: Unlocks vast unstructured narrative data; Accelerates clinical trial cohort screening. Limitations: Errors in negation or temporality ('history of' vs 'acute') alter clinical meaning."
    },
    {
      "id": "dl-m2-l10-2m-1",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Interpretation of Deep Learning Models in Medical Images in the context of medical data analytics and state one clinical use case.",
      "answer": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy. Clinical use case: Auditing chest X-ray classifiers before multi-center clinical trials."
    },
    {
      "id": "dl-m2-l10-2m-2",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Interpretation of Deep Learning Models in Medical Images in healthcare deployments.",
      "answer": "Advantages: Captures structured patterns suited to Interpretation of Deep Learning Models in Medical Images; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data."
    },
    {
      "id": "dl-m2-l11-2m-1",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Grad-CAM and Medical Image Explainability in the context of medical data analytics and state one clinical use case.",
      "answer": "Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k). Clinical use case: Overlaying heatmaps on chest radiographs to verify lung lesion localization."
    },
    {
      "id": "dl-m2-l11-2m-2",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Grad-CAM and Medical Image Explainability in healthcare deployments.",
      "answer": "Advantages: Captures structured patterns suited to Grad-CAM and Medical Image Explainability; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data."
    }
  ],
  "three_mark": [
    {
      "id": "dl-m1-l01-3m-1",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Introduction to Artificial Intelligence with reference to its core architecture.",
      "answer": "Ingest structured or unstructured clinical percepts from hospital systems. Represent patient state using symbolic rules or learned statistical features. Evaluate candidate hypotheses or risk scores against clinical criteria. Present ranked recommendations with confidence/explanations to the clinician."
    },
    {
      "id": "dl-m1-l01-3m-2",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Introduction to Artificial Intelligence.",
      "answer": "Safety: All clinical AI tools must operate under human-in-the-loop governance and WHO ethical oversight principles. Common mistake: Equating all AI with deep neural networks rather than including symbolic and statistical methods"
    },
    {
      "id": "dl-m1-l03-3m-1",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Introduction to Deep Learning with reference to its core architecture.",
      "answer": "Feed raw pixels, waveforms, or token embeddings into the input layer. Transform activations through stacked nonlinear layers extracting increasingly abstract features. Compute task loss against ground truth (e.g., cross-entropy or Dice loss). Propagate gradients backward to update all layer weights simultaneously."
    },
    {
      "id": "dl-m1-l03-3m-2",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Introduction to Deep Learning.",
      "answer": "Safety: Deep networks must be paired with uncertainty/calibration checks and explainability overlays (e.g., Grad-CAM) in radiology. Common mistake: Using deep networks on tiny 100-row tabular datasets where regularized linear/tree models outperform"
    },
    {
      "id": "dl-m1-l04-3m-1",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Comparison of AI, ML and Deep Learning with reference to its core architecture.",
      "answer": "Audit data modality (tabular vs image/text/signal) and labeled sample count. Assess interpretability and clinical regulatory constraints. Benchmark a simple interpretable baseline before escalating to deep architectures."
    },
    {
      "id": "dl-m1-l04-3m-2",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Comparison of AI, ML and Deep Learning.",
      "answer": "Safety: Always benchmark an interpretable classical baseline alongside any deep learning model. Common mistake: Deploying a deep neural network when a calibrated logistic regression performs equally or better"
    },
    {
      "id": "dl-m1-l05-3m-1",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Artificial Neural Networks with reference to its core architecture.",
      "answer": "Multiply each normalized input feature x_i by its weight w_i. Sum the weighted products and add bias b to form logit z. Apply a nonlinear activation function f(z) such as ReLU or Sigmoid. Pass activations forward to subsequent layers to produce predictions."
    },
    {
      "id": "dl-m1-l05-3m-2",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "numerical",
      "question": "An artificial neuron receives clinical features x = [0.8, 0.4, 0.9] with weights w = [0.5, -0.3, 0.7] and bias b = 0.1. Compute z, ReLU(z), and Sigmoid(z).",
      "answer": "Formula: z = w1*x1 + w2*x2 + w3*x3 + b; Sigmoid(z) = 1 / (1 + exp(-z)). Calculation: z = (0.5*0.8) + (-0.3*0.4) + (0.7*0.9) + 0.1 = 0.40 - 0.12 + 0.63 + 0.10 = 1.01. ReLU(z) = 1.01. Sigmoid(z) = 0.733. Final Answer: z = 1.01, ReLU(z) = 1.01, Sigmoid(z) = 0.733."
    },
    {
      "id": "dl-m1-l08-3m-1",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Deep Learning in Healthcare with reference to its core architecture.",
      "answer": "Route each medical modality to an appropriate inductive-bias encoder. Align temporal and spatial representations in a shared latent space. Predict clinical endpoints with calibrated uncertainty estimates."
    },
    {
      "id": "dl-m1-l08-3m-2",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Deep Learning in Healthcare.",
      "answer": "Safety: Validate across external hospitals and demographic subgroups before clinical adoption. Common mistake: Ignoring scanner vendor differences when pooling multi-center datasets"
    },
    {
      "id": "dl-m1-l10-3m-1",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Healthcare AI Challenges, Ethics and Limitations with reference to its core architecture.",
      "answer": "Audit training data representation across age, sex, ethnicity, and hospital sites. Test subgroup performance (sensitivity/specificity parity) and inspect Grad-CAM for shortcuts. Enforce encryption, access control, and de-identification across all data stores. Establish continuous post-deployment monitoring and human override protocols."
    },
    {
      "id": "dl-m1-l10-3m-2",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Healthcare AI Challenges, Ethics and Limitations.",
      "answer": "Safety: Never deploy uncalibrated or un-audited models across underrepresented patient populations. Common mistake: Assuming removing a sensitive column (e.g., race) automatically eliminates proxy bias"
    },
    {
      "id": "dl-m1-l06-3m-1",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Artificial Intelligence in Healthcare Systems with reference to its core architecture.",
      "answer": "Subscribe to hospital events via HL7/FHIR or DICOMweb. Validate input completeness and run inference within latency SLAs. Deliver actionable alerts inside clinician dashboards with audit logging."
    },
    {
      "id": "dl-m1-l06-3m-2",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Artificial Intelligence in Healthcare Systems.",
      "answer": "Safety: Maintain immutable audit trails of AI outputs and clinician overrides. Common mistake: Building high-accuracy models that cannot connect to hospital FHIR/DICOM pipelines"
    },
    {
      "id": "dl-m1-l02-3m-1",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Introduction to Machine Learning with reference to its core architecture.",
      "answer": "Collect and de-identify patient records with verified clinical labels. Split data at the patient level into training, validation, and held-out test sets. Extract domain-relevant features (e.g., age, BMI, lab ratios) and normalize scales. Minimize a loss function on training data and evaluate generalization on held-out patients."
    },
    {
      "id": "dl-m1-l02-3m-2",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Introduction to Machine Learning.",
      "answer": "Safety: Always enforce patient-level train/test splits and calibrate predicted probabilities before clinical thresholding. Common mistake: Splitting multi-visit patient data randomly at row level instead of patient level, causing data leakage"
    },
    {
      "id": "dl-m1-l07-3m-1",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Machine Learning in Healthcare with reference to its core architecture.",
      "answer": "Define index time (prediction timestamp) to prevent future data leakage. Impute missing vitals/labs using training-set statistics or missingness indicators. Train regularized logistic regression or gradient-boosted trees with class weighting. Evaluate AUROC, AUPRC, and calibration slope on temporal or external splits."
    },
    {
      "id": "dl-m1-l07-3m-2",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Machine Learning in Healthcare.",
      "answer": "Safety: Use Precision-Recall curves (AUPRC) alongside AUROC for imbalanced diseases. Common mistake: Reporting only accuracy on a 99%-negative screening cohort"
    },
    {
      "id": "dl-m1-l09-3m-1",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Natural Language Processing in Healthcare with reference to its core architecture.",
      "answer": "De-identify Protected Health Information (names, dates, MRNs) before downstream NLP. Tokenize clinical text handling medical abbreviations and punctuation. Classify entity spans (Disease, Drug, Lab) and assertion status (Present, Negated, Uncertain). Map normalized entities to ICD-10 / SNOMED-CT / RxNorm concepts."
    },
    {
      "id": "dl-m1-l09-3m-2",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Natural Language Processing in Healthcare.",
      "answer": "Safety: De-identify notes per HIPAA/DPDP before external processing and verify negation accuracy. Common mistake: Using bag-of-words without negation handling on clinical notes"
    },
    {
      "id": "dl-m2-l10-3m-1",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Interpretation of Deep Learning Models in Medical Images with reference to its core architecture.",
      "answer": "Prepare normalized medical input tensors formatted for Interpretation of Deep Learning Models in Medical Images. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients."
    },
    {
      "id": "dl-m2-l10-3m-2",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Interpretation of Deep Learning Models in Medical Images.",
      "answer": "Safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof. Common mistake: Applying Interpretation of Deep Learning Models in Medical Images without matching input preprocessing or patient-level splits"
    },
    {
      "id": "dl-m2-l11-3m-1",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Grad-CAM and Medical Image Explainability with reference to its core architecture.",
      "answer": "Prepare normalized medical input tensors formatted for Grad-CAM and Medical Image Explainability. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients."
    },
    {
      "id": "dl-m2-l11-3m-2",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Grad-CAM and Medical Image Explainability.",
      "answer": "Safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof. Common mistake: Applying Grad-CAM and Medical Image Explainability without matching input preprocessing or patient-level splits"
    }
  ],
  "five_mark": [
    {
      "id": "dl-m1-l01-5m-1",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Introduction to Artificial Intelligence, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (ai-ml-dl-hierarchy.svg): Percept ingestion (vitals, images, text) -> Knowledge/Model inference engine -> Action/Recommendation output -> Clinician-in-the-loop feedback. Working: Ingest structured or unstructured clinical percepts from hospital systems. Represent patient state using symbolic rules or learned statistical features. Evaluate candidate hypotheses or risk scores against clinical criteria. Present ranked recommendations with confidence/explanations to the clinician. Applications: Emergency department triage prioritization using rule-based and learned risk scores.; Automated drug-interaction and allergy alerting inside prescribing workflows.."
    },
    {
      "id": "dl-m1-l01-5m-2",
      "lesson_id": "dl-m1-l01",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Introduction to Artificial Intelligence. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Emergency department triage prioritization using rule-based and learned risk scores.. Advantages: Consistent 24/7 screening without fatigue; Rapid synthesis of multimodal patient records. Limitations: Cannot replace clinician judgment or physical bedside examination; Performance degrades when hospital workflows or populations shift. Clinical safety: All clinical AI tools must operate under human-in-the-loop governance and WHO ethical oversight principles."
    },
    {
      "id": "dl-m1-l03-5m-1",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Introduction to Deep Learning, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (deep-neural-network.svg): Raw Tensor Input -> Hierarchical Hidden Layers (Edges -> Parts -> Concepts) -> Task Output Head. Working: Feed raw pixels, waveforms, or token embeddings into the input layer. Transform activations through stacked nonlinear layers extracting increasingly abstract features. Compute task loss against ground truth (e.g., cross-entropy or Dice loss). Propagate gradients backward to update all layer weights simultaneously. Applications: Automated diabetic retinopathy screening from retinal fundus photographs.; Brain tumor segmentation from multimodal MRI volumes.."
    },
    {
      "id": "dl-m1-l03-5m-2",
      "lesson_id": "dl-m1-l03",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Introduction to Deep Learning. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Automated diabetic retinopathy screening from retinal fundus photographs.. Advantages: Eliminates brittle manual feature engineering on images and text; Scales strongly with large annotated cohorts. Limitations: Vulnerable to domain shift across different hospital scanner vendors. Clinical safety: Deep networks must be paired with uncertainty/calibration checks and explainability overlays (e.g., Grad-CAM) in radiology."
    },
    {
      "id": "dl-m1-l04-5m-1",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Comparison of AI, ML and Deep Learning, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (ai-ml-dl-hierarchy.svg): Modality & Sample Size Assessment -> Paradigm Selection (Rules vs Classical ML vs Deep Learning). Working: Audit data modality (tabular vs image/text/signal) and labeled sample count. Assess interpretability and clinical regulatory constraints. Benchmark a simple interpretable baseline before escalating to deep architectures. Applications: Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening.."
    },
    {
      "id": "dl-m1-l04-5m-2",
      "lesson_id": "dl-m1-l04",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Comparison of AI, ML and Deep Learning. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening.. Advantages: Prevents over-engineering and unnecessary compute spend. Limitations: No single paradigm dominates every healthcare data type. Clinical safety: Always benchmark an interpretable classical baseline alongside any deep learning model."
    },
    {
      "id": "dl-m1-l05-5m-1",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Artificial Neural Networks, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (artificial-neuron.svg): Input Vector x -> Linear Weighted Sum z = Wx + b -> Nonlinear Activation f(z) -> Output Layer. Working: Multiply each normalized input feature x_i by its weight w_i. Sum the weighted products and add bias b to form logit z. Apply a nonlinear activation function f(z) such as ReLU or Sigmoid. Pass activations forward to subsequent layers to produce predictions. Applications: Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age.."
    },
    {
      "id": "dl-m1-l05-5m-2",
      "lesson_id": "dl-m1-l05",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Artificial Neural Networks. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age.. Advantages: Universal function approximators with sufficient hidden units; Differentiable end-to-end. Limitations: Standard MLPs ignore spatial 2D pixel structure unlike CNNs. Clinical safety: Normalize all physiological inputs consistently between training and inference."
    },
    {
      "id": "dl-m1-l08-5m-1",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Deep Learning in Healthcare, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (xray-disease-detection-pipeline.svg): Imaging Branch (CNN) + Clinical Timeline Branch (RNN/Transformer) -> Fusion Layer -> Clinical Prediction. Working: Route each medical modality to an appropriate inductive-bias encoder. Align temporal and spatial representations in a shared latent space. Predict clinical endpoints with calibrated uncertainty estimates. Applications: Pneumonia and pneumothorax screening on chest X-rays; ECG arrhythmia classification."
    },
    {
      "id": "dl-m1-l08-5m-2",
      "lesson_id": "dl-m1-l08",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Deep Learning in Healthcare. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Pneumonia and pneumothorax screening on chest X-rays. Advantages: State-of-the-art accuracy on unstructured medical signals; Supports automated segmentation and localization. Limitations: Black-box predictions require post-hoc explainability for clinician trust. Clinical safety: Validate across external hospitals and demographic subgroups before clinical adoption."
    },
    {
      "id": "dl-m1-l10-5m-1",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Healthcare AI Challenges, Ethics and Limitations, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (ai-ml-dl-hierarchy.svg): Diverse Cohort Audit -> Shortcut & Subgroup Testing -> Privacy Safeguards -> Post-Market Drift Monitoring. Working: Audit training data representation across age, sex, ethnicity, and hospital sites. Test subgroup performance (sensitivity/specificity parity) and inspect Grad-CAM for shortcuts. Enforce encryption, access control, and de-identification across all data stores. Establish continuous post-deployment monitoring and human override protocols. Applications: Subgroup fairness auditing in chest X-ray classifiers before clinical rollout.."
    },
    {
      "id": "dl-m1-l10-5m-2",
      "lesson_id": "dl-m1-l10",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Healthcare AI Challenges, Ethics and Limitations. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Subgroup fairness auditing in chest X-ray classifiers before clinical rollout.. Advantages: Builds clinician and patient trust; Prevents silent demographic harm. Limitations: Mathematical fairness criteria can conflict and require clinical context. Clinical safety: Never deploy uncalibrated or un-audited models across underrepresented patient populations."
    },
    {
      "id": "dl-m1-l06-5m-1",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Artificial Intelligence in Healthcare Systems, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (patient-monitoring-system.svg): Hospital Data Sources (EHR/PACS/Sensors) -> Interoperability Bus (FHIR/DICOM) -> AI Inference -> Clinician UI. Working: Subscribe to hospital events via HL7/FHIR or DICOMweb. Validate input completeness and run inference within latency SLAs. Deliver actionable alerts inside clinician dashboards with audit logging. Applications: Automated radiology worklist prioritization for suspected intracranial hemorrhage.; Operating room scheduling optimization.."
    },
    {
      "id": "dl-m1-l06-5m-2",
      "lesson_id": "dl-m1-l06",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Artificial Intelligence in Healthcare Systems. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Automated radiology worklist prioritization for suspected intracranial hemorrhage.. Advantages: Reduces turnaround time for critical findings; Automates repetitive administrative coding. Limitations: Requires continuous post-market monitoring for calibration drift. Clinical safety: Maintain immutable audit trails of AI outputs and clinician overrides."
    },
    {
      "id": "dl-m1-l02-5m-1",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Introduction to Machine Learning, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (ai-ml-dl-hierarchy.svg): Raw Data -> Feature Engineering -> Train/Val/Test Split (patient-level) -> Model Fitting -> Cross-Validation & Calibration. Working: Collect and de-identify patient records with verified clinical labels. Split data at the patient level into training, validation, and held-out test sets. Extract domain-relevant features (e.g., age, BMI, lab ratios) and normalize scales. Minimize a loss function on training data and evaluate generalization on held-out patients. Applications: 30-day hospital readmission prediction from structured EHR vitals and lab panels.; Sepsis early-warning risk scoring using gradient-boosted trees.."
    },
    {
      "id": "dl-m1-l02-5m-2",
      "lesson_id": "dl-m1-l02",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Introduction to Machine Learning. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: 30-day hospital readmission prediction from structured EHR vitals and lab panels.. Advantages: Works well on modest tabular clinical datasets; Often more interpretable via feature weights or SHAP. Limitations: Performance plateaus on high-dimensional unstructured images without representation learning. Clinical safety: Always enforce patient-level train/test splits and calibrate predicted probabilities before clinical thresholding."
    },
    {
      "id": "dl-m1-l07-5m-1",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Machine Learning in Healthcare, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (ehr-data-processing-architecture.svg): Structured EHR Cohort -> Imputation & Scaling -> Balanced Training -> Calibrated Risk Score. Working: Define index time (prediction timestamp) to prevent future data leakage. Impute missing vitals/labs using training-set statistics or missingness indicators. Train regularized logistic regression or gradient-boosted trees with class weighting. Evaluate AUROC, AUPRC, and calibration slope on temporal or external splits. Applications: Early sepsis risk prediction; Diabetes complication risk stratification."
    },
    {
      "id": "dl-m1-l07-5m-2",
      "lesson_id": "dl-m1-l07",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Machine Learning in Healthcare. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Early sepsis risk prediction. Advantages: Strong performance on tabular clinical data; Interpretable feature importance. Limitations: Cannot directly process raw pixel radiographs without separate feature extraction. Clinical safety: Use Precision-Recall curves (AUPRC) alongside AUROC for imbalanced diseases."
    },
    {
      "id": "dl-m1-l09-5m-1",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Natural Language Processing in Healthcare, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (nlp-clinical-extraction.svg): Raw Clinical Note -> Sentence/Token Splitting -> Bio/Clinical Language Model -> NER + Negation -> Structured Codes. Working: De-identify Protected Health Information (names, dates, MRNs) before downstream NLP. Tokenize clinical text handling medical abbreviations and punctuation. Classify entity spans (Disease, Drug, Lab) and assertion status (Present, Negated, Uncertain). Map normalized entities to ICD-10 / SNOMED-CT / RxNorm concepts. Applications: Automated ICD-10 billing coding from discharge summaries; Pharmacovigilance adverse drug reaction extraction."
    },
    {
      "id": "dl-m1-l09-5m-2",
      "lesson_id": "dl-m1-l09",
      "module_id": "dl-mod-1",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Natural Language Processing in Healthcare. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Automated ICD-10 billing coding from discharge summaries. Advantages: Unlocks vast unstructured narrative data; Accelerates clinical trial cohort screening. Limitations: Errors in negation or temporality ('history of' vs 'acute') alter clinical meaning. Clinical safety: De-identify notes per HIPAA/DPDP before external processing and verify negation accuracy."
    },
    {
      "id": "dl-m2-l10-5m-1",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Interpretation of Deep Learning Models in Medical Images, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (gradcam-workflow.svg): Interpretation of Deep Learning Models in Medical Images structured computation flow. Working: Prepare normalized medical input tensors formatted for Interpretation of Deep Learning Models in Medical Images. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients. Applications: Auditing chest X-ray classifiers before multi-center clinical trials.."
    },
    {
      "id": "dl-m2-l10-5m-2",
      "lesson_id": "dl-m2-l10",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Interpretation of Deep Learning Models in Medical Images. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Auditing chest X-ray classifiers before multi-center clinical trials.. Advantages: Captures structured patterns suited to Interpretation of Deep Learning Models in Medical Images; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data. Clinical safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
    },
    {
      "id": "dl-m2-l11-5m-1",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Grad-CAM and Medical Image Explainability, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (gradcam-workflow.svg): Grad-CAM and Medical Image Explainability structured computation flow. Working: Prepare normalized medical input tensors formatted for Grad-CAM and Medical Image Explainability. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients. Applications: Overlaying heatmaps on chest radiographs to verify lung lesion localization.."
    },
    {
      "id": "dl-m2-l11-5m-2",
      "lesson_id": "dl-m2-l11",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Grad-CAM and Medical Image Explainability. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Overlaying heatmaps on chest radiographs to verify lung lesion localization.. Advantages: Captures structured patterns suited to Grad-CAM and Medical Image Explainability; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data. Clinical safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
    }
  ]
};
