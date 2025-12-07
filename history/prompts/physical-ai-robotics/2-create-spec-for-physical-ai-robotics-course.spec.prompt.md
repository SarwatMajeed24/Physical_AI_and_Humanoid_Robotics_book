---
id: 2
title: Create spec for Physical AI & Humanoid Robotics Course
stage: spec
date: 2025-12-06
surface: agent
model: claude-sonnet-4-5-20250929
feature: physical-ai-robotics
branch: 001-physical-ai-robotics
user: user
command: /sp.specify
labels: [spec, feature-development, physical-ai-robotics]
links:
  spec: /home/sweetoo/Documents/GenerativeAI/specs/001-physical-ai-robotics/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - /home/sweetoo/Documents/GenerativeAI/specs/001-physical-ai-robotics/spec.md
  - /home/sweetoo/Documents/GenerativeAI/specs/001-physical-ai-robotics/checklists/requirements.md
tests:
  - N/A
---

## Prompt

Course Title: Physical AI & Humanoid Robotics

Focus and Theme:

AI Systems in the Physical World

Embodied Intelligence

Bridging the gap between the digital brain and the physical body

Goal:
Enable students to apply AI knowledge to control humanoid robots in both simulated and real-world environments using ROS 2, Gazebo, Unity, and NVIDIA Isaac.

Quarter Overview:

Introduces Physical AI—AI that functions in reality and understands physical laws

Students design, simulate, and deploy humanoid robots capable of natural human interactions

Emphasis on ROS 2 middleware, physics simulations, perception, and vision-language-action systems

Modules:

Module 1: The Robotic Nervous System (ROS 2)

Middleware for robot control

ROS 2 Nodes, Topics, Services

Bridging Python agents to ROS controllers using rclpy

Understanding URDF for humanoids

Module 2: The Digital Twin (Gazebo & Unity)

Physics simulation and environment building

Simulating gravity, collisions, and sensor inputs

High-fidelity rendering and human-robot interaction in Unity

Simulating LiDAR, Depth Cameras, and IMUs

Module 3: The AI-Robot Brain (NVIDIA Isaac™)

Advanced perception and training

Photorealistic simulation and synthetic data generation

Hardware-accelerated VSLAM and navigation

Path planning for bipedal humanoid movement

Module 4: Vision-Language-Action (VLA)

Integration of LLMs with robotics

Voice-to-Action using Whisper

Cognitive Planning: converting natural language commands into ROS 2 action sequences

Capstone: Autonomous Humanoid performing voice commands, navigation, object recognition, and manipulation

Learning Outcomes:

Master Physical AI principles and embodied intelligence

Develop ROS 2 robotic control systems

Simulate robots using Gazebo and Unity

Build AI-powered humanoid robots with NVIDIA Isaac

Integrate GPT models for conversational robotics

Design humanoid robots for natural interactions

Weekly Breakdown:

Weeks 1–2: Introduction to Physical AI & sensor systems

Weeks 3–5: ROS 2 fundamentals and package development

Weeks 6–7: Robot simulation in Gazebo & Unity

Weeks 8–10: NVIDIA Isaac perception and reinforcement learning

Weeks 11–12: Humanoid robot kinematics, locomotion, and manipulation

Week 13: Conversational robotics with GPT integration

Assessments:

ROS 2 package development

Gazebo simulation projects

Isaac-based perception pipelines

Capstone project: simulated humanoid with conversational AI

Hardware Requirements:

Digital Twin Workstation (Required per student)

GPU: NVIDIA RTX 4070 Ti or higher

CPU: Intel Core i7 (13th Gen+) or AMD Ryzen 9

RAM: 64 GB DDR5

OS: Ubuntu 22.04 LTS

Physical AI Edge Kit

Jetson Orin Nano/NX

Intel RealSense D435i Depth Camera

USB IMU (BNO055)

USB Microphone/Speaker array (ReSpeaker)

Robot Lab Options:

Proxy approach: quadruped or robotic arm (Unitree Go2 Edu)

Miniature humanoid: Hiwonder TonyPi Pro, Robotis OP3, Unitree G1

Premium lab: full humanoid (Unitree G1 Humanoid)

Cloud-based Alternative (Ether Lab):

Cloud instances (AWS/Azure) for Isaac Sim

Local Jetson Edge devices for deployment

Constraints & Notes:

Cloud training is possible, but real-time robot control requires local edge devices to avoid latency issues

Students should prioritize edge kits and workstations for high-fidelity simulation and AI training

Success Criteria:

Students can simulate, train, and deploy humanoid robots

Demonstrated ability to integrate AI perception, navigation, and action

Completion of capstone autonomous humanoid project

Knowledge of ROS 2, Gazebo, Unity, NVIDIA Isaac, and conversational robotics

## Response snapshot

Created feature specification for Physical AI & Humanoid Robotics Course and verified against quality checklist.

## Outcome

- ✅ Impact: Feature specification successfully drafted and validated.
- 🧪 Tests: N/A
- 📁 Files: Created spec.md and requirements.md checklist.
- 🔁 Next prompts: /sp.plan
- 🧠 Reflection: Successfully created the feature spec and checklist. Handled PHR creation manually due to script failure.

## Evaluation notes (flywheel)

- Failure modes observed: PHR creation script failed to find template.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Investigate why create-phr.sh fails and ensure template paths are correct, or update the script to use the agent-native tools directly.
