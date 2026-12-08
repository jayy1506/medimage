"""Consolidates DLMDA to the exact 31 official syllabus topics and imports/validates all 266 official EQB questions."""
import json
from collections import Counter
from pathlib import Path
from official_eqb_raw import EQB_SOURCE_METADATA, OFFICIAL_EQB_ROWS

ROOT = Path(__file__).resolve().parent.parent.parent.parent
AC_DIR = ROOT / "academic-content" / "deep-learning-medical-data-analytics"
FE_DL_OUT = ROOT / "frontend" / "src" / "data" / "dlmdaData.ts"
FE_EQB_OUT = ROOT / "frontend" / "src" / "data" / "dlmdaEqbData.ts"

# Exact official university syllabus: 6 modules, 31 official topics (45 teaching hours)
OFFICIAL_MODULES = [
    {
        "id": "dl-mod-1", "module_number": 1, "title": "Deep Learning in Healthcare Systems", "theory_hours": 7, "co_tags": ["CO1"],
        "topics": [
            ("dl-m1-t1", "dl-m1-t1-intro-deep-learning", "1. Introduction to Deep Learning", ["dl-m1-l01-intro-ai", "dl-m1-l03-intro-dl", "dl-m1-l04-compare-ai-ml-dl", "dl-m1-l05-artificial-neural-networks"]),
            ("dl-m1-t2", "dl-m1-t2-dl-in-healthcare", "2. Deep Learning in Healthcare", ["dl-m1-l08-dl-in-healthcare", "dl-m1-l10-ethics-challenges"]),
            ("dl-m1-t3", "dl-m1-t3-ai-healthcare-system", "3. Artificial Intelligence in the Healthcare System", ["dl-m1-l06-ai-healthcare-systems"]),
            ("dl-m1-t4", "dl-m1-t4-ml-in-healthcare", "4. Machine Learning in Healthcare", ["dl-m1-l02-intro-ml", "dl-m1-l07-ml-in-healthcare"]),
            ("dl-m1-t5", "dl-m1-t5-nlp-in-healthcare", "5. Natural Language Processing (NLP) in Healthcare", ["dl-m1-l09-nlp-in-healthcare"]),
        ],
    },
    {
        "id": "dl-mod-2", "module_number": 2, "title": "Deep Learning Models", "theory_hours": 7, "co_tags": ["CO2"],
        "topics": [
            ("dl-m2-t1", "dl-m2-t1-interpretation-medical-images", "1. Interpretation of deep learning models in medical images", ["dl-m2-l10-interpretation-medical-images", "dl-m2-l11-gradcam"]),
            ("dl-m2-t2", "dl-m2-t2-cnn", "2. Convolutional neural networks (CNNs)", ["dl-m2-l03-cnn", "dl-m2-l04-conv-padding-stride-pooling"]),
            ("dl-m2-t3", "dl-m2-t3-rnn", "3. Recurrent neural networks (RNNs)", ["dl-m2-l05-rnn", "dl-m2-l06-lstm-gru"]),
            ("dl-m2-t4", "dl-m2-t4-rbm", "4. Restricted Boltzmann machines (RBMs)", ["dl-m2-l07-rbm"]),
            ("dl-m2-t5", "dl-m2-t5-dbn", "5. Deep belief networks (DBNs)", ["dl-m2-l08-dbn"]),
            ("dl-m2-t6", "dl-m2-t6-dnn", "6. Deep neural network (DNN)", ["dl-m2-l01-nn-fundamentals", "dl-m2-l02-deep-neural-networks", "dl-m2-l12-compare-architectures"]),
            ("dl-m2-t7", "dl-m2-t7-gan", "7. Generative adversarial network (GAN)", ["dl-m2-l09-gan"]),
        ],
    },
    {
        "id": "dl-mod-3", "module_number": 3, "title": "Deep Neural Network Architecture and Applications in Healthcare", "theory_hours": 7, "co_tags": ["CO3"],
        "topics": [
            ("dl-m3-t1", "dl-m3-t1-dnn", "1. Deep Neural Network", ["dl-m3-l01-dnn-architecture", "dl-m3-l02-activation-functions", "dl-m3-l03-forward-backprop", "dl-m3-l04-loss-optimization"]),
            ("dl-m3-t2", "dl-m3-t2-dl-architectures-healthcare", "2. Deep Learning Architectures Applied in the Healthcare Field", ["dl-m3-l05-dl-architectures-healthcare", "dl-m3-l09-transfer-learning", "dl-m3-l10-evaluation-limitations"]),
            ("dl-m3-t3", "dl-m3-t3-disease-detection-xray", "3. Disease Detection using Deep Learning from X-ray Images", ["dl-m3-l06-xray-fundamentals", "dl-m3-l07-image-preprocessing", "dl-m3-l08-xray-disease-detection"]),
        ],
    },
    {
        "id": "dl-mod-4", "module_number": 4, "title": "Segmentation of MRI Images using Convolutional Neural Networks", "theory_hours": 8, "co_tags": ["CO4"],
        "topics": [
            ("dl-m4-t1", "dl-m4-t1-introduction", "1. Introduction", ["dl-m4-l01-intro-mri", "dl-m4-l02-brain-tumor-fundamentals", "dl-m4-l03-medical-image-segmentation", "dl-m4-l04-classification-detection-segmentation"]),
            ("dl-m4-t2", "dl-m4-t2-densenet-mri-segmentation", "2. Building a DenseNet architecture for MRI image segmentation", ["dl-m4-l05-densenet-architecture", "dl-m4-l06-densenet-mri-segmentation"]),
            ("dl-m4-t3", "dl-m4-t3-training-brain-tumor", "3. Neural network training for segmentation of brain tumor", ["dl-m4-l07-mri-dataset-preparation", "dl-m4-l08-mri-preprocessing-augmentation", "dl-m4-l09-training-segmentation"]),
            ("dl-m4-t4", "dl-m4-t4-testing-segmented-images", "4. Testing the trained neural network to obtain segmented images", ["dl-m4-l10-testing-segmentation", "dl-m4-l11-dice-iou"]),
            ("dl-m4-t5", "dl-m4-t5-hgg-classification", "5. Classification of tumors as high grade (HGG)", ["dl-m4-l12-hgg-classification"]),
        ],
    },
    {
        "id": "dl-mod-5", "module_number": 5, "title": "Advancements in Deep Learning Techniques for Analyzing Electronic Medical Records", "theory_hours": 8, "co_tags": ["CO5"],
        "topics": [
            ("dl-m5-t1", "dl-m5-t1-overview-ehr", "1. Overview of EHR", ["dl-m5-l01-overview-ehr", "dl-m5-l02-ehr-vs-emr"]),
            ("dl-m5-t2", "dl-m5-t2-characteristics-ehr", "2. Characteristics of EHR", ["dl-m5-l03-characteristics-ehr"]),
            ("dl-m5-t3", "dl-m5-t3-categories-ehr-data", "3. Categories of EHR data", ["dl-m5-l04-categories-ehr"]),
            ("dl-m5-t4", "dl-m5-t4-ml-dl-ehr", "4. Machine Learning and Deep Learning in EHR", ["dl-m5-l05-ml-in-ehr"]),
            ("dl-m5-t5", "dl-m5-t5-dl-analysis-ehr", "5. Deep Learning Analysis of EHR", ["dl-m5-l06-dl-analysis-ehr", "dl-m5-l10-ehr-privacy-security"]),
            ("dl-m5-t6", "dl-m5-t6-extraction-of-information", "6. Extraction of information", ["dl-m5-l07-clinical-info-extraction"]),
            ("dl-m5-t7", "dl-m5-t7-ehr-representation", "7. EHR representation", ["dl-m5-l08-ehr-representation"]),
            ("dl-m5-t8", "dl-m5-t8-evaluation-representation", "8. Evaluation of representation", ["dl-m5-l09-eval-ehr-representations"]),
        ],
    },
    {
        "id": "dl-mod-6", "module_number": 6, "title": "Intelligent Learning Analytics in the Healthcare Sector Using Machine Learning", "theory_hours": 8, "co_tags": ["CO6"],
        "topics": [
            ("dl-m6-t1", "dl-m6-t1-health-monitoring-sensors", "1. Health Status Monitoring Sensors (Temperature, Weight & SpO2)", ["dl-m6-l01-intelligent-analytics", "dl-m6-l03-temperature-sensors", "dl-m6-l04-weight-sensors", "dl-m6-l05-spo2-sensors", "dl-m6-l06-sensor-preprocessing"]),
            ("dl-m6-t2", "dl-m6-t2-patient-monitoring-dashboard", "2. Dashboard to Monitor Patient Health Status", ["dl-m6-l02-patient-monitoring-systems", "dl-m6-l07-ml-health-monitoring", "dl-m6-l08-monitoring-dashboard"]),
            ("dl-m6-t3", "dl-m6-t3-iiot-integration", "3. Integration of Health Monitoring System with Industrial IoT", ["dl-m6-l09-iiot-integration", "dl-m6-l10-smart-healthcare-architecture"]),
        ],
    },
]

