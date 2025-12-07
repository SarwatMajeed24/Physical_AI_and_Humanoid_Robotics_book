# Module 2: The Digital Twin (Gazebo & Unity)

## Learning Objectives
Upon completing this module, you will be able to:
1.  Understand the concept and importance of digital twins in robotics development.
2.  Set up and configure simulation environments using Gazebo and Unity for robotic applications.
3.  Create and import robot models using URDF/SDF formats into simulation platforms.
4.  Simulate various sensors (LiDAR, IMU, Depth Camera) and interpret their data within a digital twin.
5.  Utilize simulation for testing and validating robotic algorithms and behaviors.

## Overview
Digital twins are virtual representations of physical systems, offering an invaluable tool for designing, testing, and optimizing robotic systems in a safe and cost-effective manner. This module delves into the creation and utilization of digital twins using two prominent simulation platforms: Gazebo and Unity. You will learn to set up these environments, model robots, simulate diverse sensors, and interpret the resulting data, laying the groundwork for developing sophisticated AI-driven robotic applications.

## 2.1 Introduction to Digital Twins in Robotics
A digital twin is a virtual model designed to accurately reflect a physical object. In robotics, digital twins enable developers to simulate robot behavior, sensor data, and environmental interactions without requiring physical hardware. This approach accelerates development cycles, reduces costs, and allows for the testing of hazardous or complex scenarios.

**Benefits of Digital Twins:**
*   **Reduced Development Costs**: Test designs and algorithms virtually, minimizing the need for expensive physical prototypes.
*   **Accelerated Iteration**: Rapidly experiment with different configurations and software changes.
*   **Safe Testing**: Conduct tests that would be dangerous or impractical in the real world.
*   **Synthetic Data Generation**: Create vast datasets for training AI models, especially for perception tasks.

## 2.2 Gazebo for Robotics Simulation
Gazebo is a powerful 3D robot simulator that is widely used in the robotics community, especially with ROS. It accurately simulates physics, generates realistic sensor data, and provides convenient interfaces for robotic software.

### 2.2.1 Setting up Gazebo
Gazebo is typically installed alongside ROS 2. Ensure you have the full ROS 2 desktop installation, which includes Gazebo.

**Launch a sample Gazebo world:**
```bash
ros2 launch gazebo_ros gazebo.launch.py # Launches an empty world
```

**Launch a robot in Gazebo (e.g., TurtleBot3 Burger):**
First, install the TurtleBot3 packages if not already present:
```bash
sudo apt install ros-humble-turtlebot3 ros-humble-turtlebot3-simulations
```
Then, launch the robot:
```bash
export TURTLEBOT3_MODEL=burger
ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py
```
This command will open Gazebo with a TurtleBot3 robot in a predefined world.

### 2.2.2 Robot Modeling with URDF/SDF
*   **URDF (Unified Robot Description Format)**: An XML file format for describing all aspects of a robot model, including its kinematic and dynamic properties, visual appearance, and collision geometry. Primarily used for a single robot.
*   **SDF (Simulation Description Format)**: A more comprehensive XML format used in Gazebo to describe robots, static environments, and dynamic objects. SDF can describe multiple robots and arbitrary objects within a scene.

**Example URDF Snippet (simplified link definition):**
```xml
<link name="base_link">
  <visual>
    <geometry>
      <box size="0.1 0.1 0.1"/>
    </geometry>
    <material name="blue">
      <color rgba="0 0 0.8 1"/>
    </material>
  </visual>
  <collision>
    <geometry>
      <box size="0.1 0.1 0.1"/>
    </geometry>
  </collision>
  <inertial>
    <mass value="0.1"/>
    <inertia ixx="0.001" ixy="0.0" ixz="0.0" iyy="0.001" iyz="0.0" izz="0.001"/>
  </inertial>
</link>
```

**Diagram: URDF Structure Concept**
![Figure 2.1: Simplified conceptual structure of a URDF file](/img/robot_model_hierarchy.svg)
*Figure 2.1: Simplified conceptual structure of a URDF file, showing links and joints defining a robot's kinematic chain.*

## 2.3 Unity for High-Fidelity Robotics Simulation
Unity, a popular game development platform, has evolved into a powerful environment for high-fidelity robotics simulation, especially when visual realism and complex scene interactions are required. The Unity Robotics Hub and various SDKs extend its capabilities for roboticists.

