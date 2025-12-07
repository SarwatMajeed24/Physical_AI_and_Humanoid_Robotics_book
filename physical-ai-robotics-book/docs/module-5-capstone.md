# Module 5: Capstone Project: The Autonomous Humanoid

## Learning Objectives
Upon completing this module, you will be able to:
1.  Integrate components from previous modules (ROS 2, Isaac Sim, VLA) into a cohesive autonomous humanoid system.
2.  Understand the challenges and solutions in connecting high-level AI decision-making with low-level robot control.
3.  Design and document a comprehensive system architecture for a complex robotic application.
4.  Implement and test an end-to-end voice-commanded robotic task in simulation.

## Overview

The Capstone Project serves as the culmination of the knowledge and skills acquired throughout this book. In this module, you will embark on building an **Autonomous Humanoid** system that integrates the Robotic Nervous System (ROS 2), Digital Twin Simulation (Isaac Sim), and the AI-Robot Brain (Vision-Language-Action models). The ultimate goal is to enable a simulated humanoid robot to understand natural language commands and execute complex physical tasks in its environment.

This project emphasizes system integration, showing how different technologies and abstraction layers come together to form a truly intelligent robotic agent. You will move from theoretical understanding and isolated exercises to designing and implementing a comprehensive, functional system.

## 5.1 System Integration: Designing the Autonomous Humanoid Architecture

A successful autonomous humanoid requires a robust and well-defined system architecture that clearly delineates responsibilities, communication pathways, and data flows between various components. This section outlines the design of our integrated system, connecting the ROS 2 framework with the Isaac Sim environment and the VLA decision-making core.

### Goal
To design and document a comprehensive system architecture for the autonomous humanoid, illustrating the interaction and data flow between ROS 2, Isaac Sim, and the VLA model.

### Key Components and Their Roles

Our autonomous humanoid system will comprise several interacting components:

1.  **Human-Robot Interface (HRI)**:
    -   **Purpose**: Receives natural language commands from the user (e.g., via voice or text input).
    -   **Technology**: Speech-to-text integration, ROS 2 topics/services for command passing.

2.  **Vision-Language-Action (VLA) Model**:
    -   **Purpose**: Interprets natural language commands in the context of visual observations to infer high-level tasks and generate abstract action plans.
    -   **Technology**: The VLA inference node developed in Module 4.

3.  **Task Planner**:
    -   **Purpose**: Translates high-level VLA action plans into a sequence of low-level, executable robotic sub-tasks. Handles task decomposition, state management, and error recovery.
    -   **Technology**: ROS 2 node, potentially utilizing state machines or behavior trees.

4.  **Perception System**:
    -   **Purpose**: Provides the robot with understanding of its environment, including object detection, localization, and pose estimation.
    -   **Technology**: Isaac Sim's simulated cameras, VLA object detection (Module 3), ROS 2 image processing nodes.

5.  **Low-Level Robot Control**:
    -   **Purpose**: Executes the precise movements and actions of the robot's manipulators and base.
    -   **Technology**: `MoveIt!` for motion planning and inverse kinematics, `ros2_control` for hardware interfacing (simulated in Isaac Sim), `Nav2` for mobile base navigation.

6.  **Simulation Environment (Isaac Sim)**:
    -   **Purpose**: Provides a high-fidelity, physics-based environment for robot simulation, sensor data generation, and testing.
    -   **Technology**: NVIDIA Isaac Sim.

### Integrated System Architecture Diagram

The following Mermaid diagram visualizes the complete system architecture, showing the data and control flow between these components:

