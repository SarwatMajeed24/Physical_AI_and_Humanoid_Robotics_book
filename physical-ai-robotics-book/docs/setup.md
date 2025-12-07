# Hardware and Software Setup Guide

This comprehensive guide provides step-by-step instructions for setting up your development environment for the "Physical AI & Humanoid Robotics" book. A correctly configured environment is crucial for successfully following the hands-on examples and completing the capstone project.

## 1. Operating System

*   **Recommended**: Ubuntu 22.04 LTS (Jammy Jellyfish). Most instructions and examples in this book are tested against this distribution.
*   **Alternatives**: While efforts are made to support other Linux distributions, Windows (via WSL2) or macOS, native compatibility may vary. Users on these platforms may need to adapt certain commands or installation steps.

## 2. Core Software

### 2.1 ROS 2 Humble Hawksbill

ROS 2 (Robot Operating System 2) Humble Hawksbill is the primary middleware used throughout this book.

*   **Installation**: Follow the official ROS 2 Humble installation guide for your specific platform.
    *   [ROS 2 Humble Installation Guide (Ubuntu)](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debians.html)
    *   Ensure you install the "Desktop Install" option, which includes ROS, RViz, and demos.
*   **Verification**: After installation, open a new terminal and run:
    ```bash
    ros2 run demo_nodes_cpp talker
    ros2 run demo_nodes_py listener
    ```
    You should see messages being exchanged between the talker and listener.

## 3. Simulation Environments

### 3.1 Gazebo (Classic/Ignition)

Gazebo is used for physics-based robot simulation. The ROS 2 Humble distribution typically includes Gazebo Classic. Newer versions of ROS 2 might integrate with Gazebo Ignition (now Gazebo Sim).

*   **Installation**: If you installed the ROS 2 "Desktop Install" on Ubuntu, Gazebo Classic is already installed.
*   **Verification**:
    ```bash
    gazebo
    ```
    This should launch the Gazebo GUI.

### 3.2 Unity with Unity Robotics SDK

Unity provides a high-fidelity simulation environment, especially useful for visually rich scenes and synthetic data generation.

*   **Installation**:
    1.  **Unity Hub**: Download and install [Unity Hub](https://unity.com/download).
    2.  **Unity Editor**: Install the latest Long-Term Support (LTS) version of the Unity Editor through Unity Hub.
    3.  **Unity Robotics Hub**: Follow the setup instructions for the [Unity Robotics Hub](https://github.com/Unity-Technologies/Unity-Robotics-Hub) to install necessary packages (e.g., `ros-tcp-connector`, `urdf-importer`, `perception`).
*   **Verification**: Create a new Unity project, import a sample URDF robot using the Robotics Hub tools, and verify it loads correctly.

## 4. NVIDIA Platform (for Module 3 and Capstone)

### 4.1 NVIDIA Isaac Sim

NVIDIA Isaac Sim is a powerful, GPU-accelerated robotics simulator built on NVIDIA Omniverse, crucial for advanced AI and perception tasks.

*   **Hardware Requirement**: An NVIDIA RTX GPU is highly recommended for optimal performance.
*   **Installation**: Isaac Sim is typically distributed via Docker containers. Follow the official [NVIDIA Isaac Sim Documentation](https://docs.omniverse.nvidia.com/isaacsim/latest/index.html) for installation.
    *   This usually involves pulling a Docker image and running a provided script.
*   **Verification**: Launch Isaac Sim and load a sample scene (e.g., one of the ROS 2 examples).

### 4.2 Isaac ROS

Isaac ROS provides hardware-accelerated ROS 2 packages that integrate seamlessly with Isaac Sim.

*   **Installation**: Often installed as part of the Isaac Sim environment or as separate Docker containers. Refer to the [Isaac ROS Documentation](https://nvidia-isaac-ros.github.io/) for detailed instructions.
*   **Verification**: Run a sample Isaac ROS package (e.g., VSLAM demo) to ensure it functions correctly.

## 5. AI Libraries and Python Environment

This book heavily utilizes Python for scripting and AI development.

*   **Python Version**: Python 3.10 (comes with Ubuntu 22.04).
*   **Virtual Environments**: It is highly recommended to use Python virtual environments (e.g., `venv` or `conda`) to manage project dependencies.
    ```bash
    python3 -m venv ~/robotics_venv
    source ~/robotics_venv/bin/activate
    ```
*   **Key Python Libraries**:
    *   `pip install rclpy` (for ROS 2 Python client library - usually installed with ROS 2)
    *   `pip install numpy scipy matplotlib` (General scientific computing)
    *   `pip install opencv-python` (Computer Vision)
    *   `pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118` (PyTorch - ensure `cu118` matches your CUDA version if using GPU)
    *   `pip install transformers` (Hugging Face Transformers for LLMs)
    *   `pip install openai-whisper` (OpenAI Whisper for speech-to-text)
    *   `pip install openai` (OpenAI API client)
    *   *(Note: Specific LLM providers may require their own client libraries or API access keys.)*

## 6. Hardware Recommendations

*   **GPU**: NVIDIA RTX series (30-series or 40-series) with at least 12GB VRAM is highly recommended for Isaac Sim and AI model training.
*   **CPU**: Modern multi-core CPU (e.g., Intel i7/i9 or AMD Ryzen 7/9)
*   **RAM**: 32GB or more.
*   **Storage**: 500GB+ NVMe SSD (for fast loading of large simulation assets and datasets).

## 7. Containerization (Optional, but Recommended)

For consistent and reproducible environments, consider using Docker or NVIDIA Container Toolkit.
*   **Docker**: Provides environment isolation.
*   **NVIDIA Container Toolkit**: Essential for enabling GPU access within Docker containers, which is critical for Isaac Sim and GPU-accelerated AI libraries.
    *   [NVIDIA Container Toolkit Installation Guide](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

This setup guide provides a robust foundation for your journey into Physical AI & Humanoid Robotics. Should you encounter issues, refer to the official documentation for each tool or seek community support.