### 2.3.1 Setting up Unity Robotics
1.  **Install Unity Hub and Unity Editor**: Download and install the latest LTS version of Unity Hub and a compatible Unity Editor version.
2.  **Create a New Project**: Start a new 3D project in Unity.
3.  **Install Unity Robotics Packages**: Use the Unity Package Manager to install:
    *   `com.unity.robotics.ros-tcp-connector`
    *   `com.unity.robotics.urdf-importer`
    *   Other relevant packages like `com.unity.perception` for synthetic data generation.

### 2.3.2 Importing URDF Models into Unity
The `URDF Importer` package allows you to bring your existing URDF robot descriptions directly into Unity.
1.  In Unity Editor, navigate to `Robotics > URDF Importer > Import URDF`.
2.  Select your URDF file.
3.  Configure import settings (e.g., collision detection, physics).

## 2.4 Sensor Simulation and Data Interpretation
Realistic sensor data is crucial for developing and testing robot perception algorithms. Both Gazebo and Unity offer robust sensor simulation capabilities. In Gazebo, this is achieved by adding `<sensor>` blocks to your URDF and using a corresponding `<plugin>` to generate the ROS 2 data.

### 2.4.1 How Gazebo Plugins Work
A Gazebo plugin is a shared library that is loaded at runtime by Gazebo. The `gazebo_ros_pkgs` provide a set of plugins that act as a bridge between Gazebo's simulation capabilities and ROS 2. For example, a sensor plugin will:
1.  Access the simulated sensor data from Gazebo's internal topics.
2.  Convert that data into a ROS 2 message format.
3.  Publish the ROS 2 message on a topic.

You specify the plugin in your URDF within a `<gazebo>` tag that references the link the sensor is attached to.

### 2.4.2 LiDAR Simulation
LiDAR (Light Detection and Ranging) sensors measure distances to objects using pulsed laser light.

**Gazebo LiDAR Example (snippet from a URDF):**
```xml
<gazebo reference="base_link">
  <sensor name="lidar" type="ray">
    <pose>0 0 0.1 0 0 0</pose>
    <visualize>true</visualize>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>360</samples>
          <resolution>1</resolution>
          <min_angle>-3.14</min_angle>
          <max_angle>3.14</max_angle>
        </horizontal>
      </scan>
      <range>
        <min>0.1</min>
        <max>10.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="gazebo_ros_laser_controller" filename="libgazebo_ros_laser.so">
      <topicName>/scan</topicName>
      <frameName>lidar_link</frameName>
    </plugin>
  </sensor>
</gazebo>
```
-   **Data Interpretation**: The `gazebo_ros_laser` plugin publishes `sensor_msgs/msg/LaserScan` messages on the `/scan` topic. You can visualize this data in RViz to see the 2D representation of the environment around the robot.

### 2.4.3 IMU (Inertial Measurement Unit) Simulation
IMUs provide data on orientation, angular velocity, and linear acceleration.

**Gazebo IMU Example (snippet from a URDF):**
```xml
<gazebo reference="base_link">
  <sensor name="imu_sensor" type="imu">
    <always_on>true</always_on>
    <update_rate>100</update_rate>
    <plugin name="imu_plugin" filename="libgazebo_ros_imu_sensor.so">
      <ros>
        <namespace>/</namespace>
        <remapping>~/out:=imu</remapping>
      </ros>
      <initialOrientationAsReference>false</initialOrientationAsReference>
      <frameName>base_link</frameName>
    </plugin>
  </sensor>
</gazebo>
```
-   **Data Interpretation**: The `libgazebo_ros_imu_sensor.so` plugin publishes `sensor_msgs/msg/Imu` messages, which are vital for robot localization and state estimation algorithms.

### 2.4.4 Camera Simulation
You can simulate a simple color camera or a depth camera.

**Gazebo Camera Example (snippet from a URDF):**
```xml
<gazebo reference="camera_link">
  <sensor type="camera" name="my_camera">
    <update_rate>30.0</update_rate>
    <camera name="head">
      <horizontal_fov>1.3962634</horizontal_fov>
      <image>
        <width>800</width>
        <height>800</height>
        <format>R8G8B8</format>
      </image>
      <clip>
        <near>0.02</near>
        <far>300</far>
      </clip>
    </camera>
    <plugin name="camera_controller" filename="libgazebo_ros_camera.so">
      <ros>
        <namespace>/my_camera</namespace>
        <remapping>image_raw:=image</remapping>
      </ros>
    </plugin>
  </sensor>
</gazebo>
```
-   **Data Interpretation**: This plugin publishes `sensor_msgs/msg/Image` messages on the `/my_camera/image` topic. These images can be used for computer vision tasks. For depth cameras, you would change the sensor `type` to `depth` and the plugin would publish a different type of image containing depth information.

