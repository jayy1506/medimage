"""Shared academic lesson builder with programmatic numerical verification."""
import math
from typing import Any, Dict, List, Optional


def calc_weighted_sum(inputs: List[float], weights: List[float], bias: float) -> Dict[str, Any]:
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    sigmoid = 1.0 / (1.0 + math.exp(-z))
    relu = max(0.0, z)
    return {"z": round(z, 4), "sigmoid": round(sigmoid, 4), "relu": round(relu, 4)}


def calc_conv_out(n: int, p: int, k: int, s: int) -> int:
    return (n + 2 * p - k) // s + 1


def calc_dice_iou(tp: int, fp: int, fn: int) -> Dict[str, float]:
    dice = (2.0 * tp) / (2.0 * tp + fp + fn)
    iou = tp / (tp + fp + fn)
    return {"dice": round(dice, 4), "iou": round(iou, 4)}


def calc_classification_metrics(tp: int, tn: int, fp: int, fn: int) -> Dict[str, float]:
    acc = (tp + tn) / (tp + tn + fp + fn)
    prec = tp / (tp + fp)
    rec = tp / (tp + fn)
    spec = tn / (tn + fp)
    f1 = 2 * prec * rec / (prec + rec)
    return {
        "accuracy": round(acc, 4),
        "precision": round(prec, 4),
        "recall": round(rec, 4),
        "specificity": round(spec, 4),
        "f1": round(f1, 4),
    }


def calc_bce(y: int, y_hat: float) -> float:
    return round(-(y * math.log(y_hat) + (1 - y) * math.log(1 - y_hat)), 4)