```mermaid
graph TD
    User[Human User] -- "Voice/Text Command" --> HRI(Human-Robot Interface);

    HRI -- "Text Command" --> VLA_Node(VLA Inference Node - ROS 2);

    VLA_Node -- "High-Level Action/Plan" --> Task_Planner(Task Planner - ROS 2 Node);

    Isaac_Sim(Isaac Sim Simulation Environment) -- "Visual Feedback (Images, Depth)" --> Perception(Perception System - ROS 2 Nodes);
    Perception --> VLA_Node;

    Task_Planner -- "Sub-Task Goals (e.g., Target Pose)" --> Low_Level_Control(Low-Level Robot Control - ROS 2 Action Servers);
    Low_Level_Control -- "Joint Commands, Gripper Control" --> Isaac_Sim;
    Isaac_Sim -- "Robot State (Joint Angles, TF)" --> Low_Level_Control;

    style User fill:#f9f,stroke:#333,stroke-width:2px
    style VLA_Node fill:#bbf,stroke:#333,stroke-width:2px
    style Task_Planner fill:#bbf,stroke:#333,stroke-width:2px
    style Low_Level_Control fill:#bbf,stroke:#333,stroke-width:2px
    style Isaac_Sim fill:#f9f,stroke:#333,stroke-width:2px
    style HRI fill:#ccf,stroke:#333,stroke-width:2px
    style Perception fill:#ccf,stroke:#333,stroke-width:2px
```

**Figure 5.1: Autonomous Humanoid System Architecture.** This diagram illustrates the integrated architecture of the autonomous humanoid. User commands flow through the HRI to the VLA model, which uses visual feedback from Isaac Sim to generate high-level plans. A Task Planner decomposes these plans into sub-tasks for Low-Level Robot Control, which then interacts with the simulated robot in Isaac Sim.

This architecture provides a modular and extensible framework for developing and testing complex autonomous robotic behaviors. Each component can be developed and refined independently, yet integrated seamlessly via ROS 2 communication.

## 5.2 Voice Command Input: Speech-to-Text ROS 2 Node

Enabling natural language interaction is a cornerstone of an autonomous humanoid. This section details the implementation of a ROS 2 node responsible for capturing audio input from a microphone, converting spoken commands into text using a speech-to-text (STT) library, and publishing these text commands for subsequent processing by the VLA model.

### Goal
To implement a ROS 2 node that can capture audio, convert spoken language into text using a standard speech-to-text library, and publish the resulting text as a ROS 2 `std_msgs/String` message.

### Speech-to-Text (STT) Libraries

Several libraries and APIs are available for speech-to-text conversion. For robotic applications, key considerations include:
-   **Accuracy**: How well it transcribes spoken words, especially in noisy environments.
-   **Latency**: The time taken to process audio and return text, critical for real-time interaction.
-   **Resource Usage**: CPU/GPU requirements, especially for edge devices (e.g., NVIDIA Jetson).
-   **Offline vs. Online**: Whether an internet connection is required.

**Popular Choices**:
-   **OpenAI Whisper**: A powerful, open-source model that performs well across various languages and accents. Can run locally on GPU or CPU.
-   **Vosk**: Lightweight, offline STT engine.
-   **Google Cloud Speech-to-Text API**: Highly accurate, cloud-based solution.
-   **Mozilla DeepSpeech**: Another open-source option.

For this conceptual exercise, we will assume the use of **OpenAI Whisper** due to its good balance of accuracy and local deployability.

### Audio Capture in ROS 2

Audio capture can be managed in ROS 2 in a few ways:
-   **`audio_common` Package**: Provides ROS 2 nodes for audio capture and publishing audio streams. This is the most "ROS-native" way.
-   **Direct Python Audio Libraries**: Libraries like `pyaudio` can be used to capture audio directly within a Python ROS 2 node, allowing more fine-grained control.

For simplicity and to illustrate direct integration, we will outline a conceptual node using Python's audio capabilities.

### ROS 2 Node Implementation: `speech_to_text_node.py`

This node will capture audio, send it to a (conceptual) Whisper transcription function, and publish the transcribed text.

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
# from sensor_msgs.msg import AudioData # If using audio_common, or a custom Audio message
import numpy as np
import pyaudio
import wave
import threading
import time

