# Reusable Module Starter Template

Use these templates when developing **Module 1 (`feature/module-1`)** or **Module 2 (`feature/module-2`)** so your code matches GyaanLab's exact types, design system, and database schema.

## Quick Steps
1. **Define Module & Topic Content:**
   - Copy `moduleData.template.ts` into `frontend/src/data/customModuleXData.ts` (update module number, slug, topics, Mermaid diagrams, and MCQs).
   - Register your module in `ALL_MODULES` and `TOPICS_DATA_REGISTRY` inside `frontend/src/data/curriculumData.ts`.
   - Register your quiz in `frontend/src/data/quizDatabase.ts` and any video links in `frontend/src/data/topicVideos.ts`.
2. **Create an Interactive Simulation (optional):**
   - Copy `SimulationTemplate.tsx` into `frontend/src/app/playground/<your-sim-slug>/page.tsx`.
3. **Create a Version-Controlled Seed Script:**
   - Copy `seed_module_template.py` into `backend/scripts/seed_module_<x>.py` and customize the module/topic/question payload so your content can be promoted to hosted DBs cleanly.
4. **Test Locally:**
   - Run `npm run dev`, visit `http://localhost:3000/course`, and run `npm run test:all`.