## 2.5 Hands-on Exercises (Digital Twin)

This section provides practical exercises to reinforce your understanding of digital twin creation, robot modeling, and sensor simulation using Gazebo and Unity.

### Exercise 2.5.1: Launching Robots and Exploring Worlds in Gazebo
1.  **Launch an empty Gazebo world**:
    ```bash
    ros2 launch gazebo_ros gazebo.launch.py
    ```
    Observe the empty 3D environment.
2.  **Launch a TurtleBot3 in a Gazebo world**:
    First, ensure you have the TurtleBot3 simulation packages installed:
    ```bash
    sudo apt install ros-humble-turtlebot3 ros-humble-turtlebot3-simulations
    ```
    Then, launch the TurtleBot3:
    ```bash
    export TURTLEBOT3_MODEL=burger
    ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py
    ```
    Explore the world and the robot using the Gazebo GUI controls.
3.  **Identify ROS 2 nodes and topics**: While the TurtleBot3 is running, open a new terminal and use ROS 2 command-line tools to inspect the system:
    ```bash
    ros2 node list
    ros2 topic list
    ```
    Note the various nodes and topics related to the robot and its sensors.

### Exercise 2.5.2: Importing a URDF Model into Unity
1.  **Set up a Unity Project**: If you haven't already, follow the instructions in Section 2.3.1 to install Unity Hub, Unity Editor, and the Unity Robotics Packages (`ros-tcp-connector`, `urdf-importer`).
2.  **Import a Sample URDF**:
    *   Find a simple URDF file (e.g., from the `unity-robotics-hub/ros-packages/src/urdf_examples` directory if you cloned the Robotics Hub, or any other simple URDF).
    *   In the Unity Editor, go to `Robotics > URDF Importer > Import URDF`.
    *   Select your URDF file and import it.
    *   Verify the robot model appears correctly in your Unity scene. Manipulate its joints to ensure it behaves as expected.

### Exercise 2.5.3: Accessing and Visualizing Simulated Sensor Data
This exercise focuses on visualizing sensor data generated by Gazebo using ROS 2 tools.

1.  **Ensure a robot with sensors is running in Gazebo**: Use the TurtleBot3 launch from Exercise 2.5.1, as it includes LiDAR and IMU sensors.
    ```bash
    export TURTLEBOT3_MODEL=burger
    ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py
    ```
2.  **Visualize LiDAR data in `rviz2`**:
    *   Open a new terminal and launch `rviz2`:
        ```bash
        rviz2
        ```
    *   In `rviz2`, click "Add" in the "Displays" panel.
    *   Select "By topic" and then choose `/scan` (of type `sensor_msgs/msg/LaserScan`). Click "OK".
    *   You should see the LiDAR scans appearing in `rviz2`. You might need to adjust the "Fixed Frame" (e.g., to `odom` or `base_link`) and the "Topic" settings for the LaserScan display.
3.  **Visualize IMU data in `rviz2`**:
    *   In `rviz2`, click "Add" again.
    *   Select "By topic" and choose `/imu` (of type `sensor_msgs/msg/Imu`). Click "OK".
    *   You can visualize the IMU's orientation and angular velocity. The default IMU display might not be very intuitive; often, IMU data is used by other nodes (like `robot_localization`) to produce an odometry estimate, which is then visualized.
4.  **Echo sensor topics**: Open another terminal and echo the sensor topics to see the raw data:
    ```bash
    ros2 topic echo /scan
    ros2 topic echo /imu
    ```
    Observe the continuous stream of data from the simulated sensors.

---

## Summary
This module explored the crucial role of digital twins in modern robotics development, focusing on Gazebo and Unity as primary simulation platforms. You learned how to set up these environments, model robotic systems using URDF/SDF, and simulate essential sensors like LiDAR, IMU, and depth cameras. The ability to generate and interpret realistic sensor data in a virtual environment is a cornerstone for designing, testing, and refining sophisticated AI and control algorithms for physical robots.