# Conceptual Whisper integration (replace with actual library calls)
class WhisperTranscriber:
    def __init__(self, model_name="tiny.en"):
        self.model = f"Loaded Whisper model: {model_name}"
        # In a real scenario, you'd load the Whisper model here:
        # import whisper
        # self.model = whisper.load_model(model_name)
        print(f"[{self.model}] Initialized.")

    def transcribe_audio(self, audio_data):
        # In a real scenario, convert raw audio_data to a format Whisper expects
        # For conceptual example, simulate transcription time
        time.sleep(0.5) 
        mock_transcription = f"Transcribed: {audio_data[:20]}..." # Mock transcription
        print(f"[{self.model}] Transcribed mock audio.")
        return mock_transcription

class SpeechToTextNode(Node):
    def __init__(self):
        super().__init__('speech_to_text_node')
        self.get_logger().info('Speech-to-Text Node starting...')

        self.publisher_ = self.create_publisher(String, '/vla_text_command', 10)
        self.timer = self.create_timer(1.0, self.publish_test_command) # For testing, publishes periodically

        # Audio capture settings
        self.FORMAT = pyaudio.paInt16
        self.CHANNELS = 1
        self.RATE = 16000 # Sample rate for Whisper
        self.CHUNK = 1024 # Buffer size
        self.RECORD_SECONDS = 3 # Duration to record for each transcription attempt

        self.audio = pyaudio.PyAudio()
        self.stream = None
        self.frames = []
        self.is_recording = False
        self.transcriber = WhisperTranscriber() # Initialize conceptual Whisper

        self.get_logger().info('Speech-to-Text Node initialized.')

    def start_recording(self):
        if self.is_recording:
            return
        self.get_logger().info("Starting audio recording...")
        self.frames = []
        self.stream = self.audio.open(format=self.FORMAT,
                                      channels=self.CHANNELS,
                                      rate=self.RATE,
                                      input=True,
                                      frames_per_buffer=self.CHUNK)
        self.is_recording = True
        self.record_thread = threading.Thread(target=self._record_audio_loop)
        self.record_thread.start()

    def _record_audio_loop(self):
        for _ in range(0, int(self.RATE / self.CHUNK * self.RECORD_SECONDS)):
            data = self.stream.read(self.CHUNK)
            self.frames.append(data)
        self.stop_recording()

    def stop_recording(self):
        if not self.is_recording:
            return
        self.is_recording = False
        self.stream.stop_stream()
        self.stream.close()
        self.get_logger().info("Stopped audio recording. Processing transcription...")
        
        # Process the captured audio
        raw_audio_data = b''.join(self.frames)
        # In a real scenario, you'd pass raw_audio_data to Whisper
        # For this conceptual example, we'll just use a mock transcription
        # transcribed_text = self.transcriber.transcribe_audio(raw_audio_data)
        
        # Mock transcription for now
        mock_command = "go to the kitchen" if np.random.rand() > 0.5 else "pick up the blue block"
        transcribed_text = f"User said: '{mock_command}'"

        msg = String()
        msg.data = transcribed_text
        self.publisher_.publish(msg)
        self.get_logger().info(f'Published: "{msg.data}"')

    # Example function to publish a command periodically for testing
    def publish_test_command(self):
        if not self.is_recording: # Only start recording if not already recording
            self.start_recording()

def main(args=None):
    rclpy.init(args=args)
    stt_node = SpeechToTextNode()
    rclpy.spin(stt_node)
    
    stt_node.audio.terminate() # Terminate PyAudio
    stt_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Integration with VLA Service

The `SpeechToTextNode` publishes its transcribed text to the `/vla_text_command` topic. This is the same topic that our `VLAServerNode` (from `4.2 ROS 2 Integration for VLA Model Inference`) subscribes to. Therefore, once the `SpeechToTextNode` publishes a command, the `VLAServerNode` will receive it and initiate VLA inference.

This setup provides the essential "ears" for your autonomous humanoid, allowing it to take spoken instructions and convert them into a machine-readable format for the VLA model.

## 5.3 VLA Integration: Connecting Speech-to-Text to VLA Inference