def build_lesson_json(spec: Dict[str, Any]) -> Dict[str, Any]:
    lid = spec["id"]
    mid = spec["module_id"]
    title = spec["title"]
    mod_num = spec["module_number"]
    obj_list = spec["objectives"]

    # Build 10 distinct MCQs from topic concepts + key terms + numericals + safety
    mcqs = spec.get("mcqs") or []
    if len(mcqs) < 10:
        mcqs = generate_lesson_mcqs(lid, mid, title, spec, obj_list)

    # Build 2x2m, 2x3m, 2x5m practice questions (kept separate from official EQB)
    subj_2m = spec.get("two_mark") or [
        {
            "id": f"{lid}-2m-1",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 2,
            "question_type": "theory",
            "question": f"Define {title} in the context of medical data analytics and state one clinical use case.",
            "answer": f"{spec['formal_definition']} Clinical use case: {spec['use_cases'][0]}",
        },
        {
            "id": f"{lid}-2m-2",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 2,
            "question_type": "theory",
            "question": f"List two key advantages and two limitations of {title} in healthcare deployments.",
            "answer": f"Advantages: {'; '.join(spec['advantages'][:2])}. Limitations: {'; '.join(spec['limitations'][:2])}.",
        },
    ]
    subj_3m = spec.get("three_mark") or [
        {
            "id": f"{lid}-3m-1",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 3,
            "question_type": "architecture",
            "question": f"Explain the step-by-step working principle of {title} with reference to its core architecture.",
            "answer": " ".join(spec["working_steps"]),
        },
        {
            "id": f"{lid}-3m-2",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 3,
            "question_type": "numerical" if spec.get("numerical") else "clinical_case",
            "question": spec["numerical"]["problem"] if spec.get("numerical") else f"Explain the clinical safety considerations and common pitfalls when applying {title}.",
            "answer": (
                f"Formula: {spec['numerical']['formula']}. Calculation: {spec['numerical']['steps']} Final Answer: {spec['numerical']['answer']}."
                if spec.get("numerical")
                else f"Safety: {spec['clinical_safety']} Common mistake: {spec['common_mistakes'][0]}"
            ),
        },
    ]
    subj_5m = spec.get("five_mark") or [
        {
            "id": f"{lid}-5m-1",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 5,
            "question_type": "diagram_based",
            "question": f"With a neat labelled block diagram, explain {title}, its mathematical/algorithmic formulation, and healthcare applications.",
            "answer": (
                f"Diagram ({spec['diagram']}): {spec['architecture']} "
                f"Working: {' '.join(spec['working_steps'])} "
                f"Applications: {'; '.join(spec['use_cases'])}."
            ),
        },
        {
            "id": f"{lid}-5m-2",
            "lesson_id": lid,
            "module_id": mid,
            "marks": 5,
            "question_type": "case_based",
            "question": f"Analyze a real-world clinical scenario applying {title}. Discuss workflow steps, evaluation metrics, limitations, and clinical safety.",
            "answer": (
                f"Case context: {spec['use_cases'][0]}. "
                f"Advantages: {'; '.join(spec['advantages'])}. "
                f"Limitations: {'; '.join(spec['limitations'])}. "
                f"Clinical safety: {spec['clinical_safety']}"
            ),
        },
    ]

    flashcards = spec.get("flashcards") or [
        {"id": f"{lid}-fc-1", "lesson_id": lid, "front": f"What is {title}?", "back": spec["simple_explanation"]},
        {"id": f"{lid}-fc-2", "lesson_id": lid, "front": f"Formal definition of {title}", "back": spec["formal_definition"]},
        {"id": f"{lid}-fc-3", "lesson_id": lid, "front": f"Key terminology in {title}", "back": "; ".join(f"{k}: {v}" for k, v in spec["terminology"][:3])},
        {"id": f"{lid}-fc-4", "lesson_id": lid, "front": f"Primary clinical use case of {title}", "back": spec["use_cases"][0]},
        {"id": f"{lid}-fc-5", "lesson_id": lid, "front": f"Key clinical safety rule for {title}", "back": spec["clinical_safety"]},
    ]

    content_blocks: List[Dict[str, Any]] = [
        {"type": "heading", "text": title},
        {"type": "paragraph", "text": spec["introduction"]},
        {"type": "analogy", "title": "Intuition & Everyday Analogy", "text": spec["simple_explanation"]},
        {"type": "definition", "title": "Formal Technical Definition", "text": spec["formal_definition"]},
        {"type": "diagram", "diagram_file": spec["diagram"], "title": f"{title} — Architecture Diagram"},
        {"type": "step_by_step", "title": "Step-by-Step Working Principle", "steps": spec["working_steps"]},
    ]
    if spec.get("formula"):
        content_blocks.append({
            "type": "formula",
            "latex": spec["formula"]["latex"],
            "symbols": spec["formula"]["symbols"],
        })
    if spec.get("numerical"):
        content_blocks.append({"type": "numerical", **spec["numerical"]})
    if spec.get("code"):
        content_blocks.append({"type": "code", **spec["code"]})
    content_blocks.extend([
        {"type": "clinical_case", "title": "Real-World Healthcare Use Cases", "cases": spec["use_cases"]},
        {"type": "warning", "title": "Clinical Safety & Limitations", "text": f"{spec['clinical_safety']} Limitations: {'; '.join(spec['limitations'])}"},
        {"type": "summary", "title": "Revision Notes & Summary", "points": spec["revision_notes"], "summary": spec["summary"]},
    ])

    return {
        "id": lid,
        "module_id": mid,
        "module_number": mod_num,
        "order_index": spec["order_index"],
        "slug": spec["slug"],
        "title": title,
        "difficulty": spec.get("difficulty", "Beginner" if mod_num <= 2 else "Intermediate" if mod_num <= 4 else "Advanced"),
        "estimated_minutes": spec.get("estimated_minutes", 20),
        "prerequisites": spec.get("prerequisites", []),
        "learning_objectives": obj_list,
        "introduction": spec["introduction"],
        "simple_explanation": spec["simple_explanation"],
        "formal_definition": spec["formal_definition"],
        "key_terminology": spec["terminology"],
        "architecture": spec["architecture"],
        "diagram": spec["diagram"],
        "working_steps": spec["working_steps"],
        "formula": spec.get("formula"),
        "numerical": spec.get("numerical"),
        "use_cases": spec["use_cases"],
        "code": spec.get("code"),
        "advantages": spec["advantages"],
        "disadvantages": spec["disadvantages"],
        "limitations": spec["limitations"],
        "common_mistakes": spec["common_mistakes"],
        "comparison_table": spec.get("comparison_table"),
        "clinical_safety": spec["clinical_safety"],
        "exam_points": spec["exam_points"],
        "revision_notes": spec["revision_notes"],
        "summary": spec["summary"],
        "content_blocks": content_blocks,
        "flashcards": flashcards,
        "mcqs": mcqs,
        "practice_subjective": {
            "two_mark": subj_2m,
            "three_mark": subj_3m,
            "five_mark": subj_5m,
        },
        "references": spec["references"],
        "related_lessons": spec.get("related_lessons", []),
    }


