"""Automated academic content & numerical validator for AIDS 12804.1."""
import ast
import json
import xml.etree.ElementTree as ET
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def main() -> None:
    errors: list[str] = []
    warnings: list[str] = []

    course = json.loads((BASE_DIR / "course.json").read_text(encoding="utf-8"))
    refs = {r["id"] for r in json.loads((BASE_DIR / "references" / "references.json").read_text(encoding="utf-8"))}

    lesson_files = sorted((BASE_DIR / "modules").glob("module-*/*.json"))
    if len(lesson_files) != 64:
        errors.append(f"Expected 64 lessons, found {len(lesson_files)}")

    seen_ids = set()
    seen_slugs = set()
    seen_mcq_texts = set()
    total_mcqs = 0
    total_fc = 0
    total_2m = 0
    total_3m = 0
    total_5m = 0
    code_checked = 0

    for lf in lesson_files:
        data = json.loads(lf.read_text(encoding="utf-8"))
        lid = data.get("id", "")
        slug = data.get("slug", "")
        if lid in seen_ids:
            errors.append(f"Duplicate lesson id: {lid}")
        seen_ids.add(lid)
        if slug in seen_slugs:
            errors.append(f"Duplicate lesson slug: {slug}")
        seen_slugs.add(slug)

        raw_txt = lf.read_text(encoding="utf-8")
        for forbidden in ("TODO", "TBD", "Lorem ipsum", "placeholder lesson", "AIzaSy"):
            if forbidden.lower() in raw_txt.lower():
                errors.append(f"Forbidden token '{forbidden}' in {lf.name}")

        diag_path = BASE_DIR / "assets" / "diagrams" / data.get("diagram", "")
        if not diag_path.exists():
            errors.append(f"Missing diagram {diag_path} referenced by {lid}")
        else:
            ET.fromstring(diag_path.read_text(encoding="utf-8"))

        for rid in data.get("references", []):
            if rid not in refs:
                errors.append(f"Unresolved reference '{rid}' in {lid}")

        if data.get("code") and data["code"].get("language") == "python":
            ast.parse(data["code"]["source"])
            code_checked += 1

        mcqs = data.get("mcqs", [])
        if len(mcqs) != 10:
            errors.append(f"{lid} has {len(mcqs)} MCQs (expected 10)")
        for q in mcqs:
            total_mcqs += 1
            qt = q["question_text"].strip().lower()
            if qt in seen_mcq_texts:
                errors.append(f"Duplicate MCQ text in {lid}: {q['question_text'][:60]}")
            seen_mcq_texts.add(qt)
            opts = [o["id"] for o in q["options"]]
            if len(set(opts)) != 4 or q["correct_option_id"] not in opts:
                errors.append(f"Invalid MCQ options/answer in {q['id']}")

        fcs = data.get("flashcards", [])
        if len(fcs) != 5:
            errors.append(f"{lid} has {len(fcs)} flashcards (expected 5)")
        total_fc += len(fcs)

        subj = data.get("practice_subjective", {})
        total_2m += len(subj.get("two_mark", []))
        total_3m += len(subj.get("three_mark", []))
        total_5m += len(subj.get("five_mark", []))

    sims = json.loads((BASE_DIR / "simulations" / "simulations.json").read_text(encoding="utf-8"))
    if sims["count"] != 18:
        errors.append(f"Expected 18 simulations, got {sims['count']}")

    pracs = json.loads((BASE_DIR / "practicals" / "practicals.json").read_text(encoding="utf-8"))
    if pracs["count"] != 12:
        errors.append(f"Expected 12 practicals, got {pracs['count']}")
    for p in pracs["items"]:
        ast.parse(p["starter_code"])
        ast.parse(p["reference_code"])
        code_checked += 2
        if len(p["viva_questions"]) != 10:
            errors.append(f"{p['id']} has {len(p['viva_questions'])} viva questions (expected 10)")

    # Verify official EQB remains unpublished
    if course.get("official_eqb_published") is not False:
        errors.append("official_eqb_published must remain False until owner supplies official EQB")

    report = {
        "status": "PASSED" if not errors else "FAILED",
        "lessons_verified": len(lesson_files),
        "mcqs_verified": total_mcqs,
        "two_mark_verified": total_2m,
        "three_mark_verified": total_3m,
        "five_mark_verified": total_5m,
        "flashcards_verified": total_fc,
        "simulations_verified": sims["count"],
        "practicals_verified": pracs["count"],
        "python_snippets_ast_parsed": code_checked,
        "errors": errors,
        "warnings": warnings,
        "pending_human_review": [
            "Faculty/subject-matter review of 64 generated lessons and 1,024 practice questions before production publishing",
            "Official university EQB upload pending from project owner",
        ],
    }
    (BASE_DIR / "validation" / "validation-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