# Keyword-based mapping from each official EQB question to its primary official topic inside the module
TOPIC_KEYWORDS = {
    1: [
        ("dl-m1-t5-nlp-in-healthcare", ["nlp", "natural language", "text"]),
        ("dl-m1-t4-ml-in-healthcare", ["machine learning", "ml ", "supervised", "feature extraction", "risk prediction", "disease prediction"]),
        ("dl-m1-t3-ai-healthcare-system", ["artificial intelligence", "ai ", "ai-based", "hospital management"]),
        ("dl-m1-t2-dl-in-healthcare", ["healthcare", "diagnostics", "personalized", "medical image", "ehr", "privacy", "ethical", "predictive"]),
        ("dl-m1-t1-intro-deep-learning", []),
    ],
    2: [
        ("dl-m2-t1-interpretation-medical-images", ["interpret", "visualiz", "grad-cam", "black-box"]),
        ("dl-m2-t2-cnn", ["cnn", "convolutional", "pooling"]),
        ("dl-m2-t3-rnn", ["rnn", "recurrent", "lstm", "memory", "sequences"]),
        ("dl-m2-t4-rbm", ["rbm", "restricted boltzmann"]),
        ("dl-m2-t5-dbn", ["dbn", "deep belief"]),
        ("dl-m2-t7-gan", ["gan", "generative adversarial", "synthetic"]),
        ("dl-m2-t6-dnn", []),
    ],
    3: [
        ("dl-m3-t3-disease-detection-xray", ["x-ray", "xray", "chest", "disease detection", "lung"]),
        ("dl-m3-t2-dl-architectures-healthcare", ["architectures", "transfer learning", "fine-tuning", "evaluation", "imbalanced", "cnn"]),
        ("dl-m3-t1-dnn", []),
    ],
    4: [
        ("dl-m4-t5-hgg-classification", ["hgg", "high grade", "tumor classification"]),
        ("dl-m4-t4-testing-segmented-images", ["test", "dice", "metric", "segmented images"]),
        ("dl-m4-t3-training-brain-tumor", ["train", "preprocess", "augment", "overfitting", "loss function"]),
        ("dl-m4-t2-densenet-mri-segmentation", ["densenet", "dense connections"]),
        ("dl-m4-t1-introduction", []),
    ],
    5: [
        ("dl-m5-t8-evaluation-representation", ["evaluation"]),
        ("dl-m5-t7-ehr-representation", ["representation", "embedding"]),
        ("dl-m5-t6-extraction-of-information", ["extraction", "nlp"]),
        ("dl-m5-t5-dl-analysis-ehr", ["deep learning", "temporal", "privacy", "security", "ethical"]),
        ("dl-m5-t4-ml-dl-ehr", ["machine learning", "traditional ml"]),
        ("dl-m5-t3-categories-ehr-data", ["categor", "structured", "unstructured", "clinical notes"]),
        ("dl-m5-t2-characteristics-ehr", ["characteristic"]),
        ("dl-m5-t1-overview-ehr", []),
    ],
    6: [
        ("dl-m6-t3-iiot-integration", ["iiot", "industrial", "iot", "interoperability", "scalability"]),
        ("dl-m6-t2-patient-monitoring-dashboard", ["dashboard", "visualization", "predictive", "analytics", "real-time", "ml"]),
        ("dl-m6-t1-health-monitoring-sensors", []),
    ],
}


