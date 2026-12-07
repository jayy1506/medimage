"""
Idempotent Seed Script Template for New Academic Modules.
Copy to backend/scripts/seed_module_<n>.py and customize for your module.
"""

import asyncio
import sys
import uuid
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy.future import select
from app.db.session import AsyncSessionLocal
from app.models.course import Module, Topic, TopicSection


MODULE_SPEC = {
    "module_number": 99,
    "title": "Sample Academic Module",
    "description": "Template module for independent teammate development.",
    "theory_hours": 6,
    "co_tags": ["CO1"],
    "order_index": 99,
    "topics": [
        {
            "slug": "m99-t1-sample-topic",
            "title": "1. Sample Topic Title",
            "order_index": 1,
            "co_tags": ["CO1"],
            "read_time_minutes": 15,
            "sections": [
                {
                    "section_number": 1,
                    "section_type": "overview",
                    "title": "Core Overview",
                    "content_markdown": "Replace with your version-controlled academic markdown content.",
                    "formula_latex": r"I = I_0 e^{-\mu x}",
                }
            ],
        }
    ],
}


async def seed_module() -> None:
    async with AsyncSessionLocal() as session:
        res = await session.execute(
            select(Module).where(Module.module_number == MODULE_SPEC["module_number"])
        )
        mod = res.scalar_one_or_none()
        if mod is None:
            mod = Module(
                id=uuid.uuid4(),
                module_number=MODULE_SPEC["module_number"],
                title=MODULE_SPEC["title"],
                description=MODULE_SPEC["description"],
                theory_hours=MODULE_SPEC["theory_hours"],
                co_tags=MODULE_SPEC["co_tags"],
                order_index=MODULE_SPEC["order_index"],
            )
            session.add(mod)
            await session.flush()

        for t_spec in MODULE_SPEC["topics"]:
            t_res = await session.execute(select(Topic).where(Topic.slug == t_spec["slug"]))
            topic = t_res.scalar_one_or_none()
            if topic is None:
                topic = Topic(
                    id=uuid.uuid4(),
                    module_id=mod.id,
                    slug=t_spec["slug"],
                    title=t_spec["title"],
                    order_index=t_spec["order_index"],
                    co_tags=t_spec["co_tags"],
                    read_time_minutes=t_spec["read_time_minutes"],
                )
                session.add(topic)
                await session.flush()

                for s_spec in t_spec["sections"]:
                    session.add(
                        TopicSection(
                            id=uuid.uuid4(),
                            topic_id=topic.id,
                            section_number=s_spec["section_number"],
                            section_type=s_spec["section_type"],
                            title=s_spec["title"],
                            content_markdown=s_spec["content_markdown"],
                            formula_latex=s_spec.get("formula_latex"),
                            order_index=s_spec["section_number"],
                        )
                    )

        await session.commit()
    print(f"Seeded module {MODULE_SPEC['module_number']} successfully.")


if __name__ == "__main__":
    asyncio.run(seed_module())
