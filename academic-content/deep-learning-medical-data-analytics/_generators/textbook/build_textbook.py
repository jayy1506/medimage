# -*- coding: utf-8 -*-
"""Build comprehensive university-level DLMDA textbook into course.json and frontend/src/data/dlmdaData.ts."""

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO_ROOT = HERE.parents[3]
sys.path.insert(0, str(HERE))

from mod1 import MODULE_1_TOPICS
from mod2 import MODULE_2_TOPICS
from mod3 import MODULE_3_TOPICS
from mod4 import MODULE_4_TOPICS
from mod5 import MODULE_5_TOPICS
from mod6 import MODULE_6_TOPICS
from svg_assets import write_missing_svgs


ALL_TEXTBOOK_TOPICS = {
    **MODULE_1_TOPICS,
    **MODULE_2_TOPICS,
    **MODULE_3_TOPICS,
    **MODULE_4_TOPICS,
    **MODULE_5_TOPICS,
    **MODULE_6_TOPICS,
}


def extract_json_block(ts_text: str, start_marker: str, end_marker: str):
    s_idx = ts_text.index(start_marker) + len(start_marker)
    e_idx = ts_text.index(end_marker, s_idx)
    raw = ts_text[s_idx:e_idx].strip()
    if raw.endswith(";"):
        raw = raw[:-1].strip()
    return json.loads(raw)


def main() -> None:
    written_svgs = write_missing_svgs(REPO_ROOT)
    print(f"Generated/updated {len(written_svgs)} SVG diagrams: {', '.join(written_svgs)}")

    dlmda_ts_path = REPO_ROOT / "frontend" / "src" / "data" / "dlmdaData.ts"
    existing_ts = dlmda_ts_path.read_text(encoding="utf-8")

    metadata = extract_json_block(
        existing_ts,
        "export const DL_COURSE_METADATA =",
        "export const DL_QUICK_FORMULAS =",
    )
    modules = extract_json_block(
        existing_ts,
        "export const DL_MODULES: CurriculumModule[] =",
        "export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> =",
    )
    topics_by_slug = extract_json_block(
        existing_ts,
        "export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> =",
        "export const DL_QUIZ_REGISTRY: Record<string, QuizQuestionItem[]> =",
    )
    marker = "export const DL_QUIZ_REGISTRY: Record<string, QuizQuestionItem[]> ="
    tail_ts = existing_ts[existing_ts.index(marker):]

    assert len(topics_by_slug) == 31, f"Expected 31 official topics, found {len(topics_by_slug)}"
    assert set(topics_by_slug.keys()) == set(ALL_TEXTBOOK_TOPICS.keys()), (
        f"Topic slug mismatch! Missing: {set(topics_by_slug) - set(ALL_TEXTBOOK_TOPICS)}"
    )

    pub_svg_dir = REPO_ROOT / "frontend" / "public" / "diagrams" / "dlmda"

    for slug, tb_spec in ALL_TEXTBOOK_TOPICS.items():
        t = topics_by_slug[slug]
        t["read_time_minutes"] = tb_spec["read_time_minutes"]
        t["sections"] = tb_spec["sections"]
        t["diagrams"] = tb_spec["diagrams"]

        visual_assets = []
        for idx, diag in enumerate(tb_spec["diagrams"]):
            svg_path = diag["code_or_markup"]
            svg_file = pub_svg_dir / Path(svg_path).name
            assert svg_file.exists(), f"Missing SVG asset {svg_file} referenced by {slug}"
            visual_assets.append({
                "id": f"va-{slug}-{idx+1}",
                "title": diag["title"],
                "storage_url": svg_path,
                "alt_text": diag["title"],
                "license": "CC-BY-4.0 GyaanLab Academic",
                "status": "approved",
            })
        t["visual_assets"] = visual_assets

    for mod in modules:
        for mod_topic in mod["topics"]:
            slug = mod_topic["slug"]
            mod_topic["read_time_minutes"] = ALL_TEXTBOOK_TOPICS[slug]["read_time_minutes"]

    course_json_path = REPO_ROOT / "academic-content" / "deep-learning-medical-data-analytics" / "course.json"
    course_data = json.loads(course_json_path.read_text(encoding="utf-8"))
    for mod in course_data["modules"]:
        for mod_topic in mod.get("topics", []):
            slug = mod_topic.get("slug")
            if slug in ALL_TEXTBOOK_TOPICS:
                mod_topic["read_time_minutes"] = ALL_TEXTBOOK_TOPICS[slug]["read_time_minutes"]
    course_json_path.write_text(json.dumps(course_data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    quick_formulas = [
        {"name": "Artificial Neuron", "formula": r"z = \sum_{i=1}^n w_i x_i + b, \; \hat{y} = \sigma(z)", "notes": "Weighted affine sum followed by nonlinear activation."},
        {"name": "2D Conv Output Size", "formula": r"O = \left\lfloor \frac{N + 2P - K}{S} \right\rfloor + 1", "notes": "Spatial dimension after kernel K, padding P, stride S."},
        {"name": "Binary Cross-Entropy", "formula": r"\mathcal{L}_{BCE} = -[y\log(\hat{y}) + (1-y)\log(1-\hat{y})]", "notes": "Primary binary disease screening loss."},
        {"name": "Dice & IoU", "formula": r"\text{Dice} = \frac{2TP}{2TP+FP+FN}, \; \text{IoU} = \frac{TP}{TP+FP+FN}", "notes": "Standard MRI tumor segmentation overlap metrics."},
        {"name": "Pulse Oximetry Ratio", "formula": r"R = \frac{AC_{660}/DC_{660}}{AC_{940}/DC_{940}}", "notes": "Red vs IR pulsatile absorption ratio for SpO2."},
    ]

    header_ts = f"""// Auto-generated university-level digital textbook for DLMDA (31 official topics across 6 modules, 45 hours)
import type {{ CurriculumModule }} from './curriculumData';
import type {{ TopicPayload }} from '@/components/topic/DualPanelViewer';
import type {{ QuizQuestionItem }} from './quizDatabase';

export const DL_COURSE_METADATA = {json.dumps(metadata, indent=2)};

export const DL_QUICK_FORMULAS = {json.dumps(quick_formulas, indent=2)};

export const DL_MODULES: CurriculumModule[] = {json.dumps(modules, indent=2)};

export const DL_TOPICS_BY_SLUG: Record<string, TopicPayload> = {json.dumps(topics_by_slug, indent=2)};

"""

    dlmda_ts_path.write_text(header_ts + tail_ts, encoding="utf-8")
    total_sections = sum(len(t["sections"]) for t in topics_by_slug.values())
    print(f"SUCCESS: Built {len(topics_by_slug)} official DLMDA textbook topics ({total_sections} rich sections) into course.json & dlmdaData.ts.")


if __name__ == "__main__":
    main()