def map_question_to_topic(mod_num: int, qtext: str, mod_topics: list) -> tuple[str, str]:
    ql = qtext.lower()
    for slug, kws in TOPIC_KEYWORDS[mod_num]:
        if not kws or any(kw in ql for kw in kws):
            for _, tslug, ttitle, _ in mod_topics:
                if tslug == slug:
                    return tslug, ttitle
    _, tslug, ttitle, _ = mod_topics[0]
    return tslug, ttitle


def main() -> None:
    # 1. Validate exact 266 EQB counts
    assert len(OFFICIAL_EQB_ROWS) == 266, f"Expected 266, got {len(OFFICIAL_EQB_ROWS)}"
    expected_mod = {
        1: {"BAQ": 17, "SAQ": 16, "LAQ": 11, "total": 44},
        2: {"BAQ": 16, "SAQ": 16, "LAQ": 11, "total": 43},
        3: {"BAQ": 16, "SAQ": 16, "LAQ": 11, "total": 43},
        4: {"BAQ": 17, "SAQ": 16, "LAQ": 11, "total": 44},
        5: {"BAQ": 17, "SAQ": 16, "LAQ": 11, "total": 44},
        6: {"BAQ": 17, "SAQ": 20, "LAQ": 11, "total": 48},
    }
    by_mod_type = Counter((m, qt) for (_, _, _, _, _, m, qt, _) in OFFICIAL_EQB_ROWS)
    for m, exp in expected_mod.items():
        assert by_mod_type[(m, "BAQ")] == exp["BAQ"], f"M{m} BAQ mismatch"
        assert by_mod_type[(m, "SAQ")] == exp["SAQ"], f"M{m} SAQ mismatch"
        assert by_mod_type[(m, "LAQ")] == exp["LAQ"], f"M{m} LAQ mismatch"

    # 2. Load all 64 source lesson files by slug
    source_lessons = {}
    for p in (AC_DIR / "modules").glob("module-*/*.json"):
        data = json.loads(p.read_text(encoding="utf-8"))
        source_lessons[data["slug"]] = data

    # 3. Build consolidated 31 official topics & curriculum modules
    modules_out = []
    topics_by_slug = {}
    quiz_registry = {}
    coverage_31 = []
    all_practice_mcqs = []
    all_practice_2m = []
    all_practice_3m = []
    all_practice_5m = []
    all_flashcards = []

    for mod in OFFICIAL_MODULES:
        mod_id = mod["id"]
        mod_num = mod["module_number"]
        mod_topics_meta = []
        quiz_registry[mod_id] = []

        for idx, (tid, tslug, ttitle, src_slugs) in enumerate(mod["topics"]):
            merged_sources = [source_lessons[s] for s in src_slugs if s in source_lessons]
            primary = merged_sources[0]
            prev_slug = mod["topics"][idx - 1][1] if idx > 0 else None
            next_slug = mod["topics"][idx + 1][1] if idx < len(mod["topics"]) - 1 else None

            total_minutes = sum(s.get("estimated_minutes", 15) for s in merged_sources)
            sections = []
            sec_num = 1

            # Special parent-child subtopics note for Module 6 Topic 1
            if tslug == "dl-m6-t1-health-monitoring-sensors":
                sections.append({
                    "id": f"{tid}-sec-subtopics",
                    "section_number": sec_num,
                    "section_type": "overview",
                    "title": "Official Subtopics: Temperature, Weight & Oxygen Level (SpO2) Sensors",
                    "content_markdown": (
                        "This official syllabus topic encompasses three physiological monitoring sensor subtopics:\n"
                        "- **Subtopic 1.1: Temperature Sensor** (NTC thermistors, RTDs, IR thermopiles, Steinhart-Hart calibration)\n"
                        "- **Subtopic 1.2: Weight Sensor** (Strain-gauge load cells, Wheatstone bridge, CHF fluid-retention tracking)\n"
                        "- **Subtopic 1.3: Oxygen Level Monitoring Sensor** (Dual-wavelength 660 nm / 940 nm PPG pulse oximetry, Beer-Lambert ratio-of-ratios)"
                    ),
                    "formula_latex": primary["formula"]["latex"] if primary.get("formula") else None,
                    "linked_diagram_id": f"diag-{tid}-0",
                })
                sec_num += 1

            for s_idx, src in enumerate(merged_sources):
                diag_id = f"diag-{tid}-{s_idx}"
                sections.append({
                    "id": f"{tid}-sec-{sec_num}",
                    "section_number": sec_num,
                    "section_type": "overview" if s_idx == 0 else "architecture",
                    "title": src["title"] if s_idx > 0 else "Concept Overview, Definition & Intuition",
                    "content_markdown": (
                        f"{src['introduction']}\n\n"
                        f"**Intuition:** {src['simple_explanation']}\n\n"
                        f"**Formal Definition:** {src['formal_definition']}\n\n"
                        f"**Architecture & Working:** {src['architecture']}\n"
                        + "\n".join(f"- {st}" for st in src["working_steps"])
                        + (f"\n\n**Solved Numerical:** {src['numerical']['problem']}\n- Formula: `{src['numerical']['formula']}`\n- Steps: {src['numerical']['steps']}\n- Answer: **{src['numerical']['answer']}**" if src.get("numerical") else "")
                        + (f"\n\n**Python Example ({src['code']['title']}):**\n```python\n{src['code']['source']}\n```\nExpected Output: `{src['code']['expected_output']}`" if src.get("code") else "")
                        + f"\n\n**Clinical Use Cases:** {'; '.join(src['use_cases'])}\n\n**Clinical Safety:** {src['clinical_safety']}"
                    ),
                    "formula_latex": src["formula"]["latex"] if src.get("formula") else None,
                    "linked_diagram_id": diag_id,
                })
                sec_num += 1

            diagrams = []
            seen_diag_files = set()
            for s_idx, src in enumerate(merged_sources):
                if src["diagram"] not in seen_diag_files:
                    seen_diag_files.add(src["diagram"])
                    diagrams.append({
                        "id": f"diag-{tid}-{s_idx}",
                        "title": f"{src['title']} — Diagram",
                        "diagram_type": "svg",
                        "code_or_markup": f"/diagrams/dlmda/{src['diagram']}",
                    })

            merged_mcqs = [q for src in merged_sources for q in src.get("mcqs", [])]
            merged_fc = [fc for src in merged_sources for fc in src.get("flashcards", [])]
            all_practice_mcqs.extend(merged_mcqs)
            all_flashcards.extend(merged_fc)
            for src in merged_sources:
                ps = src.get("practice_subjective", {})
                all_practice_2m.extend(ps.get("two_mark", []))
                all_practice_3m.extend(ps.get("three_mark", []))
                all_practice_5m.extend(ps.get("five_mark", []))

            topics_by_slug[tslug] = {
                "id": tid,
                "slug": tslug,
                "title": ttitle,
                "order_index": idx + 1,
                "co_tags": mod["co_tags"],
                "read_time_minutes": total_minutes,
                "is_completed": False,
                "module": {
                    "id": mod_id,
                    "module_number": mod_num,
                    "title": mod["title"],
                },
                "sections": sections,
                "diagrams": diagrams,
                "visual_assets": [
                    {
                        "id": f"va-{tid}",
                        "title": f"{ttitle} — Architecture Diagram",
                        "storage_url": f"/diagrams/dlmda/{primary['diagram']}",
                        "alt_text": f"Educational diagram for {ttitle}",
                        "license": "CC-BY-4.0 GyaanLab Academic",
                        "status": "approved",
                    }
                ],
                "quick_checks": [
                    {
                        "id": q["id"],
                        "co_tag": mod["co_tags"][0],
                        "question_text": q["question_text"],
                        "options": q["options"],
                        "correct_option_id": q["correct_option_id"],
                        "explanation": q["explanation"],
                    }
                    for q in merged_mcqs[:3]
                ],
                "previous_topic_slug": prev_slug,
                "next_topic_slug": next_slug,
            }

            for q in merged_mcqs[:3]:
                quiz_registry[mod_id].append({
                    "id": q["id"],
                    "moduleId": mod_id,
                    "co_tag": mod["co_tags"][0],
                    "question_text": q["question_text"],
                    "options": q["options"],
                    "correct_option_id": q["correct_option_id"],
                    "explanation": q["explanation"],
                })

            mod_topics_meta.append({
                "id": tid,
                "slug": tslug,
                "title": ttitle,
                "order_index": idx + 1,
                "co_tags": mod["co_tags"],
                "read_time_minutes": total_minutes,
                "is_completed": False,
            })

            coverage_31.append({
                "topic_id": tid,
                "module_id": mod_id,
                "module_number": mod_num,
                "slug": tslug,
                "title": ttitle,
                "consolidated_from": src_slugs,
                "subtopics": ["Temperature Sensor", "Weight Sensor", "Oxygen Level Monitoring Sensor"] if tslug == "dl-m6-t1-health-monitoring-sensors" else [],
            })

        modules_out.append({
            "id": mod_id,
            "module_number": mod_num,
            "title": mod["title"],
            "description": f"Module {mod_num} ({mod['theory_hours']} hours) — {mod['title']}",
            "theory_hours": mod["theory_hours"],
            "co_tags": mod["co_tags"],
            "topics_count": len(mod_topics_meta),
            "completed_topics_count": 0,
            "topics": mod_topics_meta,
        })

    # 4. Build Official 266 EQB records mapped to the 31 official topics
    eqb_records = []
    for sno, qtext, dist, bloom, marks, mnum, qtype, co in OFFICIAL_EQB_ROWS:
        mod_obj = OFFICIAL_MODULES[mnum - 1]
        tslug, ttitle = map_question_to_topic(mnum, qtext, mod_obj["topics"])
        eqb_records.append({
            "id": f"dl-eqb-q{sno}",
            "serial_no": sno,
            "moduleId": mod_obj["id"],
            "moduleNumber": mnum,
            "moduleTitle": mod_obj["title"],
            "topicSlug": tslug,
            "topicTitle": ttitle,
            "sourceTopic": f"23.{mnum}-Module {mnum}",
            "sourceSubject": "Deep Learning in Medical Data Analytics (AIDS 12704.1)",
            "sourceCourseCode": "AIDS 12704.1",
            "configuredCourseCode": "AIDS 12804.1",
            "question_text": qtext,
            "question_type": qtype,
            "marks": marks,
            "bloom_level": bloom,
            "distribution": dist,
            "competency_co": co,
            "is_official_eqb": True,
            "answer_source": "On-demand GyaanLab Lexi AI educational model answer (not university-published key)",
            "needs_source_review": qtext.strip() in {"Outline", "Restate the significance of Instruction Codes in computer architecture.", "Diffenciate SIMD and MIMD architecture."},
        })

    eqb_dir = AC_DIR / "eqb"
    eqb_dir.mkdir(parents=True, exist_ok=True)
    (eqb_dir / "official-eqb-266.json").write_text(
        json.dumps({"metadata": EQB_SOURCE_METADATA, "total": len(eqb_records), "questions": eqb_records}, indent=2),
        encoding="utf-8",
    )

    # Update course.json & syllabus-coverage.json to reflect exact 31 official topics + published official EQB
    course_json = json.loads((AC_DIR / "course.json").read_text(encoding="utf-8"))
    course_json["total_lessons"] = len(topics_by_slug)
    course_json["official_eqb_published"] = True
    course_json["official_eqb_total"] = len(eqb_records)
    course_json["official_eqb_source"] = EQB_SOURCE_METADATA
    for cm in course_json["modules"]:
        matched = next(m for m in modules_out if m["id"] == cm["id"])
        cm["lesson_count"] = matched["topics_count"]
    (AC_DIR / "course.json").write_text(json.dumps(course_json, indent=2), encoding="utf-8")
    (AC_DIR / "syllabus-coverage.json").write_text(json.dumps(coverage_31, indent=2), encoding="utf-8")

    # Export frontend/src/data/dlmdaEqbData.ts
    eqb_ts = (
        "// Auto-generated from official B.TECH_SEM-VIII_AIDS_DLMDA.xlsx (266 Official Questions)\n"
        "import type { FinalTestQuestion } from './finalTestQuestions';\n\n"
        "export interface DlmdaEqbQuestion extends FinalTestQuestion {\n"
        "  serial_no: number;\n"
        "  moduleNumber: number;\n"
        "  moduleTitle: string;\n"
        "  sourceTopic: string;\n"
        "  sourceCourseCode: string;\n"
        "  configuredCourseCode: string;\n"
        "  competency_co: number;\n"
        "  is_official_eqb: boolean;\n"
        "  needs_source_review?: boolean;\n"
        "}\n\n"
        "export const DLMDA_EQB_METADATA = " + json.dumps(EQB_SOURCE_METADATA, indent=2) + ";\n\n"
        "export const DLMDA_OFFICIAL_EQB: DlmdaEqbQuestion[] = " + json.dumps(eqb_records, indent=2) + ";\n"
    )
    FE_EQB_OUT.write_text(eqb_ts, encoding="utf-8")

    # Re-export frontend/src/data/dlmdaData.ts with exact 31 official topics
    sims = json.loads((AC_DIR / "simulations" / "simulations.json").read_text(encoding="utf-8"))["items"]
    pracs = json.loads((AC_DIR / "practicals" / "practicals.json").read_text(encoding="utf-8"))["items"]
    qb_counts = {
        "mcqs": len(all_practice_mcqs),
        "two_mark": len(all_practice_2m),
        "three_mark": len(all_practice_3m),
        "five_mark": len(all_practice_5m),
        "total": len(all_practice_mcqs) + len(all_practice_2m) + len(all_practice_3m) + len(all_practice_5m),
    }

    dl_ts = (
        "// Auto-generated from official syllabus (31 official topics across 6 modules, 45 hours)\n"
        "import type { CurriculumModule } from './curriculumData';\n"
        "import type { TopicPayload } from '@/components/topic/DualPanelViewer';\n"
        "import type { QuizQuestionItem } from './quizDatabase';\n\n"
        "export const DL_COURSE_METADATA = " + json.dumps({
            "subject_id": "subj-dlmda",
            "title": "Deep Learning in Medical Data Analytics: Complete Study Notes",
            "course_code": "AIDS 12804.1",
            "university": "Adani Institute of Higher Education and Research",
            "official_eqb_published": True,
            "official_eqb_total": len(eqb_records),
            "official_eqb_source_code": "AIDS 12704.1",
            "official_eqb_empty_message": "",
        }, indent=2) + ";\n\n"
        "export const DL_QUICK_FORMULAS = [\n"
        "  { name: 'Artificial Neuron', formula: 'z = \\\\sum_{i=1}^n w_i x_i + b, \\\\; \\\\hat{y} = \\\\sigma(z)', notes: 'Weighted affine sum followed by nonlinear activation.' },\n"
        "  { name: '2D Conv Output Size', formula: 'O = \\\\left\\\\lfloor \\\\frac{N + 2P - K}{S} \\\\right\\\\rfloor + 1', notes: 'Spatial dimension after kernel K, padding P, stride S.' },\n"
        "  { name: 'Binary Cross-Entropy', formula: '\\\\mathcal{L}_{BCE} = -[y\\\\log(\\\\hat{y}) + (1-y)\\\\log(1-\\\\hat{y})]', notes: 'Primary binary disease screening loss.' },\n"
        "  { name: 'Dice & IoU', formula: '\\\\text{Dice} = \\\\frac{2TP}{2TP+FP+FN}, \\\\; \\\\text{IoU} = \\\\frac{TP}{TP+FP+FN}', notes: 'Standard MRI tumor segmentation overlap metrics.' },\n"
        "  { name: 'Pulse Oximetry Ratio', formula: 'R = \\\\frac{AC_{660}/DC_{660}}{AC_{940}/DC_{940}}', notes: 'Red vs IR pulsatile absorption ratio for SpO2.' }\n"
        "];\n\n"
        "export const DL_MODULES: CurriculumModule[] = " + json.dumps(modules_out, indent=2) + ";\n\n"
        "export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> = " + json.dumps(topics_by_slug, indent=2) + ";\n\n"
        "export const DL_QUIZ_REGISTRY: Record<string, QuizQuestionItem[]> = " + json.dumps(quiz_registry, indent=2) + ";\n\n"
        "export const DL_SIMULATIONS = " + json.dumps(sims, indent=2) + ";\n\n"
        "export const DL_PRACTICALS = " + json.dumps(pracs, indent=2) + ";\n\n"
        "export const DL_FLASHCARDS = " + json.dumps(all_flashcards[:60], indent=2) + ";\n\n"
        "export const DL_PRACTICE_COUNTS = " + json.dumps(qb_counts, indent=2) + ";\n\n"
        "export const DL_PRACTICE_SUBJECTIVE_SAMPLE = " + json.dumps({
            "two_mark": all_practice_2m[:24],
            "three_mark": all_practice_3m[:24],
            "five_mark": all_practice_5m[:24],
        }, indent=2) + ";\n"
    )
    FE_DL_OUT.write_text(dl_ts, encoding="utf-8")

    print(f"SUCCESS: {len(modules_out)} modules, {len(topics_by_slug)} official topics, {len(eqb_records)} official EQB questions exported.")


if __name__ == "__main__":
    main()