With the `SpeechToTextNode` operational and publishing natural language commands, the next crucial step is to integrate these commands with the Vision-Language-Action (VLA) inference capabilities. This integration forms a direct link between the robot's "ears" and its "brain," enabling it to interpret spoken instructions.

### Goal
To confirm the seamless communication pathway between the voice command input node and the VLA inference node, allowing spoken commands to directly trigger VLA processing.

### Connection Mechanism

The integration relies on the standard ROS 2 publish/subscribe mechanism:

-   The **`SpeechToTextNode`** (developed in Section 5.2) is configured to publish the transcribed voice commands as `std_msgs/String` messages on the `/vla_text_command` topic.
-   The **`VLAServerNode`** (developed in Section 4.2) is designed to subscribe to this very same `/vla_text_command` topic.

When a `std_msgs/String` message containing a voice command is published by the `SpeechToTextNode` on `/vla_text_command`, the `VLAServerNode`'s `text_command_callback` method is automatically triggered. This, in turn, initiates the VLA model's inference process, combining the latest visual input with the new text command to generate a planned action.

### Configuration Check

To ensure this integration is functional, verify the following:

-   Both `SpeechToTextNode` and `VLAServerNode` are running simultaneously in your ROS 2 environment.
-   The `/vla_text_command` topic is being published by the `SpeechToTextNode` and subscribed to by the `VLAServerNode`. You can check this using ROS 2 command-line tools:
    ```bash
    ros2 topic info /vla_text_command
    ros2 topic echo /vla_text_command
    ```
-   The `VLAServerNode` logs indicate it is receiving the text commands and initiating inference.

This direct topical connection ensures that verbal commands are efficiently channeled to the VLA model for intelligent processing, laying the groundwork for truly intuitive human-robot interaction in the autonomous humanoid system.

## 5.4 Task Planning: Translating VLA Output to ROS 2 Actions

The Vision-Language-Action (VLA) model provides a high-level understanding of a user's command and proposes an abstract action. However, robots operate at a much lower level, requiring precise sequences of movements and interactions. The **Task Planner** node serves as the crucial bridge, taking the VLA's abstract output and translating it into a concrete, executable series of ROS 2 actions.

### Goal
To develop a ROS 2 node that acts as a task planner, receiving high-level action plans from the VLA inference node and decomposing them into a sequential set of low-level ROS 2 commands and goals.

### The Role of the Task Planner

While VLA models excel at understanding context and intent, their direct output is often too high-level for immediate execution by robot hardware. For instance, a VLA model might output "grasp red block," but the robot needs to know:
-   Where is the red block precisely?
-   What trajectory should the arm take to approach it without collisions?
-   How should the gripper open and close?
-   Where should the block be placed after grasping?

The Task Planner's responsibility is to answer these questions by:
-   **Decomposition**: Breaking down complex VLA commands into simpler, manageable sub-goals.
-   **Sequencing**: Arranging these sub-goals in a logical order.
-   **Parameterization**: Translating abstract concepts (e.g., "red block") into concrete parameters (e.g., a specific 3D pose).
-   **Orchestration**: Initiating and monitoring the execution of low-level ROS 2 actions.

### Input to the Planner

The Task Planner node will subscribe to the output of the VLA inference node. As discussed in Section 4.2, the VLA node publishes a `planned_action` (e.g., a `std_msgs/String` or a custom message type) containing the high-level instruction.

**Example VLA Output (Conceptual Custom Message `VLAAction.msg`):**
```
# VLAAction.msg
string action_type    # e.g., "grasp", "navigate", "place"
string object_id      # e.g., "red_block_1", "blue_cup_2"
float64[7] target_pose # [x, y, z, qx, qy, qz, qw] for object/location
```
For simplicity, in this exercise, we will assume the VLA node publishes a `std_msgs/String` that the task planner parses.

### Planning Logic: From VLA Output to Sub-Goals