def generate_lesson_mcqs(
    lid: str, mid: str, title: str, spec: Dict[str, Any], objectives: List[str]
) -> List[Dict[str, Any]]:
    """Generates 10 distinct, non-trivial MCQs grounded in each lesson's actual fields."""
    t0 = spec["terminology"][0]
    t1 = spec["terminology"][1] if len(spec["terminology"]) > 1 else spec["terminology"][0]
    use0 = spec["use_cases"][0]
    adv0 = spec["advantages"][0]
    lim0 = spec["limitations"][0]
    mis0 = spec["common_mistakes"][0]
    step0 = spec["working_steps"][0]
    step_last = spec["working_steps"][-1]
    obj0 = objectives[0]
    obj1 = objectives[1] if len(objectives) > 1 else objectives[0]

    items = [
        ("easy", obj0, f"Which statement best defines {title}?",
         spec["formal_definition"],
         "A static manual rulebook that never updates from data",
         "A hardware-only imaging tube inside a CT gantry",
         "An unvalidated hospital billing spreadsheet",
         "A", f"{title} is formally defined as: {spec['formal_definition']}"),
        ("easy", obj0, f"In the context of {title}, what does '{t0[0]}' refer to?",
         t0[1],
         "A hospital DICOM PACS network port number",
         "A physical X-ray collimator blade",
         "An encrypted patient insurance ID",
         "A", f"Key concept '{t0[0]}': {t0[1]}."),
        ("easy", obj1, f"Which of the following is a primary real-world healthcare application of {title}?",
         use0,
         "Replacing licensed radiologists without clinical oversight",
         "Generating synthetic hospital electricity tariffs",
         "Bypassing HIPAA and DPDP patient consent rules",
         "A", f"A core clinical application is: {use0}."),
        ("medium", obj1, f"What is the first operational step in the working pipeline of {title}?",
         step0,
         "Deploying unvalidated weights directly to ICU monitors",
         "Discarding all ground-truth labels prior to evaluation",
         "Encrypting test labels so metrics cannot be computed",
         "A", f"Step 1 of the workflow is: {step0}."),
        ("medium", obj1, f"Which outcome occurs at the final stage of {title}?",
         step_last,
         "Manual film chemical development in a darkroom",
         "Deleting input medical records immediately after ingestion",
         "Converting RGB monitors into CRT oscilloscopes",
         "A", f"The final pipeline stage completes with: {step_last}."),
        ("medium", obj0, f"Which is a documented advantage of {title} in medical data analytics?",
         adv0,
         "Guarantees 100% accuracy across every unseen hospital scanner",
         "Eliminates the need for external clinical validation trials",
         "Works identically without data preprocessing or normalization",
         "A", f"Key advantage: {adv0}."),
        ("medium", obj1, f"Which limitation must engineers account for when deploying {title} clinically?",
         lim0,
         "Infinite generalization across arbitrary patient demographics without tuning",
         "Zero memory footprint regardless of 3D volume resolution",
         "Complete immunity to dataset shift and class imbalance",
         "A", f"Critical limitation: {lim0}."),
        ("hard", obj1, f"Which common misconception should be avoided in {title}?",
         f"Assuming: {mis0}",
         "Evaluating models on held-out patient-level splits",
         "Checking class balance before selecting evaluation metrics",
         "Keeping clinical oversight in decision-support workflows",
         "A", f"Common mistake to avoid: {mis0}."),
        ("hard", obj0, f"Which clinical safety practice is mandatory when using {title}?",
         spec["clinical_safety"],
         "Auto-prescribing medication without clinician sign-off",
         "Training directly on un-anonymized patient identifiers",
         "Ignoring calibration and uncertainty estimates",
         "A", f"Mandatory safety rule: {spec['clinical_safety']}"),
        ("medium", obj0, f"In {title}, what is the role of '{t1[0]}'?",
         t1[1],
         "Increasing ionizing radiation dose during MRI scans",
         "Disabling gradient updates during model optimization",
         "Storing raw passwords inside client-side browser storage",
         "A", f"'{t1[0]}' means: {t1[1]}."),
    ]

    mcqs: List[Dict[str, Any]] = []
    # Rotate correct option letter across A, B, C, D so answers aren't always 'A'
    letters = ["A", "B", "C", "D"]
    for idx, (diff, obj, qtext, corr, d1, d2, d3, _, expl) in enumerate(items, start=1):
        target_pos = (idx - 1) % 4
        distractors = [d1, d2, d3]
        opts_text = []
        d_i = 0
        for pos in range(4):
            if pos == target_pos:
                opts_text.append(corr)
            else:
                opts_text.append(distractors[d_i])
                d_i += 1
        mcqs.append({
            "id": f"{lid}-mcq-{idx:02d}",
            "lesson_id": lid,
            "module_id": mid,
            "difficulty": diff,
            "learning_objective": obj,
            "question_text": qtext,
            "options": [{"id": letters[p], "text": opts_text[p]} for p in range(4)],
            "correct_option_id": letters[target_pos],
            "explanation": expl,
        })
    return mcqs