## References
*   Koenig, N., & Howard, A. (2004, September). *Design and use of Gazebo: A physics based robot simulator*. In *2004 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)* (Vol. 3, pp. 2149-2154). IEEE.
*   ROS 2 Documentation. (n.d.). *Gazebo Classic Integration*. Retrieved from [https://docs.ros.org/en/humble/Tutorials/Simulators/Gazebo/Gazebo.html](https://docs.ros.org/en/humble/Tutorials/Simulators/Gazebo/Gazebo.html)
*   Unity Robotics. (n.d.). *Unity Robotics Hub Documentation*. Retrieved from [https://github.com/Unity-Technologies/Unity-Robotics-Hub](https://github.com/Unity-Technologies/Unity-Robotics-Hub)
*   Unified Robot Description Format (URDF). (n.d.). *ROS Wiki*. Retrieved from [http://wiki.ros.org/urdf](http://wiki.ros.org/urdf)
*   Simulation Description Format (SDF). (n.d.). *Open Robotics*. Retrieved from [http://sdformat.org/](http://sdformat.org/)
*   Bohg, J., et al. (2017). *Interactive perception: Leveraging action in perception and perception in action*. IEEE Transactions on Robotics, 33(6), 1261-1284.

*(Note: Ensure all references are formatted strictly in APA 7th edition style and include accessible links where applicable. Specific versions of software mentioned should align with the recommended setup guide.)*

### 2.2.3 Creating a Custom Gazebo World

While using pre-existing worlds is convenient, creating a custom world allows you to design specific scenarios for testing your robot. Gazebo worlds are defined in SDF (`.world`) files.

#### The `.world` file
A `.world` file is an XML file that uses the Simulation Description Format (SDF). It contains all the elements of your simulation, including the physics engine properties, lighting, and all the objects (models) in the world.

#### Example: A Simple Custom World

Let's create a world with a ground plane, a sun, and a simple box. Create a file named `my_world.world` in a new `worlds` directory in your `my_robot_description` package.

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="default">
    <!-- A global light source -->
    <include>
      <uri>model://sun</uri>
    </include>
    <!-- A ground plane -->
    <include>
      <uri>model://ground_plane</uri>
    </include>
    <!-- Physics engine properties -->
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1</real_time_factor>
      <real_time_update_rate>1000</real_time_update_rate>
    </physics>
    <!-- A simple box model -->
    <model name="my_box">
      <pose>2.0 2.0 0.5 0 0 0</pose>
      <link name="link">
        <collision name="collision">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </visual>
      </link>
    </model>
  </world>
</sdf>
```

#### Launching the Custom World
You can launch your custom world using the `gazebo.launch.py` launch file, passing your world file as an argument. You can create a new launch file for this in your `my_robot_description` package.

`launch/my_world.launch.py`:
```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource

def generate_launch_description():
    pkg_my_robot_description = get_package_share_directory('my_robot_description')
    gazebo_ros_pkg = get_package_share_directory('gazebo_ros')

    # Path to the custom world file
    world_file = os.path.join(pkg_my_robot_description, 'worlds', 'my_world.world')

    return LaunchDescription([
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(
                os.path.join(gazebo_ros_pkg, 'launch', 'gazebo.launch.py')
            ),
            launch_arguments={'world': world_file}.items()
        )
    ])
```
After building your package, you can run `ros2 launch my_robot_description my_world.launch.py` to see your custom world in Gazebo.

### 2.2.4 Integrating a URDF Model in Gazebo

Once you have a URDF file for your robot, the next step is to spawn it into a Gazebo simulation. This is done using a ROS 2 node that reads your URDF file and calls a Gazebo service to add the model to the simulation.

#### The `spawn_entity.py` Node
The `gazebo_ros` package provides a script called `spawn_entity.py` which is a general-purpose node for spawning models into Gazebo. It takes the robot description (as a string or file path), a model name, and an initial pose as arguments.

#### Launch File for Spawning a URDF

The most common way to spawn a robot is to create a launch file that does the following:
1.  Starts the Gazebo simulator (optionally with a custom world).
2.  Reads your URDF file into a parameter called `robot_description`.
3.  Starts the `robot_state_publisher` node to publish the robot's `tf2` transforms.
4.  Starts the `spawn_entity.py` node to load the robot into Gazebo.

Let's create a launch file in your `my_robot_description` package to spawn the 6-DOF arm from Module 1.

`launch/spawn_robot.launch.py`:
```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():
    pkg_my_robot_description = get_package_share_directory('my_robot_description')
    gazebo_ros_pkg = get_package_share_directory('gazebo_ros')

    # Path to the URDF file
    urdf_file = os.path.join(pkg_my_robot_description, 'urdf', 'six_dof_arm.urdf')
    with open(urdf_file, 'r') as f:
        robot_description = f.read()

    return LaunchDescription([
        # Launch Gazebo
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(
                os.path.join(gazebo_ros_pkg, 'launch', 'gazebo.launch.py')
            ),
        ),

        # Robot State Publisher
        Node(
            package='robot_state_publisher',
            executable='robot_state_publisher',
            name='robot_state_publisher',
            output='screen',
            parameters=[{'robot_description': robot_description}]
        ),

        # Spawn Entity
        Node(
            package='gazebo_ros',
            executable='spawn_entity.py',
            arguments=['-topic', 'robot_description', '-entity', 'six_dof_arm'],
            output='screen'
        )
    ])
```

After building your package, you can run `ros2 launch my_robot_description spawn_robot.launch.py`. You will see Gazebo open, and your 6-DOF robotic arm will be spawned at the origin. You can now use other tools, like `ros2 topic pub`, to send commands to the robot's joints if you have the necessary controllers and plugins set up (which will be covered next).

### 2.2.5 Connecting Controllers with ros2_control

Spawning a robot in Gazebo is only the first step. To make it move, you need to connect controllers to its joints. The standard framework for this in ROS 2 is `ros2_control`. It provides a generic and extensible way to control robots that is consistent between simulation and real hardware.

#### `ros2_control` Architecture
-   **Hardware Interfaces**: These are plugins that communicate with the hardware or, in our case, the simulator. For Gazebo, we use the `gazebo_ros2_control` plugin.
-   **Controller Manager**: A ROS 2 node that manages the lifecycle of controllers.
-   **Controllers**: These are the actual algorithms that control the robot, such as a `joint_trajectory_controller` for an arm or a `diff_drive_controller` for a mobile base.

#### Step 1: Update the URDF with `ros2_control` tags

First, you need to add `<ros2_control>` tags to your URDF to specify the hardware interface and expose the joints to be controlled.

Modify your `six_dof_arm.urdf` file to include this at the end (before the closing `</robot>` tag):

```xml
  <ros2_control name="GazeboSystem" type="system">
    <hardware>
      <plugin>gazebo_ros2_control/GazeboSystem</plugin>
    </hardware>
    <joint name="joint_1">
      <command_interface name="position">
        <param name="min">-3.14</param>
        <param name="max">3.14</param>
      </command_interface>
      <state_interface name="position"/>
      <state_interface name="velocity"/>
    </joint>
    <joint name="joint_2">
      <command_interface name="position">
        <param name="min">-1.57</param>
        <param name="max">1.57</param>
      </command_interface>
      <state_interface name="position"/>
      <state_interface name="velocity"/>
    </joint>
    <!-- Repeat for joint_3, joint_4, joint_5, joint_6 -->
    ...
  </ros2_control>
```
You also need to add a Gazebo plugin to your URDF to link it to the `ros2_control` system.
```xml
<gazebo>
  <plugin name="gazebo_ros2_control" filename="libgazebo_ros2_control.so">
    <robot_sim_type>gazebo_ros2_control/GazeboSystem</robot_sim_type>
  </plugin>
</gazebo>
```

#### Step 2: Create a Controller Configuration File

Next, create a YAML file to define and configure your controllers. In a new `config` directory in your `my_robot_description` package, create `arm_controllers.yaml`.

```yaml
controller_manager:
  ros__parameters:
    update_rate: 100

    arm_controller:
      type: joint_trajectory_controller/JointTrajectoryController

    joint_state_broadcaster:
      type: joint_state_broadcaster/JointStateBroadcaster

arm_controller:
  ros__parameters:
    joints:
      - joint_1
      - joint_2
      - joint_3
      - joint_4
      - joint_5
      - joint_6
    command_interfaces:
      - position
    state_interfaces:
      - position
      - velocity
```
This configuration defines two controllers:
1.  `joint_state_broadcaster`: This is essential. It reads the state of all joints and publishes them on the `/joint_states` topic.
2.  `arm_controller`: This is a `JointTrajectoryController`, which accepts a trajectory of points and executes it on the arm's joints.

#### Step 3: Create a Launch File to Load Controllers

Finally, create a new launch file `spawn_robot_with_controllers.launch.py` that not only spawns the robot but also starts the Controller Manager and loads your configured controllers.

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():
    pkg_my_robot_description = get_package_share_directory('my_robot_description')
    gazebo_ros_pkg = get_package_share_directory('gazebo_ros')

    # URDF
    urdf_file = os.path.join(pkg_my_robot_description, 'urdf', 'six_dof_arm.urdf')
    with open(urdf_file, 'r') as f:
        robot_description = f.read()
    
    # Controller config
    controller_config = os.path.join(pkg_my_robot_description, 'config', 'arm_controllers.yaml')

    return LaunchDescription([
        # Gazebo
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(
                os.path.join(gazebo_ros_pkg, 'launch', 'gazebo.launch.py')
            ),
        ),

        # Robot State Publisher
        Node(
            package='robot_state_publisher',
            executable='robot_state_publisher',
            parameters=[{'robot_description': robot_description}]
        ),

        # Spawn Entity
        Node(
            package='gazebo_ros',
            executable='spawn_entity.py',
            arguments=['-topic', 'robot_description', '-entity', 'six_dof_arm'],
        ),
        
        # Controller Manager
        Node(
            package='controller_manager',
            executable='ros2_control_node',
            parameters=[{'robot_description': robot_description}, controller_config],
            output={
                'stdout': 'screen',
                'stderr': 'screen',
            },
        ),

        # Load Joint State Broadcaster
        Node(
            package='controller_manager',
            executable='spawner',
            arguments=['joint_state_broadcaster', '--controller-manager', '/controller_manager'],
        ),

        # Load Arm Controller
        Node(
            package='controller_manager',
            executable='spawner',
            arguments=['arm_controller', '--controller-manager', '/controller_manager'],
        ),
    ])
```

Now, after building your package, you can run `ros2 launch my_robot_description spawn_robot_with_controllers.launch.py`. The robot will be spawned in Gazebo, and you will be able to send joint trajectory goals to the `/arm_controller/joint_trajectory` action to make it move.

### Exercise 2.5.4: Spawning a Robot in a Custom World

This exercise combines the previous concepts to spawn your 6-DOF robotic arm into a custom-designed Gazebo world.

**Goal**: To create a complete simulation scene with a robot and its environment.

**Step 1: Create the Custom World File**

In your `my_robot_description` package, create a `worlds` directory if it doesn't exist. Inside, create `obstacle_course.world`.

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="default">
    <include>
      <uri>model://sun</uri>
    </include>
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <model name="obstacle_1">
      <pose>1.5 1.0 0.5 0 0 0</pose>
      <link name="link">
        <collision name="collision">
          <geometry><box><size>1 1 1</size></box></geometry>
        </collision>
        <visual name="visual">
          <geometry><box><size>1 1 1</size></box></geometry>
          <material><ambient>1 0 0 1</ambient><diffuse>1 0 0 1</diffuse></material>
        </visual>
      </link>
    </model>

    <model name="obstacle_2">
      <pose>-1.0 1.5 0.75 0 0 0</pose>
      <link name="link">
        <collision name="collision">
          <geometry><sphere><radius>0.75</radius></sphere></geometry>
        </collision>
        <visual name="visual">
          <geometry><sphere><radius>0.75</radius></sphere></geometry>
          <material><ambient>0 1 0 1</ambient><diffuse>0 1 0 1</diffuse></material>
        </visual>
      </link>
    </model>
  </world>
</sdf>
```

**Step 2: Create the Launch File**

Now, create a launch file `spawn_in_custom_world.launch.py` in your `launch` directory. This file will start Gazebo with your custom world, and then spawn the robot.

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():
    pkg_my_robot_description = get_package_share_directory('my_robot_description')
    gazebo_ros_pkg = get_package_share_directory('gazebo_ros')

    # Custom world
    world_file = os.path.join(pkg_my_robot_description, 'worlds', 'obstacle_course.world')
    
    # URDF
    urdf_file = os.path.join(pkg_my_robot_description, 'urdf', 'six_dof_arm.urdf')
    with open(urdf_file, 'r') as f:
        robot_description = f.read()

    return LaunchDescription([
        # Launch Gazebo with the custom world
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(
                os.path.join(gazebo_ros_pkg, 'launch', 'gazebo.launch.py')
            ),
            launch_arguments={'world': world_file}.items()
        ),

        # Robot State Publisher
        Node(
            package='robot_state_publisher',
            executable='robot_state_publisher',
            parameters=[{'robot_description': robot_description}]
        ),

        # Spawn Entity
        Node(
            package='gazebo_ros',
            executable='spawn_entity.py',
            arguments=['-topic', 'robot_description', '-entity', 'six_dof_arm', '-x', '0.0', '-y', '-1.0', '-z', '0.1'],
            output='screen'
        )
    ])
```
Notice the added `-x`, `-y`, and `-z` arguments to the `spawn_entity` node to place the robot at a specific location in the world.

**Step 3: Build and Launch**

1.  Make sure you add the new `.world` file to your `setup.py` so it gets installed:
    ```python
    (os.path.join('share', package_name, 'worlds'), glob('worlds/*.world')),
    ```
2.  Build your package:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_robot_description
    ```
3.  Launch the new file:
    ```bash
    ros2 launch my_robot_description spawn_in_custom_world.launch.py
    ```

You should now see your robotic arm spawned in a world with a red cube and a green sphere.

### Exercise 2.5.5: Adding and Visualizing Sensors

This exercise will show you how to add sensor plugins to your URDF and visualize their data in RViz.

**Goal**: To add a simulated LiDAR and camera to the 6-DOF robotic arm and visualize their outputs.

**Step 1: Update the URDF with Sensor Plugins**

Modify your `six_dof_arm.urdf` file. You will add two new links, `camera_link` and `lidar_link`, and attach them to the end-effector (`link_6`) with fixed joints. Then you will add the Gazebo sensor plugins.

Add the new links and joints:
```xml
  <!-- Camera Link -->
  <link name="camera_link">
    <visual>
      <geometry>
        <box size="0.05 0.05 0.05"/>
      </geometry>
      <material name="red"/>
    </visual>
  </link>
  <joint name="camera_joint" type="fixed">
    <parent link="link_6"/>
    <child link="camera_link"/>
    <origin xyz="0.05 0 0" rpy="0 0 0"/>
  </joint>

  <!-- LiDAR Link -->
  <link name="lidar_link">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.03"/>
      </geometry>
      <material name="grey"/>
    </visual>
  </link>
  <joint name="lidar_joint" type="fixed">
    <parent link="link_6"/>
    <child link="lidar_link"/>
    <origin xyz="0 0 0.05" rpy="0 0 0"/>
  </joint>
```

Now, add the Gazebo plugins for the camera and LiDAR. Place this code inside the `<robot>` tag.

```xml
  <!-- Camera Plugin -->
  <gazebo reference="camera_link">
    <sensor type="camera" name="my_camera">
      <update_rate>30.0</update_rate>
      <camera>
        <horizontal_fov>1.047</horizontal_fov>
        <image>
          <width>640</width>
          <height>480</height>
          <format>R8G8B8</format>
        </image>
        <clip>
          <near>0.1</near>
          <far>100</far>
        </clip>
      </camera>
      <plugin name="camera_controller" filename="libgazebo_ros_camera.so">
        <ros>
          <namespace>/my_camera</namespace>
          <remapping>image_raw:=image</remapping>
        </ros>
      </plugin>
    </sensor>
  </gazebo>

  <!-- LiDAR Plugin -->
  <gazebo reference="lidar_link">
    <sensor type="ray" name="my_lidar">
      <pose>0 0 0 0 0 0</pose>
      <visualize>true</visualize>
      <update_rate>10</update_rate>
      <ray>
        <scan>
          <horizontal>
            <samples>360</samples>
            <resolution>1</resolution>
            <min_angle>-3.14</min_angle>
            <max_angle>3.14</max_angle>
          </horizontal>
        </scan>
        <range>
          <min>0.1</min>
          <max>12.0</max>
          <resolution>0.01</resolution>
        </range>
      </ray>
      <plugin name="gazebo_ros_laser" filename="libgazebo_ros_laser.so">
        <ros>
          <namespace>/my_lidar</namespace>
          <remapping>~/out:=scan</remapping>
        </ros>
      </plugin>
    </sensor>
  </gazebo>
```

**Step 2: Launch and Visualize**

1.  Use the `spawn_robot.launch.py` you created earlier.
2.  Build and launch:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_robot_description
    ros2 launch my_robot_description spawn_robot.launch.py
    ```
3.  Open RViz: `rviz2`
4.  In RViz, set the "Fixed Frame" to `base_link`.
5.  Add a "RobotModel" display to see your robot with the new sensor links.
6.  Add a "LaserScan" display and set the topic to `/my_lidar/scan`. You should see the LiDAR beams.
7.  Add an "Image" display and set the topic to `/my_camera/image`. You should see the camera view.

You have now successfully added sensors to your robot and are visualizing their data in ROS 2. This is a critical step towards enabling your robot to perceive its environment.

### Exercise 2.5.6: Controlling Joints with ROS 2 Messages

This exercise demonstrates how to send commands to the `ros2_control` joint trajectory controller to move your simulated robot arm.

**Goal**: To write a Python script that sends a joint trajectory goal to move the 6-DOF arm to a specific configuration.

**Prerequisites**: You must have completed the `ros2_control` setup in section 2.2.5.

**Step 1: Create the Python Script**

In your `my_ros2_package`, create a new Python script `send_joint_goal.py`.

```python
import rclpy
from rclpy.node import Node
from trajectory_msgs.msg import JointTrajectory, JointTrajectoryPoint
from builtin_interfaces.msg import Duration

class JointTrajectoryPublisher(Node):
    def __init__(self):
        super().__init__('joint_trajectory_publisher')
        self.publisher_ = self.create_publisher(JointTrajectory, '/arm_controller/joint_trajectory', 10)
        self.timer = self.create_timer(1.0, self.publish_trajectory) # Publish once after 1 second

    def publish_trajectory(self):
        msg = JointTrajectory()
        msg.joint_names = ['joint_1', 'joint_2', 'joint_3', 'joint_4', 'joint_5', 'joint_6']
        
        point = JointTrajectoryPoint()
        point.positions = [0.5, 0.2, 0.2, 0.5, 0.2, 0.5] # Target joint angles in radians
        point.time_from_start = Duration(sec=2) # Time to reach the target

        msg.points.append(point)
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing joint trajectory goal.')
        self.timer.cancel() # Stop the timer after publishing once

def main(args=None):
    rclpy.init(args=args)
    node = JointTrajectoryPublisher()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

**Step 2: Update `setup.py`**

Add the new node to the `entry_points` in `my_ros2_package/setup.py`:
```python
'console_scripts': [
    # ... other nodes
    'send_joint_goal = my_ros2_package.send_joint_goal:main',
],
```

**Step 3: Build and Run**

1.  **Build your package**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_ros2_package my_robot_description
    ```
2.  **Source your workspace**:
    ```bash
    source install/setup.bash
    ```
3.  **In one terminal, launch the robot with controllers**:
    ```bash
    ros2 launch my_robot_description spawn_robot_with_controllers.launch.py
    ```
4.  **In a second terminal, run your new script**:
    ```bash
    ros2 run my_ros2_package send_joint_goal
    ```

You should see the robotic arm in Gazebo move to the specified joint configuration. This demonstrates how you can programmatically control your robot by publishing messages to the topics provided by `ros2_control`.

### Exercise 2.5.7: Connecting Unity to ROS 2

This exercise demonstrates how to establish a basic connection between a Unity scene and a running ROS 2 system using the ROS-TCP-Connector package.

**Goal**: To subscribe to a ROS 2 topic from within Unity and log the received data.

**Prerequisites**: You must have a Unity project set up with the `com.unity.robotics.ros-tcp-connector` package installed (see section 2.3.1).

**Step 1: Set up the Unity Scene**

1.  Create a new empty GameObject in your Unity scene. Name it `ROSConnection`.
2.  With the `ROSConnection` object selected, click "Add Component" in the Inspector window.
3.  Search for "ROS TCP Connector" and add it.
4.  In the "ROS TCP Connector" component, set the "ROS IP Address" to the IP address of the machine running ROS 2. If it's the same machine, you can often use `127.0.0.1`.

**Step 2: Create a C# Script for Subscription**

Create a new C# script named `SimpleSubscriber.cs` and attach it to your `ROSConnection` GameObject.

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using RosMessageTypes.Std; // This corresponds to std_msgs

public class SimpleSubscriber : MonoBehaviour
{
    void Start()
    {
        // Subscribe to the "/topic" topic
        ROSConnection.GetOrCreateInstance().Subscribe<StringMsg>("topic", ReceiveMessage);
    }

    void ReceiveMessage(StringMsg message)
    {
        // Log the received message to the Unity console
        Debug.Log("Received from ROS: " + message.data);
    }
}
```

**Step 3: Generate the C# Message Class**

The `StringMsg` class used in the script needs to be generated from the ROS 2 message definition.

1.  In Unity, go to `Robotics -> ROS Settings`.
2.  Under "ROS Message Browser", type `std_msgs/String` in the search box and click the search icon.
3.  Click "Build" to generate the C# class for the `String` message.

**Step 4: Run the System**

1.  **In a terminal, source your ROS 2 workspace and run the `talker` node from Module 1**:
    ```bash
    cd ~/ros2_ws
    source install/setup.bash
    ros2 run my_ros2_package talker
    ```
    This will start publishing "Hello ROS 2: X" messages on the `/topic` topic.

2.  **In Unity, press the "Play" button.**

You should now see the messages from the ROS 2 `talker` node being logged in the Unity Console window. This confirms that your Unity scene is successfully connected to and communicating with your ROS 2 system. This bidirectional communication is the foundation for creating rich, interactive digital twins.