The planning logic within the Task Planner can range from simple rule-based systems (if-else statements) to more sophisticated state machines or behavior trees. For this exercise, we will outline a simple rule-based approach for a "pick and place" task.

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from geometry_msgs.msg import PoseStamped # For navigation goals
# from moveit_msgs.msg import Grasp, Place # For MoveIt! integration
# from custom_interfaces.action import NavigateToPose, PickObject # Example ROS 2 Actions

class TaskPlannerNode(Node):
    def __init__(self):
        super().__init__('task_planner_node')
        self.get_logger().info('Task Planner Node starting...')

        # Subscribe to VLA model's high-level action output
        self.vla_action_subscription = self.create_subscription(
            String, # Assuming VLA publishes String, could be custom message
            '/robot_action', # Topic from VLAServerNode
            self.vla_action_callback,
            10
        )

        # Publishers/Clients for low-level robot actions
        self.nav_goal_publisher = self.create_publisher(PoseStamped, '/navigate_to_pose_goal', 10)
        # self.gripper_client = ActionClient(self, GripperControl, 'gripper_control_action')
        # self.manipulation_client = ActionClient(self, PickObject, 'pick_object_action')

        self.current_task_sequence = []
        self.current_sub_task_index = 0
        self.task_in_progress = False

        self.get_logger().info('Task Planner Node initialized.')

    def vla_action_callback(self, msg):
        high_level_action = msg.data # e.g., "Executing: pick up the red block"
        self.get_logger().info(f'Received high-level VLA action: "{high_level_action}"')

        if not self.task_in_progress:
            self.task_in_progress = True
            self.current_sub_task_index = 0
            self._generate_task_sequence(high_level_action)
            self._execute_next_sub_task()
        else:
            self.get_logger().warn(f'Task "{high_level_action}" received, but a task is already in progress.')

    def _generate_task_sequence(self, high_level_action):
        self.current_task_sequence = []
        if "pick up" in high_level_action.lower() and "block" in high_level_action.lower():
            # Example: Decompose "pick up the red block"
            self.current_task_sequence.append({'type': 'NAVIGATE', 'target': 'block_location'})
            self.current_task_sequence.append({'type': 'PERCEIVE', 'object_id': 'red_block'})
            self.current_task_sequence.append({'type': 'MANIPULATE', 'action': 'grasp', 'object_id': 'red_block'})
            self.current_task_sequence.append({'type': 'NAVIGATE', 'target': 'drop_off_location'})
            self.current_task_sequence.append({'type': 'MANIPULATE', 'action': 'release', 'object_id': 'red_block'})
            self.get_logger().info(f'Generated task sequence: {self.current_task_sequence}')
        elif "go to" in high_level_action.lower():
            self.current_task_sequence.append({'type': 'NAVIGATE', 'target': 'specified_location'})
            self.get_logger().info(f'Generated navigation task: {self.current_task_sequence}')
        else:
            self.get_logger().warn(f'Unknown high-level action: "{high_level_action}"')
            self.task_in_progress = False # Reset if unknown task

    def _execute_next_sub_task(self):
        if self.current_sub_task_index < len(self.current_task_sequence):
            sub_task = self.current_task_sequence[self.current_sub_task_index]
            self.get_logger().info(f'Executing sub-task: {sub_task["type"]} {sub_task.get("action", "")} {sub_task.get("object_id", "")}')

            if sub_task['type'] == 'NAVIGATE':
                # Conceptual navigation goal publishing
                goal_pose = PoseStamped()
                goal_pose.header.stamp = self.get_clock().now().to_msg()
                goal_pose.header.frame_id = "map"
                goal_pose.pose.position.x = 1.0 # Example coordinate
                goal_pose.pose.position.y = 0.5
                goal_pose.pose.orientation.w = 1.0
                self.nav_goal_publisher.publish(goal_pose)
                self.get_logger().info(f'Published navigation goal: {goal_pose.pose.position.x}, {goal_pose.pose.position.y}')
                # In a real system, wait for navigation action to complete
                # self.get_logger().info('Waiting for navigation to complete...')
                # self._sub_task_complete() # Temporarily auto-complete for conceptual flow
                # For this conceptual example, we assume success after a delay
                self.create_timer(2.0, self._sub_task_complete) # Simulate navigation time
            elif sub_task['type'] == 'PERCEIVE':
                self.get_logger().info('Triggering perception for object localization...')
                # In a real system, this would involve calling a perception service
                # or waiting for a perception topic to update object poses.
                # For this conceptual example, we assume perception is instantaneous
                self.create_timer(1.0, self._sub_task_complete) # Simulate perception time
            elif sub_task['type'] == 'MANIPULATE':
                self.get_logger().info(f'Triggering manipulation action: {sub_task["action"]} {sub_task["object_id"]}')
                # In a real system, this would involve sending a goal to a MoveIt! action server
                # or a custom gripper action server.
                self.create_timer(3.0, self._sub_task_complete) # Simulate manipulation time
            else:
                self.get_logger().warn(f'Unknown sub-task type: {sub_task["type"]}')
                self._reset_task_state()
        else:
            self._reset_task_state()

    def _sub_task_complete(self):
        self.current_sub_task_index += 1
        if self.current_sub_task_index < len(self.current_task_sequence):
            self._execute_next_sub_task()
        else:
            self.get_logger().info('Full task sequence completed!')
            self._reset_task_state()

    def _reset_task_state(self):
        self.current_task_sequence = []
        self.current_sub_task_index = 0
        self.task_in_progress = False
        self.get_logger().info('Task planner reset.')

