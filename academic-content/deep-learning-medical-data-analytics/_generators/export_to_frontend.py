"""Exports validated AIDS 12804.1 dataset and SVGs into frontend/public & frontend/src/data/dlmdaData.ts."""
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent.parent
AC_DIR = ROOT / "academic-content" / "deep-learning-medical-data-analytics"
FE_DIAG_DIR = ROOT / "frontend" / "public" / "diagrams" / "dlmda"
FE_OUT = ROOT / "frontend" / "src" / "data" / "dlmdaData.ts"


def main() -> None:
    FE_DIAG_DIR.mkdir(parents=True, exist_ok=True)
    for svg in (AC_DIR / "assets" / "diagrams").glob("*.svg"):
        shutil.copy2(svg, FE_DIAG_DIR / svg.name)

    course = json.loads((AC_DIR / "course.json").read_text(encoding="utf-8"))
    lesson_files = sorted((AC_DIR / "modules").glob("module-*/*.json"))
    lessons = [json.loads(p.read_text(encoding="utf-8")) for p in lesson_files]

    sims = json.loads((AC_DIR / "simulations" / "simulations.json").read_text(encoding="utf-8"))["items"]
    pracs = json.loads((AC_DIR / "practicals" / "practicals.json").read_text(encoding="utf-8"))["items"]
    qb = json.loads((AC_DIR / "question-bank" / "practice-questions.json").read_text(encoding="utf-8"))
    fcs = json.loads((AC_DIR / "flashcards" / "flashcards.json").read_text(encoding="utf-8"))["items"]

    # Build CurriculumModule[] shape
    modules_out = []
    for m in course["modules"]:
        mod_lessons = sorted([l for l in lessons if l["module_id"] == m["id"]], key=lambda x: x["order_index"])
        modules_out.append({
            "id": m["id"],
            "module_number": m["module_number"],
            "title": m["title"],
            "description": f"Module {m['module_number']} ({m['teaching_hours']} hours) — {m['title']}",
            "theory_hours": m["teaching_hours"],
            "co_tags": m["co_tags"],
            "topics_count": len(mod_lessons),
            "completed_topics_count": 0,
            "topics": [
                {
                    "id": l["id"],
                    "slug": l["slug"],
                    "title": f"{l['order_index']}. {l['title']}",
                    "order_index": l["order_index"],
                    "co_tags": m["co_tags"],
                    "read_time_minutes": l["estimated_minutes"],
                    "is_completed": False,
                }
                for l in mod_lessons
            ],
        })

    # Build TopicPayload dictionary keyed by slug
    topics_by_slug = {}
    quiz_registry = {}
    for mod in modules_out:
        mod_lessons = [l for l in lessons if l["module_id"] == mod["id"]]
        mod_lessons.sort(key=lambda x: x["order_index"])
        quiz_registry[mod["id"]] = []
        for idx, l in enumerate(mod_lessons):
            prev_slug = mod_lessons[idx - 1]["slug"] if idx > 0 else None
            next_slug = mod_lessons[idx + 1]["slug"] if idx < len(mod_lessons) - 1 else None
            diag_id = f"diag-{l['id']}"
            sections = [
                {
                    "id": f"{l['id']}-sec-1",
                    "section_number": 1,
                    "section_type": "overview",
                    "title": "Introduction & Intuition",
                    "content_markdown": f"{l['introduction']}\n\n**Intuition & Analogy:** {l['simple_explanation']}\n\n**Formal Definition:** {l['formal_definition']}",
                    "formula_latex": l["formula"]["latex"] if l.get("formula") else None,
                    "linked_diagram_id": diag_id,
                },
                {
                    "id": f"{l['id']}-sec-2",
                    "section_number": 2,
                    "section_type": "architecture",
                    "title": "Architecture & Working Principle",
                    "content_markdown": f"**Architecture:** {l['architecture']}\n\n**Step-by-Step Working:**\n" + "\n".join(f"- {s}" for s in l["working_steps"]) + "\n\n**Key Terminology:**\n" + "\n".join(f"- **{k}:** {v}" for k, v in l["key_terminology"]),
                    "formula_latex": None,
                    "linked_diagram_id": diag_id,
                },
                {
                    "id": f"{l['id']}-sec-3",
                    "section_number": 3,
                    "section_type": "clinical",
                    "title": "Healthcare Applications, Safety & Numericals",
                    "content_markdown": "**Clinical Use Cases:**\n" + "\n".join(f"- {u}" for u in l["use_cases"]) + (f"\n\n**Solved Numerical:** {l['numerical']['problem']}\n- **Formula:** `{l['numerical']['formula']}`\n- **Steps:** {l['numerical']['steps']}\n- **Answer:** **{l['numerical']['answer']}**" if l.get("numerical") else "") + (f"\n\n**Python Implementation ({l['code']['title']}):**\n```python\n{l['code']['source']}\n```\n**Expected Output:** `{l['code']['expected_output']}`" if l.get("code") else "") + f"\n\n**Clinical Safety:** {l['clinical_safety']}\n\n**Summary:** {l['summary']}",
                    "formula_latex": None,
                    "linked_diagram_id": None,
                },
            ]
            topics_by_slug[l["slug"]] = {
                "id": l["id"],
                "slug": l["slug"],
                "title": f"{l['order_index']}. {l['title']}",
                "order_index": l["order_index"],
                "co_tags": mod["co_tags"],
                "read_time_minutes": l["estimated_minutes"],
                "is_completed": False,
                "module": {
                    "id": mod["id"],
                    "module_number": mod["module_number"],
                    "title": mod["title"],
                },
                "sections": sections,
                "diagrams": [
                    {
                        "id": diag_id,
                        "title": f"{l['title']} — Diagram",
                        "diagram_type": "svg",
                        "code_or_markup": f"/diagrams/dlmda/{l['diagram']}",
                    }
                ],
                "visual_assets": [
                    {
                        "id": f"va-{l['id']}",
                        "title": f"{l['title']} — Architecture Illustration",
                        "storage_url": f"/diagrams/dlmda/{l['diagram']}",
                        "alt_text": f"Educational diagram for {l['title']}",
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
                    for q in l["mcqs"][:3]
                ],
                "previous_topic_slug": prev_slug,
                "next_topic_slug": next_slug,
            }
            for q in l["mcqs"][:3]:
                quiz_registry[mod["id"]].append({
                    "id": q["id"],
                    "moduleId": mod["id"],
                    "co_tag": mod["co_tags"][0],
                    "question_text": q["question_text"],
                    "options": q["options"],
                    "correct_option_id": q["correct_option_id"],
                    "explanation": q["explanation"],
                })

    ts = (
        "// Auto-generated from validated academic-content/deep-learning-medical-data-analytics/\n"
        "import type { CurriculumModule } from './curriculumData';\n"
        "import type { TopicPayload } from '@/components/topic/DualPanelViewer';\n"
        "import type { QuizQuestionItem } from './quizDatabase';\n\n"
        "export const DL_COURSE_METADATA = " + json.dumps({
            "subject_id": course["subject_id"],
            "title": "Deep Learning in Medical Data Analytics: Complete Study Notes",
            "course_code": course["course_code"],
            "university": course["university"],
            "official_eqb_published": course["official_eqb_published"],
            "official_eqb_empty_message": course["official_eqb_empty_message"],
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
        "export const DL_FLASHCARDS = " + json.dumps(fcs[:60], indent=2) + ";\n\n"
        "export const DL_PRACTICE_COUNTS = " + json.dumps(qb["counts"], indent=2) + ";\n\n"
        "export const DL_PRACTICE_SUBJECTIVE_SAMPLE = " + json.dumps({
            "two_mark": qb["two_mark"][:24],
            "three_mark": qb["three_mark"][:24],
            "five_mark": qb["five_mark"][:24],
        }, indent=2) + ";\n"
    )
    FE_OUT.write_text(ts, encoding="utf-8")
    print(f"Exported {len(modules_out)} DL modules, {len(topics_by_slug)} topics, {len(sims)} sims, {len(pracs)} practicals to {FE_OUT}")


if __name__ == "__main__":
    main()
