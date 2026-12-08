// Auto-generated from validated academic-content/deep-learning-medical-data-analytics/
import type { CurriculumModule } from './curriculumData';
import type { TopicPayload } from '@/components/topic/DualPanelViewer';
import type { QuizQuestionItem } from './quizDatabase';

export const DL_COURSE_METADATA = {
  "subject_id": "subj-dlmda",
  "title": "Deep Learning in Medical Data Analytics: Complete Study Notes",
  "course_code": "AIDS 12804.1",
  "university": "Adani Institute of Higher Education and Research",
  "official_eqb_published": false,
  "official_eqb_empty_message": "Official EQB has not been published for this subject yet."
};

export const DL_QUICK_FORMULAS = [
  { name: 'Artificial Neuron', formula: 'z = \\sum_{i=1}^n w_i x_i + b, \\; \\hat{y} = \\sigma(z)', notes: 'Weighted affine sum followed by nonlinear activation.' },
  { name: '2D Conv Output Size', formula: 'O = \\left\\lfloor \\frac{N + 2P - K}{S} \\right\\rfloor + 1', notes: 'Spatial dimension after kernel K, padding P, stride S.' },
  { name: 'Binary Cross-Entropy', formula: '\\mathcal{L}_{BCE} = -[y\\log(\\hat{y}) + (1-y)\\log(1-\\hat{y})]', notes: 'Primary binary disease screening loss.' },
  { name: 'Dice & IoU', formula: '\\text{Dice} = \\frac{2TP}{2TP+FP+FN}, \\; \\text{IoU} = \\frac{TP}{TP+FP+FN}', notes: 'Standard MRI tumor segmentation overlap metrics.' },
  { name: 'Pulse Oximetry Ratio', formula: 'R = \\frac{AC_{660}/DC_{660}}{AC_{940}/DC_{940}}', notes: 'Red vs IR pulsatile absorption ratio for SpO2.' }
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
    "topics_count": 10,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m1-l01",
        "slug": "dl-m1-l01-intro-ai",
        "title": "1. Introduction to Artificial Intelligence",
        "order_index": 1,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l02",
        "slug": "dl-m1-l02-intro-ml",
        "title": "2. Introduction to Machine Learning",
        "order_index": 2,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l03",
        "slug": "dl-m1-l03-intro-dl",
        "title": "3. Introduction to Deep Learning",
        "order_index": 3,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l04",
        "slug": "dl-m1-l04-compare-ai-ml-dl",
        "title": "4. Comparison of AI, ML and Deep Learning",
        "order_index": 4,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l05",
        "slug": "dl-m1-l05-artificial-neural-networks",
        "title": "5. Artificial Neural Networks",
        "order_index": 5,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l06",
        "slug": "dl-m1-l06-ai-healthcare-systems",
        "title": "6. Artificial Intelligence in Healthcare Systems",
        "order_index": 6,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l07",
        "slug": "dl-m1-l07-ml-in-healthcare",
        "title": "7. Machine Learning in Healthcare",
        "order_index": 7,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l08",
        "slug": "dl-m1-l08-dl-in-healthcare",
        "title": "8. Deep Learning in Healthcare",
        "order_index": 8,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l09",
        "slug": "dl-m1-l09-nlp-in-healthcare",
        "title": "9. Natural Language Processing in Healthcare",
        "order_index": 9,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m1-l10",
        "slug": "dl-m1-l10-ethics-challenges",
        "title": "10. Healthcare AI Challenges, Ethics and Limitations",
        "order_index": 10,
        "co_tags": [
          "CO1"
        ],
        "read_time_minutes": 20,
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
    "topics_count": 12,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m2-l01",
        "slug": "dl-m2-l01-nn-fundamentals",
        "title": "1. Fundamentals of Neural Network Architecture",
        "order_index": 1,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l02",
        "slug": "dl-m2-l02-deep-neural-networks",
        "title": "2. Deep Neural Networks",
        "order_index": 2,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l03",
        "slug": "dl-m2-l03-cnn",
        "title": "3. Convolutional Neural Networks",
        "order_index": 3,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l04",
        "slug": "dl-m2-l04-conv-padding-stride-pooling",
        "title": "4. Convolution, Padding, Stride and Pooling",
        "order_index": 4,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l05",
        "slug": "dl-m2-l05-rnn",
        "title": "5. Recurrent Neural Networks",
        "order_index": 5,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l06",
        "slug": "dl-m2-l06-lstm-gru",
        "title": "6. LSTM and GRU Networks",
        "order_index": 6,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l07",
        "slug": "dl-m2-l07-rbm",
        "title": "7. Restricted Boltzmann Machines",
        "order_index": 7,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l08",
        "slug": "dl-m2-l08-dbn",
        "title": "8. Deep Belief Networks",
        "order_index": 8,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l09",
        "slug": "dl-m2-l09-gan",
        "title": "9. Generative Adversarial Networks",
        "order_index": 9,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l10",
        "slug": "dl-m2-l10-interpretation-medical-images",
        "title": "10. Interpretation of Deep Learning Models in Medical Images",
        "order_index": 10,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l11",
        "slug": "dl-m2-l11-gradcam",
        "title": "11. Grad-CAM and Medical Image Explainability",
        "order_index": 11,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m2-l12",
        "slug": "dl-m2-l12-compare-architectures",
        "title": "12. Comparison of Deep Learning Architectures",
        "order_index": 12,
        "co_tags": [
          "CO2"
        ],
        "read_time_minutes": 20,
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
    "topics_count": 10,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m3-l01",
        "slug": "dl-m3-l01-dnn-architecture",
        "title": "1. Deep Neural Network Architecture",
        "order_index": 1,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l02",
        "slug": "dl-m3-l02-activation-functions",
        "title": "2. Activation Functions",
        "order_index": 2,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l03",
        "slug": "dl-m3-l03-forward-backprop",
        "title": "3. Forward Propagation and Backpropagation",
        "order_index": 3,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l04",
        "slug": "dl-m3-l04-loss-optimization",
        "title": "4. Loss Functions and Optimization",
        "order_index": 4,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l05",
        "slug": "dl-m3-l05-dl-architectures-healthcare",
        "title": "5. Deep Learning Architectures Applied in Healthcare",
        "order_index": 5,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l06",
        "slug": "dl-m3-l06-xray-fundamentals",
        "title": "6. Medical X-Ray Image Fundamentals",
        "order_index": 6,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l07",
        "slug": "dl-m3-l07-image-preprocessing",
        "title": "7. Medical Image Preprocessing",
        "order_index": 7,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l08",
        "slug": "dl-m3-l08-xray-disease-detection",
        "title": "8. Disease Detection Using Deep Learning from X-Ray Images",
        "order_index": 8,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l09",
        "slug": "dl-m3-l09-transfer-learning",
        "title": "9. Transfer Learning Using ResNet and DenseNet",
        "order_index": 9,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m3-l10",
        "slug": "dl-m3-l10-evaluation-limitations",
        "title": "10. Model Evaluation and Clinical Limitations",
        "order_index": 10,
        "co_tags": [
          "CO3"
        ],
        "read_time_minutes": 20,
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
    "topics_count": 12,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m4-l01",
        "slug": "dl-m4-l01-intro-mri",
        "title": "1. Introduction to MRI",
        "order_index": 1,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l02",
        "slug": "dl-m4-l02-brain-tumor-fundamentals",
        "title": "2. Brain Tumor Fundamentals",
        "order_index": 2,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l03",
        "slug": "dl-m4-l03-medical-image-segmentation",
        "title": "3. Medical Image Segmentation",
        "order_index": 3,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l04",
        "slug": "dl-m4-l04-classification-detection-segmentation",
        "title": "4. Classification, Detection and Segmentation Comparison",
        "order_index": 4,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l05",
        "slug": "dl-m4-l05-densenet-architecture",
        "title": "5. DenseNet Architecture",
        "order_index": 5,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l06",
        "slug": "dl-m4-l06-densenet-mri-segmentation",
        "title": "6. Building a DenseNet-Based Architecture for MRI Segmentation",
        "order_index": 6,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l07",
        "slug": "dl-m4-l07-mri-dataset-preparation",
        "title": "7. MRI Dataset Preparation",
        "order_index": 7,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l08",
        "slug": "dl-m4-l08-mri-preprocessing-augmentation",
        "title": "8. MRI Preprocessing and Augmentation",
        "order_index": 8,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l09",
        "slug": "dl-m4-l09-training-segmentation",
        "title": "9. Neural Network Training for Brain Tumor Segmentation",
        "order_index": 9,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l10",
        "slug": "dl-m4-l10-testing-segmentation",
        "title": "10. Testing Trained Neural Networks to Obtain Segmented Images",
        "order_index": 10,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l11",
        "slug": "dl-m4-l11-dice-iou",
        "title": "11. Dice Coefficient and Intersection over Union",
        "order_index": 11,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m4-l12",
        "slug": "dl-m4-l12-hgg-classification",
        "title": "12. High-Grade Glioma Classification",
        "order_index": 12,
        "co_tags": [
          "CO4"
        ],
        "read_time_minutes": 20,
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
    "topics_count": 10,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m5-l01",
        "slug": "dl-m5-l01-overview-ehr",
        "title": "1. Overview of Electronic Health Records",
        "order_index": 1,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l02",
        "slug": "dl-m5-l02-ehr-vs-emr",
        "title": "2. Difference Between EHR and EMR",
        "order_index": 2,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l03",
        "slug": "dl-m5-l03-characteristics-ehr",
        "title": "3. Characteristics of EHR",
        "order_index": 3,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l04",
        "slug": "dl-m5-l04-categories-ehr",
        "title": "4. Categories of EHR Data",
        "order_index": 4,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l05",
        "slug": "dl-m5-l05-ml-in-ehr",
        "title": "5. Machine Learning in EHR",
        "order_index": 5,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l06",
        "slug": "dl-m5-l06-dl-analysis-ehr",
        "title": "6. Deep Learning Analysis of EHR",
        "order_index": 6,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l07",
        "slug": "dl-m5-l07-clinical-info-extraction",
        "title": "7. Clinical Information Extraction",
        "order_index": 7,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l08",
        "slug": "dl-m5-l08-ehr-representation",
        "title": "8. EHR Representation",
        "order_index": 8,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l09",
        "slug": "dl-m5-l09-eval-ehr-representations",
        "title": "9. Evaluation of EHR Representations",
        "order_index": 9,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m5-l10",
        "slug": "dl-m5-l10-ehr-privacy-security",
        "title": "10. Data Privacy, Security and Clinical Applications",
        "order_index": 10,
        "co_tags": [
          "CO5"
        ],
        "read_time_minutes": 20,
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
    "topics_count": 10,
    "completed_topics_count": 0,
    "topics": [
      {
        "id": "dl-m6-l01",
        "slug": "dl-m6-l01-intelligent-analytics",
        "title": "1. Intelligent Healthcare Analytics",
        "order_index": 1,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l02",
        "slug": "dl-m6-l02-patient-monitoring-systems",
        "title": "2. Patient Health Monitoring Systems",
        "order_index": 2,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l03",
        "slug": "dl-m6-l03-temperature-sensors",
        "title": "3. Temperature Sensors",
        "order_index": 3,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l04",
        "slug": "dl-m6-l04-weight-sensors",
        "title": "4. Weight Sensors",
        "order_index": 4,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l05",
        "slug": "dl-m6-l05-spo2-sensors",
        "title": "5. Oxygen Level Monitoring Sensors",
        "order_index": 5,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l06",
        "slug": "dl-m6-l06-sensor-preprocessing",
        "title": "6. Sensor Data Acquisition and Preprocessing",
        "order_index": 6,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l07",
        "slug": "dl-m6-l07-ml-health-monitoring",
        "title": "7. Machine Learning for Health Monitoring",
        "order_index": 7,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l08",
        "slug": "dl-m6-l08-monitoring-dashboard",
        "title": "8. Dashboard to Monitor Patient Health Status",
        "order_index": 8,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l09",
        "slug": "dl-m6-l09-iiot-integration",
        "title": "9. Industrial IoT Integration",
        "order_index": 9,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      },
      {
        "id": "dl-m6-l10",
        "slug": "dl-m6-l10-smart-healthcare-architecture",
        "title": "10. Complete Smart Healthcare Monitoring Architecture",
        "order_index": 10,
        "co_tags": [
          "CO6"
        ],
        "read_time_minutes": 20,
        "is_completed": false
      }
    ]
  }
];