def main(args=None):
    rclpy.init(args=args)
    task_planner_node = TaskPlannerNode()
    rclpy.spin(task_planner_node)
    task_planner_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Output of the Planner

The Task Planner node's outputs are concrete ROS 2 commands, typically sent to dedicated low-level robot control systems:

-   **Navigation Goals**: For mobile robots, `geometry_msgs/PoseStamped` messages are published to topics like `/navigate_to_pose_goal` (for `Nav2`).
-   **Manipulation Goals**: For robotic arms, goals are sent to `MoveIt!` action servers (e.g., `move_group/display_trajectory`, `move_group/plan`). These goals specify target joint configurations or end-effector poses.
-   **Gripper Commands**: Simple `std_msgs/String` or custom messages can be used to open/close the gripper.

The Task Planner is central to translating the "what" (from the VLA model) into the "how" (for the robot), making it an indispensable component of the autonomous humanoid system.

## 5.6 Perception for Manipulation: Object Detection Node

For a robot to interact intelligently with objects in its environment, it must first be able to accurately perceive them. This section describes the implementation of a dedicated ROS 2 node for object detection, building upon the principles and exercises from Module 3 (synthetic data generation for perception) and Module 4 (VLA fine-tuning, which can include object detection as a sub-task). This node will provide the necessary spatial information for the Task Planner to orchestrate manipulation tasks.

### Goal
To implement a ROS 2 object detection node that subscribes to camera feeds, processes them using a (conceptual) object detection model, and publishes the precise locations and poses of identified target objects.

### Revisiting Module 3: Object Detection Foundations

Recall from Module 3's "Hands-on Exercise: Object Detection in Isaac Sim" how we set up a simulated camera and generated synthetic data with bounding box annotations. The node we implement here will be the consumer of such data and will output structured information about the objects. The object detection model itself would ideally be one fine-tuned on a custom dataset generated using Isaac Sim's Replicator (as discussed in Module 4, Section 4.4).

### Node Input: Camera Feeds

The object detection node will subscribe to a raw camera image topic, typically published by Isaac Sim or a real robot's camera driver.

-   **Topic**: `/camera/image_raw` (Type: `sensor_msgs/Image`)
-   **Conversion**: Use `cv_bridge` to convert ROS 2 `Image` messages into OpenCV-compatible formats for processing.

### Object Detection Model Integration (Conceptual)

The core of this node is the object detection model. In a real system, this would involve loading a pre-trained or fine-tuned model (e.g., YOLO, SSD, or a custom model from PyTorch/TensorFlow).

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import Image
from geometry_msgs.msg import PoseStamped # For object pose output
# from custom_robot_msgs.msg import DetectedObject, DetectedObjectsArray # Example custom messages

