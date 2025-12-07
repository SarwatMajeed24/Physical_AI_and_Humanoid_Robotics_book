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

## PROMPT_TEXT

/sp.specify Goal: Create Module 1 for the book "Physical AI & Humanoid Robotics" according to the rules defined in /sp.constitution. Requirements: - Must strictly follow the project's core principles and key standards. - Module content must align with the course design, weekly breakdown, and capstone goals. - Maintain accuracy for ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA systems. - Content style: Technical, academic, and engineering-focused. - Include: • Module Title • Learning Objectives • Overview • Detailed Sections (4–7 sections) • Hands-on examples (commands, code, workflows) • Diagrams (ASCII when needed) • Summary • References (APA format) Module Topic: "The Robotic Nervous System (ROS 2)"

## RESPONSE_TEXT

The feature specification for "Module 1: The Robotic Nervous System (ROS 2)" has been created at `specs/002-ros2-nervous-system/spec.md`. A new branch `002-ros2-nervous-system` was created. A quality checklist was also generated and passed at `specs/002-ros2-nervous-system/checklists/requirements.md`.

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