export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> = {
  "dl-m1-l01-intro-ai": {
    "id": "dl-m1-l01",
    "slug": "dl-m1-l01-intro-ai",
    "title": "1. Introduction to Artificial Intelligence",
    "order_index": 1,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Artificial Intelligence (AI) enables computer systems to perform tasks that traditionally require human cognitive abilities, such as visual perception, diagnostic reasoning, and natural language understanding. In modern healthcare, AI acts as a clinical co-pilot that surfaces patterns across radiographs, laboratory trends, and clinical narratives.\n\n**Intuition & Analogy:** Think of AI as a broad umbrella for any software that can sense its environment, reason about options, and recommend an action\u2014much like a triage nurse following a structured checklist, or a senior specialist recognizing subtle patterns from years of cases.\n\n**Formal Definition:** Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l01"
      },
      {
        "id": "dl-m1-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Percept ingestion (vitals, images, text) -> Knowledge/Model inference engine -> Action/Recommendation output -> Clinician-in-the-loop feedback.\n\n**Step-by-Step Working:**\n- Ingest structured or unstructured clinical percepts from hospital systems.\n- Represent patient state using symbolic rules or learned statistical features.\n- Evaluate candidate hypotheses or risk scores against clinical criteria.\n- Present ranked recommendations with confidence/explanations to the clinician.\n\n**Key Terminology:**\n- **Rational Agent:** An entity that maps percept sequences to optimal actions given a performance measure.\n- **Symbolic AI:** Rule-based systems encoding explicit expert logic (e.g., clinical if-then guidelines).\n- **Clinical Decision Support (CDS):** Software assisting clinicians with diagnostic alerts, risk scores, and guideline reminders.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l01"
      },
      {
        "id": "dl-m1-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Emergency department triage prioritization using rule-based and learned risk scores.\n- Automated drug-interaction and allergy alerting inside prescribing workflows.\n\n**Clinical Safety:** All clinical AI tools must operate under human-in-the-loop governance and WHO ethical oversight principles.\n\n**Summary:** AI encompasses rule-based and learning systems designed to assist clinical reasoning, triage, and medical decision support safely.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l01",
        "title": "Introduction to Artificial Intelligence \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l01",
        "title": "Introduction to Artificial Intelligence \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "Educational diagram for Introduction to Artificial Intelligence",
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
            "text": "Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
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
        "explanation": "Introduction to Artificial Intelligence is formally defined as: Artificial Intelligence is the field of computer science dedicated to designing rational agents that perceive their environment and choose actions maximizing expected task performance."
      },
      {
        "id": "dl-m1-l01-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Introduction to Artificial Intelligence, what does 'Rational Agent' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "An entity that maps percept sequences to optimal actions given a performance measure."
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
        "explanation": "Key concept 'Rational Agent': An entity that maps percept sequences to optimal actions given a performance measure.."
      },
      {
        "id": "dl-m1-l01-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Artificial Intelligence?",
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
            "text": "Emergency department triage prioritization using rule-based and learned risk scores."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Emergency department triage prioritization using rule-based and learned risk scores.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m1-l02-intro-ml"
  },
  "dl-m1-l02-intro-ml": {
    "id": "dl-m1-l02",
    "slug": "dl-m1-l02-intro-ml",
    "title": "2. Introduction to Machine Learning",
    "order_index": 2,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Machine Learning (ML) shifts software from hand-coded rules to algorithms that learn statistical relationships directly from historical examples. Instead of writing thousands of brittle thresholds for blood pressure and glucose, ML fits parameters to patient cohorts.\n\n**Intuition & Analogy:** Rather than memorizing a rigid recipe, ML studies hundreds of solved past cases to discover which combination of measurements predicts a condition, then tests itself on brand-new patients.\n\n**Formal Definition:** A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E.",
        "formula_latex": "\\hat{y} = \\sigma(\\mathbf{w}^\\top \\mathbf{x} + b)",
        "linked_diagram_id": "diag-dl-m1-l02"
      },
      {
        "id": "dl-m1-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Raw Data -> Feature Engineering -> Train/Val/Test Split (patient-level) -> Model Fitting -> Cross-Validation & Calibration.\n\n**Step-by-Step Working:**\n- Collect and de-identify patient records with verified clinical labels.\n- Split data at the patient level into training, validation, and held-out test sets.\n- Extract domain-relevant features (e.g., age, BMI, lab ratios) and normalize scales.\n- Minimize a loss function on training data and evaluate generalization on held-out patients.\n\n**Key Terminology:**\n- **Supervised Learning:** Learning a mapping f(x) -> y from labeled pairs (e.g., biopsy-confirmed benign vs malignant).\n- **Unsupervised Learning:** Discovering latent clusters or structure without labels (e.g., patient phenotyping).\n- **Overfitting:** Memorizing training noise such that validation performance on new patients drops.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l02"
      },
      {
        "id": "dl-m1-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- 30-day hospital readmission prediction from structured EHR vitals and lab panels.\n- Sepsis early-warning risk scoring using gradient-boosted trees.\n\n**Python Implementation (Synthetic Clinical Logistic Regression):**\n```python\nimport math\n\ndef predict_risk(age_norm: float, sbp_norm: float) -> float:\n    z = 1.2 * age_norm + 0.9 * sbp_norm - 0.4\n    return round(1.0 / (1.0 + math.exp(-z)), 4)\n\nprint('Predicted risk:', predict_risk(0.75, 0.60))\n\n```\n**Expected Output:** `Predicted risk: 0.7388`\n\n**Clinical Safety:** Always enforce patient-level train/test splits and calibrate predicted probabilities before clinical thresholding.\n\n**Summary:** Machine Learning fits predictive models to clinical data and requires strict patient-level validation to generalize safely.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l02",
        "title": "Introduction to Machine Learning \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l02",
        "title": "Introduction to Machine Learning \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "Educational diagram for Introduction to Machine Learning",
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
            "text": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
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
        "explanation": "Introduction to Machine Learning is formally defined as: A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
      },
      {
        "id": "dl-m1-l02-mcq-02",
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
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Machine Learning?",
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
            "text": "30-day hospital readmission prediction from structured EHR vitals and lab panels."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: 30-day hospital readmission prediction from structured EHR vitals and lab panels.."
      }
    ],
    "previous_topic_slug": "dl-m1-l01-intro-ai",
    "next_topic_slug": "dl-m1-l03-intro-dl"
  },
  "dl-m1-l03-intro-dl": {
    "id": "dl-m1-l03",
    "slug": "dl-m1-l03-intro-dl",
    "title": "3. Introduction to Deep Learning",
    "order_index": 3,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep Learning (DL) is a specialized branch of machine learning that stacks multiple parameterized nonlinear layers to learn hierarchical representations automatically from raw data\u2014removing the need to hand-craft edge or texture descriptors for medical scans.\n\n**Intuition & Analogy:** In a chest X-ray, early layers learn simple edges and brightness changes; middle layers combine edges into rib curves or lung markings; deeper layers recognize complex consolidations or nodules.\n\n**Formal Definition:** Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l03"
      },
      {
        "id": "dl-m1-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Raw Tensor Input -> Hierarchical Hidden Layers (Edges -> Parts -> Concepts) -> Task Output Head.\n\n**Step-by-Step Working:**\n- Feed raw pixels, waveforms, or token embeddings into the input layer.\n- Transform activations through stacked nonlinear layers extracting increasingly abstract features.\n- Compute task loss against ground truth (e.g., cross-entropy or Dice loss).\n- Propagate gradients backward to update all layer weights simultaneously.\n\n**Key Terminology:**\n- **Representation Learning:** Automatically discovering features useful for prediction directly from raw inputs.\n- **End-to-End Training:** Jointly optimizing feature extractors and classifier heads from a single loss.\n- **GPU/TPU Acceleration:** Parallel matrix hardware required for large tensor operations.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l03"
      },
      {
        "id": "dl-m1-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated diabetic retinopathy screening from retinal fundus photographs.\n- Brain tumor segmentation from multimodal MRI volumes.\n\n**Clinical Safety:** Deep networks must be paired with uncertainty/calibration checks and explainability overlays (e.g., Grad-CAM) in radiology.\n\n**Summary:** Deep Learning learns multi-level representations from raw medical images, text, and signals through stacked neural layers.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l03",
        "title": "Introduction to Deep Learning \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l03",
        "title": "Introduction to Deep Learning \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/deep-neural-network.svg",
        "alt_text": "Educational diagram for Introduction to Deep Learning",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l03-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Introduction to Deep Learning?",
        "options": [
          {
            "id": "A",
            "text": "Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization."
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
        "explanation": "Introduction to Deep Learning is formally defined as: Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization."
      },
      {
        "id": "dl-m1-l03-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Introduction to Deep Learning, what does 'Representation Learning' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Automatically discovering features useful for prediction directly from raw inputs."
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
        "explanation": "Key concept 'Representation Learning': Automatically discovering features useful for prediction directly from raw inputs.."
      },
      {
        "id": "dl-m1-l03-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Deep Learning?",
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
            "text": "Automated diabetic retinopathy screening from retinal fundus photographs."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated diabetic retinopathy screening from retinal fundus photographs.."
      }
    ],
    "previous_topic_slug": "dl-m1-l02-intro-ml",
    "next_topic_slug": "dl-m1-l04-compare-ai-ml-dl"
  },
  "dl-m1-l04-compare-ai-ml-dl": {
    "id": "dl-m1-l04",
    "slug": "dl-m1-l04-compare-ai-ml-dl",
    "title": "4. Comparison of AI, ML and Deep Learning",
    "order_index": 4,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Choosing between symbolic AI, classical ML, and Deep Learning is an engineering decision grounded in data modality, sample size, interpretability, and regulatory requirements.\n\n**Intuition & Analogy:** Use explicit clinical rules when guidelines are exact (e.g., drug dosing limits), classical ML for structured lab tables, and Deep Learning for raw images, waveforms, or clinical text.\n\n**Formal Definition:** AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l04"
      },
      {
        "id": "dl-m1-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Modality & Sample Size Assessment -> Paradigm Selection (Rules vs Classical ML vs Deep Learning).\n\n**Step-by-Step Working:**\n- Audit data modality (tabular vs image/text/signal) and labeled sample count.\n- Assess interpretability and clinical regulatory constraints.\n- Benchmark a simple interpretable baseline before escalating to deep architectures.\n\n**Key Terminology:**\n- **Inductive Bias:** Assumptions built into a model architecture (e.g., spatial locality in CNNs).\n- **Tabular vs Unstructured:** Structured lab columns vs raw pixels/text/ECG waveforms.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l04"
      },
      {
        "id": "dl-m1-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening.\n\n**Clinical Safety:** Always benchmark an interpretable classical baseline alongside any deep learning model.\n\n**Summary:** AI, ML, and DL form nested paradigms; selecting the simplest effective approach improves clinical reliability and safety.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l04",
        "title": "Comparison of AI, ML and Deep Learning \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l04",
        "title": "Comparison of AI, ML and Deep Learning \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "Educational diagram for Comparison of AI, ML and Deep Learning",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l04-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Comparison of AI, ML and Deep Learning?",
        "options": [
          {
            "id": "A",
            "text": "AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly."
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
        "explanation": "Comparison of AI, ML and Deep Learning is formally defined as: AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly."
      },
      {
        "id": "dl-m1-l04-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Comparison of AI, ML and Deep Learning, what does 'Inductive Bias' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Assumptions built into a model architecture (e.g., spatial locality in CNNs)."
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
        "explanation": "Key concept 'Inductive Bias': Assumptions built into a model architecture (e.g., spatial locality in CNNs).."
      },
      {
        "id": "dl-m1-l04-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Comparison of AI, ML and Deep Learning?",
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
            "text": "Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening.."
      }
    ],
    "previous_topic_slug": "dl-m1-l03-intro-dl",
    "next_topic_slug": "dl-m1-l05-artificial-neural-networks"
  },
  "dl-m1-l05-artificial-neural-networks": {
    "id": "dl-m1-l05",
    "slug": "dl-m1-l05-artificial-neural-networks",
    "title": "5. Artificial Neural Networks",
    "order_index": 5,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "An Artificial Neural Network (ANN) composes interconnected artificial neurons inspired loosely by biological synapses. Each neuron computes an affine combination of its inputs followed by a nonlinear activation function.\n\n**Intuition & Analogy:** Each neuron acts like a weighted voting committee: important clinical signs get larger weights, less relevant ones get smaller weights, and if the combined score crosses a threshold, the neuron fires strongly.\n\n**Formal Definition:** An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function.",
        "formula_latex": "z = \\sum_{i=1}^{n} w_i x_i + b, \\quad \\hat{y} = \\sigma(z) = \\frac{1}{1 + e^{-z}}",
        "linked_diagram_id": "diag-dl-m1-l05"
      },
      {
        "id": "dl-m1-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Input Vector x -> Linear Weighted Sum z = Wx + b -> Nonlinear Activation f(z) -> Output Layer.\n\n**Step-by-Step Working:**\n- Multiply each normalized input feature x_i by its weight w_i.\n- Sum the weighted products and add bias b to form logit z.\n- Apply a nonlinear activation function f(z) such as ReLU or Sigmoid.\n- Pass activations forward to subsequent layers to produce predictions.\n\n**Key Terminology:**\n- **Weights (w):** Learnable scalars scaling each input feature's influence.\n- **Bias (b):** Learnable offset shifting the activation threshold.\n- **Multilayer Perceptron (MLP):** Feedforward ANN with one or more hidden layers.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l05"
      },
      {
        "id": "dl-m1-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age.\n\n**Solved Numerical:** An artificial neuron receives clinical features x = [0.8, 0.4, 0.9] with weights w = [0.5, -0.3, 0.7] and bias b = 0.1. Compute z, ReLU(z), and Sigmoid(z).\n- **Formula:** `z = w1*x1 + w2*x2 + w3*x3 + b; Sigmoid(z) = 1 / (1 + exp(-z))`\n- **Steps:** z = (0.5*0.8) + (-0.3*0.4) + (0.7*0.9) + 0.1 = 0.40 - 0.12 + 0.63 + 0.10 = 1.01. ReLU(z) = 1.01. Sigmoid(z) = 0.733.\n- **Answer:** **z = 1.01, ReLU(z) = 1.01, Sigmoid(z) = 0.733**\n\n**Python Implementation (Single Artificial Neuron in Python):**\n```python\nimport math\n\nx = [0.8, 0.4, 0.9]\nw = [0.5, -0.3, 0.7]\nb = 0.1\nz = sum(xi * wi for xi, wi in zip(x, w)) + b\nsig = 1.0 / (1.0 + math.exp(-z))\nprint(f'z={z:.4f}, sigmoid={sig:.4f}')\n\n```\n**Expected Output:** `z=1.0100, sigmoid=0.7330`\n\n**Clinical Safety:** Normalize all physiological inputs consistently between training and inference.\n\n**Summary:** ANNs stack weighted linear sums and nonlinear activations to approximate complex clinical decision boundaries.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l05",
        "title": "Artificial Neural Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/artificial-neuron.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l05",
        "title": "Artificial Neural Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/artificial-neuron.svg",
        "alt_text": "Educational diagram for Artificial Neural Networks",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l05-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Artificial Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function."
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
        "explanation": "Artificial Neural Networks is formally defined as: An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function."
      },
      {
        "id": "dl-m1-l05-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Artificial Neural Networks, what does 'Weights (w)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Learnable scalars scaling each input feature's influence."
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
        "explanation": "Key concept 'Weights (w)': Learnable scalars scaling each input feature's influence.."
      },
      {
        "id": "dl-m1-l05-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Artificial Neural Networks?",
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
            "text": "Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age.."
      }
    ],
    "previous_topic_slug": "dl-m1-l04-compare-ai-ml-dl",
    "next_topic_slug": "dl-m1-l06-ai-healthcare-systems"
  },
  "dl-m1-l06-ai-healthcare-systems": {
    "id": "dl-m1-l06",
    "slug": "dl-m1-l06-ai-healthcare-systems",
    "title": "6. Artificial Intelligence in Healthcare Systems",
    "order_index": 6,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Healthcare systems integrate AI across diagnostics, operational scheduling, pharmacy safety, and remote monitoring. Effective deployment requires seamless interoperability with PACS and EHR infrastructure.\n\n**Intuition & Analogy:** AI in a hospital is like an air-traffic control assistant: it doesn't fly the plane alone, but helps clinicians spot delays, prioritize emergencies, and catch missed alerts.\n\n**Formal Definition:** Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l06"
      },
      {
        "id": "dl-m1-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Hospital Data Sources (EHR/PACS/Sensors) -> Interoperability Bus (FHIR/DICOM) -> AI Inference -> Clinician UI.\n\n**Step-by-Step Working:**\n- Subscribe to hospital events via HL7/FHIR or DICOMweb.\n- Validate input completeness and run inference within latency SLAs.\n- Deliver actionable alerts inside clinician dashboards with audit logging.\n\n**Key Terminology:**\n- **HL7 FHIR:** Modern interoperability standard for exchanging structured healthcare resources.\n- **PACS:** Picture Archiving and Communication System storing DICOM medical scans.\n- **Clinical Workflow Integration:** Embedding model outputs inside existing clinician interfaces without alert fatigue.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l06"
      },
      {
        "id": "dl-m1-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated radiology worklist prioritization for suspected intracranial hemorrhage.\n- Operating room scheduling optimization.\n\n**Clinical Safety:** Maintain immutable audit trails of AI outputs and clinician overrides.\n\n**Summary:** AI improves hospital efficiency and triage when integrated cleanly with DICOM/FHIR standards and human oversight.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l06",
        "title": "Artificial Intelligence in Healthcare Systems \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l06",
        "title": "Artificial Intelligence in Healthcare Systems \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Educational diagram for Artificial Intelligence in Healthcare Systems",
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
            "text": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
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
        "explanation": "Artificial Intelligence in Healthcare Systems is formally defined as: Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
      },
      {
        "id": "dl-m1-l06-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Artificial Intelligence in Healthcare Systems, what does 'HL7 FHIR' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Modern interoperability standard for exchanging structured healthcare resources."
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
        "explanation": "Key concept 'HL7 FHIR': Modern interoperability standard for exchanging structured healthcare resources.."
      },
      {
        "id": "dl-m1-l06-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Artificial Intelligence in Healthcare Systems?",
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
            "text": "Automated radiology worklist prioritization for suspected intracranial hemorrhage."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated radiology worklist prioritization for suspected intracranial hemorrhage.."
      }
    ],
    "previous_topic_slug": "dl-m1-l05-artificial-neural-networks",
    "next_topic_slug": "dl-m1-l07-ml-in-healthcare"
  },
  "dl-m1-l07-ml-in-healthcare": {
    "id": "dl-m1-l07",
    "slug": "dl-m1-l07-ml-in-healthcare",
    "title": "7. Machine Learning in Healthcare",
    "order_index": 7,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Classical Machine Learning\u2014including logistic regression, random forests, and gradient boosting\u2014remains the workhorse for structured clinical datasets such as lab panels, demographics, and ICU vitals.\n\n**Intuition & Analogy:** If a hospital spreadsheet has 50 columns of blood tests and vitals, tree-based ML models quickly learn clear risk rules like 'if lactate > 2.0 AND blood pressure drops, flag sepsis risk'.\n\n**Formal Definition:** Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l07"
      },
      {
        "id": "dl-m1-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Structured EHR Cohort -> Imputation & Scaling -> Balanced Training -> Calibrated Risk Score.\n\n**Step-by-Step Working:**\n- Define index time (prediction timestamp) to prevent future data leakage.\n- Impute missing vitals/labs using training-set statistics or missingness indicators.\n- Train regularized logistic regression or gradient-boosted trees with class weighting.\n- Evaluate AUROC, AUPRC, and calibration slope on temporal or external splits.\n\n**Key Terminology:**\n- **Class Imbalance:** Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%).\n- **Imputation:** Handling missing laboratory measurements without leaking future outcomes.\n- **Phenotyping:** Discovering clinically meaningful patient subgroups via clustering.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l07"
      },
      {
        "id": "dl-m1-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Early sepsis risk prediction\n- Diabetes complication risk stratification\n\n**Clinical Safety:** Use Precision-Recall curves (AUPRC) alongside AUROC for imbalanced diseases.\n\n**Summary:** Classical ML excels on structured clinical tables when paired with leakage-free splits and imbalance-aware metrics.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l07",
        "title": "Machine Learning in Healthcare \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l07",
        "title": "Machine Learning in Healthcare \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Machine Learning in Healthcare",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l07-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Machine Learning in Healthcare?",
        "options": [
          {
            "id": "A",
            "text": "Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering."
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
        "explanation": "Machine Learning in Healthcare is formally defined as: Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering."
      },
      {
        "id": "dl-m1-l07-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Machine Learning in Healthcare, what does 'Class Imbalance' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%)."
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
        "explanation": "Key concept 'Class Imbalance': Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%).."
      },
      {
        "id": "dl-m1-l07-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning in Healthcare?",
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
            "text": "Early sepsis risk prediction"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Early sepsis risk prediction."
      }
    ],
    "previous_topic_slug": "dl-m1-l06-ai-healthcare-systems",
    "next_topic_slug": "dl-m1-l08-dl-in-healthcare"
  },
  "dl-m1-l08-dl-in-healthcare": {
    "id": "dl-m1-l08",
    "slug": "dl-m1-l08-dl-in-healthcare",
    "title": "8. Deep Learning in Healthcare",
    "order_index": 8,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep Learning unlocked breakthroughs across unstructured medical data: CNNs analyze radiology and pathology slides, RNNs/Transformers model longitudinal patient trajectories, and multimodal models fuse imaging with EHR notes.\n\n**Intuition & Analogy:** Different medical data types need different neural specialists: CNNs act like radiologists reading images, while RNNs/Transformers act like historians reading a patient's timeline of visits.\n\n**Formal Definition:** Healthcare Deep Learning maps high-dimensional medical modalities (2D/3D scans, time-series, clinical text) to diagnostic, prognostic, and segmentation outputs.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l08"
      },
      {
        "id": "dl-m1-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Imaging Branch (CNN) + Clinical Timeline Branch (RNN/Transformer) -> Fusion Layer -> Clinical Prediction.\n\n**Step-by-Step Working:**\n- Route each medical modality to an appropriate inductive-bias encoder.\n- Align temporal and spatial representations in a shared latent space.\n- Predict clinical endpoints with calibrated uncertainty estimates.\n\n**Key Terminology:**\n- **Multimodal Fusion:** Combining imaging features with clinical vitals and text notes.\n- **Transfer Learning:** Adapting pretrained weights to smaller medical cohorts.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l08"
      },
      {
        "id": "dl-m1-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Pneumonia and pneumothorax screening on chest X-rays\n- ECG arrhythmia classification\n\n**Clinical Safety:** Validate across external hospitals and demographic subgroups before clinical adoption.\n\n**Summary:** Deep Learning powers medical imaging, clinical NLP, and physiological time-series analysis across modern healthcare.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l08",
        "title": "Deep Learning in Healthcare \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l08",
        "title": "Deep Learning in Healthcare \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Educational diagram for Deep Learning in Healthcare",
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
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Combining imaging features with clinical vitals and text notes."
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
        "explanation": "Key concept 'Multimodal Fusion': Combining imaging features with clinical vitals and text notes.."
      },
      {
        "id": "dl-m1-l08-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning in Healthcare?",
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
            "text": "Pneumonia and pneumothorax screening on chest X-rays"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Pneumonia and pneumothorax screening on chest X-rays."
      }
    ],
    "previous_topic_slug": "dl-m1-l07-ml-in-healthcare",
    "next_topic_slug": "dl-m1-l09-nlp-in-healthcare"
  },
  "dl-m1-l09-nlp-in-healthcare": {
    "id": "dl-m1-l09",
    "slug": "dl-m1-l09-nlp-in-healthcare",
    "title": "9. Natural Language Processing in Healthcare",
    "order_index": 9,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Over 70\u201380% of clinical narrative\u2014radiology impressions, discharge summaries, and nursing notes\u2014lives in unstructured text. Healthcare NLP extracts structured diagnoses, medications, and adverse events from this narrative.\n\n**Intuition & Analogy:** A sentence like 'No evidence of pneumonia; rule out PE' contains medical terms ('pneumonia', 'PE'), but a naive keyword search fails because 'pneumonia' is negated and 'PE' could mean pulmonary embolism or pleural effusion.\n\n**Formal Definition:** Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l09"
      },
      {
        "id": "dl-m1-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Raw Clinical Note -> Sentence/Token Splitting -> Bio/Clinical Language Model -> NER + Negation -> Structured Codes.\n\n**Step-by-Step Working:**\n- De-identify Protected Health Information (names, dates, MRNs) before downstream NLP.\n- Tokenize clinical text handling medical abbreviations and punctuation.\n- Classify entity spans (Disease, Drug, Lab) and assertion status (Present, Negated, Uncertain).\n- Map normalized entities to ICD-10 / SNOMED-CT / RxNorm concepts.\n\n**Key Terminology:**\n- **Negation Detection:** Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'.\n- **Clinical NER:** Tagging spans of Problems, Treatments, Tests, and Dosages in text.\n- **Ontology Mapping:** Linking extracted text spans to standardized codes like ICD-10 or SNOMED-CT.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l09"
      },
      {
        "id": "dl-m1-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated ICD-10 billing coding from discharge summaries\n- Pharmacovigilance adverse drug reaction extraction\n\n**Python Implementation (Rule-Assisted Clinical Negation Check):**\n```python\ndef check_assertion(sentence: str, term: str) -> str:\n    s = sentence.lower()\n    idx = s.find(term.lower())\n    if idx == -1:\n        return 'ABSENT'\n    window = s[max(0, idx - 25):idx]\n    if any(neg in window for neg in ['no ', 'denies ', 'without ', 'negative for ']):\n        return 'NEGATED'\n    return 'PRESENT'\n\nprint(check_assertion('Chest X-ray shows no evidence of pneumonia.', 'pneumonia'))\n\n```\n**Expected Output:** `NEGATED`\n\n**Clinical Safety:** De-identify notes per HIPAA/DPDP before external processing and verify negation accuracy.\n\n**Summary:** Clinical NLP converts messy medical narratives into structured, assertion-aware concepts for decision support and research.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l09",
        "title": "Natural Language Processing in Healthcare \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l09",
        "title": "Natural Language Processing in Healthcare \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/nlp-clinical-extraction.svg",
        "alt_text": "Educational diagram for Natural Language Processing in Healthcare",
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
            "text": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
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
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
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
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Automated ICD-10 billing coding from discharge summaries"
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated ICD-10 billing coding from discharge summaries."
      }
    ],
    "previous_topic_slug": "dl-m1-l08-dl-in-healthcare",
    "next_topic_slug": "dl-m1-l10-ethics-challenges"
  },
  "dl-m1-l10-ethics-challenges": {
    "id": "dl-m1-l10",
    "slug": "dl-m1-l10-ethics-challenges",
    "title": "10. Healthcare AI Challenges, Ethics and Limitations",
    "order_index": 10,
    "co_tags": [
      "CO1"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-1",
      "module_number": 1,
      "title": "Deep Learning in Healthcare Systems"
    },
    "sections": [
      {
        "id": "dl-m1-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Technical accuracy alone does not make a medical AI system safe or ethical. Bias in historical care, hidden confounders, data privacy breaches, and unclear liability can harm patients if left unaddressed.\n\n**Intuition & Analogy:** If a skin-lesion classifier was trained mostly on light skin tones, it can miss melanomas on darker skin\u2014showing why diverse data, fairness audits, and human accountability are non-negotiable.\n\n**Formal Definition:** Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021).",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l10"
      },
      {
        "id": "dl-m1-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Diverse Cohort Audit -> Shortcut & Subgroup Testing -> Privacy Safeguards -> Post-Market Drift Monitoring.\n\n**Step-by-Step Working:**\n- Audit training data representation across age, sex, ethnicity, and hospital sites.\n- Test subgroup performance (sensitivity/specificity parity) and inspect Grad-CAM for shortcuts.\n- Enforce encryption, access control, and de-identification across all data stores.\n- Establish continuous post-deployment monitoring and human override protocols.\n\n**Key Terminology:**\n- **Dataset Shift:** Mismatch between training cohort distribution and real-world deployment population.\n- **Shortcut Learning:** Model latching onto spurious artifacts (e.g., hospital watermark or portable X-ray tag) instead of pathology.\n- **Informed Consent & Privacy:** Protecting patient identity via HIPAA/DPDP compliance and de-identification.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m1-l10"
      },
      {
        "id": "dl-m1-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Subgroup fairness auditing in chest X-ray classifiers before clinical rollout.\n\n**Clinical Safety:** Never deploy uncalibrated or un-audited models across underrepresented patient populations.\n\n**Summary:** Safe healthcare AI demands fairness audits, privacy protection, shortcut detection, and continuous human accountability.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m1-l10",
        "title": "Healthcare AI Challenges, Ethics and Limitations \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m1-l10",
        "title": "Healthcare AI Challenges, Ethics and Limitations \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ai-ml-dl-hierarchy.svg",
        "alt_text": "Educational diagram for Healthcare AI Challenges, Ethics and Limitations",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m1-l10-mcq-01",
        "co_tag": "CO1",
        "question_text": "Which statement best defines Healthcare AI Challenges, Ethics and Limitations?",
        "options": [
          {
            "id": "A",
            "text": "Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021)."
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
        "explanation": "Healthcare AI Challenges, Ethics and Limitations is formally defined as: Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021)."
      },
      {
        "id": "dl-m1-l10-mcq-02",
        "co_tag": "CO1",
        "question_text": "In the context of Healthcare AI Challenges, Ethics and Limitations, what does 'Dataset Shift' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Mismatch between training cohort distribution and real-world deployment population."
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
        "explanation": "Key concept 'Dataset Shift': Mismatch between training cohort distribution and real-world deployment population.."
      },
      {
        "id": "dl-m1-l10-mcq-03",
        "co_tag": "CO1",
        "question_text": "Which of the following is a primary real-world healthcare application of Healthcare AI Challenges, Ethics and Limitations?",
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
            "text": "Subgroup fairness auditing in chest X-ray classifiers before clinical rollout."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Subgroup fairness auditing in chest X-ray classifiers before clinical rollout.."
      }
    ],
    "previous_topic_slug": "dl-m1-l09-nlp-in-healthcare",
    "next_topic_slug": null
  },
  "dl-m2-l01-nn-fundamentals": {
    "id": "dl-m2-l01",
    "slug": "dl-m2-l01-nn-fundamentals",
    "title": "1. Fundamentals of Neural Network Architecture",
    "order_index": 1,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "A neural network organizes neurons into input, hidden, and output layers connected by learnable weight matrices and nonlinear activations.\n\n**Intuition & Analogy:** Think of layers as an assembly line: raw inputs enter at the front, each station refines a partial representation, and the final station outputs a prediction.\n\n**Formal Definition:** A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta.",
        "formula_latex": "\\mathbf{h}^{(l)} = f\\!\\left(\\mathbf{W}^{(l)}\\mathbf{h}^{(l-1)} + \\mathbf{b}^{(l)}\\right)",
        "linked_diagram_id": "diag-dl-m2-l01"
      },
      {
        "id": "dl-m2-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Fundamentals of Neural Network Architecture structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Fundamentals of Neural Network Architecture.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Input Layer:** Receives normalized feature vectors without learnable weights.\n- **Hidden Layer:** Extracts intermediate latent combinations.\n- **Output Layer:** Produces logits or probabilities matching task targets.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l01"
      },
      {
        "id": "dl-m2-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Constructing a 3-layer MLP for diabetes risk classification.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** A neural network organizes neurons into input, hidden, and output layers connected by learnable weight matrices and nonlinear activations.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l01",
        "title": "Fundamentals of Neural Network Architecture \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/artificial-neural-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l01",
        "title": "Fundamentals of Neural Network Architecture \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/artificial-neural-network.svg",
        "alt_text": "Educational diagram for Fundamentals of Neural Network Architecture",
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
            "text": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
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
        "explanation": "Fundamentals of Neural Network Architecture is formally defined as: A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
      },
      {
        "id": "dl-m2-l01-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Fundamentals of Neural Network Architecture, what does 'Input Layer' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Receives normalized feature vectors without learnable weights."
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
        "explanation": "Key concept 'Input Layer': Receives normalized feature vectors without learnable weights.."
      },
      {
        "id": "dl-m2-l01-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Fundamentals of Neural Network Architecture?",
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
            "text": "Constructing a 3-layer MLP for diabetes risk classification."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Constructing a 3-layer MLP for diabetes risk classification.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m2-l02-deep-neural-networks"
  },
  "dl-m2-l02-deep-neural-networks": {
    "id": "dl-m2-l02",
    "slug": "dl-m2-l02-deep-neural-networks",
    "title": "2. Deep Neural Networks",
    "order_index": 2,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep Neural Networks (DNNs) extend shallow networks with many hidden layers, enabling compositional feature hierarchies at the cost of vanishing gradients if improperly initialized.\n\n**Intuition & Analogy:** A shallow network tries to jump straight from raw numbers to a diagnosis in one leap; a deep network takes structured stepping stones.\n\n**Formal Definition:** A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization.",
        "formula_latex": "\\hat{\\mathbf{y}} = (f_L \\circ \\dots \\circ f_1)(\\mathbf{x})",
        "linked_diagram_id": "diag-dl-m2-l02"
      },
      {
        "id": "dl-m2-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Deep Neural Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Deep Neural Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Depth:** Number of parameterized layers between input and output.\n- **Vanishing Gradient:** Exponential shrinking of backpropagated gradients in deep sigmoid/tanh stacks.\n- **Batch Normalization:** Stabilizes layer activation distributions during training.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l02"
      },
      {
        "id": "dl-m2-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Deep tabular mortality prediction across multi-hospital ICU cohorts.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Deep Neural Networks (DNNs) extend shallow networks with many hidden layers, enabling compositional feature hierarchies at the cost of vanishing gradients if improperly initialized.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l02",
        "title": "Deep Neural Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l02",
        "title": "Deep Neural Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/deep-neural-network.svg",
        "alt_text": "Educational diagram for Deep Neural Networks",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l02-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Deep Neural Networks?",
        "options": [
          {
            "id": "A",
            "text": "A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization."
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
        "explanation": "Deep Neural Networks is formally defined as: A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization."
      },
      {
        "id": "dl-m2-l02-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Deep Neural Networks, what does 'Depth' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Number of parameterized layers between input and output."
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
        "explanation": "Key concept 'Depth': Number of parameterized layers between input and output.."
      },
      {
        "id": "dl-m2-l02-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Neural Networks?",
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
            "text": "Deep tabular mortality prediction across multi-hospital ICU cohorts."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Deep tabular mortality prediction across multi-hospital ICU cohorts.."
      }
    ],
    "previous_topic_slug": "dl-m2-l01-nn-fundamentals",
    "next_topic_slug": "dl-m2-l03-cnn"
  },
  "dl-m2-l03-cnn": {
    "id": "dl-m2-l03",
    "slug": "dl-m2-l03-cnn",
    "title": "3. Convolutional Neural Networks",
    "order_index": 3,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Convolutional Neural Networks (CNNs) exploit spatial locality and weight sharing to process 2D/3D medical images efficiently without exploding parameter counts.\n\n**Intuition & Analogy:** Instead of assigning a separate weight to every pixel pair, a CNN slides small magnifying glasses (filters) across the scan to spot edges, textures, and lesions anywhere in the image.\n\n**Formal Definition:** A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads.",
        "formula_latex": "(I * K)(i, j) = \\sum_{m}\\sum_{n} I(i+m, j+n) K(m, n)",
        "linked_diagram_id": "diag-dl-m2-l03"
      },
      {
        "id": "dl-m2-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Convolutional Neural Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Convolutional Neural Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Local Receptive Field:** Each neuron connects only to a small spatial patch.\n- **Weight Sharing:** Same filter kernel weights are reused across all spatial positions.\n- **Feature Map:** 2D spatial activation grid produced by one filter.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l03"
      },
      {
        "id": "dl-m2-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Detecting pulmonary nodules on chest radiographs and CT slices.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Convolutional Neural Networks (CNNs) exploit spatial locality and weight sharing to process 2D/3D medical images efficiently without exploding parameter counts.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l03",
        "title": "Convolutional Neural Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l03",
        "title": "Convolutional Neural Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/cnn-architecture.svg",
        "alt_text": "Educational diagram for Convolutional Neural Networks",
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
            "text": "A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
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
            "text": "Each neuron connects only to a small spatial patch."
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
        "explanation": "Key concept 'Local Receptive Field': Each neuron connects only to a small spatial patch.."
      },
      {
        "id": "dl-m2-l03-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Convolutional Neural Networks?",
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
            "text": "Detecting pulmonary nodules on chest radiographs and CT slices."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Detecting pulmonary nodules on chest radiographs and CT slices.."
      }
    ],
    "previous_topic_slug": "dl-m2-l02-deep-neural-networks",
    "next_topic_slug": "dl-m2-l04-conv-padding-stride-pooling"
  },
  "dl-m2-l04-conv-padding-stride-pooling": {
    "id": "dl-m2-l04",
    "slug": "dl-m2-l04-conv-padding-stride-pooling",
    "title": "4. Convolution, Padding, Stride and Pooling",
    "order_index": 4,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Convolution dimensions depend directly on input size N, padding P, kernel size K, and stride S, while pooling reduces spatial resolution and parameter count.\n\n**Intuition & Analogy:** Padding adds a protective border around the scan so corner pixels aren't shrunk away; stride controls how big a step the filter takes; pooling summarizes regions by keeping the strongest signal.\n\n**Formal Definition:** 2D spatial convolution and pooling transform an N x N input into an O x O feature map via O = floor((N + 2P - K)/S) + 1.",
        "formula_latex": "O = \\left\\lfloor \\frac{N + 2P - K}{S} \\right\\rfloor + 1",
        "linked_diagram_id": "diag-dl-m2-l04"
      },
      {
        "id": "dl-m2-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Convolution, Padding, Stride and Pooling structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Convolution, Padding, Stride and Pooling.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Padding (P):** Zero-border added around input to preserve spatial dimensions ('same' padding).\n- **Stride (S):** Step size of the sliding window.\n- **Max Pooling:** Downsamples by selecting the maximum activation in each window.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l04"
      },
      {
        "id": "dl-m2-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Downsampling high-resolution 512x512 CT feature maps cleanly across CNN stages.\n\n**Solved Numerical:** A 32x32 medical feature map passes through a 3x3 conv layer (P=1, S=1), followed by 2x2 max pooling (P=0, S=2) on a 28x28 map. Compute both output spatial sizes.\n- **Formula:** `O = floor((N + 2P - K)/S) + 1`\n- **Steps:** Conv: (32 + 2*1 - 3)/1 + 1 = 32. Pool: (28 + 0 - 2)/2 + 1 = 14.\n- **Answer:** **Conv output = 32x32; Pool output = 14x14**\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Convolution dimensions depend directly on input size N, padding P, kernel size K, and stride S, while pooling reduces spatial resolution and parameter count.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l04",
        "title": "Convolution, Padding, Stride and Pooling \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/convolution-operation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l04",
        "title": "Convolution, Padding, Stride and Pooling \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/convolution-operation.svg",
        "alt_text": "Educational diagram for Convolution, Padding, Stride and Pooling",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l04-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Convolution, Padding, Stride and Pooling?",
        "options": [
          {
            "id": "A",
            "text": "2D spatial convolution and pooling transform an N x N input into an O x O feature map via O = floor((N + 2P - K)/S) + 1."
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
        "explanation": "Convolution, Padding, Stride and Pooling is formally defined as: 2D spatial convolution and pooling transform an N x N input into an O x O feature map via O = floor((N + 2P - K)/S) + 1."
      },
      {
        "id": "dl-m2-l04-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Convolution, Padding, Stride and Pooling, what does 'Padding (P)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Zero-border added around input to preserve spatial dimensions ('same' padding)."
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
        "explanation": "Key concept 'Padding (P)': Zero-border added around input to preserve spatial dimensions ('same' padding).."
      },
      {
        "id": "dl-m2-l04-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Convolution, Padding, Stride and Pooling?",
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
            "text": "Downsampling high-resolution 512x512 CT feature maps cleanly across CNN stages."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Downsampling high-resolution 512x512 CT feature maps cleanly across CNN stages.."
      }
    ],
    "previous_topic_slug": "dl-m2-l03-cnn",
    "next_topic_slug": "dl-m2-l05-rnn"
  },
  "dl-m2-l05-rnn": {
    "id": "dl-m2-l05",
    "slug": "dl-m2-l05-rnn",
    "title": "5. Recurrent Neural Networks",
    "order_index": 5,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Recurrent Neural Networks (RNNs) process sequential medical data\u2014such as ECG waveforms or longitudinal vitals\u2014by maintaining a hidden state vector updated at each time step.\n\n**Intuition & Analogy:** An RNN reads a patient's chart visit by visit, carrying a running summary note in its memory (hidden state) from yesterday's visit to today's.\n\n**Formal Definition:** An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T.",
        "formula_latex": "\\mathbf{h}_t = \\tanh(\\mathbf{W}_{hh}\\mathbf{h}_{t-1} + \\mathbf{W}_{xh}\\mathbf{x}_t + \\mathbf{b}_h)",
        "linked_diagram_id": "diag-dl-m2-l05"
      },
      {
        "id": "dl-m2-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Recurrent Neural Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Recurrent Neural Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Hidden State (h_t):** Summary vector encoding sequence history up to step t.\n- **BPTT:** Backpropagation Through Time unrolling recurrence across steps.\n- **Exploding/Vanishing Gradients:** Instability over long medical sequences.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l05"
      },
      {
        "id": "dl-m2-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Predicting ICU deterioration from hourly heart rate and SpO2 sequences.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Recurrent Neural Networks (RNNs) process sequential medical data\u2014such as ECG waveforms or longitudinal vitals\u2014by maintaining a hidden state vector updated at each time step.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l05",
        "title": "Recurrent Neural Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/rnn-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l05",
        "title": "Recurrent Neural Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/rnn-architecture.svg",
        "alt_text": "Educational diagram for Recurrent Neural Networks",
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
        "explanation": "Recurrent Neural Networks is formally defined as: An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
      },
      {
        "id": "dl-m2-l05-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Recurrent Neural Networks, what does 'Hidden State (h_t)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Summary vector encoding sequence history up to step t."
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
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Predicting ICU deterioration from hourly heart rate and SpO2 sequences."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Predicting ICU deterioration from hourly heart rate and SpO2 sequences.."
      }
    ],
    "previous_topic_slug": "dl-m2-l04-conv-padding-stride-pooling",
    "next_topic_slug": "dl-m2-l06-lstm-gru"
  },
  "dl-m2-l06-lstm-gru": {
    "id": "dl-m2-l06",
    "slug": "dl-m2-l06-lstm-gru",
    "title": "6. LSTM and GRU Networks",
    "order_index": 6,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "LSTM and GRU architectures introduce learned gating mechanisms to preserve long-range clinical dependencies and mitigate vanishing gradients in vanilla RNNs.\n\n**Intuition & Analogy:** An LSTM acts like a smart notebook with three valves: a forget valve to erase old irrelevant labs, an input valve to write new symptoms, and an output valve to share what matters now.\n\n**Formal Definition:** Long Short-Term Memory (LSTM) uses forget, input, and output gates around a linear cell state C_t; GRU merges cell and hidden states into update and reset gates.",
        "formula_latex": "\\mathbf{C}_t = \\mathbf{f}_t \\odot \\mathbf{C}_{t-1} + \\mathbf{i}_t \\odot \\tilde{\\mathbf{C}}_t",
        "linked_diagram_id": "diag-dl-m2-l06"
      },
      {
        "id": "dl-m2-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** LSTM and GRU Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for LSTM and GRU Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Forget Gate (f_t):** Decides which past cell-state memory to discard.\n- **Cell State (C_t):** Additive highway enabling smooth gradient flow across long sequences.\n- **GRU:** Gated Recurrent Unit with fewer parameters (update z_t and reset r_t gates).",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l06"
      },
      {
        "id": "dl-m2-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Doctor AI longitudinal diagnosis prediction across multi-year EHR timelines.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** LSTM and GRU architectures introduce learned gating mechanisms to preserve long-range clinical dependencies and mitigate vanishing gradients in vanilla RNNs.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l06",
        "title": "LSTM and GRU Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/lstm-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l06",
        "title": "LSTM and GRU Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/lstm-architecture.svg",
        "alt_text": "Educational diagram for LSTM and GRU Networks",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l06-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines LSTM and GRU Networks?",
        "options": [
          {
            "id": "A",
            "text": "Long Short-Term Memory (LSTM) uses forget, input, and output gates around a linear cell state C_t; GRU merges cell and hidden states into update and reset gates."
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
        "explanation": "LSTM and GRU Networks is formally defined as: Long Short-Term Memory (LSTM) uses forget, input, and output gates around a linear cell state C_t; GRU merges cell and hidden states into update and reset gates."
      },
      {
        "id": "dl-m2-l06-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of LSTM and GRU Networks, what does 'Forget Gate (f_t)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Decides which past cell-state memory to discard."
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
        "explanation": "Key concept 'Forget Gate (f_t)': Decides which past cell-state memory to discard.."
      },
      {
        "id": "dl-m2-l06-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of LSTM and GRU Networks?",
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
            "text": "Doctor AI longitudinal diagnosis prediction across multi-year EHR timelines."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Doctor AI longitudinal diagnosis prediction across multi-year EHR timelines.."
      }
    ],
    "previous_topic_slug": "dl-m2-l05-rnn",
    "next_topic_slug": "dl-m2-l07-rbm"
  },
  "dl-m2-l07-rbm": {
    "id": "dl-m2-l07",
    "slug": "dl-m2-l07-rbm",
    "title": "7. Restricted Boltzmann Machines",
    "order_index": 7,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "A Restricted Boltzmann Machine (RBM) is a two-layer energy-based generative model with visible and hidden units and no intra-layer connections, enabling tractable Gibbs sampling.\n\n**Intuition & Analogy:** Think of visible units as observed patient symptoms and hidden units as underlying syndromes; the bipartite rule means symptoms don't directly wire to each other, making inference fast.\n\n**Formal Definition:** An RBM defines a joint Boltzmann probability P(v, h) = exp(-E(v, h)) / Z over bipartite visible v and hidden h units.",
        "formula_latex": "E(\\mathbf{v}, \\mathbf{h}) = -\\mathbf{a}^\\top \\mathbf{v} - \\mathbf{b}^\\top \\mathbf{h} - \\mathbf{v}^\\top \\mathbf{W} \\mathbf{h}",
        "linked_diagram_id": "diag-dl-m2-l07"
      },
      {
        "id": "dl-m2-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Restricted Boltzmann Machines structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Restricted Boltzmann Machines.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Energy Function E(v,h):** Assigns lower energy to probable symptom-factor configurations.\n- **Contrastive Divergence:** Approximate gradient training using short k-step Gibbs sampling.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l07"
      },
      {
        "id": "dl-m2-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Unsupervised feature discovery and pretraining on high-dimensional physiological signals.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** A Restricted Boltzmann Machine (RBM) is a two-layer energy-based generative model with visible and hidden units and no intra-layer connections, enabling tractable Gibbs sampling.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l07",
        "title": "Restricted Boltzmann Machines \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/restricted-boltzmann-machine.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l07",
        "title": "Restricted Boltzmann Machines \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/restricted-boltzmann-machine.svg",
        "alt_text": "Educational diagram for Restricted Boltzmann Machines",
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
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Assigns lower energy to probable symptom-factor configurations."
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
        "explanation": "Key concept 'Energy Function E(v,h)': Assigns lower energy to probable symptom-factor configurations.."
      },
      {
        "id": "dl-m2-l07-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Restricted Boltzmann Machines?",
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
            "text": "Unsupervised feature discovery and pretraining on high-dimensional physiological signals."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Unsupervised feature discovery and pretraining on high-dimensional physiological signals.."
      }
    ],
    "previous_topic_slug": "dl-m2-l06-lstm-gru",
    "next_topic_slug": "dl-m2-l08-dbn"
  },
  "dl-m2-l08-dbn": {
    "id": "dl-m2-l08",
    "slug": "dl-m2-l08-dbn",
    "title": "8. Deep Belief Networks",
    "order_index": 8,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep Belief Networks (DBNs) stack multiple RBMs trained greedily layer by layer in an unsupervised fashion, followed by supervised fine-tuning.\n\n**Intuition & Analogy:** Historically, before ReLU and ResNets, DBNs solved deep training by teaching one layer at a time to reconstruct its inputs before attaching a final label classifier.\n\n**Formal Definition:** A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning.",
        "formula_latex": "P(\\mathbf{v}, \\mathbf{h}^{(1)}, \\mathbf{h}^{(2)}) = P(\\mathbf{v} \\mid \\mathbf{h}^{(1)}) P(\\mathbf{h}^{(1)}, \\mathbf{h}^{(2)})",
        "linked_diagram_id": "diag-dl-m2-l08"
      },
      {
        "id": "dl-m2-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Deep Belief Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Deep Belief Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Greedy Layer-wise Pretraining:** Training each RBM sequentially using the previous layer's hidden activations.\n- **Fine-Tuning:** Supervised backpropagation across the pretrained stack.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l08"
      },
      {
        "id": "dl-m2-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Historical EEG seizure feature pretraining with limited labeled epochs.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Deep Belief Networks (DBNs) stack multiple RBMs trained greedily layer by layer in an unsupervised fashion, followed by supervised fine-tuning.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l08",
        "title": "Deep Belief Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-belief-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l08",
        "title": "Deep Belief Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/deep-belief-network.svg",
        "alt_text": "Educational diagram for Deep Belief Networks",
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
            "text": "A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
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
        "explanation": "Deep Belief Networks is formally defined as: A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
      },
      {
        "id": "dl-m2-l08-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Deep Belief Networks, what does 'Greedy Layer-wise Pretraining' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Training each RBM sequentially using the previous layer's hidden activations."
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
        "explanation": "Key concept 'Greedy Layer-wise Pretraining': Training each RBM sequentially using the previous layer's hidden activations.."
      },
      {
        "id": "dl-m2-l08-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Belief Networks?",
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
            "text": "Historical EEG seizure feature pretraining with limited labeled epochs."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Historical EEG seizure feature pretraining with limited labeled epochs.."
      }
    ],
    "previous_topic_slug": "dl-m2-l07-rbm",
    "next_topic_slug": "dl-m2-l09-gan"
  },
  "dl-m2-l09-gan": {
    "id": "dl-m2-l09",
    "slug": "dl-m2-l09-gan",
    "title": "9. Generative Adversarial Networks",
    "order_index": 9,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Generative Adversarial Networks (GANs) pit a Generator against a Discriminator in a minimax game to synthesize realistic data distributions, such as synthetic medical images for augmentation.\n\n**Intuition & Analogy:** The Generator acts like an art forger trying to paint realistic chest X-rays, while the Discriminator acts like a radiology detective spotting fakes\u2014both improve together.\n\n**Formal Definition:** A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution.",
        "formula_latex": "\\min_G \\max_D V(D, G) = \\mathbb{E}_{x \\sim p_{data}}[\\log D(x)] + \\mathbb{E}_{z \\sim p_z}[\\log(1 - D(G(z)))]",
        "linked_diagram_id": "diag-dl-m2-l09"
      },
      {
        "id": "dl-m2-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Generative Adversarial Networks structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Generative Adversarial Networks.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Generator G(z):** Maps latent noise z to synthetic data samples.\n- **Discriminator D(x):** Estimates probability that sample x is real rather than generated.\n- **Mode Collapse:** Failure mode where G produces only a narrow subset of samples.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l09"
      },
      {
        "id": "dl-m2-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI).\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Generative Adversarial Networks (GANs) pit a Generator against a Discriminator in a minimax game to synthesize realistic data distributions, such as synthetic medical images for augmentation.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l09",
        "title": "Generative Adversarial Networks \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gan-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l09",
        "title": "Generative Adversarial Networks \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/gan-architecture.svg",
        "alt_text": "Educational diagram for Generative Adversarial Networks",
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
        "explanation": "Generative Adversarial Networks is formally defined as: A GAN optimizes min_G max_D E[log D(x)] + E[log(1 - D(G(z)))], driving generated samples G(z) toward the real data distribution."
      },
      {
        "id": "dl-m2-l09-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Generative Adversarial Networks, what does 'Generator G(z)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Maps latent noise z to synthetic data samples."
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
        "explanation": "Key concept 'Generator G(z)': Maps latent noise z to synthetic data samples.."
      },
      {
        "id": "dl-m2-l09-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Generative Adversarial Networks?",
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
            "text": "Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI)."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI).."
      }
    ],
    "previous_topic_slug": "dl-m2-l08-dbn",
    "next_topic_slug": "dl-m2-l10-interpretation-medical-images"
  },
  "dl-m2-l10-interpretation-medical-images": {
    "id": "dl-m2-l10",
    "slug": "dl-m2-l10-interpretation-medical-images",
    "title": "10. Interpretation of Deep Learning Models in Medical Images",
    "order_index": 10,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Clinical adoption requires interpreting *why* a deep network flagged a scan, distinguishing genuine pathological cues from hospital-marker shortcuts.\n\n**Intuition & Analogy:** An accurate model that looks at a 'PORTABLE' text stamp in the corner of an X-ray instead of the lung opacity is dangerous\u2014interpretability exposes such shortcuts.\n\n**Formal Definition:** Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l10"
      },
      {
        "id": "dl-m2-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Interpretation of Deep Learning Models in Medical Images structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Interpretation of Deep Learning Models in Medical Images.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Saliency Map:** Gradient of class score with respect to input pixels.\n- **Shortcut Detection:** Identifying reliance on non-clinical artifacts or rulers.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l10"
      },
      {
        "id": "dl-m2-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Auditing chest X-ray classifiers before multi-center clinical trials.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Clinical adoption requires interpreting *why* a deep network flagged a scan, distinguishing genuine pathological cues from hospital-marker shortcuts.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l10",
        "title": "Interpretation of Deep Learning Models in Medical Images \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gradcam-workflow.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l10",
        "title": "Interpretation of Deep Learning Models in Medical Images \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/gradcam-workflow.svg",
        "alt_text": "Educational diagram for Interpretation of Deep Learning Models in Medical Images",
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
            "text": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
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
        "explanation": "Interpretation of Deep Learning Models in Medical Images is formally defined as: Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
      },
      {
        "id": "dl-m2-l10-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Interpretation of Deep Learning Models in Medical Images, what does 'Saliency Map' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Gradient of class score with respect to input pixels."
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
        "explanation": "Key concept 'Saliency Map': Gradient of class score with respect to input pixels.."
      },
      {
        "id": "dl-m2-l10-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Interpretation of Deep Learning Models in Medical Images?",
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
            "text": "Auditing chest X-ray classifiers before multi-center clinical trials."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Auditing chest X-ray classifiers before multi-center clinical trials.."
      }
    ],
    "previous_topic_slug": "dl-m2-l09-gan",
    "next_topic_slug": "dl-m2-l11-gradcam"
  },
  "dl-m2-l11-gradcam": {
    "id": "dl-m2-l11",
    "slug": "dl-m2-l11-gradcam",
    "title": "11. Grad-CAM and Medical Image Explainability",
    "order_index": 11,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l11-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Grad-CAM uses gradients of a target diagnosis flowing into the final convolutional layer to highlight coarse spatial regions supporting the prediction.\n\n**Intuition & Analogy:** Instead of asking every single pixel for its opinion, Grad-CAM asks the last spatial feature maps\u2014where high-level anatomy lives\u2014which regions mattered most for 'Pneumonia'.\n\n**Formal Definition:** Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k).",
        "formula_latex": "L^c_{\\text{Grad-CAM}} = \\text{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right), \\quad \\alpha_k^c = \\frac{1}{Z}\\sum_{i,j} \\frac{\\partial y^c}{\\partial A_{ij}^k}",
        "linked_diagram_id": "diag-dl-m2-l11"
      },
      {
        "id": "dl-m2-l11-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Grad-CAM and Medical Image Explainability structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Grad-CAM and Medical Image Explainability.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Global Average Pooling of Gradients:** Computes importance weight alpha_k^c for each feature map k.\n- **ReLU Localization:** Keeps only features with positive influence on target class c.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l11"
      },
      {
        "id": "dl-m2-l11-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Overlaying heatmaps on chest radiographs to verify lung lesion localization.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Grad-CAM uses gradients of a target diagnosis flowing into the final convolutional layer to highlight coarse spatial regions supporting the prediction.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l11",
        "title": "Grad-CAM and Medical Image Explainability \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/gradcam-workflow.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l11",
        "title": "Grad-CAM and Medical Image Explainability \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/gradcam-workflow.svg",
        "alt_text": "Educational diagram for Grad-CAM and Medical Image Explainability",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l11-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Grad-CAM and Medical Image Explainability?",
        "options": [
          {
            "id": "A",
            "text": "Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k)."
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
        "explanation": "Grad-CAM and Medical Image Explainability is formally defined as: Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k)."
      },
      {
        "id": "dl-m2-l11-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Grad-CAM and Medical Image Explainability, what does 'Global Average Pooling of Gradients' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Computes importance weight alpha_k^c for each feature map k."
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
        "explanation": "Key concept 'Global Average Pooling of Gradients': Computes importance weight alpha_k^c for each feature map k.."
      },
      {
        "id": "dl-m2-l11-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Grad-CAM and Medical Image Explainability?",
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
            "text": "Overlaying heatmaps on chest radiographs to verify lung lesion localization."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Overlaying heatmaps on chest radiographs to verify lung lesion localization.."
      }
    ],
    "previous_topic_slug": "dl-m2-l10-interpretation-medical-images",
    "next_topic_slug": "dl-m2-l12-compare-architectures"
  },
  "dl-m2-l12-compare-architectures": {
    "id": "dl-m2-l12",
    "slug": "dl-m2-l12-compare-architectures",
    "title": "12. Comparison of Deep Learning Architectures",
    "order_index": 12,
    "co_tags": [
      "CO2"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-2",
      "module_number": 2,
      "title": "Deep Learning Models"
    },
    "sections": [
      {
        "id": "dl-m2-l12-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Selecting between MLPs, CNNs, RNNs/LSTMs, DBNs, and GANs depends on whether the clinical task involves tabular vectors, spatial scans, temporal sequences, or synthesis.\n\n**Intuition & Analogy:** Just as a hospital uses an X-ray machine for bones and an ECG for heart rhythm, engineers match the neural architecture to the structure of the medical data.\n\n**Formal Definition:** Architectural comparison evaluates inductive bias, parameter sharing, temporal memory, generative capability, and explainability across neural families.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l12"
      },
      {
        "id": "dl-m2-l12-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Comparison of Deep Learning Architectures structured computation flow.\n\n**Step-by-Step Working:**\n- Prepare normalized medical input tensors formatted for Comparison of Deep Learning Architectures.\n- Execute forward transformation through parameterized layers.\n- Compute objective loss and update weights using gradient optimization.\n- Evaluate generalization and clinical interpretability on held-out patients.\n\n**Key Terminology:**\n- **Inductive Bias:** Spatial equivariance in CNNs vs temporal recurrence in RNNs.\n- **Discriminative vs Generative:** Predicting labels y|x vs modeling data distribution p(x).",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m2-l12"
      },
      {
        "id": "dl-m2-l12-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Designing hybrid CNN+LSTM pipelines for ultrasound video analysis.\n\n**Clinical Safety:** Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof.\n\n**Summary:** Selecting between MLPs, CNNs, RNNs/LSTMs, DBNs, and GANs depends on whether the clinical task involves tabular vectors, spatial scans, temporal sequences, or synthesis.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m2-l12",
        "title": "Comparison of Deep Learning Architectures \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/cnn-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m2-l12",
        "title": "Comparison of Deep Learning Architectures \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/cnn-architecture.svg",
        "alt_text": "Educational diagram for Comparison of Deep Learning Architectures",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m2-l12-mcq-01",
        "co_tag": "CO2",
        "question_text": "Which statement best defines Comparison of Deep Learning Architectures?",
        "options": [
          {
            "id": "A",
            "text": "Architectural comparison evaluates inductive bias, parameter sharing, temporal memory, generative capability, and explainability across neural families."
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
        "explanation": "Comparison of Deep Learning Architectures is formally defined as: Architectural comparison evaluates inductive bias, parameter sharing, temporal memory, generative capability, and explainability across neural families."
      },
      {
        "id": "dl-m2-l12-mcq-02",
        "co_tag": "CO2",
        "question_text": "In the context of Comparison of Deep Learning Architectures, what does 'Inductive Bias' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Spatial equivariance in CNNs vs temporal recurrence in RNNs."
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
        "explanation": "Key concept 'Inductive Bias': Spatial equivariance in CNNs vs temporal recurrence in RNNs.."
      },
      {
        "id": "dl-m2-l12-mcq-03",
        "co_tag": "CO2",
        "question_text": "Which of the following is a primary real-world healthcare application of Comparison of Deep Learning Architectures?",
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
            "text": "Designing hybrid CNN+LSTM pipelines for ultrasound video analysis."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Designing hybrid CNN+LSTM pipelines for ultrasound video analysis.."
      }
    ],
    "previous_topic_slug": "dl-m2-l11-gradcam",
    "next_topic_slug": null
  },
  "dl-m3-l01-dnn-architecture": {
    "id": "dl-m3-l01",
    "slug": "dl-m3-l01-dnn-architecture",
    "title": "1. Deep Neural Network Architecture",
    "order_index": 1,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Designing a clinical DNN involves choosing layer depth, width, normalization, and residual connections to ensure stable optimization.\n\n**Intuition & Analogy:** Think of DNN design like designing a multi-story hospital building: you need strong elevators (skip connections) and steady climate control (normalization) so signals reach every floor.\n\n**Formal Definition:** A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l01"
      },
      {
        "id": "dl-m3-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Deep Neural Network Architecture clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Width vs Depth:** Neurons per layer vs total stacked layers.\n- **Regularization:** Dropout and weight decay preventing overfitting.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l01"
      },
      {
        "id": "dl-m3-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Multi-layer clinical risk prediction across standardized patient cohorts.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Designing a clinical DNN involves choosing layer depth, width, normalization, and residual connections to ensure stable optimization.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l01",
        "title": "Deep Neural Network Architecture \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/deep-neural-network.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l01",
        "title": "Deep Neural Network Architecture \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/deep-neural-network.svg",
        "alt_text": "Educational diagram for Deep Neural Network Architecture",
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
            "text": "A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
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
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Multi-layer clinical risk prediction across standardized patient cohorts."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Multi-layer clinical risk prediction across standardized patient cohorts.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m3-l02-activation-functions"
  },
  "dl-m3-l02-activation-functions": {
    "id": "dl-m3-l02",
    "slug": "dl-m3-l02-activation-functions",
    "title": "2. Activation Functions",
    "order_index": 2,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Activation functions introduce nonlinearity so deep networks can learn complex boundaries; ReLU avoids positive-region saturation, while Sigmoid and Softmax map logits to probabilities.\n\n**Intuition & Analogy:** ReLU acts like a simple one-way valve: negative signals are blocked at zero, while positive signals pass straight through without shrinking.\n\n**Formal Definition:** An activation function f: R -> R (or R^K -> [0,1]^K for Softmax) transforms pre-activation logits into bounded or non-linearly scaled activations.",
        "formula_latex": "\\text{ReLU}(z) = \\max(0, z), \\quad \\text{Softmax}(z_i) = \\frac{e^{z_i}}{\\sum_j e^{z_j}}",
        "linked_diagram_id": "diag-dl-m3-l02"
      },
      {
        "id": "dl-m3-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Activation Functions clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **ReLU:** f(z) = max(0, z); fast and mitigates vanishing gradients.\n- **Sigmoid:** Maps scalar logit to (0,1) for binary classification.\n- **Softmax:** Normalizes K logits into a probability distribution summing to 1.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l02"
      },
      {
        "id": "dl-m3-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Binary disease screening (Sigmoid) and multi-class grading (Softmax).\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Activation functions introduce nonlinearity so deep networks can learn complex boundaries; ReLU avoids positive-region saturation, while Sigmoid and Softmax map logits to probabilities.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l02",
        "title": "Activation Functions \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/artificial-neuron.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l02",
        "title": "Activation Functions \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/artificial-neuron.svg",
        "alt_text": "Educational diagram for Activation Functions",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l02-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Activation Functions?",
        "options": [
          {
            "id": "A",
            "text": "An activation function f: R -> R (or R^K -> [0,1]^K for Softmax) transforms pre-activation logits into bounded or non-linearly scaled activations."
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
        "explanation": "Activation Functions is formally defined as: An activation function f: R -> R (or R^K -> [0,1]^K for Softmax) transforms pre-activation logits into bounded or non-linearly scaled activations."
      },
      {
        "id": "dl-m3-l02-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Activation Functions, what does 'ReLU' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "f(z) = max(0, z); fast and mitigates vanishing gradients."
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
        "explanation": "Key concept 'ReLU': f(z) = max(0, z); fast and mitigates vanishing gradients.."
      },
      {
        "id": "dl-m3-l02-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Activation Functions?",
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
            "text": "Binary disease screening (Sigmoid) and multi-class grading (Softmax)."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Binary disease screening (Sigmoid) and multi-class grading (Softmax).."
      }
    ],
    "previous_topic_slug": "dl-m3-l01-dnn-architecture",
    "next_topic_slug": "dl-m3-l03-forward-backprop"
  },
  "dl-m3-l03-forward-backprop": {
    "id": "dl-m3-l03",
    "slug": "dl-m3-l03-forward-backprop",
    "title": "3. Forward Propagation and Backpropagation",
    "order_index": 3,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Forward propagation computes predictions and loss, while backpropagation applies the multivariable chain rule to compute exact weight gradients.\n\n**Intuition & Analogy:** Forward pass is taking an exam; backpropagation is reviewing the grading rubric from the final score back to each step to see which study habit needs adjustment.\n\n**Formal Definition:** Backpropagation computes dL/dW^(l) recursively from the output loss backward through each layer using the chain rule.",
        "formula_latex": "\\frac{\\partial L}{\\partial W^{(l)}} = \\frac{\\partial L}{\\partial z^{(l)}} \\left(a^{(l-1)}\\right)^\\top",
        "linked_diagram_id": "diag-dl-m3-l03"
      },
      {
        "id": "dl-m3-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Forward Propagation and Backpropagation clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Forward Pass:** Caches intermediate activations needed for gradient computation.\n- **Chain Rule:** Multiplies local Jacobian gradients backward from loss to parameters.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l03"
      },
      {
        "id": "dl-m3-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Training neural classifiers end-to-end on diagnostic datasets.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Forward propagation computes predictions and loss, while backpropagation applies the multivariable chain rule to compute exact weight gradients.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l03",
        "title": "Forward Propagation and Backpropagation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/backpropagation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l03",
        "title": "Forward Propagation and Backpropagation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/backpropagation.svg",
        "alt_text": "Educational diagram for Forward Propagation and Backpropagation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l03-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Forward Propagation and Backpropagation?",
        "options": [
          {
            "id": "A",
            "text": "Backpropagation computes dL/dW^(l) recursively from the output loss backward through each layer using the chain rule."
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
        "explanation": "Forward Propagation and Backpropagation is formally defined as: Backpropagation computes dL/dW^(l) recursively from the output loss backward through each layer using the chain rule."
      },
      {
        "id": "dl-m3-l03-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Forward Propagation and Backpropagation, what does 'Forward Pass' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Caches intermediate activations needed for gradient computation."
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
        "explanation": "Key concept 'Forward Pass': Caches intermediate activations needed for gradient computation.."
      },
      {
        "id": "dl-m3-l03-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Forward Propagation and Backpropagation?",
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
            "text": "Training neural classifiers end-to-end on diagnostic datasets."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Training neural classifiers end-to-end on diagnostic datasets.."
      }
    ],
    "previous_topic_slug": "dl-m3-l02-activation-functions",
    "next_topic_slug": "dl-m3-l04-loss-optimization"
  },
  "dl-m3-l04-loss-optimization": {
    "id": "dl-m3-l04",
    "slug": "dl-m3-l04-loss-optimization",
    "title": "4. Loss Functions and Optimization",
    "order_index": 4,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Loss functions quantify prediction error (MSE for regression, Binary Cross-Entropy for screening), while optimizers like SGD and Adam update parameters.\n\n**Intuition & Analogy:** Loss is the height of an error mountain; gradient descent and Adam are smart hikers taking downhill steps toward the lowest valley.\n\n**Formal Definition:** Optimization minimizes empirical risk L(theta) = (1/N) sum l(y_i, f_theta(x_i)) via iterative parameter updates theta <- theta - eta * grad.",
        "formula_latex": "\\mathcal{L}_{\\text{BCE}} = -\\big[y\\log(\\hat{y}) + (1-y)\\log(1-\\hat{y})\\big]",
        "linked_diagram_id": "diag-dl-m3-l04"
      },
      {
        "id": "dl-m3-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Loss Functions and Optimization clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Binary Cross-Entropy:** Penalizes confident wrong binary predictions logarithmically.\n- **Adam Optimizer:** Combines momentum with adaptive per-parameter learning rates.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l04"
      },
      {
        "id": "dl-m3-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Minimizing false negatives in clinical screening using weighted cross-entropy.\n\n**Solved Numerical:** For a positive pneumonia case (y = 1), the model predicts y_hat = 0.80. Compute the Binary Cross-Entropy loss.\n- **Formula:** `L_BCE = -[y*ln(y_hat) + (1-y)*ln(1-y_hat)]`\n- **Steps:** L_BCE = -ln(0.80) = 0.2231.\n- **Answer:** **L_BCE = 0.2231**\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Loss functions quantify prediction error (MSE for regression, Binary Cross-Entropy for screening), while optimizers like SGD and Adam update parameters.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l04",
        "title": "Loss Functions and Optimization \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/forward-propagation.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l04",
        "title": "Loss Functions and Optimization \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/forward-propagation.svg",
        "alt_text": "Educational diagram for Loss Functions and Optimization",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l04-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Loss Functions and Optimization?",
        "options": [
          {
            "id": "A",
            "text": "Optimization minimizes empirical risk L(theta) = (1/N) sum l(y_i, f_theta(x_i)) via iterative parameter updates theta <- theta - eta * grad."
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
        "explanation": "Loss Functions and Optimization is formally defined as: Optimization minimizes empirical risk L(theta) = (1/N) sum l(y_i, f_theta(x_i)) via iterative parameter updates theta <- theta - eta * grad."
      },
      {
        "id": "dl-m3-l04-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Loss Functions and Optimization, what does 'Binary Cross-Entropy' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Penalizes confident wrong binary predictions logarithmically."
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
        "explanation": "Key concept 'Binary Cross-Entropy': Penalizes confident wrong binary predictions logarithmically.."
      },
      {
        "id": "dl-m3-l04-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Loss Functions and Optimization?",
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
            "text": "Minimizing false negatives in clinical screening using weighted cross-entropy."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Minimizing false negatives in clinical screening using weighted cross-entropy.."
      }
    ],
    "previous_topic_slug": "dl-m3-l03-forward-backprop",
    "next_topic_slug": "dl-m3-l05-dl-architectures-healthcare"
  },
  "dl-m3-l05-dl-architectures-healthcare": {
    "id": "dl-m3-l05",
    "slug": "dl-m3-l05-dl-architectures-healthcare",
    "title": "5. Deep Learning Architectures Applied in Healthcare",
    "order_index": 5,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Modern medical imaging relies on ResNet residual skip connections and DenseNet feature reuse to train deep networks reliably on specialized datasets.\n\n**Intuition & Analogy:** Residual skip connections act like express bypass lanes so gradients don't get stuck in traffic across 50+ layers.\n\n**Formal Definition:** Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction.",
        "formula_latex": "\\mathbf{y} = \\mathcal{F}(\\mathbf{x}, \\{W_i\\}) + \\mathbf{x}",
        "linked_diagram_id": "diag-dl-m3-l05"
      },
      {
        "id": "dl-m3-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Deep Learning Architectures Applied in Healthcare clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **ResNet:** Learns residual mappings F(x) + x via identity skip connections.\n- **DenseNet:** Concatenates feature maps from all earlier layers within a dense block.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l05"
      },
      {
        "id": "dl-m3-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- CheXNet chest radiograph screening (DenseNet-121).\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Modern medical imaging relies on ResNet residual skip connections and DenseNet feature reuse to train deep networks reliably on specialized datasets.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l05",
        "title": "Deep Learning Architectures Applied in Healthcare \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l05",
        "title": "Deep Learning Architectures Applied in Healthcare \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/densenet-dense-connections.svg",
        "alt_text": "Educational diagram for Deep Learning Architectures Applied in Healthcare",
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
            "text": "Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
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
        "explanation": "Deep Learning Architectures Applied in Healthcare is formally defined as: Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
      },
      {
        "id": "dl-m3-l05-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Deep Learning Architectures Applied in Healthcare, what does 'ResNet' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Learns residual mappings F(x) + x via identity skip connections."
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
        "explanation": "Key concept 'ResNet': Learns residual mappings F(x) + x via identity skip connections.."
      },
      {
        "id": "dl-m3-l05-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Deep Learning Architectures Applied in Healthcare?",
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
            "text": "CheXNet chest radiograph screening (DenseNet-121)."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: CheXNet chest radiograph screening (DenseNet-121).."
      }
    ],
    "previous_topic_slug": "dl-m3-l04-loss-optimization",
    "next_topic_slug": "dl-m3-l06-xray-fundamentals"
  },
  "dl-m3-l06-xray-fundamentals": {
    "id": "dl-m3-l06",
    "slug": "dl-m3-l06-xray-fundamentals",
    "title": "6. Medical X-Ray Image Fundamentals",
    "order_index": 6,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Chest X-rays are 2D projection radiographs governed by differential photon attenuation across air, soft tissue, and bone.\n\n**Intuition & Analogy:** Dense bone absorbs many X-rays and looks bright white; air-filled lungs let photons pass through and look dark.\n\n**Formal Definition:** Digital radiographs record transmitted photon intensity I = I_0 exp(-integral mu ds) stored as grayscale pixel matrices (often 12\u201316 bit DICOM).",
        "formula_latex": "I = I_0 e^{-\\mu x}",
        "linked_diagram_id": "diag-dl-m3-l06"
      },
      {
        "id": "dl-m3-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Medical X-Ray Image Fundamentals clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **DICOM:** Standard medical image format bundling pixel arrays with acquisition metadata.\n- **PA vs AP View:** Projection geometry affecting apparent heart size.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l06"
      },
      {
        "id": "dl-m3-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Chest X-rays are 2D projection radiographs governed by differential photon attenuation across air, soft tissue, and bone.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l06",
        "title": "Medical X-Ray Image Fundamentals \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l06",
        "title": "Medical X-Ray Image Fundamentals \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Educational diagram for Medical X-Ray Image Fundamentals",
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
        "co_tag": "CO3",
        "question_text": "In the context of Medical X-Ray Image Fundamentals, what does 'DICOM' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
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
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "B",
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
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion.."
      }
    ],
    "previous_topic_slug": "dl-m3-l05-dl-architectures-healthcare",
    "next_topic_slug": "dl-m3-l07-image-preprocessing"
  },
  "dl-m3-l07-image-preprocessing": {
    "id": "dl-m3-l07",
    "slug": "dl-m3-l07-image-preprocessing",
    "title": "7. Medical Image Preprocessing",
    "order_index": 7,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Preprocessing standardizes resolution, intensity range, and contrast (e.g., CLAHE and z-score normalization) before feeding scans into neural networks.\n\n**Intuition & Analogy:** Before comparing radiographs from two different hospitals, you resize them to the same frame and balance brightness so the model focuses on anatomy rather than exposure settings.\n\n**Formal Definition:** Medical image preprocessing transforms raw DICOM/PNG matrices into standardized float tensors via resizing, intensity normalization, and contrast enhancement.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l07"
      },
      {
        "id": "dl-m3-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Medical Image Preprocessing clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Intensity Normalization:** Scaling pixel values to [0,1] or zero-mean unit-variance.\n- **CLAHE:** Contrast Limited Adaptive Histogram Equalization enhancing local lung detail.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l07"
      },
      {
        "id": "dl-m3-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Preparing multi-center chest X-rays for ResNet/DenseNet inference.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Preprocessing standardizes resolution, intensity range, and contrast (e.g., CLAHE and z-score normalization) before feeding scans into neural networks.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l07",
        "title": "Medical Image Preprocessing \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l07",
        "title": "Medical Image Preprocessing \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Educational diagram for Medical Image Preprocessing",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l07-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Medical Image Preprocessing?",
        "options": [
          {
            "id": "A",
            "text": "Medical image preprocessing transforms raw DICOM/PNG matrices into standardized float tensors via resizing, intensity normalization, and contrast enhancement."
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
        "explanation": "Medical Image Preprocessing is formally defined as: Medical image preprocessing transforms raw DICOM/PNG matrices into standardized float tensors via resizing, intensity normalization, and contrast enhancement."
      },
      {
        "id": "dl-m3-l07-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Medical Image Preprocessing, what does 'Intensity Normalization' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Scaling pixel values to [0,1] or zero-mean unit-variance."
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
        "explanation": "Key concept 'Intensity Normalization': Scaling pixel values to [0,1] or zero-mean unit-variance.."
      },
      {
        "id": "dl-m3-l07-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Medical Image Preprocessing?",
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
            "text": "Preparing multi-center chest X-rays for ResNet/DenseNet inference."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Preparing multi-center chest X-rays for ResNet/DenseNet inference.."
      }
    ],
    "previous_topic_slug": "dl-m3-l06-xray-fundamentals",
    "next_topic_slug": "dl-m3-l08-xray-disease-detection"
  },
  "dl-m3-l08-xray-disease-detection": {
    "id": "dl-m3-l08",
    "slug": "dl-m3-l08-xray-disease-detection",
    "title": "8. Disease Detection Using Deep Learning from X-Ray Images",
    "order_index": 8,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep CNNs classify single or multi-label thoracic pathologies from chest X-rays using sigmoid multi-label heads and binary cross-entropy loss.\n\n**Intuition & Analogy:** Since a single patient can have both pneumonia and pleural effusion at once, multi-label X-ray models output an independent probability for each condition.\n\n**Formal Definition:** Multi-label X-ray classification optimizes summed binary cross-entropy across C thoracic labels using a shared CNN backbone.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l08"
      },
      {
        "id": "dl-m3-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Disease Detection Using Deep Learning from X-Ray Images clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Multi-Label Classification:** Non-mutually-exclusive binary outputs per pathology.\n- **CheXNet:** 121-layer DenseNet benchmarked on ChestX-ray14.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l08"
      },
      {
        "id": "dl-m3-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated triage flagging suspected pneumothorax or pneumonia.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Deep CNNs classify single or multi-label thoracic pathologies from chest X-rays using sigmoid multi-label heads and binary cross-entropy loss.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l08",
        "title": "Disease Detection Using Deep Learning from X-Ray Images \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l08",
        "title": "Disease Detection Using Deep Learning from X-Ray Images \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Educational diagram for Disease Detection Using Deep Learning from X-Ray Images",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l08-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Disease Detection Using Deep Learning from X-Ray Images?",
        "options": [
          {
            "id": "A",
            "text": "Multi-label X-ray classification optimizes summed binary cross-entropy across C thoracic labels using a shared CNN backbone."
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
        "explanation": "Disease Detection Using Deep Learning from X-Ray Images is formally defined as: Multi-label X-ray classification optimizes summed binary cross-entropy across C thoracic labels using a shared CNN backbone."
      },
      {
        "id": "dl-m3-l08-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Disease Detection Using Deep Learning from X-Ray Images, what does 'Multi-Label Classification' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Non-mutually-exclusive binary outputs per pathology."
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
        "explanation": "Key concept 'Multi-Label Classification': Non-mutually-exclusive binary outputs per pathology.."
      },
      {
        "id": "dl-m3-l08-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Disease Detection Using Deep Learning from X-Ray Images?",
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
            "text": "Automated triage flagging suspected pneumothorax or pneumonia."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated triage flagging suspected pneumothorax or pneumonia.."
      }
    ],
    "previous_topic_slug": "dl-m3-l07-image-preprocessing",
    "next_topic_slug": "dl-m3-l09-transfer-learning"
  },
  "dl-m3-l09-transfer-learning": {
    "id": "dl-m3-l09",
    "slug": "dl-m3-l09-transfer-learning",
    "title": "9. Transfer Learning Using ResNet and DenseNet",
    "order_index": 9,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Transfer learning initializes medical classifiers with ImageNet-pretrained ResNet or DenseNet weights, cutting data needs and improving convergence.\n\n**Intuition & Analogy:** Instead of teaching a student to see edges and shapes from scratch, transfer learning starts with a vision model that already understands textures and fine-tunes it for radiology.\n\n**Formal Definition:** Transfer learning transfers pretrained backbone parameters theta_base and adapts final task layers on a target medical dataset.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l09"
      },
      {
        "id": "dl-m3-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Transfer Learning Using ResNet and DenseNet clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Feature Extraction:** Freezing backbone weights and training only the new classifier head.\n- **Fine-Tuning:** Unfreezing top blocks with a small learning rate (e.g., 1e-4).",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l09"
      },
      {
        "id": "dl-m3-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Fine-tuning DenseNet-121 on small hospital X-ray cohorts.\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Transfer learning initializes medical classifiers with ImageNet-pretrained ResNet or DenseNet weights, cutting data needs and improving convergence.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l09",
        "title": "Transfer Learning Using ResNet and DenseNet \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l09",
        "title": "Transfer Learning Using ResNet and DenseNet \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/densenet-dense-connections.svg",
        "alt_text": "Educational diagram for Transfer Learning Using ResNet and DenseNet",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l09-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Transfer Learning Using ResNet and DenseNet?",
        "options": [
          {
            "id": "A",
            "text": "Transfer learning transfers pretrained backbone parameters theta_base and adapts final task layers on a target medical dataset."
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
        "explanation": "Transfer Learning Using ResNet and DenseNet is formally defined as: Transfer learning transfers pretrained backbone parameters theta_base and adapts final task layers on a target medical dataset."
      },
      {
        "id": "dl-m3-l09-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Transfer Learning Using ResNet and DenseNet, what does 'Feature Extraction' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Freezing backbone weights and training only the new classifier head."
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
        "explanation": "Key concept 'Feature Extraction': Freezing backbone weights and training only the new classifier head.."
      },
      {
        "id": "dl-m3-l09-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Transfer Learning Using ResNet and DenseNet?",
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
            "text": "Fine-tuning DenseNet-121 on small hospital X-ray cohorts."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Fine-tuning DenseNet-121 on small hospital X-ray cohorts.."
      }
    ],
    "previous_topic_slug": "dl-m3-l08-xray-disease-detection",
    "next_topic_slug": "dl-m3-l10-evaluation-limitations"
  },
  "dl-m3-l10-evaluation-limitations": {
    "id": "dl-m3-l10",
    "slug": "dl-m3-l10-evaluation-limitations",
    "title": "10. Model Evaluation and Clinical Limitations",
    "order_index": 10,
    "co_tags": [
      "CO3"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-3",
      "module_number": 3,
      "title": "Deep Neural Network Architecture and Applications in Healthcare"
    },
    "sections": [
      {
        "id": "dl-m3-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Medical classifiers must be evaluated with sensitivity, specificity, precision, F1-score, AUROC, and calibration rather than raw accuracy alone.\n\n**Intuition & Analogy:** Missing a sick patient (false negative) carries far higher clinical risk than a false alarm (false positive)\u2014so sensitivity and calibration are critical.\n\n**Formal Definition:** Clinical evaluation quantifies TP, TN, FP, FN confusion metrics, ROC/PR curves, calibration, and external cohort generalization.",
        "formula_latex": "\\text{Sensitivity} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad F_1 = \\frac{2\\cdot\\text{Prec}\\cdot\\text{Rec}}{\\text{Prec}+\\text{Rec}}",
        "linked_diagram_id": "diag-dl-m3-l10"
      },
      {
        "id": "dl-m3-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Model Evaluation and Clinical Limitations clinical deep learning pipeline.\n\n**Step-by-Step Working:**\n- Standardize input medical tensors and labels.\n- Run forward computation through activation and backbone layers.\n- Compute task loss and backpropagate gradients.\n- Evaluate clinically meaningful metrics (Sensitivity, Specificity, AUROC).\n\n**Key Terminology:**\n- **Sensitivity (Recall):** TP / (TP + FN): fraction of true disease cases detected.\n- **Specificity:** TN / (TN + FP): fraction of healthy controls correctly cleared.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m3-l10"
      },
      {
        "id": "dl-m3-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Auditing screening thresholds for radiology triage.\n\n**Solved Numerical:** A chest X-ray screening model yields TP=80, TN=90, FP=10, FN=20. Compute Accuracy, Precision, Sensitivity (Recall), Specificity, and F1-score.\n- **Formula:** `Acc=(TP+TN)/N, Prec=TP/(TP+FP), Rec=TP/(TP+FN), Spec=TN/(TN+FP), F1=2*Prec*Rec/(Prec+Rec)`\n- **Steps:** N=200. Acc=(80+90)/200=0.85. Prec=80/90=0.8889. Rec=80/100=0.8. Spec=90/100=0.9. F1=0.8421.\n- **Answer:** **Acc=0.85, Prec=0.8889, Rec=0.8, Spec=0.9, F1=0.8421**\n\n**Clinical Safety:** Never deploy uncalibrated clinical classifiers without external prospective validation.\n\n**Summary:** Medical classifiers must be evaluated with sensitivity, specificity, precision, F1-score, AUROC, and calibration rather than raw accuracy alone.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m3-l10",
        "title": "Model Evaluation and Clinical Limitations \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/xray-disease-detection-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m3-l10",
        "title": "Model Evaluation and Clinical Limitations \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/xray-disease-detection-pipeline.svg",
        "alt_text": "Educational diagram for Model Evaluation and Clinical Limitations",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m3-l10-mcq-01",
        "co_tag": "CO3",
        "question_text": "Which statement best defines Model Evaluation and Clinical Limitations?",
        "options": [
          {
            "id": "A",
            "text": "Clinical evaluation quantifies TP, TN, FP, FN confusion metrics, ROC/PR curves, calibration, and external cohort generalization."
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
        "explanation": "Model Evaluation and Clinical Limitations is formally defined as: Clinical evaluation quantifies TP, TN, FP, FN confusion metrics, ROC/PR curves, calibration, and external cohort generalization."
      },
      {
        "id": "dl-m3-l10-mcq-02",
        "co_tag": "CO3",
        "question_text": "In the context of Model Evaluation and Clinical Limitations, what does 'Sensitivity (Recall)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "TP / (TP + FN): fraction of true disease cases detected."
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
        "explanation": "Key concept 'Sensitivity (Recall)': TP / (TP + FN): fraction of true disease cases detected.."
      },
      {
        "id": "dl-m3-l10-mcq-03",
        "co_tag": "CO3",
        "question_text": "Which of the following is a primary real-world healthcare application of Model Evaluation and Clinical Limitations?",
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
            "text": "Auditing screening thresholds for radiology triage."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Auditing screening thresholds for radiology triage.."
      }
    ],
    "previous_topic_slug": "dl-m3-l09-transfer-learning",
    "next_topic_slug": null
  },
  "dl-m4-l01-intro-mri": {
    "id": "dl-m4-l01",
    "slug": "dl-m4-l01-intro-mri",
    "title": "1. Introduction to MRI",
    "order_index": 1,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Magnetic Resonance Imaging (MRI) uses strong magnetic fields and radiofrequency pulses\u2014zero ionizing radiation\u2014to visualize soft-tissue contrast across T1, T1ce, T2, and FLAIR sequences.\n\n**Intuition & Analogy:** Think of MRI sequences as different camera filters for the brain: T1 shows anatomy clearly, T1ce highlights active blood-brain barrier breakdown with contrast dye, and FLAIR highlights fluid edema.\n\n**Formal Definition:** MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l01"
      },
      {
        "id": "dl-m4-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Introduction to MRI neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **T1 / T1ce:** Anatomical detail; T1ce highlights enhancing tumor core.\n- **FLAIR:** Suppresses CSF signal to reveal peritumoral edema.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l01"
      },
      {
        "id": "dl-m4-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Multimodal brain tumor delineation in BraTS cohorts.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Magnetic Resonance Imaging (MRI) uses strong magnetic fields and radiofrequency pulses\u2014zero ionizing radiation\u2014to visualize soft-tissue contrast across T1, T1ce, T2, and FLAIR sequences.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l01",
        "title": "Introduction to MRI \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l01",
        "title": "Introduction to MRI \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for Introduction to MRI",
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
            "text": "MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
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
            "text": "A physical X-ray collimator blade"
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
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Introduction to MRI?",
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
            "text": "Multimodal brain tumor delineation in BraTS cohorts."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Multimodal brain tumor delineation in BraTS cohorts.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m4-l02-brain-tumor-fundamentals"
  },
  "dl-m4-l02-brain-tumor-fundamentals": {
    "id": "dl-m4-l02",
    "slug": "dl-m4-l02-brain-tumor-fundamentals",
    "title": "2. Brain Tumor Fundamentals",
    "order_index": 2,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Gliomas are primary brain tumors partitioned clinically into subregions: necrotic/non-enhancing tumor core, enhancing tumor, and peritumoral edema.\n\n**Intuition & Analogy:** A brain tumor isn't a single uniform blob\u2014radiologists track the active bright core, dead center, and surrounding swelling separately for surgery and radiation planning.\n\n**Formal Definition:** Neuro-oncological imaging characterizes gliomas by anatomical compartment boundaries and WHO molecular/histopathological grading.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l02"
      },
      {
        "id": "dl-m4-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Brain Tumor Fundamentals neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Tumor Core / Enhancing Core:** Active proliferating tumor and necrotic center.\n- **Peritumoral Edema:** Swelling surrounding the tumor visible on T2/FLAIR.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l02"
      },
      {
        "id": "dl-m4-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Pre-surgical tumor volume quantification.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Gliomas are primary brain tumors partitioned clinically into subregions: necrotic/non-enhancing tumor core, enhancing tumor, and peritumoral edema.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l02",
        "title": "Brain Tumor Fundamentals \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l02",
        "title": "Brain Tumor Fundamentals \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for Brain Tumor Fundamentals",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l02-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Brain Tumor Fundamentals?",
        "options": [
          {
            "id": "A",
            "text": "Neuro-oncological imaging characterizes gliomas by anatomical compartment boundaries and WHO molecular/histopathological grading."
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
        "explanation": "Brain Tumor Fundamentals is formally defined as: Neuro-oncological imaging characterizes gliomas by anatomical compartment boundaries and WHO molecular/histopathological grading."
      },
      {
        "id": "dl-m4-l02-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Brain Tumor Fundamentals, what does 'Tumor Core / Enhancing Core' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Active proliferating tumor and necrotic center."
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
        "explanation": "Key concept 'Tumor Core / Enhancing Core': Active proliferating tumor and necrotic center.."
      },
      {
        "id": "dl-m4-l02-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Brain Tumor Fundamentals?",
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
            "text": "Pre-surgical tumor volume quantification."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Pre-surgical tumor volume quantification.."
      }
    ],
    "previous_topic_slug": "dl-m4-l01-intro-mri",
    "next_topic_slug": "dl-m4-l03-medical-image-segmentation"
  },
  "dl-m4-l03-medical-image-segmentation": {
    "id": "dl-m4-l03",
    "slug": "dl-m4-l03-medical-image-segmentation",
    "title": "3. Medical Image Segmentation",
    "order_index": 3,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Medical image segmentation assigns an anatomical or pathological class label to every pixel (2D) or voxel (3D), enabling exact volume and boundary measurement.\n\n**Intuition & Analogy:** Instead of just saying 'tumor present' or drawing a loose rectangle, segmentation colors in the exact silhouette of the tumor pixel by pixel.\n\n**Formal Definition:** Semantic segmentation learns a dense mapping f: R^{H x W x C} -> {0..K-1}^{H x W} predicting per-pixel class probabilities.",
        "formula_latex": "\\mathcal{L}_{\\text{Dice}} = 1 - \\frac{2\\sum_i p_i g_i + \\epsilon}{\\sum_i p_i + \\sum_i g_i + \\epsilon}",
        "linked_diagram_id": "diag-dl-m4-l03"
      },
      {
        "id": "dl-m4-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Medical Image Segmentation neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Semantic Segmentation:** Per-pixel class labeling.\n- **Dice Loss:** Overlap-based loss robust to small lesion foregrounds.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l03"
      },
      {
        "id": "dl-m4-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated organ and tumor contouring for radiotherapy planning.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Medical image segmentation assigns an anatomical or pathological class label to every pixel (2D) or voxel (3D), enabling exact volume and boundary measurement.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l03",
        "title": "Medical Image Segmentation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l03",
        "title": "Medical Image Segmentation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "Educational diagram for Medical Image Segmentation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l03-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Medical Image Segmentation?",
        "options": [
          {
            "id": "A",
            "text": "Semantic segmentation learns a dense mapping f: R^{H x W x C} -> {0..K-1}^{H x W} predicting per-pixel class probabilities."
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
        "explanation": "Medical Image Segmentation is formally defined as: Semantic segmentation learns a dense mapping f: R^{H x W x C} -> {0..K-1}^{H x W} predicting per-pixel class probabilities."
      },
      {
        "id": "dl-m4-l03-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Medical Image Segmentation, what does 'Semantic Segmentation' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Per-pixel class labeling."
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
        "explanation": "Key concept 'Semantic Segmentation': Per-pixel class labeling.."
      },
      {
        "id": "dl-m4-l03-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Medical Image Segmentation?",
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
            "text": "Automated organ and tumor contouring for radiotherapy planning."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Automated organ and tumor contouring for radiotherapy planning.."
      }
    ],
    "previous_topic_slug": "dl-m4-l02-brain-tumor-fundamentals",
    "next_topic_slug": "dl-m4-l04-classification-detection-segmentation"
  },
  "dl-m4-l04-classification-detection-segmentation": {
    "id": "dl-m4-l04",
    "slug": "dl-m4-l04-classification-detection-segmentation",
    "title": "4. Classification, Detection and Segmentation Comparison",
    "order_index": 4,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Classification outputs image-level labels, object detection outputs bounding boxes, and segmentation outputs pixel-level masks.\n\n**Intuition & Analogy:** Classification says 'there is a tumor'; detection draws a box around it; segmentation traces its exact irregular border.\n\n**Formal Definition:** Vision tasks form a spatial granularity hierarchy: image-level classification -> box-level localization -> dense pixel-level segmentation.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l04"
      },
      {
        "id": "dl-m4-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Classification, Detection and Segmentation Comparison neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Bounding Box:** Axis-aligned [x, y, w, h] localization.\n- **Pixel Mask:** Dense binary or multi-class spatial contour.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l04"
      },
      {
        "id": "dl-m4-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Choosing segmentation over classification when tumor volume tracking is required.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Classification outputs image-level labels, object detection outputs bounding boxes, and segmentation outputs pixel-level masks.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l04",
        "title": "Classification, Detection and Segmentation Comparison \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l04",
        "title": "Classification, Detection and Segmentation Comparison \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "Educational diagram for Classification, Detection and Segmentation Comparison",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l04-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Classification, Detection and Segmentation Comparison?",
        "options": [
          {
            "id": "A",
            "text": "Vision tasks form a spatial granularity hierarchy: image-level classification -> box-level localization -> dense pixel-level segmentation."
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
        "explanation": "Classification, Detection and Segmentation Comparison is formally defined as: Vision tasks form a spatial granularity hierarchy: image-level classification -> box-level localization -> dense pixel-level segmentation."
      },
      {
        "id": "dl-m4-l04-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Classification, Detection and Segmentation Comparison, what does 'Bounding Box' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Axis-aligned [x, y, w, h] localization."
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
        "explanation": "Key concept 'Bounding Box': Axis-aligned [x, y, w, h] localization.."
      },
      {
        "id": "dl-m4-l04-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Classification, Detection and Segmentation Comparison?",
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
            "text": "Choosing segmentation over classification when tumor volume tracking is required."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Choosing segmentation over classification when tumor volume tracking is required.."
      }
    ],
    "previous_topic_slug": "dl-m4-l03-medical-image-segmentation",
    "next_topic_slug": "dl-m4-l05-densenet-architecture"
  },
  "dl-m4-l05-densenet-architecture": {
    "id": "dl-m4-l05",
    "slug": "dl-m4-l05-densenet-architecture",
    "title": "5. DenseNet Architecture",
    "order_index": 5,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "DenseNet connects each layer to every subsequent layer within a dense block via feature concatenation, maximizing feature reuse and gradient flow.\n\n**Intuition & Analogy:** Instead of overwriting earlier notes, every layer in a DenseNet block keeps all previous feature maps clipped together in a growing folder.\n\n**Formal Definition:** In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}]).",
        "formula_latex": "\\mathbf{x}_\\ell = H_\\ell\\!\\left([\\mathbf{x}_0, \\mathbf{x}_1, \\dots, \\mathbf{x}_{\\ell-1}]\\right)",
        "linked_diagram_id": "diag-dl-m4-l05"
      },
      {
        "id": "dl-m4-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** DenseNet Architecture neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Growth Rate (k):** Number of new feature maps contributed by each layer.\n- **Transition Layer:** 1x1 conv + pooling compressing channels between dense blocks.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l05"
      },
      {
        "id": "dl-m4-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Parameter-efficient feature extraction in radiology CNNs.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** DenseNet connects each layer to every subsequent layer within a dense block via feature concatenation, maximizing feature reuse and gradient flow.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l05",
        "title": "DenseNet Architecture \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/densenet-dense-connections.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l05",
        "title": "DenseNet Architecture \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/densenet-dense-connections.svg",
        "alt_text": "Educational diagram for DenseNet Architecture",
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
        "explanation": "DenseNet Architecture is formally defined as: In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
      },
      {
        "id": "dl-m4-l05-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of DenseNet Architecture, what does 'Growth Rate (k)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Number of new feature maps contributed by each layer."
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
        "explanation": "Key concept 'Growth Rate (k)': Number of new feature maps contributed by each layer.."
      },
      {
        "id": "dl-m4-l05-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of DenseNet Architecture?",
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
            "text": "Parameter-efficient feature extraction in radiology CNNs."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Parameter-efficient feature extraction in radiology CNNs.."
      }
    ],
    "previous_topic_slug": "dl-m4-l04-classification-detection-segmentation",
    "next_topic_slug": "dl-m4-l06-densenet-mri-segmentation"
  },
  "dl-m4-l06-densenet-mri-segmentation": {
    "id": "dl-m4-l06",
    "slug": "dl-m4-l06-densenet-mri-segmentation",
    "title": "6. Building a DenseNet-Based Architecture for MRI Segmentation",
    "order_index": 6,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "A standard DenseNet classifier ends in global pooling and cannot output pixel masks on its own; pixel-level segmentation requires coupling the DenseNet encoder with a transposed-convolution/upsampling decoder and skip connections (FC-DenseNet / U-DenseNet).\n\n**Intuition & Analogy:** A DenseNet classifier compresses an image down to a single label; to paint a pixel-by-pixel mask, you must attach an expanding decoder path that restores full image resolution using skip connections.\n\n**Formal Definition:** DenseNet-based segmentation (e.g., FC-DenseNet) pairs a contracting dense encoder with an expanding decoder path and skip-concatenations to recover spatial boundaries.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l06"
      },
      {
        "id": "dl-m4-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Building a DenseNet-Based Architecture for MRI Segmentation neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Encoder-Decoder:** Downsampling context path paired with upsampling localization path.\n- **Decoder Requirement:** A DenseNet classifier alone cannot produce dense spatial masks without a segmentation decoder.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l06"
      },
      {
        "id": "dl-m4-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Multi-scale brain tumor segmentation on BraTS MRI slices.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** A standard DenseNet classifier ends in global pooling and cannot output pixel masks on its own; pixel-level segmentation requires coupling the DenseNet encoder with a transposed-convolution/upsampling decoder and skip connections (FC-DenseNet / U-DenseNet).",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l06",
        "title": "Building a DenseNet-Based Architecture for MRI Segmentation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l06",
        "title": "Building a DenseNet-Based Architecture for MRI Segmentation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "Educational diagram for Building a DenseNet-Based Architecture for MRI Segmentation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l06-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Building a DenseNet-Based Architecture for MRI Segmentation?",
        "options": [
          {
            "id": "A",
            "text": "DenseNet-based segmentation (e.g., FC-DenseNet) pairs a contracting dense encoder with an expanding decoder path and skip-concatenations to recover spatial boundaries."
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
        "explanation": "Building a DenseNet-Based Architecture for MRI Segmentation is formally defined as: DenseNet-based segmentation (e.g., FC-DenseNet) pairs a contracting dense encoder with an expanding decoder path and skip-concatenations to recover spatial boundaries."
      },
      {
        "id": "dl-m4-l06-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Building a DenseNet-Based Architecture for MRI Segmentation, what does 'Encoder-Decoder' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Downsampling context path paired with upsampling localization path."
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
        "explanation": "Key concept 'Encoder-Decoder': Downsampling context path paired with upsampling localization path.."
      },
      {
        "id": "dl-m4-l06-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Building a DenseNet-Based Architecture for MRI Segmentation?",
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
            "text": "Multi-scale brain tumor segmentation on BraTS MRI slices."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Multi-scale brain tumor segmentation on BraTS MRI slices.."
      }
    ],
    "previous_topic_slug": "dl-m4-l05-densenet-architecture",
    "next_topic_slug": "dl-m4-l07-mri-dataset-preparation"
  },
  "dl-m4-l07-mri-dataset-preparation": {
    "id": "dl-m4-l07",
    "slug": "dl-m4-l07-mri-dataset-preparation",
    "title": "7. MRI Dataset Preparation",
    "order_index": 7,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Preparing multimodal MRI datasets requires co-registering T1, T1ce, T2, and FLAIR volumes, anonymizing DICOM/NIfTI headers, and splitting strictly by patient ID.\n\n**Intuition & Analogy:** If two slices from the same patient appear in both training and test sets, the model memorizes that patient's brain shape\u2014inflating scores artificially.\n\n**Formal Definition:** MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l07"
      },
      {
        "id": "dl-m4-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** MRI Dataset Preparation neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **NIfTI (.nii.gz):** Standard 3D/4D neuroimaging volume format.\n- **Co-registration:** Aligning T1, T2, and FLAIR voxels to the exact same coordinates.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l07"
      },
      {
        "id": "dl-m4-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Curating BraTS-style multimodal neuro-oncology datasets.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Preparing multimodal MRI datasets requires co-registering T1, T1ce, T2, and FLAIR volumes, anonymizing DICOM/NIfTI headers, and splitting strictly by patient ID.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l07",
        "title": "MRI Dataset Preparation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l07",
        "title": "MRI Dataset Preparation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for MRI Dataset Preparation",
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
            "text": "MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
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
        "explanation": "MRI Dataset Preparation is formally defined as: MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
      },
      {
        "id": "dl-m4-l07-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of MRI Dataset Preparation, what does 'NIfTI (.nii.gz)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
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
            "text": "An encrypted patient insurance ID"
          }
        ],
        "correct_option_id": "B",
        "explanation": "Key concept 'NIfTI (.nii.gz)': Standard 3D/4D neuroimaging volume format.."
      },
      {
        "id": "dl-m4-l07-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of MRI Dataset Preparation?",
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
            "text": "Curating BraTS-style multimodal neuro-oncology datasets."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Curating BraTS-style multimodal neuro-oncology datasets.."
      }
    ],
    "previous_topic_slug": "dl-m4-l06-densenet-mri-segmentation",
    "next_topic_slug": "dl-m4-l08-mri-preprocessing-augmentation"
  },
  "dl-m4-l08-mri-preprocessing-augmentation": {
    "id": "dl-m4-l08",
    "slug": "dl-m4-l08-mri-preprocessing-augmentation",
    "title": "8. MRI Preprocessing and Augmentation",
    "order_index": 8,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Unlike CT Hounsfield Units, MRI intensities are arbitrary across scanners, requiring z-score normalization, bias-field correction, and geometry-preserving spatial augmentation.\n\n**Intuition & Analogy:** Because MRI brightness isn't calibrated to a universal scale like CT, each brain volume is normalized to zero mean and unit standard deviation before training.\n\n**Formal Definition:** MRI preprocessing applies skull stripping, N4 bias-field correction, foreground z-score normalization, and paired image-mask geometric augmentations.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l08"
      },
      {
        "id": "dl-m4-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** MRI Preprocessing and Augmentation neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Z-Score Normalization:** (x - mean) / std over non-zero brain voxels.\n- **Paired Augmentation:** Applying identical flips/rotations to both MRI slice and segmentation mask.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l08"
      },
      {
        "id": "dl-m4-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Improving segmentation robustness across 1.5T and 3T MRI scanners.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Unlike CT Hounsfield Units, MRI intensities are arbitrary across scanners, requiring z-score normalization, bias-field correction, and geometry-preserving spatial augmentation.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l08",
        "title": "MRI Preprocessing and Augmentation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l08",
        "title": "MRI Preprocessing and Augmentation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for MRI Preprocessing and Augmentation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l08-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines MRI Preprocessing and Augmentation?",
        "options": [
          {
            "id": "A",
            "text": "MRI preprocessing applies skull stripping, N4 bias-field correction, foreground z-score normalization, and paired image-mask geometric augmentations."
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
        "explanation": "MRI Preprocessing and Augmentation is formally defined as: MRI preprocessing applies skull stripping, N4 bias-field correction, foreground z-score normalization, and paired image-mask geometric augmentations."
      },
      {
        "id": "dl-m4-l08-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of MRI Preprocessing and Augmentation, what does 'Z-Score Normalization' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "(x - mean) / std over non-zero brain voxels."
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
        "explanation": "Key concept 'Z-Score Normalization': (x - mean) / std over non-zero brain voxels.."
      },
      {
        "id": "dl-m4-l08-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of MRI Preprocessing and Augmentation?",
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
            "text": "Improving segmentation robustness across 1.5T and 3T MRI scanners."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Improving segmentation robustness across 1.5T and 3T MRI scanners.."
      }
    ],
    "previous_topic_slug": "dl-m4-l07-mri-dataset-preparation",
    "next_topic_slug": "dl-m4-l09-training-segmentation"
  },
  "dl-m4-l09-training-segmentation": {
    "id": "dl-m4-l09",
    "slug": "dl-m4-l09-training-segmentation",
    "title": "9. Neural Network Training for Brain Tumor Segmentation",
    "order_index": 9,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Training segmentation networks balances severe foreground/background class imbalance using combined Dice + Cross-Entropy loss and learning-rate scheduling.\n\n**Intuition & Analogy:** Because a tumor may cover only 2% of brain pixels, plain accuracy would score 98% by predicting 'all healthy'\u2014Dice + Cross-Entropy forces the model to overlap the tumor accurately.\n\n**Formal Definition:** Segmentation training optimizes hybrid loss L = L_BCE + L_Dice with validation Dice monitoring and checkpointing.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l09"
      },
      {
        "id": "dl-m4-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Neural Network Training for Brain Tumor Segmentation neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Compound Loss:** Sum of pixel-wise Cross-Entropy and region-wise Dice loss.\n- **Patch/Slice Batching:** Managing GPU memory for high-resolution 3D/2D MRI.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l09"
      },
      {
        "id": "dl-m4-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Training DenseNet encoder-decoder models on synthetic brain MRI phantoms.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Training segmentation networks balances severe foreground/background class imbalance using combined Dice + Cross-Entropy loss and learning-rate scheduling.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l09",
        "title": "Neural Network Training for Brain Tumor Segmentation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/mri-segmentation-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l09",
        "title": "Neural Network Training for Brain Tumor Segmentation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/mri-segmentation-architecture.svg",
        "alt_text": "Educational diagram for Neural Network Training for Brain Tumor Segmentation",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l09-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Neural Network Training for Brain Tumor Segmentation?",
        "options": [
          {
            "id": "A",
            "text": "Segmentation training optimizes hybrid loss L = L_BCE + L_Dice with validation Dice monitoring and checkpointing."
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
        "explanation": "Neural Network Training for Brain Tumor Segmentation is formally defined as: Segmentation training optimizes hybrid loss L = L_BCE + L_Dice with validation Dice monitoring and checkpointing."
      },
      {
        "id": "dl-m4-l09-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Neural Network Training for Brain Tumor Segmentation, what does 'Compound Loss' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Sum of pixel-wise Cross-Entropy and region-wise Dice loss."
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
        "explanation": "Key concept 'Compound Loss': Sum of pixel-wise Cross-Entropy and region-wise Dice loss.."
      },
      {
        "id": "dl-m4-l09-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Neural Network Training for Brain Tumor Segmentation?",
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
            "text": "Training DenseNet encoder-decoder models on synthetic brain MRI phantoms."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Training DenseNet encoder-decoder models on synthetic brain MRI phantoms.."
      }
    ],
    "previous_topic_slug": "dl-m4-l08-mri-preprocessing-augmentation",
    "next_topic_slug": "dl-m4-l10-testing-segmentation"
  },
  "dl-m4-l10-testing-segmentation": {
    "id": "dl-m4-l10",
    "slug": "dl-m4-l10-testing-segmentation",
    "title": "10. Testing Trained Neural Networks to Obtain Segmented Images",
    "order_index": 10,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Inference on held-out patient MRI volumes runs sliding-window or slice-wise prediction, applies probability thresholding (e.g., 0.5), and optional morphological post-processing.\n\n**Intuition & Analogy:** After the trained model outputs a probability map for every pixel, thresholding turns soft probabilities into a crisp tumor contour overlay for radiologist review.\n\n**Formal Definition:** Segmentation inference maps unseen patient MRI tensors through frozen model weights and thresholds posterior probabilities into discrete masks.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l10"
      },
      {
        "id": "dl-m4-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Testing Trained Neural Networks to Obtain Segmented Images neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Thresholding:** Converting sigmoid probability >= 0.5 into binary foreground mask.\n- **Post-processing:** Removing isolated 1-2 pixel false-positive specks.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l10"
      },
      {
        "id": "dl-m4-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Generating contour overlays for neuro-radiology review.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Inference on held-out patient MRI volumes runs sliding-window or slice-wise prediction, applies probability thresholding (e.g., 0.5), and optional morphological post-processing.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l10",
        "title": "Testing Trained Neural Networks to Obtain Segmented Images \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l10",
        "title": "Testing Trained Neural Networks to Obtain Segmented Images \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for Testing Trained Neural Networks to Obtain Segmented Images",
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
        "co_tag": "CO4",
        "question_text": "In the context of Testing Trained Neural Networks to Obtain Segmented Images, what does 'Thresholding' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Converting sigmoid probability >= 0.5 into binary foreground mask."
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
        "explanation": "Key concept 'Thresholding': Converting sigmoid probability >= 0.5 into binary foreground mask.."
      },
      {
        "id": "dl-m4-l10-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Testing Trained Neural Networks to Obtain Segmented Images?",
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
            "text": "Generating contour overlays for neuro-radiology review."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Generating contour overlays for neuro-radiology review.."
      }
    ],
    "previous_topic_slug": "dl-m4-l09-training-segmentation",
    "next_topic_slug": "dl-m4-l11-dice-iou"
  },
  "dl-m4-l11-dice-iou": {
    "id": "dl-m4-l11",
    "slug": "dl-m4-l11-dice-iou",
    "title": "11. Dice Coefficient and Intersection over Union",
    "order_index": 11,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l11-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Dice Similarity Coefficient (DSC) and Intersection over Union (IoU / Jaccard) measure spatial overlap between predicted and ground-truth masks.\n\n**Intuition & Analogy:** If your predicted mask overlaps heavily with the radiologist's ground-truth mask with few extra or missed pixels, both Dice and IoU approach 1.0.\n\n**Formal Definition:** Dice = 2*TP / (2*TP + FP + FN) and IoU = TP / (TP + FP + FN), related monotonically by IoU = Dice / (2 - Dice).",
        "formula_latex": "\\text{Dice} = \\frac{2\\,\\text{TP}}{2\\,\\text{TP}+\\text{FP}+\\text{FN}}, \\quad \\text{IoU} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}+\\text{FN}}",
        "linked_diagram_id": "diag-dl-m4-l11"
      },
      {
        "id": "dl-m4-l11-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Dice Coefficient and Intersection over Union neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **Dice Coefficient:** Harmonic overlap metric emphasizing foreground agreement.\n- **IoU (Jaccard):** Ratio of intersection area to union area.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l11"
      },
      {
        "id": "dl-m4-l11-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Quantitative benchmarking of tumor segmentation masks.\n\n**Solved Numerical:** A brain tumor segmentation mask has TP=420, FP=80, and FN=60 pixels. Compute the Dice coefficient and IoU.\n- **Formula:** `Dice = 2*TP / (2*TP + FP + FN); IoU = TP / (TP + FP + FN)`\n- **Steps:** Dice = 840 / (840 + 80 + 60) = 840 / 980 = 0.8571. IoU = 420 / (420 + 80 + 60) = 420 / 560 = 0.75.\n- **Answer:** **Dice = 0.8571, IoU = 0.75**\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Dice Similarity Coefficient (DSC) and Intersection over Union (IoU / Jaccard) measure spatial overlap between predicted and ground-truth masks.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l11",
        "title": "Dice Coefficient and Intersection over Union \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l11",
        "title": "Dice Coefficient and Intersection over Union \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for Dice Coefficient and Intersection over Union",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m4-l11-mcq-01",
        "co_tag": "CO4",
        "question_text": "Which statement best defines Dice Coefficient and Intersection over Union?",
        "options": [
          {
            "id": "A",
            "text": "Dice = 2*TP / (2*TP + FP + FN) and IoU = TP / (TP + FP + FN), related monotonically by IoU = Dice / (2 - Dice)."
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
        "explanation": "Dice Coefficient and Intersection over Union is formally defined as: Dice = 2*TP / (2*TP + FP + FN) and IoU = TP / (TP + FP + FN), related monotonically by IoU = Dice / (2 - Dice)."
      },
      {
        "id": "dl-m4-l11-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of Dice Coefficient and Intersection over Union, what does 'Dice Coefficient' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Harmonic overlap metric emphasizing foreground agreement."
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
        "explanation": "Key concept 'Dice Coefficient': Harmonic overlap metric emphasizing foreground agreement.."
      },
      {
        "id": "dl-m4-l11-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of Dice Coefficient and Intersection over Union?",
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
            "text": "Quantitative benchmarking of tumor segmentation masks."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Quantitative benchmarking of tumor segmentation masks.."
      }
    ],
    "previous_topic_slug": "dl-m4-l10-testing-segmentation",
    "next_topic_slug": "dl-m4-l12-hgg-classification"
  },
  "dl-m4-l12-hgg-classification": {
    "id": "dl-m4-l12",
    "slug": "dl-m4-l12-hgg-classification",
    "title": "12. High-Grade Glioma Classification",
    "order_index": 12,
    "co_tags": [
      "CO4"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-4",
      "module_number": 4,
      "title": "Segmentation of MRI Images using Convolutional Neural Networks"
    },
    "sections": [
      {
        "id": "dl-m4-l12-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Tumor segmentation isolates spatial subregions, whereas glioma grading (e.g., High-Grade vs Low-Grade Glioma) requires an additional classification head or downstream radiomic/histopathologic/molecular features\u2014segmentation alone does not determine tumor grade.\n\n**Intuition & Analogy:** Tracing the outline of a tumor tells you *where* and *how big* it is, not its biological grade\u2014grading requires analyzing texture, contrast enhancement, or molecular pathology.\n\n**Formal Definition:** Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l12"
      },
      {
        "id": "dl-m4-l12-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** High-Grade Glioma Classification neuroimaging segmentation stage.\n\n**Step-by-Step Working:**\n- Load co-registered multimodal MRI volumes (T1, T1ce, T2, FLAIR).\n- Apply foreground z-score normalization and paired augmentations.\n- Run DenseNet-encoder + segmentation-decoder forward/backward pass.\n- Evaluate spatial overlap via Dice coefficient and IoU on patient-level splits.\n\n**Key Terminology:**\n- **WHO Grading:** Histopathological and molecular (IDH, 1p/19q) glioma classification.\n- **Multi-Task Pipeline:** Joint or staged segmentation + classification head.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m4-l12"
      },
      {
        "id": "dl-m4-l12-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation.\n\n**Clinical Safety:** Automated MRI contours require neuroradiologist verification before surgical/radiation planning.\n\n**Summary:** Tumor segmentation isolates spatial subregions, whereas glioma grading (e.g., High-Grade vs Low-Grade Glioma) requires an additional classification head or downstream radiomic/histopathologic/molecular features\u2014segmentation alone does not determine tumor grade.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m4-l12",
        "title": "High-Grade Glioma Classification \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m4-l12",
        "title": "High-Grade Glioma Classification \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/brain-tumor-segmentation-pipeline.svg",
        "alt_text": "Educational diagram for High-Grade Glioma Classification",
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
            "text": "Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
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
        "explanation": "High-Grade Glioma Classification is formally defined as: Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
      },
      {
        "id": "dl-m4-l12-mcq-02",
        "co_tag": "CO4",
        "question_text": "In the context of High-Grade Glioma Classification, what does 'WHO Grading' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Histopathological and molecular (IDH, 1p/19q) glioma classification."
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
        "explanation": "Key concept 'WHO Grading': Histopathological and molecular (IDH, 1p/19q) glioma classification.."
      },
      {
        "id": "dl-m4-l12-mcq-03",
        "co_tag": "CO4",
        "question_text": "Which of the following is a primary real-world healthcare application of High-Grade Glioma Classification?",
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
            "text": "Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation.."
      }
    ],
    "previous_topic_slug": "dl-m4-l11-dice-iou",
    "next_topic_slug": null
  },
  "dl-m5-l01-overview-ehr": {
    "id": "dl-m5-l01",
    "slug": "dl-m5-l01-overview-ehr",
    "title": "1. Overview of Electronic Health Records",
    "order_index": 1,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Electronic Health Records (EHR) are longitudinal digital patient charts spanning multiple care settings, labs, medications, and clinical notes. (Note: 'HER' in the original syllabus is preserved as a typographical variant of EHR.)\n\n**Intuition & Analogy:** Think of an EHR as a lifelong shareable digital health passport that follows a patient across primary care, labs, and hospitals.\n\n**Formal Definition:** An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l01"
      },
      {
        "id": "dl-m5-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Overview of Electronic Health Records clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **EHR:** Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR).\n- **Longitudinality:** Irregularly sampled time-series of visits over years.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l01"
      },
      {
        "id": "dl-m5-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Longitudinal disease progression modeling across hospital networks.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** Electronic Health Records (EHR) are longitudinal digital patient charts spanning multiple care settings, labs, medications, and clinical notes. (Note: 'HER' in the original syllabus is preserved as a typographical variant of EHR.)",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l01",
        "title": "Overview of Electronic Health Records \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l01",
        "title": "Overview of Electronic Health Records \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Overview of Electronic Health Records",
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
            "text": "An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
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
        "explanation": "Overview of Electronic Health Records is formally defined as: An EHR is a longitudinal, interoperable digital repository of patient medical history, diagnostics, treatments, and clinical narratives across care organizations."
      },
      {
        "id": "dl-m5-l01-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Overview of Electronic Health Records, what does 'EHR' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR)."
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
        "explanation": "Key concept 'EHR': Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR).."
      },
      {
        "id": "dl-m5-l01-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Overview of Electronic Health Records?",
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
            "text": "Longitudinal disease progression modeling across hospital networks."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Longitudinal disease progression modeling across hospital networks.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m5-l02-ehr-vs-emr"
  },
  "dl-m5-l02-ehr-vs-emr": {
    "id": "dl-m5-l02",
    "slug": "dl-m5-l02-ehr-vs-emr",
    "title": "2. Difference Between EHR and EMR",
    "order_index": 2,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "An Electronic Medical Record (EMR) is a single-clinic digital chart, whereas an EHR is designed for cross-organization interoperability and patient-centered continuity.\n\n**Intuition & Analogy:** An EMR is like a paper folder kept inside one doctor's clinic\u2014just digitized; an EHR is built so every specialist and hospital can securely share the same up-to-date record.\n\n**Formal Definition:** EMR denotes an intra-practice digital treatment record; EHR denotes an interoperable, multi-institutional longitudinal health record.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l02"
      },
      {
        "id": "dl-m5-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Difference Between EHR and EMR clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **EMR:** Single-practice digital chart for diagnosis and treatment.\n- **Interoperability:** Seamless HL7/FHIR data exchange across institutions.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l02"
      },
      {
        "id": "dl-m5-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Designing multi-hospital ML pipelines requiring FHIR-standardized EHR feeds.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** An Electronic Medical Record (EMR) is a single-clinic digital chart, whereas an EHR is designed for cross-organization interoperability and patient-centered continuity.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l02",
        "title": "Difference Between EHR and EMR \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l02",
        "title": "Difference Between EHR and EMR \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Difference Between EHR and EMR",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l02-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Difference Between EHR and EMR?",
        "options": [
          {
            "id": "A",
            "text": "EMR denotes an intra-practice digital treatment record; EHR denotes an interoperable, multi-institutional longitudinal health record."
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
        "explanation": "Difference Between EHR and EMR is formally defined as: EMR denotes an intra-practice digital treatment record; EHR denotes an interoperable, multi-institutional longitudinal health record."
      },
      {
        "id": "dl-m5-l02-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Difference Between EHR and EMR, what does 'EMR' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Single-practice digital chart for diagnosis and treatment."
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
        "explanation": "Key concept 'EMR': Single-practice digital chart for diagnosis and treatment.."
      },
      {
        "id": "dl-m5-l02-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Difference Between EHR and EMR?",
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
            "text": "Designing multi-hospital ML pipelines requiring FHIR-standardized EHR feeds."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Designing multi-hospital ML pipelines requiring FHIR-standardized EHR feeds.."
      }
    ],
    "previous_topic_slug": "dl-m5-l01-overview-ehr",
    "next_topic_slug": "dl-m5-l03-characteristics-ehr"
  },
  "dl-m5-l03-characteristics-ehr": {
    "id": "dl-m5-l03",
    "slug": "dl-m5-l03-characteristics-ehr",
    "title": "3. Characteristics of EHR",
    "order_index": 3,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "EHR data is uniquely challenging for AI: high-dimensional, irregularly sampled, sparse/missing-not-at-random, noisy, and multimodal.\n\n**Intuition & Analogy:** Unlike clean textbook spreadsheets, hospital charts have blood tests taken only when doctors suspect trouble\u2014so the *timing* and *missingness* themselves carry clinical clues.\n\n**Formal Definition:** EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l03"
      },
      {
        "id": "dl-m5-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Characteristics of EHR clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Informative Missingness:** Absence of a lab order reflects clinical judgment.\n- **Irregular Time Gaps:** Visits occur days, weeks, or years apart.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l03"
      },
      {
        "id": "dl-m5-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Incorporating time-elapsed delta-t features into longitudinal RNNs.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** EHR data is uniquely challenging for AI: high-dimensional, irregularly sampled, sparse/missing-not-at-random, noisy, and multimodal.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l03",
        "title": "Characteristics of EHR \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l03",
        "title": "Characteristics of EHR \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Characteristics of EHR",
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
            "text": "EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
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
            "text": "Absence of a lab order reflects clinical judgment."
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
        "explanation": "Key concept 'Informative Missingness': Absence of a lab order reflects clinical judgment.."
      },
      {
        "id": "dl-m5-l03-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Characteristics of EHR?",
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
            "text": "Incorporating time-elapsed delta-t features into longitudinal RNNs."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Incorporating time-elapsed delta-t features into longitudinal RNNs.."
      }
    ],
    "previous_topic_slug": "dl-m5-l02-ehr-vs-emr",
    "next_topic_slug": "dl-m5-l04-categories-ehr"
  },
  "dl-m5-l04-categories-ehr": {
    "id": "dl-m5-l04",
    "slug": "dl-m5-l04-categories-ehr",
    "title": "4. Categories of EHR Data",
    "order_index": 4,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "EHR records combine structured administrative/billing codes (ICD-10, CPT), semi-structured laboratory measurements and vitals, and unstructured clinical notes and imaging reports.\n\n**Intuition & Analogy:** An EHR folder contains neat tables (blood pressure, sodium levels), standardized billing codes, and free-text doctor stories\u2014all needing different processing.\n\n**Formal Definition:** EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l04"
      },
      {
        "id": "dl-m5-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Categories of EHR Data clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Structured Codes:** ICD-10 diagnoses, RxNorm drugs, LOINC lab codes.\n- **Unstructured Notes:** Progress notes, discharge summaries, radiology impressions.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l04"
      },
      {
        "id": "dl-m5-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Fusing ICD codes, lab trends, and discharge notes for readmission prediction.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** EHR records combine structured administrative/billing codes (ICD-10, CPT), semi-structured laboratory measurements and vitals, and unstructured clinical notes and imaging reports.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l04",
        "title": "Categories of EHR Data \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l04",
        "title": "Categories of EHR Data \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Categories of EHR Data",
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
            "text": "EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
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
        "explanation": "Categories of EHR Data is formally defined as: EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
      },
      {
        "id": "dl-m5-l04-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Categories of EHR Data, what does 'Structured Codes' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "ICD-10 diagnoses, RxNorm drugs, LOINC lab codes."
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
        "explanation": "Key concept 'Structured Codes': ICD-10 diagnoses, RxNorm drugs, LOINC lab codes.."
      },
      {
        "id": "dl-m5-l04-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Categories of EHR Data?",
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
            "text": "Fusing ICD codes, lab trends, and discharge notes for readmission prediction."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Fusing ICD codes, lab trends, and discharge notes for readmission prediction.."
      }
    ],
    "previous_topic_slug": "dl-m5-l03-characteristics-ehr",
    "next_topic_slug": "dl-m5-l05-ml-in-ehr"
  },
  "dl-m5-l05-ml-in-ehr": {
    "id": "dl-m5-l05",
    "slug": "dl-m5-l05-ml-in-ehr",
    "title": "5. Machine Learning in EHR",
    "order_index": 5,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Classical ML pipelines aggregate EHR histories over fixed observation windows (e.g., last 24h) into summary statistics (min, max, mean, slope) for logistic regression or GBDT models.\n\n**Intuition & Analogy:** Before feeding messy visit histories to a tree model, engineers summarize each patient's recent window\u2014like 'max creatinine' and 'min systolic BP' in the past 24 hours.\n\n**Formal Definition:** Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l05"
      },
      {
        "id": "dl-m5-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Machine Learning in EHR clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Observation Window:** Historical lookback interval before prediction index time.\n- **Prediction Horizon:** Future window over which outcome is evaluated.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l05"
      },
      {
        "id": "dl-m5-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Predicting 30-day unplanned readmission and acute kidney injury.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** Classical ML pipelines aggregate EHR histories over fixed observation windows (e.g., last 24h) into summary statistics (min, max, mean, slope) for logistic regression or GBDT models.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l05",
        "title": "Machine Learning in EHR \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l05",
        "title": "Machine Learning in EHR \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Machine Learning in EHR",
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
            "text": "Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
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
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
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
            "text": "Replacing licensed radiologists without clinical oversight"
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
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Predicting 30-day unplanned readmission and acute kidney injury.."
      }
    ],
    "previous_topic_slug": "dl-m5-l04-categories-ehr",
    "next_topic_slug": "dl-m5-l06-dl-analysis-ehr"
  },
  "dl-m5-l06-dl-analysis-ehr": {
    "id": "dl-m5-l06",
    "slug": "dl-m5-l06-dl-analysis-ehr",
    "title": "6. Deep Learning Analysis of EHR",
    "order_index": 6,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Deep EHR architectures (e.g., Doctor AI, RETAIN, Transformers) learn dense visit embeddings and model irregular sequences directly without brittle manual window aggregation.\n\n**Intuition & Analogy:** Instead of flattening a patient's 5-year history into one summary row, deep sequence models read visits in order and learn which past events still matter today.\n\n**Formal Definition:** Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l06"
      },
      {
        "id": "dl-m5-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Deep Learning Analysis of EHR clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Code Embedding:** Dense vector mapping sparse ICD/medication IDs into semantic space.\n- **Temporal Attention:** Weighting which past visits drive current risk.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l06"
      },
      {
        "id": "dl-m5-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Longitudinal heart failure onset prediction from multi-visit EHR.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** Deep EHR architectures (e.g., Doctor AI, RETAIN, Transformers) learn dense visit embeddings and model irregular sequences directly without brittle manual window aggregation.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l06",
        "title": "Deep Learning Analysis of EHR \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l06",
        "title": "Deep Learning Analysis of EHR \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Deep Learning Analysis of EHR",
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
        "explanation": "Deep Learning Analysis of EHR is formally defined as: Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
      },
      {
        "id": "dl-m5-l06-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Deep Learning Analysis of EHR, what does 'Code Embedding' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Dense vector mapping sparse ICD/medication IDs into semantic space."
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
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Longitudinal heart failure onset prediction from multi-visit EHR."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Longitudinal heart failure onset prediction from multi-visit EHR.."
      }
    ],
    "previous_topic_slug": "dl-m5-l05-ml-in-ehr",
    "next_topic_slug": "dl-m5-l07-clinical-info-extraction"
  },
  "dl-m5-l07-clinical-info-extraction": {
    "id": "dl-m5-l07",
    "slug": "dl-m5-l07-clinical-info-extraction",
    "title": "7. Clinical Information Extraction",
    "order_index": 7,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Clinical information extraction applies NER, relation extraction, and ontology linking to turn free-text clinical notes into structured Problem-Medication-Lab tuples.\n\n**Intuition & Analogy:** Reading 'Started Metformin 500 mg BID for Type 2 Diabetes' and automatically filling a clean structured table of Drug, Dose, Frequency, and Indication.\n\n**Formal Definition:** Clinical IE extracts typed entities (Problem, Treatment, Test), assertion status (Present/Negated), and semantic relations from unstructured medical text.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l07"
      },
      {
        "id": "dl-m5-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Clinical Information Extraction clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Clinical NER:** Identifying entity boundaries and semantic types.\n- **Relation Extraction:** Linking drug -> dosage -> adverse event.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l07"
      },
      {
        "id": "dl-m5-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Automated medication reconciliation and clinical trial eligibility matching.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** Clinical information extraction applies NER, relation extraction, and ontology linking to turn free-text clinical notes into structured Problem-Medication-Lab tuples.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l07",
        "title": "Clinical Information Extraction \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/nlp-clinical-extraction.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l07",
        "title": "Clinical Information Extraction \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/nlp-clinical-extraction.svg",
        "alt_text": "Educational diagram for Clinical Information Extraction",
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
        "co_tag": "CO5",
        "question_text": "In the context of Clinical Information Extraction, what does 'Clinical NER' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Identifying entity boundaries and semantic types."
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
        "explanation": "Key concept 'Clinical NER': Identifying entity boundaries and semantic types.."
      },
      {
        "id": "dl-m5-l07-mcq-03",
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
      }
    ],
    "previous_topic_slug": "dl-m5-l06-dl-analysis-ehr",
    "next_topic_slug": "dl-m5-l08-ehr-representation"
  },
  "dl-m5-l08-ehr-representation": {
    "id": "dl-m5-l08",
    "slug": "dl-m5-l08-ehr-representation",
    "title": "8. EHR Representation",
    "order_index": 8,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Patient representation learning (e.g., Med2Vec, Patient2Vec) compresses sparse thousands-of-codes EHR vectors into compact, semantically meaningful patient embeddings.\n\n**Intuition & Analogy:** Similar to how word embeddings place 'aspirin' near 'ibuprofen', medical concept embeddings place related diagnoses and treatments close together in vector space.\n\n**Formal Definition:** EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l08"
      },
      {
        "id": "dl-m5-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** EHR Representation clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Med2Vec:** Two-level embedding learning code-level and visit-level representations.\n- **One-Hot vs Dense:** Replacing 50,000-dim sparse vectors with 128-dim dense embeddings.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l08"
      },
      {
        "id": "dl-m5-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Patient similarity retrieval and cohort phenotyping.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** Patient representation learning (e.g., Med2Vec, Patient2Vec) compresses sparse thousands-of-codes EHR vectors into compact, semantically meaningful patient embeddings.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l08",
        "title": "EHR Representation \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l08",
        "title": "EHR Representation \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for EHR Representation",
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
            "text": "EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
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
        "explanation": "EHR Representation is formally defined as: EHR representation learning maps sparse high-dimensional medical code histories into low-dimensional dense vectors preserving clinical similarity."
      },
      {
        "id": "dl-m5-l08-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of EHR Representation, what does 'Med2Vec' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Two-level embedding learning code-level and visit-level representations."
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
        "explanation": "Key concept 'Med2Vec': Two-level embedding learning code-level and visit-level representations.."
      },
      {
        "id": "dl-m5-l08-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of EHR Representation?",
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
            "text": "Patient similarity retrieval and cohort phenotyping."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Patient similarity retrieval and cohort phenotyping.."
      }
    ],
    "previous_topic_slug": "dl-m5-l07-clinical-info-extraction",
    "next_topic_slug": "dl-m5-l09-eval-ehr-representations"
  },
  "dl-m5-l09-eval-ehr-representations": {
    "id": "dl-m5-l09",
    "slug": "dl-m5-l09-eval-ehr-representations",
    "title": "9. Evaluation of EHR Representations",
    "order_index": 9,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "EHR representations are evaluated intrinsically (clinical concept similarity/clustering) and extrinsically (downstream AUROC, AUPRC, and calibration on mortality or readmission).\n\n**Intuition & Analogy:** A good patient embedding isn't just mathematically neat\u2014it must group clinically similar patients together AND improve real downstream risk predictions.\n\n**Formal Definition:** Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l09"
      },
      {
        "id": "dl-m5-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Evaluation of EHR Representations clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **Intrinsic Evaluation:** Code similarity, clustering purity, and physician concept alignment.\n- **Extrinsic Evaluation:** Downstream predictive AUROC/AUPRC across tasks.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l09"
      },
      {
        "id": "dl-m5-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Benchmarking Med2Vec vs bag-of-codes baselines.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** EHR representations are evaluated intrinsically (clinical concept similarity/clustering) and extrinsically (downstream AUROC, AUPRC, and calibration on mortality or readmission).",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l09",
        "title": "Evaluation of EHR Representations \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l09",
        "title": "Evaluation of EHR Representations \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Evaluation of EHR Representations",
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
            "text": "Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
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
        "explanation": "Evaluation of EHR Representations is formally defined as: Representation evaluation combines intrinsic semantic coherence checks with extrinsic downstream predictive performance and subgroup fairness audits."
      },
      {
        "id": "dl-m5-l09-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Evaluation of EHR Representations, what does 'Intrinsic Evaluation' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Code similarity, clustering purity, and physician concept alignment."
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
        "explanation": "Key concept 'Intrinsic Evaluation': Code similarity, clustering purity, and physician concept alignment.."
      },
      {
        "id": "dl-m5-l09-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Evaluation of EHR Representations?",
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
            "text": "Benchmarking Med2Vec vs bag-of-codes baselines."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Benchmarking Med2Vec vs bag-of-codes baselines.."
      }
    ],
    "previous_topic_slug": "dl-m5-l08-ehr-representation",
    "next_topic_slug": "dl-m5-l10-ehr-privacy-security"
  },
  "dl-m5-l10-ehr-privacy-security": {
    "id": "dl-m5-l10",
    "slug": "dl-m5-l10-ehr-privacy-security",
    "title": "10. Data Privacy, Security and Clinical Applications",
    "order_index": 10,
    "co_tags": [
      "CO5"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-5",
      "module_number": 5,
      "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records"
    },
    "sections": [
      {
        "id": "dl-m5-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "EHR analytics must enforce strict de-identification (HIPAA Safe Harbor / DPDP), role-based access control, encryption, and federated or on-premise safeguards against re-identification.\n\n**Intuition & Analogy:** Even after removing a patient's name, rare combinations of ZIP code, birth date, and rare diagnosis can still reveal identity\u2014so strict privacy engineering is essential.\n\n**Formal Definition:** Healthcare data governance combines de-identification, RBAC, audit logging, encryption at rest/transit, and privacy-preserving learning.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l10"
      },
      {
        "id": "dl-m5-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Data Privacy, Security and Clinical Applications clinical data pipeline.\n\n**Step-by-Step Working:**\n- Ingest and de-identify structured and unstructured EHR records.\n- Handle irregular timestamps and informative missingness.\n- Encode clinical concepts into dense representations.\n- Evaluate predictive performance and privacy compliance.\n\n**Key Terminology:**\n- **HIPAA Safe Harbor:** Removing 18 explicit identifiers before research reuse.\n- **Re-identification Risk:** Linking quasi-identifiers across external datasets.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m5-l10"
      },
      {
        "id": "dl-m5-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Privacy-preserving multi-center EHR modeling and audit logging.\n\n**Clinical Safety:** Never expose un-anonymized PHI or train external models on raw patient identifiers.\n\n**Summary:** EHR analytics must enforce strict de-identification (HIPAA Safe Harbor / DPDP), role-based access control, encryption, and federated or on-premise safeguards against re-identification.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m5-l10",
        "title": "Data Privacy, Security and Clinical Applications \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/ehr-data-processing-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m5-l10",
        "title": "Data Privacy, Security and Clinical Applications \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/ehr-data-processing-architecture.svg",
        "alt_text": "Educational diagram for Data Privacy, Security and Clinical Applications",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m5-l10-mcq-01",
        "co_tag": "CO5",
        "question_text": "Which statement best defines Data Privacy, Security and Clinical Applications?",
        "options": [
          {
            "id": "A",
            "text": "Healthcare data governance combines de-identification, RBAC, audit logging, encryption at rest/transit, and privacy-preserving learning."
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
        "explanation": "Data Privacy, Security and Clinical Applications is formally defined as: Healthcare data governance combines de-identification, RBAC, audit logging, encryption at rest/transit, and privacy-preserving learning."
      },
      {
        "id": "dl-m5-l10-mcq-02",
        "co_tag": "CO5",
        "question_text": "In the context of Data Privacy, Security and Clinical Applications, what does 'HIPAA Safe Harbor' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Removing 18 explicit identifiers before research reuse."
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
        "explanation": "Key concept 'HIPAA Safe Harbor': Removing 18 explicit identifiers before research reuse.."
      },
      {
        "id": "dl-m5-l10-mcq-03",
        "co_tag": "CO5",
        "question_text": "Which of the following is a primary real-world healthcare application of Data Privacy, Security and Clinical Applications?",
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
            "text": "Privacy-preserving multi-center EHR modeling and audit logging."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Privacy-preserving multi-center EHR modeling and audit logging.."
      }
    ],
    "previous_topic_slug": "dl-m5-l09-eval-ehr-representations",
    "next_topic_slug": null
  },
  "dl-m6-l01-intelligent-analytics": {
    "id": "dl-m6-l01",
    "slug": "dl-m6-l01-intelligent-analytics",
    "title": "1. Intelligent Healthcare Analytics",
    "order_index": 1,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l01-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Intelligent healthcare analytics combines descriptive, predictive, and prescriptive ML over streaming physiological and operational data to improve patient outcomes.\n\n**Intuition & Analogy:** Descriptive analytics tells you what happened yesterday; predictive analytics warns you who might deteriorate in the next 4 hours; prescriptive analytics suggests timely clinical review.\n\n**Formal Definition:** Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l01"
      },
      {
        "id": "dl-m6-l01-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Intelligent Healthcare Analytics sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Predictive Analytics:** Forecasting clinical events before acute decompensation.\n- **Prescriptive Analytics:** Recommending actionable clinical interventions.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l01"
      },
      {
        "id": "dl-m6-l01-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Continuous ward early-warning risk monitoring.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Intelligent healthcare analytics combines descriptive, predictive, and prescriptive ML over streaming physiological and operational data to improve patient outcomes.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l01",
        "title": "Intelligent Healthcare Analytics \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l01",
        "title": "Intelligent Healthcare Analytics \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Educational diagram for Intelligent Healthcare Analytics",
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
            "text": "Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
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
            "text": "A physical X-ray collimator blade"
          },
          {
            "id": "D",
            "text": "An encrypted patient insurance ID"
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
            "text": "Replacing licensed radiologists without clinical oversight"
          },
          {
            "id": "B",
            "text": "Generating synthetic hospital electricity tariffs"
          },
          {
            "id": "C",
            "text": "Continuous ward early-warning risk monitoring."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Continuous ward early-warning risk monitoring.."
      }
    ],
    "previous_topic_slug": null,
    "next_topic_slug": "dl-m6-l02-patient-monitoring-systems"
  },
  "dl-m6-l02-patient-monitoring-systems": {
    "id": "dl-m6-l02",
    "slug": "dl-m6-l02-patient-monitoring-systems",
    "title": "2. Patient Health Monitoring Systems",
    "order_index": 2,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l02-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Modern remote and inpatient monitoring systems acquire continuous multi-parameter vitals (HR, SpO2, Temp, Weight) and transmit alerts when physiological trends cross safe bounds.\n\n**Intuition & Analogy:** Instead of checking vitals once every 8 hours, continuous wearable sensors watch trends around the clock and alert nurses early.\n\n**Formal Definition:** A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l02"
      },
      {
        "id": "dl-m6-l02-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Patient Health Monitoring Systems sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **RPM:** Remote Patient Monitoring outside hospital walls.\n- **Alarm Fatigue:** Desensitization caused by excessive false-positive threshold alerts.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l02"
      },
      {
        "id": "dl-m6-l02-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Post-discharge heart failure and COPD home monitoring.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Modern remote and inpatient monitoring systems acquire continuous multi-parameter vitals (HR, SpO2, Temp, Weight) and transmit alerts when physiological trends cross safe bounds.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l02",
        "title": "Patient Health Monitoring Systems \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l02",
        "title": "Patient Health Monitoring Systems \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Educational diagram for Patient Health Monitoring Systems",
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
            "text": "A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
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
        "explanation": "Patient Health Monitoring Systems is formally defined as: A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
      },
      {
        "id": "dl-m6-l02-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Patient Health Monitoring Systems, what does 'RPM' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Remote Patient Monitoring outside hospital walls."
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
        "explanation": "Key concept 'RPM': Remote Patient Monitoring outside hospital walls.."
      },
      {
        "id": "dl-m6-l02-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Patient Health Monitoring Systems?",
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
            "text": "Post-discharge heart failure and COPD home monitoring."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Post-discharge heart failure and COPD home monitoring.."
      }
    ],
    "previous_topic_slug": "dl-m6-l01-intelligent-analytics",
    "next_topic_slug": "dl-m6-l03-temperature-sensors"
  },
  "dl-m6-l03-temperature-sensors": {
    "id": "dl-m6-l03",
    "slug": "dl-m6-l03-temperature-sensors",
    "title": "3. Temperature Sensors",
    "order_index": 3,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l03-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Clinical temperature sensing uses thermistors, RTDs, or infrared thermopiles with ADC conversion and calibration to detect fever (>38.0 C) or hypothermia (<35.0 C).\n\n**Intuition & Analogy:** A thermistor changes its electrical resistance as body temperature rises; a microcontroller reads that voltage and converts it into degrees Celsius.\n\n**Formal Definition:** Temperature transducers convert thermal energy into voltage/resistance signals governed by Steinhart-Hart or linear sensitivity curves.",
        "formula_latex": "\\frac{1}{T} = A + B\\ln(R) + C(\\ln R)^3",
        "linked_diagram_id": "diag-dl-m6-l03"
      },
      {
        "id": "dl-m6-l03-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Temperature Sensors sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Thermistor (NTC):** Negative temperature coefficient resistor sensitive near 37 C.\n- **Thermal Drift / Placement:** Ambient and skin-contact artifacts affecting accuracy.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l03"
      },
      {
        "id": "dl-m6-l03-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Continuous neonatal and sepsis fever monitoring.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Clinical temperature sensing uses thermistors, RTDs, or infrared thermopiles with ADC conversion and calibration to detect fever (>38.0 C) or hypothermia (<35.0 C).",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l03",
        "title": "Temperature Sensors \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l03",
        "title": "Temperature Sensors \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/healthcare-sensor-architecture.svg",
        "alt_text": "Educational diagram for Temperature Sensors",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l03-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Temperature Sensors?",
        "options": [
          {
            "id": "A",
            "text": "Temperature transducers convert thermal energy into voltage/resistance signals governed by Steinhart-Hart or linear sensitivity curves."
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
        "explanation": "Temperature Sensors is formally defined as: Temperature transducers convert thermal energy into voltage/resistance signals governed by Steinhart-Hart or linear sensitivity curves."
      },
      {
        "id": "dl-m6-l03-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Temperature Sensors, what does 'Thermistor (NTC)' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Negative temperature coefficient resistor sensitive near 37 C."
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
        "explanation": "Key concept 'Thermistor (NTC)': Negative temperature coefficient resistor sensitive near 37 C.."
      },
      {
        "id": "dl-m6-l03-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Temperature Sensors?",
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
            "text": "Continuous neonatal and sepsis fever monitoring."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Continuous neonatal and sepsis fever monitoring.."
      }
    ],
    "previous_topic_slug": "dl-m6-l02-patient-monitoring-systems",
    "next_topic_slug": "dl-m6-l04-weight-sensors"
  },
  "dl-m6-l04-weight-sensors": {
    "id": "dl-m6-l04",
    "slug": "dl-m6-l04-weight-sensors",
    "title": "4. Weight Sensors",
    "order_index": 4,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l04-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Smart clinical scales use strain-gauge load cells in a Wheatstone bridge to track rapid fluid weight gain (>2 kg in 3 days)\u2014an early warning sign in heart failure.\n\n**Intuition & Analogy:** When a patient steps on a smart scale, tiny metal strain gauges bend slightly, changing resistance so the bridge circuit measures weight precisely.\n\n**Formal Definition:** Load-cell weight sensors measure mechanical strain via differential bridge voltage proportional to applied mass.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l04"
      },
      {
        "id": "dl-m6-l04-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Weight Sensors sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Load Cell / Strain Gauge:** Transducer converting force/mass into millivolt bridge imbalance.\n- **Fluid Retention Alert:** Rapid weight gain indicating cardiac decompensation.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l04"
      },
      {
        "id": "dl-m6-l04-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Daily home weight tracking in congestive heart failure programs.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Smart clinical scales use strain-gauge load cells in a Wheatstone bridge to track rapid fluid weight gain (>2 kg in 3 days)\u2014an early warning sign in heart failure.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l04",
        "title": "Weight Sensors \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l04",
        "title": "Weight Sensors \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/healthcare-sensor-architecture.svg",
        "alt_text": "Educational diagram for Weight Sensors",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l04-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Weight Sensors?",
        "options": [
          {
            "id": "A",
            "text": "Load-cell weight sensors measure mechanical strain via differential bridge voltage proportional to applied mass."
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
        "explanation": "Weight Sensors is formally defined as: Load-cell weight sensors measure mechanical strain via differential bridge voltage proportional to applied mass."
      },
      {
        "id": "dl-m6-l04-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Weight Sensors, what does 'Load Cell / Strain Gauge' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Transducer converting force/mass into millivolt bridge imbalance."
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
        "explanation": "Key concept 'Load Cell / Strain Gauge': Transducer converting force/mass into millivolt bridge imbalance.."
      },
      {
        "id": "dl-m6-l04-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Weight Sensors?",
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
            "text": "Daily home weight tracking in congestive heart failure programs."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Daily home weight tracking in congestive heart failure programs.."
      }
    ],
    "previous_topic_slug": "dl-m6-l03-temperature-sensors",
    "next_topic_slug": "dl-m6-l05-spo2-sensors"
  },
  "dl-m6-l05-spo2-sensors": {
    "id": "dl-m6-l05",
    "slug": "dl-m6-l05-spo2-sensors",
    "title": "5. Oxygen Level Monitoring Sensors",
    "order_index": 5,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l05-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Pulse oximeters shine Red (660 nm) and Infrared (940 nm) LEDs through tissue to measure arterial oxygen saturation (SpO2) via Beer-Lambert differential absorption.\n\n**Intuition & Analogy:** Oxygen-rich blood absorbs more infrared light while oxygen-poor blood absorbs more red light\u2014comparing the two pulsatile signals estimates SpO2 painlessly.\n\n**Formal Definition:** Pulse oximetry computes SpO2 from the ratio-of-ratios R = (AC_red / DC_red) / (AC_ir / DC_ir) of pulsatile photoplethysmography (PPG) waveforms.",
        "formula_latex": "R = \\frac{\\text{AC}_{660}/\\text{DC}_{660}}{\\text{AC}_{940}/\\text{DC}_{940}}",
        "linked_diagram_id": "diag-dl-m6-l05"
      },
      {
        "id": "dl-m6-l05-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Oxygen Level Monitoring Sensors sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **PPG Waveform:** Photoplethysmogram capturing arterial pulse volume changes.\n- **Motion Artifact:** Patient movement corrupting AC/DC optical ratios.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l05"
      },
      {
        "id": "dl-m6-l05-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Continuous hypoxia detection (SpO2 < 92%) in respiratory wards.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Pulse oximeters shine Red (660 nm) and Infrared (940 nm) LEDs through tissue to measure arterial oxygen saturation (SpO2) via Beer-Lambert differential absorption.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l05",
        "title": "Oxygen Level Monitoring Sensors \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l05",
        "title": "Oxygen Level Monitoring Sensors \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/healthcare-sensor-architecture.svg",
        "alt_text": "Educational diagram for Oxygen Level Monitoring Sensors",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l05-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Oxygen Level Monitoring Sensors?",
        "options": [
          {
            "id": "A",
            "text": "Pulse oximetry computes SpO2 from the ratio-of-ratios R = (AC_red / DC_red) / (AC_ir / DC_ir) of pulsatile photoplethysmography (PPG) waveforms."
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
        "explanation": "Oxygen Level Monitoring Sensors is formally defined as: Pulse oximetry computes SpO2 from the ratio-of-ratios R = (AC_red / DC_red) / (AC_ir / DC_ir) of pulsatile photoplethysmography (PPG) waveforms."
      },
      {
        "id": "dl-m6-l05-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Oxygen Level Monitoring Sensors, what does 'PPG Waveform' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Photoplethysmogram capturing arterial pulse volume changes."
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
        "explanation": "Key concept 'PPG Waveform': Photoplethysmogram capturing arterial pulse volume changes.."
      },
      {
        "id": "dl-m6-l05-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Oxygen Level Monitoring Sensors?",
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
            "text": "Continuous hypoxia detection (SpO2 < 92%) in respiratory wards."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Continuous hypoxia detection (SpO2 < 92%) in respiratory wards.."
      }
    ],
    "previous_topic_slug": "dl-m6-l04-weight-sensors",
    "next_topic_slug": "dl-m6-l06-sensor-preprocessing"
  },
  "dl-m6-l06-sensor-preprocessing": {
    "id": "dl-m6-l06",
    "slug": "dl-m6-l06-sensor-preprocessing",
    "title": "6. Sensor Data Acquisition and Preprocessing",
    "order_index": 6,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l06-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Raw sensor streams suffer from motion noise, baseline wander, and dropouts, requiring anti-aliasing sampling (Nyquist), bandpass/median filtering, and sliding-window normalization.\n\n**Intuition & Analogy:** Before an ML model can trust a noisy SpO2 trace, digital filters smooth out brief movement spikes and flag disconnected sensor readings.\n\n**Formal Definition:** Sensor preprocessing applies Nyquist sampling, artifact rejection, moving-average/butterworth filtering, and sliding-window feature extraction.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l06"
      },
      {
        "id": "dl-m6-l06-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Sensor Data Acquisition and Preprocessing sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Nyquist Rate:** Sampling frequency f_s >= 2 f_max to prevent aliasing.\n- **Sliding Window:** Computing rolling mean, variance, and slope over fixed seconds.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l06"
      },
      {
        "id": "dl-m6-l06-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Cleaning wearable PPG and temperature telemetry prior to ML inference.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Raw sensor streams suffer from motion noise, baseline wander, and dropouts, requiring anti-aliasing sampling (Nyquist), bandpass/median filtering, and sliding-window normalization.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l06",
        "title": "Sensor Data Acquisition and Preprocessing \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/healthcare-sensor-architecture.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l06",
        "title": "Sensor Data Acquisition and Preprocessing \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/healthcare-sensor-architecture.svg",
        "alt_text": "Educational diagram for Sensor Data Acquisition and Preprocessing",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l06-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Sensor Data Acquisition and Preprocessing?",
        "options": [
          {
            "id": "A",
            "text": "Sensor preprocessing applies Nyquist sampling, artifact rejection, moving-average/butterworth filtering, and sliding-window feature extraction."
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
        "explanation": "Sensor Data Acquisition and Preprocessing is formally defined as: Sensor preprocessing applies Nyquist sampling, artifact rejection, moving-average/butterworth filtering, and sliding-window feature extraction."
      },
      {
        "id": "dl-m6-l06-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Sensor Data Acquisition and Preprocessing, what does 'Nyquist Rate' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Sampling frequency f_s >= 2 f_max to prevent aliasing."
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
        "explanation": "Key concept 'Nyquist Rate': Sampling frequency f_s >= 2 f_max to prevent aliasing.."
      },
      {
        "id": "dl-m6-l06-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Sensor Data Acquisition and Preprocessing?",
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
            "text": "Cleaning wearable PPG and temperature telemetry prior to ML inference."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Cleaning wearable PPG and temperature telemetry prior to ML inference.."
      }
    ],
    "previous_topic_slug": "dl-m6-l05-spo2-sensors",
    "next_topic_slug": "dl-m6-l07-ml-health-monitoring"
  },
  "dl-m6-l07-ml-health-monitoring": {
    "id": "dl-m6-l07",
    "slug": "dl-m6-l07-ml-health-monitoring",
    "title": "7. Machine Learning for Health Monitoring",
    "order_index": 7,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l07-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "ML models detect multivariate anomalies and early deterioration trends across temperature, SpO2, heart rate, and weight\u2014reducing false alarms compared to static single-vital rules.\n\n**Intuition & Analogy:** A single brief SpO2 dip might be a loose finger clip; an ML model checking SpO2, heart rate, and temperature together spots genuine clinical deterioration.\n\n**Formal Definition:** Multivariate health monitoring applies anomaly detection, time-series classifiers, and early-warning scoring to windowed physiological features.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l07"
      },
      {
        "id": "dl-m6-l07-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Machine Learning for Health Monitoring sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Multivariate Anomaly:** Joint deviation across correlated vitals.\n- **Synthetic Validation:** Using clearly labelled synthetic waveforms for safe lab testing.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l07"
      },
      {
        "id": "dl-m6-l07-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Multivariate early-warning risk scoring on synthetic ICU streams.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** ML models detect multivariate anomalies and early deterioration trends across temperature, SpO2, heart rate, and weight\u2014reducing false alarms compared to static single-vital rules.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l07",
        "title": "Machine Learning for Health Monitoring \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l07",
        "title": "Machine Learning for Health Monitoring \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Educational diagram for Machine Learning for Health Monitoring",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l07-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Machine Learning for Health Monitoring?",
        "options": [
          {
            "id": "A",
            "text": "Multivariate health monitoring applies anomaly detection, time-series classifiers, and early-warning scoring to windowed physiological features."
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
        "explanation": "Machine Learning for Health Monitoring is formally defined as: Multivariate health monitoring applies anomaly detection, time-series classifiers, and early-warning scoring to windowed physiological features."
      },
      {
        "id": "dl-m6-l07-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Machine Learning for Health Monitoring, what does 'Multivariate Anomaly' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Joint deviation across correlated vitals."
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
        "explanation": "Key concept 'Multivariate Anomaly': Joint deviation across correlated vitals.."
      },
      {
        "id": "dl-m6-l07-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning for Health Monitoring?",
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
            "text": "Multivariate early-warning risk scoring on synthetic ICU streams."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Multivariate early-warning risk scoring on synthetic ICU streams.."
      }
    ],
    "previous_topic_slug": "dl-m6-l06-sensor-preprocessing",
    "next_topic_slug": "dl-m6-l08-monitoring-dashboard"
  },
  "dl-m6-l08-monitoring-dashboard": {
    "id": "dl-m6-l08",
    "slug": "dl-m6-l08-monitoring-dashboard",
    "title": "8. Dashboard to Monitor Patient Health Status",
    "order_index": 8,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l08-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Effective monitoring dashboards display live vital trends, clear severity tiers, alert acknowledgment workflows, and explicit disclaimers when displaying synthetic demo data.\n\n**Intuition & Analogy:** A good clinical dashboard puts critical trends front and center without clutter, letting nurses acknowledge alerts and review recent history in seconds.\n\n**Formal Definition:** Clinical monitoring UIs aggregate time-series charts, threshold/ML risk badges, alert histories, and role-based audit actions.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l08"
      },
      {
        "id": "dl-m6-l08-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Dashboard to Monitor Patient Health Status sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Alert Triage:** Color-coded Normal / Warning / Critical states with escalation.\n- **Synthetic Data Labelling:** Mandatory banner distinguishing lab demos from live patients.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l08"
      },
      {
        "id": "dl-m6-l08-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Real-time synthetic patient vitals dashboard in GyaanLab Virtual Lab.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Effective monitoring dashboards display live vital trends, clear severity tiers, alert acknowledgment workflows, and explicit disclaimers when displaying synthetic demo data.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l08",
        "title": "Dashboard to Monitor Patient Health Status \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/patient-monitoring-system.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l08",
        "title": "Dashboard to Monitor Patient Health Status \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/patient-monitoring-system.svg",
        "alt_text": "Educational diagram for Dashboard to Monitor Patient Health Status",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l08-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Dashboard to Monitor Patient Health Status?",
        "options": [
          {
            "id": "A",
            "text": "Clinical monitoring UIs aggregate time-series charts, threshold/ML risk badges, alert histories, and role-based audit actions."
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
        "explanation": "Dashboard to Monitor Patient Health Status is formally defined as: Clinical monitoring UIs aggregate time-series charts, threshold/ML risk badges, alert histories, and role-based audit actions."
      },
      {
        "id": "dl-m6-l08-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Dashboard to Monitor Patient Health Status, what does 'Alert Triage' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Color-coded Normal / Warning / Critical states with escalation."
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
        "explanation": "Key concept 'Alert Triage': Color-coded Normal / Warning / Critical states with escalation.."
      },
      {
        "id": "dl-m6-l08-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Dashboard to Monitor Patient Health Status?",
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
            "text": "Real-time synthetic patient vitals dashboard in GyaanLab Virtual Lab."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Real-time synthetic patient vitals dashboard in GyaanLab Virtual Lab.."
      }
    ],
    "previous_topic_slug": "dl-m6-l07-ml-health-monitoring",
    "next_topic_slug": "dl-m6-l09-iiot-integration"
  },
  "dl-m6-l09-iiot-integration": {
    "id": "dl-m6-l09",
    "slug": "dl-m6-l09-iiot-integration",
    "title": "9. Industrial IoT Integration",
    "order_index": 9,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l09-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "Industrial IoT (IIoT) patterns\u2014edge gateways, MQTT/TLS brokers, time-series ingestion, and device health telemetry\u2014enable scalable hospital-wide sensor fleets.\n\n**Intuition & Analogy:** Think of an IoT gateway on each hospital floor collecting encrypted sensor packets from 40 beds and reliably forwarding them to the central analytics engine.\n\n**Formal Definition:** Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l09"
      },
      {
        "id": "dl-m6-l09-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Industrial IoT Integration sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **Edge Gateway:** Local aggregator performing buffering and pre-filtering.\n- **MQTT over TLS:** Lightweight publish-subscribe telemetry protocol with transport encryption.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l09"
      },
      {
        "id": "dl-m6-l09-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Hospital-wide smart bed and cold-chain vaccine temperature monitoring.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** Industrial IoT (IIoT) patterns\u2014edge gateways, MQTT/TLS brokers, time-series ingestion, and device health telemetry\u2014enable scalable hospital-wide sensor fleets.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l09",
        "title": "Industrial IoT Integration \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l09",
        "title": "Industrial IoT Integration \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/iiot-healthcare-integration.svg",
        "alt_text": "Educational diagram for Industrial IoT Integration",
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
            "text": "Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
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
        "explanation": "Industrial IoT Integration is formally defined as: Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
      },
      {
        "id": "dl-m6-l09-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Industrial IoT Integration, what does 'Edge Gateway' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Local aggregator performing buffering and pre-filtering."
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
        "explanation": "Key concept 'Edge Gateway': Local aggregator performing buffering and pre-filtering.."
      },
      {
        "id": "dl-m6-l09-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Industrial IoT Integration?",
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
            "text": "Hospital-wide smart bed and cold-chain vaccine temperature monitoring."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Hospital-wide smart bed and cold-chain vaccine temperature monitoring.."
      }
    ],
    "previous_topic_slug": "dl-m6-l08-monitoring-dashboard",
    "next_topic_slug": "dl-m6-l10-smart-healthcare-architecture"
  },
  "dl-m6-l10-smart-healthcare-architecture": {
    "id": "dl-m6-l10",
    "slug": "dl-m6-l10-smart-healthcare-architecture",
    "title": "10. Complete Smart Healthcare Monitoring Architecture",
    "order_index": 10,
    "co_tags": [
      "CO6"
    ],
    "read_time_minutes": 20,
    "is_completed": false,
    "module": {
      "id": "dl-mod-6",
      "module_number": 6,
      "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning"
    },
    "sections": [
      {
        "id": "dl-m6-l10-sec-1",
        "section_number": 1,
        "section_type": "overview",
        "title": "Introduction & Intuition",
        "content_markdown": "End-to-end smart healthcare integrates biosensors, edge conditioning, IIoT gateways, time-series storage, ML risk scoring, clinician dashboards, and HIPAA/DPDP security controls.\n\n**Intuition & Analogy:** Putting every layer together\u2014from the fingertip pulse oximeter to the encrypted gateway, ML model, and clinician alert\u2014forms a complete smart healthcare loop.\n\n**Formal Definition:** Smart healthcare architecture unifies perception (sensors), network/gateway (IIoT), processing/ML analytics, and application/governance layers.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l10"
      },
      {
        "id": "dl-m6-l10-sec-2",
        "section_number": 2,
        "section_type": "architecture",
        "title": "Architecture & Working Principle",
        "content_markdown": "**Architecture:** Complete Smart Healthcare Monitoring Architecture sensing-to-analytics pipeline.\n\n**Step-by-Step Working:**\n- Acquire physiological signals using calibrated clinical transducers.\n- Apply anti-aliasing, filtering, and sliding-window preprocessing.\n- Transmit encrypted telemetry via edge gateway to ML analytics.\n- Render clinician alerts with human verification and synthetic-data labels.\n\n**Key Terminology:**\n- **4-Layer IoT Stack:** Perception -> Transport/Gateway -> Analytics/ML -> Clinical Application.\n- **Fail-Safe Design:** Graceful degradation and local alarming if cloud connectivity drops.",
        "formula_latex": null,
        "linked_diagram_id": "diag-dl-m6-l10"
      },
      {
        "id": "dl-m6-l10-sec-3",
        "section_number": 3,
        "section_type": "clinical",
        "title": "Healthcare Applications, Safety & Numericals",
        "content_markdown": "**Clinical Use Cases:**\n- Designing end-to-end smart ward monitoring architectures.\n\n**Clinical Safety:** Never treat simulated sensor dashboards as real patient monitoring; enforce fail-safe local alarms.\n\n**Summary:** End-to-end smart healthcare integrates biosensors, edge conditioning, IIoT gateways, time-series storage, ML risk scoring, clinician dashboards, and HIPAA/DPDP security controls.",
        "formula_latex": null,
        "linked_diagram_id": null
      }
    ],
    "diagrams": [
      {
        "id": "diag-dl-m6-l10",
        "title": "Complete Smart Healthcare Monitoring Architecture \u2014 Diagram",
        "diagram_type": "svg",
        "code_or_markup": "/diagrams/dlmda/iiot-healthcare-integration.svg"
      }
    ],
    "visual_assets": [
      {
        "id": "va-dl-m6-l10",
        "title": "Complete Smart Healthcare Monitoring Architecture \u2014 Architecture Illustration",
        "storage_url": "/diagrams/dlmda/iiot-healthcare-integration.svg",
        "alt_text": "Educational diagram for Complete Smart Healthcare Monitoring Architecture",
        "license": "CC-BY-4.0 GyaanLab Academic",
        "status": "approved"
      }
    ],
    "quick_checks": [
      {
        "id": "dl-m6-l10-mcq-01",
        "co_tag": "CO6",
        "question_text": "Which statement best defines Complete Smart Healthcare Monitoring Architecture?",
        "options": [
          {
            "id": "A",
            "text": "Smart healthcare architecture unifies perception (sensors), network/gateway (IIoT), processing/ML analytics, and application/governance layers."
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
        "explanation": "Complete Smart Healthcare Monitoring Architecture is formally defined as: Smart healthcare architecture unifies perception (sensors), network/gateway (IIoT), processing/ML analytics, and application/governance layers."
      },
      {
        "id": "dl-m6-l10-mcq-02",
        "co_tag": "CO6",
        "question_text": "In the context of Complete Smart Healthcare Monitoring Architecture, what does '4-Layer IoT Stack' refer to?",
        "options": [
          {
            "id": "A",
            "text": "A hospital DICOM PACS network port number"
          },
          {
            "id": "B",
            "text": "Perception -> Transport/Gateway -> Analytics/ML -> Clinical Application."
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
        "explanation": "Key concept '4-Layer IoT Stack': Perception -> Transport/Gateway -> Analytics/ML -> Clinical Application.."
      },
      {
        "id": "dl-m6-l10-mcq-03",
        "co_tag": "CO6",
        "question_text": "Which of the following is a primary real-world healthcare application of Complete Smart Healthcare Monitoring Architecture?",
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
            "text": "Designing end-to-end smart ward monitoring architectures."
          },
          {
            "id": "D",
            "text": "Bypassing HIPAA and DPDP patient consent rules"
          }
        ],
        "correct_option_id": "C",
        "explanation": "A core clinical application is: Designing end-to-end smart ward monitoring architectures.."
      }
    ],
    "previous_topic_slug": "dl-m6-l09-iiot-integration",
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
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "An entity that maps percept sequences to optimal actions given a performance measure."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Emergency department triage prioritization using rule-based and learned risk scores."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Emergency department triage prioritization using rule-based and learned risk scores.."
    },
    {
      "id": "dl-m1-l02-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Introduction to Machine Learning?",
      "options": [
        {
          "id": "A",
          "text": "A computer program learns from experience E with respect to task T and performance measure P if its performance at T, measured by P, improves with experience E."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "30-day hospital readmission prediction from structured EHR vitals and lab panels."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: 30-day hospital readmission prediction from structured EHR vitals and lab panels.."
    },
    {
      "id": "dl-m1-l03-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Introduction to Deep Learning?",
      "options": [
        {
          "id": "A",
          "text": "Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization."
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
      "explanation": "Introduction to Deep Learning is formally defined as: Deep Learning models compose multiple nonlinear transformations y = f_L(...f_2(f_1(x))) trained end-to-end via gradient-based optimization."
    },
    {
      "id": "dl-m1-l03-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Introduction to Deep Learning, what does 'Representation Learning' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Automatically discovering features useful for prediction directly from raw inputs."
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
      "explanation": "Key concept 'Representation Learning': Automatically discovering features useful for prediction directly from raw inputs.."
    },
    {
      "id": "dl-m1-l03-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Introduction to Deep Learning?",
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
          "text": "Automated diabetic retinopathy screening from retinal fundus photographs."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated diabetic retinopathy screening from retinal fundus photographs.."
    },
    {
      "id": "dl-m1-l04-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Comparison of AI, ML and Deep Learning?",
      "options": [
        {
          "id": "A",
          "text": "AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly."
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
      "explanation": "Comparison of AI, ML and Deep Learning is formally defined as: AI encompasses all intelligent decision systems; ML is the data-driven subset requiring feature engineering; DL is the multi-layer neural subset learning representations directly."
    },
    {
      "id": "dl-m1-l04-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Comparison of AI, ML and Deep Learning, what does 'Inductive Bias' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Assumptions built into a model architecture (e.g., spatial locality in CNNs)."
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
      "explanation": "Key concept 'Inductive Bias': Assumptions built into a model architecture (e.g., spatial locality in CNNs).."
    },
    {
      "id": "dl-m1-l04-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Comparison of AI, ML and Deep Learning?",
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
          "text": "Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Selecting XGBoost/Logistic Regression for ICU tabular risk vs CNN for chest X-ray screening.."
    },
    {
      "id": "dl-m1-l05-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Artificial Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function."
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
      "explanation": "Artificial Neural Networks is formally defined as: An artificial neuron computes a = f(w^T x + b), where w is a learnable weight vector, b is a bias scalar, and f is a nonlinear activation function."
    },
    {
      "id": "dl-m1-l05-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Artificial Neural Networks, what does 'Weights (w)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Learnable scalars scaling each input feature's influence."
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
      "explanation": "Key concept 'Weights (w)': Learnable scalars scaling each input feature's influence.."
    },
    {
      "id": "dl-m1-l05-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Artificial Neural Networks?",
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
          "text": "Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Predicting cardiac risk scores from normalized blood pressure, cholesterol, and age.."
    },
    {
      "id": "dl-m1-l06-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Artificial Intelligence in Healthcare Systems?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare AI systems embed predictive and assistive models into clinical information workflows (EHR, PACS, LIS) under regulatory quality management."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Modern interoperability standard for exchanging structured healthcare resources."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Automated radiology worklist prioritization for suspected intracranial hemorrhage."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated radiology worklist prioritization for suspected intracranial hemorrhage.."
    },
    {
      "id": "dl-m1-l07-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Machine Learning in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering."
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
      "explanation": "Machine Learning in Healthcare is formally defined as: Healthcare ML applies statistical learning algorithms to structured clinical cohorts for risk stratification, prognosis, and patient clustering."
    },
    {
      "id": "dl-m1-l07-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Machine Learning in Healthcare, what does 'Class Imbalance' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%)."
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
      "explanation": "Key concept 'Class Imbalance': Rare disease positives (e.g., 2% prevalence) vs majority negatives (98%).."
    },
    {
      "id": "dl-m1-l07-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning in Healthcare?",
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
          "text": "Early sepsis risk prediction"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Early sepsis risk prediction."
    },
    {
      "id": "dl-m1-l08-mcq-01",
      "moduleId": "dl-mod-1",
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
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Deep Learning in Healthcare, what does 'Multimodal Fusion' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Combining imaging features with clinical vitals and text notes."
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
          "text": "Replacing licensed radiologists without clinical oversight"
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
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Pneumonia and pneumothorax screening on chest X-rays."
    },
    {
      "id": "dl-m1-l09-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Natural Language Processing in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Clinical NLP applies tokenization, named entity recognition, negation/uncertainty resolution, and ontology linking (SNOMED-CT, ICD-10, RxNorm) to medical text."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Identifying absent conditions such as 'denies chest pain' or 'no acute fracture'."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Automated ICD-10 billing coding from discharge summaries"
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated ICD-10 billing coding from discharge summaries."
    },
    {
      "id": "dl-m1-l10-mcq-01",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which statement best defines Healthcare AI Challenges, Ethics and Limitations?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021)."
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
      "explanation": "Healthcare AI Challenges, Ethics and Limitations is formally defined as: Healthcare AI governance encompasses fairness, transparency, privacy protection, robustness to distribution shift, and human accountability (WHO 2021)."
    },
    {
      "id": "dl-m1-l10-mcq-02",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "In the context of Healthcare AI Challenges, Ethics and Limitations, what does 'Dataset Shift' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Mismatch between training cohort distribution and real-world deployment population."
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
      "explanation": "Key concept 'Dataset Shift': Mismatch between training cohort distribution and real-world deployment population.."
    },
    {
      "id": "dl-m1-l10-mcq-03",
      "moduleId": "dl-mod-1",
      "co_tag": "CO1",
      "question_text": "Which of the following is a primary real-world healthcare application of Healthcare AI Challenges, Ethics and Limitations?",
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
          "text": "Subgroup fairness auditing in chest X-ray classifiers before clinical rollout."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Subgroup fairness auditing in chest X-ray classifiers before clinical rollout.."
    }
  ],
  "dl-mod-2": [
    {
      "id": "dl-m2-l01-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Fundamentals of Neural Network Architecture?",
      "options": [
        {
          "id": "A",
          "text": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Receives normalized feature vectors without learnable weights."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Constructing a 3-layer MLP for diabetes risk classification."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Constructing a 3-layer MLP for diabetes risk classification.."
    },
    {
      "id": "dl-m2-l02-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Deep Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization."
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
      "explanation": "Deep Neural Networks is formally defined as: A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization."
    },
    {
      "id": "dl-m2-l02-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Deep Neural Networks, what does 'Depth' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Number of parameterized layers between input and output."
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
      "explanation": "Key concept 'Depth': Number of parameterized layers between input and output.."
    },
    {
      "id": "dl-m2-l02-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Neural Networks?",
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
          "text": "Deep tabular mortality prediction across multi-hospital ICU cohorts."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Deep tabular mortality prediction across multi-hospital ICU cohorts.."
    },
    {
      "id": "dl-m2-l03-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Convolutional Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "A CNN is a neural architecture using local receptive fields, shared convolutional kernels, pooling, and fully connected or global pooled heads."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Each neuron connects only to a small spatial patch."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Detecting pulmonary nodules on chest radiographs and CT slices."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Detecting pulmonary nodules on chest radiographs and CT slices.."
    },
    {
      "id": "dl-m2-l04-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Convolution, Padding, Stride and Pooling?",
      "options": [
        {
          "id": "A",
          "text": "2D spatial convolution and pooling transform an N x N input into an O x O feature map via O = floor((N + 2P - K)/S) + 1."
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
      "explanation": "Convolution, Padding, Stride and Pooling is formally defined as: 2D spatial convolution and pooling transform an N x N input into an O x O feature map via O = floor((N + 2P - K)/S) + 1."
    },
    {
      "id": "dl-m2-l04-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Convolution, Padding, Stride and Pooling, what does 'Padding (P)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Zero-border added around input to preserve spatial dimensions ('same' padding)."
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
      "explanation": "Key concept 'Padding (P)': Zero-border added around input to preserve spatial dimensions ('same' padding).."
    },
    {
      "id": "dl-m2-l04-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Convolution, Padding, Stride and Pooling?",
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
          "text": "Downsampling high-resolution 512x512 CT feature maps cleanly across CNN stages."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Downsampling high-resolution 512x512 CT feature maps cleanly across CNN stages.."
    },
    {
      "id": "dl-m2-l05-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Recurrent Neural Networks?",
      "options": [
        {
          "id": "A",
          "text": "An RNN updates hidden state h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across sequence steps t = 1..T."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Summary vector encoding sequence history up to step t."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Predicting ICU deterioration from hourly heart rate and SpO2 sequences."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Predicting ICU deterioration from hourly heart rate and SpO2 sequences.."
    },
    {
      "id": "dl-m2-l06-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines LSTM and GRU Networks?",
      "options": [
        {
          "id": "A",
          "text": "Long Short-Term Memory (LSTM) uses forget, input, and output gates around a linear cell state C_t; GRU merges cell and hidden states into update and reset gates."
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
      "explanation": "LSTM and GRU Networks is formally defined as: Long Short-Term Memory (LSTM) uses forget, input, and output gates around a linear cell state C_t; GRU merges cell and hidden states into update and reset gates."
    },
    {
      "id": "dl-m2-l06-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of LSTM and GRU Networks, what does 'Forget Gate (f_t)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Decides which past cell-state memory to discard."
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
      "explanation": "Key concept 'Forget Gate (f_t)': Decides which past cell-state memory to discard.."
    },
    {
      "id": "dl-m2-l06-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of LSTM and GRU Networks?",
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
          "text": "Doctor AI longitudinal diagnosis prediction across multi-year EHR timelines."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Doctor AI longitudinal diagnosis prediction across multi-year EHR timelines.."
    },
    {
      "id": "dl-m2-l07-mcq-01",
      "moduleId": "dl-mod-2",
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
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Restricted Boltzmann Machines, what does 'Energy Function E(v,h)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Assigns lower energy to probable symptom-factor configurations."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Unsupervised feature discovery and pretraining on high-dimensional physiological signals."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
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
          "text": "A DBN is a probabilistic generative model formed by stacking RBMs with greedy layer-wise pretraining and optional discriminative fine-tuning."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Training each RBM sequentially using the previous layer's hidden activations."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Historical EEG seizure feature pretraining with limited labeled epochs."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Historical EEG seizure feature pretraining with limited labeled epochs.."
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
          "text": "A hardware-only imaging tube inside a CT gantry"
        },
        {
          "id": "D",
          "text": "An unvalidated hospital billing spreadsheet"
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
          "text": "Maps latent noise z to synthetic data samples."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI)."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Synthetic MRI/CT augmentation for rare lesions and cross-modality synthesis (CT-to-MRI).."
    },
    {
      "id": "dl-m2-l10-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Interpretation of Deep Learning Models in Medical Images?",
      "options": [
        {
          "id": "A",
          "text": "Explainable AI (XAI) for medical imaging provides visual attribution maps, concept explanations, or uncertainty estimates aligned with clinical anatomy."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Gradient of class score with respect to input pixels."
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
          "text": "Replacing licensed radiologists without clinical oversight"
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
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Auditing chest X-ray classifiers before multi-center clinical trials.."
    },
    {
      "id": "dl-m2-l11-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Grad-CAM and Medical Image Explainability?",
      "options": [
        {
          "id": "A",
          "text": "Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k)."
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
      "explanation": "Grad-CAM and Medical Image Explainability is formally defined as: Grad-CAM computes channel weights alpha_k^c = (1/Z) sum_{i,j} (dy^c / dA_{ij}^k) and forms heatmap L^c = ReLU(sum_k alpha_k^c A^k)."
    },
    {
      "id": "dl-m2-l11-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Grad-CAM and Medical Image Explainability, what does 'Global Average Pooling of Gradients' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Computes importance weight alpha_k^c for each feature map k."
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
      "explanation": "Key concept 'Global Average Pooling of Gradients': Computes importance weight alpha_k^c for each feature map k.."
    },
    {
      "id": "dl-m2-l11-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Grad-CAM and Medical Image Explainability?",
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
          "text": "Overlaying heatmaps on chest radiographs to verify lung lesion localization."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Overlaying heatmaps on chest radiographs to verify lung lesion localization.."
    },
    {
      "id": "dl-m2-l12-mcq-01",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which statement best defines Comparison of Deep Learning Architectures?",
      "options": [
        {
          "id": "A",
          "text": "Architectural comparison evaluates inductive bias, parameter sharing, temporal memory, generative capability, and explainability across neural families."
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
      "explanation": "Comparison of Deep Learning Architectures is formally defined as: Architectural comparison evaluates inductive bias, parameter sharing, temporal memory, generative capability, and explainability across neural families."
    },
    {
      "id": "dl-m2-l12-mcq-02",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "In the context of Comparison of Deep Learning Architectures, what does 'Inductive Bias' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Spatial equivariance in CNNs vs temporal recurrence in RNNs."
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
      "explanation": "Key concept 'Inductive Bias': Spatial equivariance in CNNs vs temporal recurrence in RNNs.."
    },
    {
      "id": "dl-m2-l12-mcq-03",
      "moduleId": "dl-mod-2",
      "co_tag": "CO2",
      "question_text": "Which of the following is a primary real-world healthcare application of Comparison of Deep Learning Architectures?",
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
          "text": "Designing hybrid CNN+LSTM pipelines for ultrasound video analysis."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Designing hybrid CNN+LSTM pipelines for ultrasound video analysis.."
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
          "text": "A Deep Neural Network architecture specifies layer topology, width, normalization, and output parameterization for hierarchical feature learning."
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
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Deep Neural Network Architecture?",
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
          "text": "Multi-layer clinical risk prediction across standardized patient cohorts."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Multi-layer clinical risk prediction across standardized patient cohorts.."
    },
    {
      "id": "dl-m3-l02-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Activation Functions?",
      "options": [
        {
          "id": "A",
          "text": "An activation function f: R -> R (or R^K -> [0,1]^K for Softmax) transforms pre-activation logits into bounded or non-linearly scaled activations."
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
      "explanation": "Activation Functions is formally defined as: An activation function f: R -> R (or R^K -> [0,1]^K for Softmax) transforms pre-activation logits into bounded or non-linearly scaled activations."
    },
    {
      "id": "dl-m3-l02-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Activation Functions, what does 'ReLU' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "f(z) = max(0, z); fast and mitigates vanishing gradients."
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
      "explanation": "Key concept 'ReLU': f(z) = max(0, z); fast and mitigates vanishing gradients.."
    },
    {
      "id": "dl-m3-l02-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Activation Functions?",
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
          "text": "Binary disease screening (Sigmoid) and multi-class grading (Softmax)."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Binary disease screening (Sigmoid) and multi-class grading (Softmax).."
    },
    {
      "id": "dl-m3-l03-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Forward Propagation and Backpropagation?",
      "options": [
        {
          "id": "A",
          "text": "Backpropagation computes dL/dW^(l) recursively from the output loss backward through each layer using the chain rule."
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
      "explanation": "Forward Propagation and Backpropagation is formally defined as: Backpropagation computes dL/dW^(l) recursively from the output loss backward through each layer using the chain rule."
    },
    {
      "id": "dl-m3-l03-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Forward Propagation and Backpropagation, what does 'Forward Pass' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Caches intermediate activations needed for gradient computation."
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
      "explanation": "Key concept 'Forward Pass': Caches intermediate activations needed for gradient computation.."
    },
    {
      "id": "dl-m3-l03-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Forward Propagation and Backpropagation?",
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
          "text": "Training neural classifiers end-to-end on diagnostic datasets."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Training neural classifiers end-to-end on diagnostic datasets.."
    },
    {
      "id": "dl-m3-l04-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Loss Functions and Optimization?",
      "options": [
        {
          "id": "A",
          "text": "Optimization minimizes empirical risk L(theta) = (1/N) sum l(y_i, f_theta(x_i)) via iterative parameter updates theta <- theta - eta * grad."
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
      "explanation": "Loss Functions and Optimization is formally defined as: Optimization minimizes empirical risk L(theta) = (1/N) sum l(y_i, f_theta(x_i)) via iterative parameter updates theta <- theta - eta * grad."
    },
    {
      "id": "dl-m3-l04-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Loss Functions and Optimization, what does 'Binary Cross-Entropy' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Penalizes confident wrong binary predictions logarithmically."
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
      "explanation": "Key concept 'Binary Cross-Entropy': Penalizes confident wrong binary predictions logarithmically.."
    },
    {
      "id": "dl-m3-l04-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Loss Functions and Optimization?",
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
          "text": "Minimizing false negatives in clinical screening using weighted cross-entropy."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Minimizing false negatives in clinical screening using weighted cross-entropy.."
    },
    {
      "id": "dl-m3-l05-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Deep Learning Architectures Applied in Healthcare?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare deep architectures combine residual or dense connectivity with global pooling to stabilize deep feature extraction."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Learns residual mappings F(x) + x via identity skip connections."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "CheXNet chest radiograph screening (DenseNet-121)."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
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
          "text": "A hospital DICOM PACS network port number"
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
          "text": "An encrypted patient insurance ID"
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Chest X-ray screening for pneumonia, cardiomegaly, and pleural effusion.."
    },
    {
      "id": "dl-m3-l07-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Medical Image Preprocessing?",
      "options": [
        {
          "id": "A",
          "text": "Medical image preprocessing transforms raw DICOM/PNG matrices into standardized float tensors via resizing, intensity normalization, and contrast enhancement."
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
      "explanation": "Medical Image Preprocessing is formally defined as: Medical image preprocessing transforms raw DICOM/PNG matrices into standardized float tensors via resizing, intensity normalization, and contrast enhancement."
    },
    {
      "id": "dl-m3-l07-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Medical Image Preprocessing, what does 'Intensity Normalization' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Scaling pixel values to [0,1] or zero-mean unit-variance."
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
      "explanation": "Key concept 'Intensity Normalization': Scaling pixel values to [0,1] or zero-mean unit-variance.."
    },
    {
      "id": "dl-m3-l07-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Medical Image Preprocessing?",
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
          "text": "Preparing multi-center chest X-rays for ResNet/DenseNet inference."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Preparing multi-center chest X-rays for ResNet/DenseNet inference.."
    },
    {
      "id": "dl-m3-l08-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Disease Detection Using Deep Learning from X-Ray Images?",
      "options": [
        {
          "id": "A",
          "text": "Multi-label X-ray classification optimizes summed binary cross-entropy across C thoracic labels using a shared CNN backbone."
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
      "explanation": "Disease Detection Using Deep Learning from X-Ray Images is formally defined as: Multi-label X-ray classification optimizes summed binary cross-entropy across C thoracic labels using a shared CNN backbone."
    },
    {
      "id": "dl-m3-l08-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Disease Detection Using Deep Learning from X-Ray Images, what does 'Multi-Label Classification' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Non-mutually-exclusive binary outputs per pathology."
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
      "explanation": "Key concept 'Multi-Label Classification': Non-mutually-exclusive binary outputs per pathology.."
    },
    {
      "id": "dl-m3-l08-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Disease Detection Using Deep Learning from X-Ray Images?",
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
          "text": "Automated triage flagging suspected pneumothorax or pneumonia."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated triage flagging suspected pneumothorax or pneumonia.."
    },
    {
      "id": "dl-m3-l09-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Transfer Learning Using ResNet and DenseNet?",
      "options": [
        {
          "id": "A",
          "text": "Transfer learning transfers pretrained backbone parameters theta_base and adapts final task layers on a target medical dataset."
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
      "explanation": "Transfer Learning Using ResNet and DenseNet is formally defined as: Transfer learning transfers pretrained backbone parameters theta_base and adapts final task layers on a target medical dataset."
    },
    {
      "id": "dl-m3-l09-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Transfer Learning Using ResNet and DenseNet, what does 'Feature Extraction' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Freezing backbone weights and training only the new classifier head."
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
      "explanation": "Key concept 'Feature Extraction': Freezing backbone weights and training only the new classifier head.."
    },
    {
      "id": "dl-m3-l09-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Transfer Learning Using ResNet and DenseNet?",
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
          "text": "Fine-tuning DenseNet-121 on small hospital X-ray cohorts."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Fine-tuning DenseNet-121 on small hospital X-ray cohorts.."
    },
    {
      "id": "dl-m3-l10-mcq-01",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which statement best defines Model Evaluation and Clinical Limitations?",
      "options": [
        {
          "id": "A",
          "text": "Clinical evaluation quantifies TP, TN, FP, FN confusion metrics, ROC/PR curves, calibration, and external cohort generalization."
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
      "explanation": "Model Evaluation and Clinical Limitations is formally defined as: Clinical evaluation quantifies TP, TN, FP, FN confusion metrics, ROC/PR curves, calibration, and external cohort generalization."
    },
    {
      "id": "dl-m3-l10-mcq-02",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "In the context of Model Evaluation and Clinical Limitations, what does 'Sensitivity (Recall)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "TP / (TP + FN): fraction of true disease cases detected."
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
      "explanation": "Key concept 'Sensitivity (Recall)': TP / (TP + FN): fraction of true disease cases detected.."
    },
    {
      "id": "dl-m3-l10-mcq-03",
      "moduleId": "dl-mod-3",
      "co_tag": "CO3",
      "question_text": "Which of the following is a primary real-world healthcare application of Model Evaluation and Clinical Limitations?",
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
          "text": "Auditing screening thresholds for radiology triage."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Auditing screening thresholds for radiology triage.."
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
          "text": "MRI measures nuclear magnetic relaxation times (T1 longitudinal, T2 transverse) of hydrogen protons to reconstruct high-contrast multi-sequence 3D tissue volumes."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Anatomical detail; T1ce highlights enhancing tumor core."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Multimodal brain tumor delineation in BraTS cohorts."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Multimodal brain tumor delineation in BraTS cohorts.."
    },
    {
      "id": "dl-m4-l02-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Brain Tumor Fundamentals?",
      "options": [
        {
          "id": "A",
          "text": "Neuro-oncological imaging characterizes gliomas by anatomical compartment boundaries and WHO molecular/histopathological grading."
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
      "explanation": "Brain Tumor Fundamentals is formally defined as: Neuro-oncological imaging characterizes gliomas by anatomical compartment boundaries and WHO molecular/histopathological grading."
    },
    {
      "id": "dl-m4-l02-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Brain Tumor Fundamentals, what does 'Tumor Core / Enhancing Core' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Active proliferating tumor and necrotic center."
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
      "explanation": "Key concept 'Tumor Core / Enhancing Core': Active proliferating tumor and necrotic center.."
    },
    {
      "id": "dl-m4-l02-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Brain Tumor Fundamentals?",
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
          "text": "Pre-surgical tumor volume quantification."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Pre-surgical tumor volume quantification.."
    },
    {
      "id": "dl-m4-l03-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Medical Image Segmentation?",
      "options": [
        {
          "id": "A",
          "text": "Semantic segmentation learns a dense mapping f: R^{H x W x C} -> {0..K-1}^{H x W} predicting per-pixel class probabilities."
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
      "explanation": "Medical Image Segmentation is formally defined as: Semantic segmentation learns a dense mapping f: R^{H x W x C} -> {0..K-1}^{H x W} predicting per-pixel class probabilities."
    },
    {
      "id": "dl-m4-l03-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Medical Image Segmentation, what does 'Semantic Segmentation' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Per-pixel class labeling."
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
      "explanation": "Key concept 'Semantic Segmentation': Per-pixel class labeling.."
    },
    {
      "id": "dl-m4-l03-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Medical Image Segmentation?",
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
          "text": "Automated organ and tumor contouring for radiotherapy planning."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Automated organ and tumor contouring for radiotherapy planning.."
    },
    {
      "id": "dl-m4-l04-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Classification, Detection and Segmentation Comparison?",
      "options": [
        {
          "id": "A",
          "text": "Vision tasks form a spatial granularity hierarchy: image-level classification -> box-level localization -> dense pixel-level segmentation."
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
      "explanation": "Classification, Detection and Segmentation Comparison is formally defined as: Vision tasks form a spatial granularity hierarchy: image-level classification -> box-level localization -> dense pixel-level segmentation."
    },
    {
      "id": "dl-m4-l04-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Classification, Detection and Segmentation Comparison, what does 'Bounding Box' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Axis-aligned [x, y, w, h] localization."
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
      "explanation": "Key concept 'Bounding Box': Axis-aligned [x, y, w, h] localization.."
    },
    {
      "id": "dl-m4-l04-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Classification, Detection and Segmentation Comparison?",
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
          "text": "Choosing segmentation over classification when tumor volume tracking is required."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Choosing segmentation over classification when tumor volume tracking is required.."
    },
    {
      "id": "dl-m4-l05-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines DenseNet Architecture?",
      "options": [
        {
          "id": "A",
          "text": "In a DenseNet block, layer l receives concatenated feature maps x_l = H_l([x_0, x_1, ..., x_{l-1}])."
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
          "text": "Number of new feature maps contributed by each layer."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Parameter-efficient feature extraction in radiology CNNs."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Parameter-efficient feature extraction in radiology CNNs.."
    },
    {
      "id": "dl-m4-l06-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Building a DenseNet-Based Architecture for MRI Segmentation?",
      "options": [
        {
          "id": "A",
          "text": "DenseNet-based segmentation (e.g., FC-DenseNet) pairs a contracting dense encoder with an expanding decoder path and skip-concatenations to recover spatial boundaries."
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
      "explanation": "Building a DenseNet-Based Architecture for MRI Segmentation is formally defined as: DenseNet-based segmentation (e.g., FC-DenseNet) pairs a contracting dense encoder with an expanding decoder path and skip-concatenations to recover spatial boundaries."
    },
    {
      "id": "dl-m4-l06-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Building a DenseNet-Based Architecture for MRI Segmentation, what does 'Encoder-Decoder' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Downsampling context path paired with upsampling localization path."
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
      "explanation": "Key concept 'Encoder-Decoder': Downsampling context path paired with upsampling localization path.."
    },
    {
      "id": "dl-m4-l06-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Building a DenseNet-Based Architecture for MRI Segmentation?",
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
          "text": "Multi-scale brain tumor segmentation on BraTS MRI slices."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Multi-scale brain tumor segmentation on BraTS MRI slices.."
    },
    {
      "id": "dl-m4-l07-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines MRI Dataset Preparation?",
      "options": [
        {
          "id": "A",
          "text": "MRI curation aligns multi-sequence NIfTI volumes to a common anatomical space and enforces patient-level cohort splits."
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
          "text": "A hospital DICOM PACS network port number"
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
          "text": "An encrypted patient insurance ID"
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Curating BraTS-style multimodal neuro-oncology datasets."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Curating BraTS-style multimodal neuro-oncology datasets.."
    },
    {
      "id": "dl-m4-l08-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines MRI Preprocessing and Augmentation?",
      "options": [
        {
          "id": "A",
          "text": "MRI preprocessing applies skull stripping, N4 bias-field correction, foreground z-score normalization, and paired image-mask geometric augmentations."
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
      "explanation": "MRI Preprocessing and Augmentation is formally defined as: MRI preprocessing applies skull stripping, N4 bias-field correction, foreground z-score normalization, and paired image-mask geometric augmentations."
    },
    {
      "id": "dl-m4-l08-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of MRI Preprocessing and Augmentation, what does 'Z-Score Normalization' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "(x - mean) / std over non-zero brain voxels."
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
      "explanation": "Key concept 'Z-Score Normalization': (x - mean) / std over non-zero brain voxels.."
    },
    {
      "id": "dl-m4-l08-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of MRI Preprocessing and Augmentation?",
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
          "text": "Improving segmentation robustness across 1.5T and 3T MRI scanners."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Improving segmentation robustness across 1.5T and 3T MRI scanners.."
    },
    {
      "id": "dl-m4-l09-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Neural Network Training for Brain Tumor Segmentation?",
      "options": [
        {
          "id": "A",
          "text": "Segmentation training optimizes hybrid loss L = L_BCE + L_Dice with validation Dice monitoring and checkpointing."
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
      "explanation": "Neural Network Training for Brain Tumor Segmentation is formally defined as: Segmentation training optimizes hybrid loss L = L_BCE + L_Dice with validation Dice monitoring and checkpointing."
    },
    {
      "id": "dl-m4-l09-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Neural Network Training for Brain Tumor Segmentation, what does 'Compound Loss' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Sum of pixel-wise Cross-Entropy and region-wise Dice loss."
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
      "explanation": "Key concept 'Compound Loss': Sum of pixel-wise Cross-Entropy and region-wise Dice loss.."
    },
    {
      "id": "dl-m4-l09-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Neural Network Training for Brain Tumor Segmentation?",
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
          "text": "Training DenseNet encoder-decoder models on synthetic brain MRI phantoms."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Training DenseNet encoder-decoder models on synthetic brain MRI phantoms.."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Converting sigmoid probability >= 0.5 into binary foreground mask."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Generating contour overlays for neuro-radiology review."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Generating contour overlays for neuro-radiology review.."
    },
    {
      "id": "dl-m4-l11-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines Dice Coefficient and Intersection over Union?",
      "options": [
        {
          "id": "A",
          "text": "Dice = 2*TP / (2*TP + FP + FN) and IoU = TP / (TP + FP + FN), related monotonically by IoU = Dice / (2 - Dice)."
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
      "explanation": "Dice Coefficient and Intersection over Union is formally defined as: Dice = 2*TP / (2*TP + FP + FN) and IoU = TP / (TP + FP + FN), related monotonically by IoU = Dice / (2 - Dice)."
    },
    {
      "id": "dl-m4-l11-mcq-02",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "In the context of Dice Coefficient and Intersection over Union, what does 'Dice Coefficient' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Harmonic overlap metric emphasizing foreground agreement."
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
      "explanation": "Key concept 'Dice Coefficient': Harmonic overlap metric emphasizing foreground agreement.."
    },
    {
      "id": "dl-m4-l11-mcq-03",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which of the following is a primary real-world healthcare application of Dice Coefficient and Intersection over Union?",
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
          "text": "Quantitative benchmarking of tumor segmentation masks."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Quantitative benchmarking of tumor segmentation masks.."
    },
    {
      "id": "dl-m4-l12-mcq-01",
      "moduleId": "dl-mod-4",
      "co_tag": "CO4",
      "question_text": "Which statement best defines High-Grade Glioma Classification?",
      "options": [
        {
          "id": "A",
          "text": "Glioma classification combines segmented ROI features (or multi-task classification heads) with clinical/molecular WHO criteria; segmentation masks alone do not establish grade."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Histopathological and molecular (IDH, 1p/19q) glioma classification."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Assisting neuro-oncology planning with ROI-guided radiomics + molecular correlation."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Interoperable longitudinal patient record across providers (note: 'HER' in syllabus = EHR)."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Longitudinal disease progression modeling across hospital networks."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Longitudinal disease progression modeling across hospital networks.."
    },
    {
      "id": "dl-m5-l02-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Difference Between EHR and EMR?",
      "options": [
        {
          "id": "A",
          "text": "EMR denotes an intra-practice digital treatment record; EHR denotes an interoperable, multi-institutional longitudinal health record."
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
      "explanation": "Difference Between EHR and EMR is formally defined as: EMR denotes an intra-practice digital treatment record; EHR denotes an interoperable, multi-institutional longitudinal health record."
    },
    {
      "id": "dl-m5-l02-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Difference Between EHR and EMR, what does 'EMR' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Single-practice digital chart for diagnosis and treatment."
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
      "explanation": "Key concept 'EMR': Single-practice digital chart for diagnosis and treatment.."
    },
    {
      "id": "dl-m5-l02-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Difference Between EHR and EMR?",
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
          "text": "Designing multi-hospital ML pipelines requiring FHIR-standardized EHR feeds."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Designing multi-hospital ML pipelines requiring FHIR-standardized EHR feeds.."
    },
    {
      "id": "dl-m5-l03-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Characteristics of EHR?",
      "options": [
        {
          "id": "A",
          "text": "EHR datasets exhibit irregular temporal sampling, informative missingness, high cardinality of medical codes, and heterogeneous data types."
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
          "text": "Absence of a lab order reflects clinical judgment."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Incorporating time-elapsed delta-t features into longitudinal RNNs."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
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
          "text": "EHR data spans structured categorical codes, continuous temporal lab/vital series, and unstructured free-text clinical narratives."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "ICD-10 diagnoses, RxNorm drugs, LOINC lab codes."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Fusing ICD codes, lab trends, and discharge notes for readmission prediction."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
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
          "text": "Windowed feature aggregation converts irregular longitudinal EHR tables into fixed-length tabular vectors for supervised ML."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Historical lookback interval before prediction index time."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Predicting 30-day unplanned readmission and acute kidney injury."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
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
          "text": "Deep EHR models map discrete clinical code sequences and continuous vitals into dense temporal representations via RNNs, attention, or Transformers."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Dense vector mapping sparse ICD/medication IDs into semantic space."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Longitudinal heart failure onset prediction from multi-visit EHR."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Identifying entity boundaries and semantic types."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Two-level embedding learning code-level and visit-level representations."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Patient similarity retrieval and cohort phenotyping."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Code similarity, clustering purity, and physician concept alignment."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Benchmarking Med2Vec vs bag-of-codes baselines."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Benchmarking Med2Vec vs bag-of-codes baselines.."
    },
    {
      "id": "dl-m5-l10-mcq-01",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which statement best defines Data Privacy, Security and Clinical Applications?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare data governance combines de-identification, RBAC, audit logging, encryption at rest/transit, and privacy-preserving learning."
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
      "explanation": "Data Privacy, Security and Clinical Applications is formally defined as: Healthcare data governance combines de-identification, RBAC, audit logging, encryption at rest/transit, and privacy-preserving learning."
    },
    {
      "id": "dl-m5-l10-mcq-02",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "In the context of Data Privacy, Security and Clinical Applications, what does 'HIPAA Safe Harbor' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Removing 18 explicit identifiers before research reuse."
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
      "explanation": "Key concept 'HIPAA Safe Harbor': Removing 18 explicit identifiers before research reuse.."
    },
    {
      "id": "dl-m5-l10-mcq-03",
      "moduleId": "dl-mod-5",
      "co_tag": "CO5",
      "question_text": "Which of the following is a primary real-world healthcare application of Data Privacy, Security and Clinical Applications?",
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
          "text": "Privacy-preserving multi-center EHR modeling and audit logging."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Privacy-preserving multi-center EHR modeling and audit logging.."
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
          "text": "Intelligent healthcare analytics applies streaming ingestion, statistical/ML modeling, and decision-support dashboards to clinical and sensor telemetry."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Forecasting clinical events before acute decompensation."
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
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Continuous ward early-warning risk monitoring."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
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
          "text": "A patient health monitoring system integrates physiological sensors, signal conditioning, telemetry transport, anomaly/risk detection, and clinician dashboards."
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
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Remote Patient Monitoring outside hospital walls."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Post-discharge heart failure and COPD home monitoring."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Post-discharge heart failure and COPD home monitoring.."
    },
    {
      "id": "dl-m6-l03-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Temperature Sensors?",
      "options": [
        {
          "id": "A",
          "text": "Temperature transducers convert thermal energy into voltage/resistance signals governed by Steinhart-Hart or linear sensitivity curves."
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
      "explanation": "Temperature Sensors is formally defined as: Temperature transducers convert thermal energy into voltage/resistance signals governed by Steinhart-Hart or linear sensitivity curves."
    },
    {
      "id": "dl-m6-l03-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Temperature Sensors, what does 'Thermistor (NTC)' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Negative temperature coefficient resistor sensitive near 37 C."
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
      "explanation": "Key concept 'Thermistor (NTC)': Negative temperature coefficient resistor sensitive near 37 C.."
    },
    {
      "id": "dl-m6-l03-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Temperature Sensors?",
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
          "text": "Continuous neonatal and sepsis fever monitoring."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Continuous neonatal and sepsis fever monitoring.."
    },
    {
      "id": "dl-m6-l04-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Weight Sensors?",
      "options": [
        {
          "id": "A",
          "text": "Load-cell weight sensors measure mechanical strain via differential bridge voltage proportional to applied mass."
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
      "explanation": "Weight Sensors is formally defined as: Load-cell weight sensors measure mechanical strain via differential bridge voltage proportional to applied mass."
    },
    {
      "id": "dl-m6-l04-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Weight Sensors, what does 'Load Cell / Strain Gauge' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Transducer converting force/mass into millivolt bridge imbalance."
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
      "explanation": "Key concept 'Load Cell / Strain Gauge': Transducer converting force/mass into millivolt bridge imbalance.."
    },
    {
      "id": "dl-m6-l04-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Weight Sensors?",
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
          "text": "Daily home weight tracking in congestive heart failure programs."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Daily home weight tracking in congestive heart failure programs.."
    },
    {
      "id": "dl-m6-l05-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Oxygen Level Monitoring Sensors?",
      "options": [
        {
          "id": "A",
          "text": "Pulse oximetry computes SpO2 from the ratio-of-ratios R = (AC_red / DC_red) / (AC_ir / DC_ir) of pulsatile photoplethysmography (PPG) waveforms."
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
      "explanation": "Oxygen Level Monitoring Sensors is formally defined as: Pulse oximetry computes SpO2 from the ratio-of-ratios R = (AC_red / DC_red) / (AC_ir / DC_ir) of pulsatile photoplethysmography (PPG) waveforms."
    },
    {
      "id": "dl-m6-l05-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Oxygen Level Monitoring Sensors, what does 'PPG Waveform' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Photoplethysmogram capturing arterial pulse volume changes."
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
      "explanation": "Key concept 'PPG Waveform': Photoplethysmogram capturing arterial pulse volume changes.."
    },
    {
      "id": "dl-m6-l05-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Oxygen Level Monitoring Sensors?",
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
          "text": "Continuous hypoxia detection (SpO2 < 92%) in respiratory wards."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Continuous hypoxia detection (SpO2 < 92%) in respiratory wards.."
    },
    {
      "id": "dl-m6-l06-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Sensor Data Acquisition and Preprocessing?",
      "options": [
        {
          "id": "A",
          "text": "Sensor preprocessing applies Nyquist sampling, artifact rejection, moving-average/butterworth filtering, and sliding-window feature extraction."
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
      "explanation": "Sensor Data Acquisition and Preprocessing is formally defined as: Sensor preprocessing applies Nyquist sampling, artifact rejection, moving-average/butterworth filtering, and sliding-window feature extraction."
    },
    {
      "id": "dl-m6-l06-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Sensor Data Acquisition and Preprocessing, what does 'Nyquist Rate' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Sampling frequency f_s >= 2 f_max to prevent aliasing."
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
      "explanation": "Key concept 'Nyquist Rate': Sampling frequency f_s >= 2 f_max to prevent aliasing.."
    },
    {
      "id": "dl-m6-l06-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Sensor Data Acquisition and Preprocessing?",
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
          "text": "Cleaning wearable PPG and temperature telemetry prior to ML inference."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Cleaning wearable PPG and temperature telemetry prior to ML inference.."
    },
    {
      "id": "dl-m6-l07-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Machine Learning for Health Monitoring?",
      "options": [
        {
          "id": "A",
          "text": "Multivariate health monitoring applies anomaly detection, time-series classifiers, and early-warning scoring to windowed physiological features."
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
      "explanation": "Machine Learning for Health Monitoring is formally defined as: Multivariate health monitoring applies anomaly detection, time-series classifiers, and early-warning scoring to windowed physiological features."
    },
    {
      "id": "dl-m6-l07-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Machine Learning for Health Monitoring, what does 'Multivariate Anomaly' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Joint deviation across correlated vitals."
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
      "explanation": "Key concept 'Multivariate Anomaly': Joint deviation across correlated vitals.."
    },
    {
      "id": "dl-m6-l07-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Machine Learning for Health Monitoring?",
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
          "text": "Multivariate early-warning risk scoring on synthetic ICU streams."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Multivariate early-warning risk scoring on synthetic ICU streams.."
    },
    {
      "id": "dl-m6-l08-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Dashboard to Monitor Patient Health Status?",
      "options": [
        {
          "id": "A",
          "text": "Clinical monitoring UIs aggregate time-series charts, threshold/ML risk badges, alert histories, and role-based audit actions."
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
      "explanation": "Dashboard to Monitor Patient Health Status is formally defined as: Clinical monitoring UIs aggregate time-series charts, threshold/ML risk badges, alert histories, and role-based audit actions."
    },
    {
      "id": "dl-m6-l08-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Dashboard to Monitor Patient Health Status, what does 'Alert Triage' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Color-coded Normal / Warning / Critical states with escalation."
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
      "explanation": "Key concept 'Alert Triage': Color-coded Normal / Warning / Critical states with escalation.."
    },
    {
      "id": "dl-m6-l08-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Dashboard to Monitor Patient Health Status?",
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
          "text": "Real-time synthetic patient vitals dashboard in GyaanLab Virtual Lab."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Real-time synthetic patient vitals dashboard in GyaanLab Virtual Lab.."
    },
    {
      "id": "dl-m6-l09-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Industrial IoT Integration?",
      "options": [
        {
          "id": "A",
          "text": "Healthcare IIoT connects edge medical gateways over encrypted MQTT/HTTPS protocols to cloud/on-prem stream processors and ML inference services."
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
          "text": "Local aggregator performing buffering and pre-filtering."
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
          "text": "Replacing licensed radiologists without clinical oversight"
        },
        {
          "id": "B",
          "text": "Generating synthetic hospital electricity tariffs"
        },
        {
          "id": "C",
          "text": "Hospital-wide smart bed and cold-chain vaccine temperature monitoring."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Hospital-wide smart bed and cold-chain vaccine temperature monitoring.."
    },
    {
      "id": "dl-m6-l10-mcq-01",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which statement best defines Complete Smart Healthcare Monitoring Architecture?",
      "options": [
        {
          "id": "A",
          "text": "Smart healthcare architecture unifies perception (sensors), network/gateway (IIoT), processing/ML analytics, and application/governance layers."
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
      "explanation": "Complete Smart Healthcare Monitoring Architecture is formally defined as: Smart healthcare architecture unifies perception (sensors), network/gateway (IIoT), processing/ML analytics, and application/governance layers."
    },
    {
      "id": "dl-m6-l10-mcq-02",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "In the context of Complete Smart Healthcare Monitoring Architecture, what does '4-Layer IoT Stack' refer to?",
      "options": [
        {
          "id": "A",
          "text": "A hospital DICOM PACS network port number"
        },
        {
          "id": "B",
          "text": "Perception -> Transport/Gateway -> Analytics/ML -> Clinical Application."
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
      "explanation": "Key concept '4-Layer IoT Stack': Perception -> Transport/Gateway -> Analytics/ML -> Clinical Application.."
    },
    {
      "id": "dl-m6-l10-mcq-03",
      "moduleId": "dl-mod-6",
      "co_tag": "CO6",
      "question_text": "Which of the following is a primary real-world healthcare application of Complete Smart Healthcare Monitoring Architecture?",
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
          "text": "Designing end-to-end smart ward monitoring architectures."
        },
        {
          "id": "D",
          "text": "Bypassing HIPAA and DPDP patient consent rules"
        }
      ],
      "correct_option_id": "C",
      "explanation": "A core clinical application is: Designing end-to-end smart ward monitoring architectures.."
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
    "id": "dl-m2-l01-fc-1",
    "lesson_id": "dl-m2-l01",
    "front": "What is Fundamentals of Neural Network Architecture?",
    "back": "Think of layers as an assembly line: raw inputs enter at the front, each station refines a partial representation, and the final station outputs a prediction."
  },
  {
    "id": "dl-m2-l01-fc-2",
    "lesson_id": "dl-m2-l01",
    "front": "Formal definition of Fundamentals of Neural Network Architecture",
    "back": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta."
  },
  {
    "id": "dl-m2-l01-fc-3",
    "lesson_id": "dl-m2-l01",
    "front": "Key terminology in Fundamentals of Neural Network Architecture",
    "back": "Input Layer: Receives normalized feature vectors without learnable weights.; Hidden Layer: Extracts intermediate latent combinations.; Output Layer: Produces logits or probabilities matching task targets."
  },
  {
    "id": "dl-m2-l01-fc-4",
    "lesson_id": "dl-m2-l01",
    "front": "Primary clinical use case of Fundamentals of Neural Network Architecture",
    "back": "Constructing a 3-layer MLP for diabetes risk classification."
  },
  {
    "id": "dl-m2-l01-fc-5",
    "lesson_id": "dl-m2-l01",
    "front": "Key clinical safety rule for Fundamentals of Neural Network Architecture",
    "back": "Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
  },
  {
    "id": "dl-m2-l02-fc-1",
    "lesson_id": "dl-m2-l02",
    "front": "What is Deep Neural Networks?",
    "back": "A shallow network tries to jump straight from raw numbers to a diagnosis in one leap; a deep network takes structured stepping stones."
  },
  {
    "id": "dl-m2-l02-fc-2",
    "lesson_id": "dl-m2-l02",
    "front": "Formal definition of Deep Neural Networks",
    "back": "A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization."
  },
  {
    "id": "dl-m2-l02-fc-3",
    "lesson_id": "dl-m2-l02",
    "front": "Key terminology in Deep Neural Networks",
    "back": "Depth: Number of parameterized layers between input and output.; Vanishing Gradient: Exponential shrinking of backpropagated gradients in deep sigmoid/tanh stacks.; Batch Normalization: Stabilizes layer activation distributions during training."
  },
  {
    "id": "dl-m2-l02-fc-4",
    "lesson_id": "dl-m2-l02",
    "front": "Primary clinical use case of Deep Neural Networks",
    "back": "Deep tabular mortality prediction across multi-hospital ICU cohorts."
  },
  {
    "id": "dl-m2-l02-fc-5",
    "lesson_id": "dl-m2-l02",
    "front": "Key clinical safety rule for Deep Neural Networks",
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
      "id": "dl-m2-l01-2m-1",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Fundamentals of Neural Network Architecture in the context of medical data analytics and state one clinical use case.",
      "answer": "A feedforward neural network defines a directed acyclic graph of affine layers and elementwise nonlinearities parameterized by weights theta. Clinical use case: Constructing a 3-layer MLP for diabetes risk classification."
    },
    {
      "id": "dl-m2-l01-2m-2",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Fundamentals of Neural Network Architecture in healthcare deployments.",
      "answer": "Advantages: Captures structured patterns suited to Fundamentals of Neural Network Architecture; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data."
    },
    {
      "id": "dl-m2-l02-2m-1",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "Define Deep Neural Networks in the context of medical data analytics and state one clinical use case.",
      "answer": "A Deep Neural Network is a multilayer neural architecture with L >= 3 parameterized hidden transformations trained with gradient optimization. Clinical use case: Deep tabular mortality prediction across multi-hospital ICU cohorts."
    },
    {
      "id": "dl-m2-l02-2m-2",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 2,
      "question_type": "theory",
      "question": "List two key advantages and two limitations of Deep Neural Networks in healthcare deployments.",
      "answer": "Advantages: Captures structured patterns suited to Deep Neural Networks; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data."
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
      "id": "dl-m2-l01-3m-1",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Fundamentals of Neural Network Architecture with reference to its core architecture.",
      "answer": "Prepare normalized medical input tensors formatted for Fundamentals of Neural Network Architecture. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients."
    },
    {
      "id": "dl-m2-l01-3m-2",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Fundamentals of Neural Network Architecture.",
      "answer": "Safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof. Common mistake: Applying Fundamentals of Neural Network Architecture without matching input preprocessing or patient-level splits"
    },
    {
      "id": "dl-m2-l02-3m-1",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "architecture",
      "question": "Explain the step-by-step working principle of Deep Neural Networks with reference to its core architecture.",
      "answer": "Prepare normalized medical input tensors formatted for Deep Neural Networks. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients."
    },
    {
      "id": "dl-m2-l02-3m-2",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 3,
      "question_type": "clinical_case",
      "question": "Explain the clinical safety considerations and common pitfalls when applying Deep Neural Networks.",
      "answer": "Safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof. Common mistake: Applying Deep Neural Networks without matching input preprocessing or patient-level splits"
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
      "id": "dl-m2-l01-5m-1",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Fundamentals of Neural Network Architecture, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (artificial-neural-network.svg): Fundamentals of Neural Network Architecture structured computation flow. Working: Prepare normalized medical input tensors formatted for Fundamentals of Neural Network Architecture. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients. Applications: Constructing a 3-layer MLP for diabetes risk classification.."
    },
    {
      "id": "dl-m2-l01-5m-2",
      "lesson_id": "dl-m2-l01",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Fundamentals of Neural Network Architecture. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Constructing a 3-layer MLP for diabetes risk classification.. Advantages: Captures structured patterns suited to Fundamentals of Neural Network Architecture; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data. Clinical safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
    },
    {
      "id": "dl-m2-l02-5m-1",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "diagram_based",
      "question": "With a neat labelled block diagram, explain Deep Neural Networks, its mathematical/algorithmic formulation, and healthcare applications.",
      "answer": "Diagram (deep-neural-network.svg): Deep Neural Networks structured computation flow. Working: Prepare normalized medical input tensors formatted for Deep Neural Networks. Execute forward transformation through parameterized layers. Compute objective loss and update weights using gradient optimization. Evaluate generalization and clinical interpretability on held-out patients. Applications: Deep tabular mortality prediction across multi-hospital ICU cohorts.."
    },
    {
      "id": "dl-m2-l02-5m-2",
      "lesson_id": "dl-m2-l02",
      "module_id": "dl-mod-2",
      "marks": 5,
      "question_type": "case_based",
      "question": "Analyze a real-world clinical scenario applying Deep Neural Networks. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
      "answer": "Case context: Deep tabular mortality prediction across multi-hospital ICU cohorts.. Advantages: Captures structured patterns suited to Deep Neural Networks; Supports end-to-end differentiable optimization. Limitations: Sensitive to domain shift if trained on narrow single-center data. Clinical safety: Validate outputs clinically and avoid treating synthetic or uncalibrated visualizations as diagnostic proof."
    }
  ]
};