import cv2
from cv_bridge import CvBridge
import numpy as np
import time

# Conceptual Object Detection Model (replace with actual model loading/inference)
class ObjectDetector:
    def __init__(self, model_path="path/to/your/object_detection_model.pt"):
        self.model = f"Loaded Object Detection Model from {model_path}"
        # In a real scenario, load your PyTorch, TensorFlow, or ONNX model here
        print(f"[{self.model}] Initialized.")

    def detect_objects(self, image_np):
        # Perform actual object detection inference here
        # For conceptual example, simulate detection
        time.sleep(0.1) # Simulate inference time
        detected_objects = []
        # Mock detection: if a "red block" is expected
        if np.random.rand() > 0.3: # Simulate occasional detection
            mock_pose = PoseStamped()
            mock_pose.header.stamp = Node.get_clock(self).now().to_msg()
            mock_pose.header.frame_id = "camera_link" # Pose relative to camera
            mock_pose.pose.position.x = 0.5 + np.random.uniform(-0.1, 0.1)
            mock_pose.pose.position.y = 0.1 + np.random.uniform(-0.05, 0.05)
            mock_pose.pose.position.z = 0.8 + np.random.uniform(-0.05, 0.05)
            mock_pose.pose.orientation.w = 1.0
            detected_objects.append({'label': 'red_block', 'score': 0.95, 'pose': mock_pose})
            print(f"[ObjectDetector] Mock detected red block.")
        return detected_objects

class ObjectDetectionNode(Node):
    def __init__(self):
        super().__init__('object_detection_node')
        self.get_logger().info('Object Detection Node starting...')

        self.bridge = CvBridge()
        self.detector = ObjectDetector(model_path="path/to/my_fine_tuned_vla_perception.pt")

        # Subscription to camera image feed
        self.image_subscription = self.create_subscription(
            Image,
            '/camera/image_raw',
            self.image_callback,
            10
        )

        # Publisher for detected object poses
        self.object_pose_publisher = self.create_publisher(
            PoseStamped, # Or DetectedObject, DetectedObjectsArray
            '/detected_object_pose',
            10
        )
        self.get_logger().info('Object Detection Node initialized.')

    def image_callback(self, msg):
        self.get_logger().debug('Received image for object detection.')
        try:
            cv_image = self.bridge.imgmsg_to_cv2(msg, "bgr8")
            
            # Perform object detection
            detected_objects = self.detector.detect_objects(cv_image)

            for obj in detected_objects:
                # Publish the pose of the detected object
                # For simplicity, we assume the mock_pose already includes frame_id and stamp
                self.object_pose_publisher.publish(obj['pose'])
                self.get_logger().info(f"Published detected object '{obj['label']}' at {obj['pose'].pose.position.x:.2f}, {obj['pose'].pose.position.y:.2f}, {obj['pose'].pose.position.z:.2f}")

        except Exception as e:
            self.get_logger().error(f"Error in image callback or object detection: {e}")

def main(args=None):
    rclpy.init(args=args)
    object_detection_node = ObjectDetectionNode()
    rclpy.spin(object_detection_node)
    object_detection_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Output: Detected Object Poses

The `ObjectDetectionNode` publishes `geometry_msgs/PoseStamped` messages on the `/detected_object_pose` topic. Each message represents the detected pose (position and orientation) of an object relative to a known frame (e.g., `camera_link`).

This structured output is crucial for the **Task Planner**, allowing it to:
-   **Identify target objects**: Based on `object_id` from the VLA model.
-   **Obtain precise locations**: Use the `PoseStamped` to know exactly where the robot needs to reach.
-   **Inform motion planning**: Provide target poses for `MoveIt!` to plan collision-free paths.

This node effectively gives the autonomous humanoid the "eyes" it needs to interact with its physical surroundings, enabling intelligent manipulation tasks.