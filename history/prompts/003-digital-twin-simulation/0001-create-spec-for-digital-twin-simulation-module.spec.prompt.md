---
id: {{ID}}
title: {{TITLE}}
stage: {{STAGE}}
date: {{DATE_ISO}}
surface: {{SURFACE}}
model: {{MODEL}}
feature: {{FEATURE}}
branch: {{BRANCH}}
user: {{USER}}
command: {{COMMAND}}
labels: [{{LABELS}}]
links:
  spec: {{LINKS_SPEC}}
  ticket: {{LINKS_TICKET}}
  adr: {{LINKS_ADR}}
  pr: {{LINKS_PR}}
files:
{{FILES_YAML}}
tests:
{{TESTS_YAML}}
---

## Prompt

Goal: Create Module 2 for the book "Physical AI & Humanoid Robotics" following all rules defined in /sp.constitution. Requirements: - Must strictly follow the project's core structure and academic style. - Content must align with: • Course overview • Weekly breakdown • Learning outcomes • Capstone requirements - Maintain accuracy for simulation technologies (Gazebo, Unity, physics engines, URDF/SDF). Include in the Module: • Module Title • Learning Objectives • Overview • Detailed Sections (4–7 sections) • Hands-on examples (Gazebo + Unity workflows, commands, configs) • Sensor simulation examples (LiDAR, IMU, Depth) • Diagrams (ASCII if needed) • Summary • References (APA format) Module Topic: "The Digital Twin (Gazebo & Unity)"

## Response snapshot

The feature specification for "Module 2: The Digital Twin (Gazebo & Unity)" has been created at `specs/003-digital-twin-simulation/spec.md`. A new branch `003-digital-twin-simulation` was created. A quality checklist was also generated and passed at `specs/003-digital-twin-simulation/checklists/requirements.md`.

## Outcome

- ✅ Impact: {{OUTCOME_IMPACT}}
- 🧪 Tests: {{TESTS_SUMMARY}}
- 📁 Files: {{FILES_SUMMARY}}
- 🔁 Next prompts: {{NEXT_PROMPTS}}
- 🧠 Reflection: {{REFLECTION_NOTE}}

## Evaluation notes (flywheel)

- Failure modes observed: {{FAILURE_MODES}}
- Graders run and results (PASS/FAIL): {{GRADER_RESULTS}}
- Prompt variant (if applicable): {{PROMPT_VARIANT_ID}}
- Next experiment (smallest change to try): {{NEXT_EXPERIMENT}}
