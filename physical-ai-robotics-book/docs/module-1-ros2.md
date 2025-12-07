# Module 1: The Robotic Nervous System (ROS 2)

## Learning Objectives
Upon completing this module, you will be able to:
1.  Define the core components of ROS 2, including nodes, topics, services, actions, and messages.
2.  Explain the ROS 2 architecture, emphasizing the role of Data Distribution Service (DDS) and ROS Middleware (RMW).
3.  Set up a ROS 2 workspace and create a Python-based ROS 2 package.
4.  Develop basic ROS 2 applications, specifically publisher-subscriber and service client-server pairs.
5.  Utilize core ROS 2 command-line tools for introspection and debugging.

## Overview
The Robot Operating System 2 (ROS 2) serves as the foundational communication and control framework for modern robotics. It provides a flexible and distributed environment for developing complex robotic applications. This module introduces the fundamental concepts of ROS 2, guiding you through its architecture, core components, and practical implementation in Python. By the end of this module, you will have a solid understanding of how ROS 2 enables various robotic components to communicate and coordinate, forming the "nervous system" of a robotic system.

## 1.1 Introduction to ROS 2 Architecture
ROS 2 is a meta-operating system for robots that provides services designed for a heterogeneous cluster of computers, such as hardware abstraction, low-level device control, implementation of commonly used functionalities, message-passing between processes, and package management. Its architecture is built upon the Data Distribution Service (DDS) standard, providing real-time, high-performance, and reliable communication.

### Key Architectural Components:
*   **Nodes**: Independent executable processes that perform computation. Each node is responsible for a single, modular purpose (e.g., a camera driver node, a motor control node).
*   **Topics**: The primary mechanism for data streaming. Nodes publish messages to topics, and other nodes subscribe to topics to receive those messages. This is a many-to-many, asynchronous communication pattern.
*   **Messages**: Data structures used to exchange information over topics. ROS 2 provides standard message types, and users can define custom ones.
*   **Services**: A request/reply communication mechanism. A client node sends a request to a service server node, and the server processes the request and sends back a response. This is a one-to-one, synchronous communication pattern.
*   **Actions**: Similar to services but designed for long-running tasks. An action client sends a goal to an action server, which then provides continuous feedback on the goal's progress and eventually a result. This pattern is essential for tasks like "move to a target location."
*   **ROS Middleware (RMW)**: An abstraction layer that allows ROS 2 to use different DDS implementations. This ensures interoperability and flexibility.

![Figure 1.1: Basic ROS 2 Communication Patterns](/img/ros2_architecture.svg)
*Figure 1.1: Basic ROS 2 Communication Patterns. Nodes communicate via topics for streaming data, and via services or actions for request/reply interactions.*

## 1.2 Setting Up Your ROS 2 Workspace
Before diving into programming, you need to set up a ROS 2 workspace. This is a directory where you can store your custom packages and build them.

### Prerequisites:
Ensure you have ROS 2 Humble Hawksbill installed. Refer to the "Hardware/Software Setup Instructions" section for detailed installation guides.

### Steps to Create a Workspace:
1.  **Create the workspace directory**:
    ```bash
    mkdir -p ~/ros2_ws/src
    cd ~/ros2_ws
    ```
2.  **Initialize the workspace (optional, but good practice)**:
    ```bash
    vcs import src < your_repos.repos  # If importing multiple repositories
    ```
3.  **Build the workspace**:
    ```bash
    colcon build
    ```
4.  **Source the workspace**:
    ```bash
    source install/setup.bash
    ```
    Add this `source` command to your `~/.bashrc` (or equivalent shell config file) for convenience:
    ```bash
    echo "source ~/ros2_ws/install/setup.bash" >> ~/.bashrc
    source ~/.bashrc
    ```
    This ensures your workspace is sourced every time you open a new terminal.

## 1.3 Creating Your First ROS 2 Package (Python)
A ROS 2 package is the fundamental unit of software organization. It contains nodes, launch files, configurations, and other related resources.

### Steps to Create a Python Package:
1.  **Navigate to your workspace's `src` directory**:
    ```bash
    cd ~/ros2_ws/src
    ```
2.  **Create a new package using `ros2 pkg create`**:
    ```bash
    ros2 pkg create --build-type ament_python my_ros2_package
    ```
    This creates a directory `my_ros2_package` with a basic structure, including a `setup.py` for Python packages.

3.  **Modify `setup.py`**:
    Inside `my_ros2_package/setup.py`, you'll define your executable scripts (nodes).
    ```python
    # Example setup.py for a Python ROS 2 package
    from setuptools import find_packages, setup

    package_name = 'my_ros2_package'

    setup(
        name=package_name,
        version='0.0.0',
        packages=find_packages(exclude=['test']),
        data_files=[
            ('share/' + package_name, ['package.xml']),
            ('share/' + package_name + '/resource', ['resource/' + package_name]),
        ],
        install_requires=['setuptools'],
        zip_safe=True,
        maintainer='Your Name',
        maintainer_email='your.email@example.com',
        description='TODO: Package description',
        license='TODO: License declaration',
        tests_require=['pytest'],
        entry_points={
            'console_scripts': [
                'talker = my_ros2_package.publisher_member_function:main',
                'listener = my_ros2_package.subscriber_member_function:main',
            ],
        },
    )
    ```
    The `entry_points` section maps console commands (`talker`, `listener`) to Python functions (`main`) within your package.

## 1.4 Implementing Publisher and Subscriber Nodes
Now, let's create the Python code for a simple publisher (talker) and subscriber (listener) node.

### 1.4.1 Publisher (Talker) Node
Create `~/ros2_ws/src/my_ros2_package/my_ros2_package/publisher_member_function.py`:
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello ROS 2: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
This node publishes a `String` message to the `topic` topic every 0.5 seconds.

### 1.4.2 Subscriber (Listener) Node
Create `~/ros2_ws/src/my_ros2_package/my_ros2_package/subscriber_member_function.py`:
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):

    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
This node subscribes to the `topic` topic and prints any received `String` messages.

### 1.4.3 Building and Running
1.  **Build your package**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_ros2_package
    ```
2.  **Source your workspace again (after building)**:
    ```bash
    source install/setup.bash
    ```
3.  **Run the talker node in one terminal**:
    ```bash
    ros2 run my_ros2_package talker
    ```
4.  **Run the listener node in another terminal**:
    ```bash
    ros2 run my_ros2_package listener
    ```
    You should see the listener terminal printing the messages published by the talker.

## 1.5 Implementing Service Client and Server Nodes
Services are a request/reply communication mechanism in ROS 2. A service client sends a request to a service server, and the server processes the request and sends back a response. This is useful for functionalities that require a specific action to be performed and a result to be returned.

### 1.5.1 Defining a Custom Service
First, we need to define our custom service. We'll create a service called `AddTwoInts` that takes two integers and returns their sum.

1.  **Create a `srv` directory** inside your `my_ros2_package`:
    ```bash
    mkdir -p ~/ros2_ws/src/my_ros2_package/srv
    ```
2.  **Create the service definition file** `~/ros2_ws/src/my_ros2_package/srv/AddTwoInts.srv` with the following content:
    ```
    int64 a
    int64 b
    ---
    int64 sum
    ```
    The `---` separates the request fields from the response fields.

### 1.5.2 Modifying `package.xml`
You need to declare the dependency on `rosidl_default_generators` and `rosidl_default_runtime` in your `package.xml` file to enable the generation of code for your custom service.

Add these lines within the `<build_depend>` and `<exec_depend>` tags in `~/ros2_ws/src/my_ros2_package/package.xml`:
```xml
  <build_depend>rosidl_default_generators</build_depend>
  <exec_depend>rosidl_default_runtime</exec_depend>
  <member_of_group>rosidl_interface_packages</member_of_group>
```

### 1.5.3 Modifying `setup.py`
You also need to instruct `colcon` to build your `.srv` file and make the generated Python interfaces available. Modify your `~/ros2_ws/src/my_ros2_package/setup.py` as follows:

1.  **Add imports**:
    ```python
    from setuptools import find_packages, setup
    from glob import glob
    import os
    ```
2.  **Update `data_files`**:
    ```python
            ('share/' + package_name, ['package.xml']),
            ('share/' + package_name + '/resource', ['resource/' + package_name]),
            (os.path.join('share', package_name, 'launch'), glob(os.path.join('launch', '*launch.[pxy][yeml]'))),
            (os.path.join('share', package_name, 'srv'), glob('srv/*.srv')),
    ```
3.  **Add the following at the end of the `setup()` function** (within the `setup` call, after `entry_points`):
    ```python
        generate_setup_file=True,
    ```
4.  **Add `entry_points` for the service server and client**:
    ```python
        entry_points={
            'console_scripts': [
                'talker = my_ros2_package.publisher_member_function:main',
                'listener = my_ros2_package.subscriber_member_function:main',
                'add_two_ints_server = my_ros2_package.add_two_ints_server:main',
                'add_two_ints_client = my_ros2_package.add_two_ints_client:main',
            ],
        },
    ```

### 1.5.4 Service Server Node
Create `~/ros2_ws/src/my_ros2_package/my_ros2_package/add_two_ints_server.py`:
```python
import rclpy
from rclpy.node import Node

from my_ros2_package.srv import AddTwoInts # IMPORTANT: Change this to your package name

class MinimalService(Node):

    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))
        self.get_logger().info('Sending response: %d' % response.sum)
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
This node creates a service that adds two integers and returns the sum.

### 1.5.5 Service Client Node
Create `~/ros2_ws/src/my_ros2_package/my_ros2_package/add_two_ints_client.py`:
```python
import sys
import rclpy
from rclpy.node import Node

from my_ros2_package.srv import AddTwoInts # IMPORTANT: Change this to your package name

class MinimalClientAsync(Node):

    def __init__(self):
        super().__init__('minimal_client_async')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self):
        self.req.a = int(sys.argv[1])
        self.req.b = int(sys.argv[2])
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main(args=None):
    rclpy.init(args=args)
    minimal_client = MinimalClientAsync()
    response = minimal_client.send_request()
    minimal_client.get_logger().info(
        'Result of add_two_ints: for %d + %d = %d' %
        (minimal_client.req.a, minimal_client.req.b, response.sum))
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
This node is a client that calls the `add_two_ints` service with two integer arguments from the command line.

### 1.5.6 Building and Running
1.  **Build your package (this will generate the service interfaces)**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_ros2_package
    ```
2.  **Source your workspace again (after building)**:
    ```bash
    source install/setup.bash
    ```
3.  **Run the service server in one terminal**:
    ```bash
    ros2 run my_ros2_package add_two_ints_server
    ```
4.  **Run the service client in another terminal (e.g., to add 5 and 3)**:
    ```bash
    ros2 run my_ros2_package add_two_ints_client 5 3
    ```
    You should see the server logging the incoming request and the client printing the sum.

## 1.6 Essential ROS 2 Command-Line Tools
ROS 2 provides a rich set of command-line tools for inspecting, interacting with, and debugging your robotic system.

*   `ros2 node list`: Lists all active ROS 2 nodes.
*   `ros2 node info <node_name>`: Displays information about a specific node, including its publishers, subscribers, services, and actions.
*   `ros2 topic list`: Lists all active topics.
*   `ros2 topic info <topic_name>`: Displays information about a specific topic, including its message type and publishers/subscribers.
*   `ros2 topic echo <topic_name>`: Prints messages published on a topic to the console.
*   `ros2 topic pub <topic_name> <message_type> '<values>'`: Publishes data to a topic from the command line.
*   `ros2 service list`: Lists all active services.
*   `ros2 service call <service_name> <service_type> '<values>'`: Calls a service from the command line.
*   `ros2 action list`: Lists all active actions.
*   `ros2 param list`: Lists parameters declared by nodes.

<h3>Example Usage:</h3>
To echo messages from our `topic`:
```bash
ros2 topic echo /topic
```

## 1.7 Visualizing ROS 2 Computation Graphs with `rqt_graph`
`rqt_graph` is a powerful GUI tool for visualizing the ROS 2 computation graph. It allows you to see the nodes, topics, services, and actions in your running system and how they are interconnected. This is invaluable for understanding complex systems and for debugging communication issues.

### 1.7.1 Launching `rqt_graph`
To launch `rqt_graph`, simply run the following command in a terminal where your ROS 2 environment is sourced:
```bash
rqt_graph
```
This will open a GUI window displaying the current ROS 2 graph.

### 1.7.2 Using `rqt_graph`
1.  **Run some ROS 2 nodes**: Before launching `rqt_graph`, ensure you have some nodes running (e.g., your `talker` and `listener` nodes, or `add_two_ints_server`).
2.  **Observe the graph**: `rqt_graph` will automatically detect active nodes, topics, and other communication entities and display them graphically.
    *   Nodes are typically represented by rectangles.
    *   Topics are represented by ellipses.
    *   Arrows indicate the direction of communication (e.g., from a publisher node to a topic, and from a topic to a subscriber node).
    *   Services are also shown, along with their client and server nodes.
3.  **Filtering and Customization**: `rqt_graph` offers various options to filter and customize the displayed graph. You can:
    *   Hide/show specific node types.
    *   Filter by namespace.
    *   Display connections between nodes, or between nodes and topics/services.
    *   Refresh the graph to reflect changes in the running system.

### Example Scenario:
1.  Open three terminals.
2.  In the first terminal, source your ROS 2 workspace and run the `add_two_ints_server`:
    ```bash
    cd ~/ros2_ws
    source install/setup.bash
    ros2 run my_ros2_package add_two_ints_server
    ```
3.  In the second terminal, source your ROS 2 workspace and run the `talker` node:
    ```bash
    cd ~/ros2_ws
    source install/setup.bash
    ros2 run my_ros2_package talker
    ```
4.  In the third terminal, source your ROS 2 workspace and launch `rqt_graph`:
    ```bash
    cd ~/ros2_ws
    source install/setup.bash
    rqt_graph
    ```
    You should see a graph showing your `minimal_publisher` node connected to the `/topic` topic, and your `minimal_service` node offering the `/add_two_ints` service. If you then run the `listener` and `add_two_ints_client`, you'll see them appear and connect to their respective communication interfaces.

---

<h2>Summary</h2>
In this module, you gained a foundational understanding of ROS 2 as the robotic nervous system. We covered its distributed architecture, core communication concepts (nodes, topics, services, actions), and the role of DDS and RMW. You learned how to set up a ROS 2 workspace, create your first Python package, and implement basic publisher and subscriber nodes. Finally, we explored essential ROS 2 command-line tools for system introspection. This knowledge forms the bedrock for building more complex robotic applications.

<h2>References</h2>
*   ROS 2 Documentation. (n.d.). *ROS 2 Foxy Documentation*. Retrieved from [https://docs.ros.org/en/foxy/index.html](https://docs.ros.org/en/foxy/index.html) (Note: Replace Foxy with Humble or relevant version as per the setup guide)
*   Open Robotics. (n.d.). *ROS 2 Design*. Retrieved from [https://design.ros2.org/](https://design.ros2.org/)
*   OMG. (n.d.). *Data Distribution Service (DDS) for Real-Time Systems*. Retrieved from [https://www.omg.org/dds/](https://www.omg.org/dds/)
*   Macenski, S., et al. (2022). *Robot Operating System 2 (ROS 2): The next generation of open source robot control software*. Science Robotics, 7(65), eabm6074.
*   Python Official Documentation. (n.d.). *The Python Tutorial*. Retrieved from [https://docs.python.org/3/tutorial/](https://docs.python.org/3/tutorial/)

*(Note: Ensure all references are formatted strictly in APA 7th edition style and include accessible links where applicable. The specific ROS 2 version in references should align with the recommended setup (Humble Hawksbill).)*

## 1.8 Creating Robot Models with URDF

A robot's physical structure is one of its most fundamental properties. In ROS, the standard for describing this structure is the **Unified Robot Description Format (URDF)**. URDF is an XML-based format that represents a robot model as a tree of links and joints.

### The `<robot>` tag
Every URDF file must have a `<robot>` tag as its root element. This tag encloses the entire robot description.

```xml
<robot name="my_robot">
  <!-- links and joints go here -->
</robot>
```

### The `<link>` tag
Links represent the rigid parts of the robot. Each link has several properties that can be defined:

-   **`<visual>`**: Defines the visual appearance of the link (how it looks). This includes geometry (like a box, cylinder, or mesh), origin (offset from the link's origin), and material (color).
-   **`<collision>`**: Defines the collision geometry of the link (used for physics calculations). This is often a simplified version of the visual geometry.
-   **`<inertial>`**: Defines the inertial properties of the link (mass, moments of inertia). This is crucial for realistic simulation.

Here is an example of a simple link:

```xml
<link name="base_link">
  <visual>
    <geometry>
      <cylinder length="0.6" radius="0.2"/>
    </geometry>
  </visual>
  <collision>
    <geometry>
      <cylinder length="0.6" radius="0.2"/>
    </geometry>
  </collision>
  <inertial>
    <mass value="10"/>
    <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
  </inertial>
</link>
```

### The `<joint>` tag
Joints connect links together and define how they can move relative to each other. Each joint has a type, a parent link, and a child link.

-   **`type`**: The type of joint. Common types are:
    -   `revolute`: A hinge joint that rotates around an axis.
    -   `continuous`: A revolute joint with no angle limits.
    -   `prismatic`: A sliding joint that moves along an axis.
    -   `fixed`: A rigid connection between two links.
-   **`<parent>` and `<child>`**: The names of the two links connected by the joint.
-   **`<origin>`**: The transform from the parent link's origin to the joint's origin. It has `xyz` (position) and `rpy` (roll, pitch, yaw for orientation) attributes.
-   **`<axis>`**: The axis of rotation (for revolute joints) or translation (for prismatic joints) in the joint's coordinate frame.

Here is an example of a joint connecting two links:

```xml
<joint name="base_to_link1" type="revolute">
  <parent link="base_link"/>
  <child link="link_1"/>
  <origin xyz="0 0 0.3" rpy="0 0 0"/>
  <axis xyz="0 1 0"/>
  <limit lower="-1.57" upper="1.57" effort="1000.0" velocity="0.5"/>
</joint>
```

### Example: A Simple 2-Link Robotic Arm

Let's create a full URDF for a simple two-link arm.

```xml
<?xml version="1.0"?>
<robot name="simple_arm">

  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 0.8 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <link name="arm_link_1">
    <visual>
      <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
      <origin xyz="0.25 0 0" rpy="0 0 0"/>
      <material name="white">
        <color rgba="1 1 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
      <origin xyz="0.25 0 0" rpy="0 0 0"/>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <joint name="base_to_arm_1" type="revolute">
    <parent link="base_link"/>
    <child link="arm_link_1"/>
    <origin xyz="0 0 0.025" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit effort="1000.0" lower="-1.57" upper="1.57" velocity="0.5"/>
  </joint>

  <link name="arm_link_2">
    <visual>
      <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
      <origin xyz="0.25 0 0" rpy="0 0 0"/>
      <material name="blue"/>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.1 0.1"/>
      </geometry>
      <origin xyz="0.25 0 0" rpy="0 0 0"/>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <joint name="arm_1_to_arm_2" type="revolute">
    <parent link="arm_link_1"/>
    <child link="arm_link_2"/>
    <origin xyz="0.5 0 0" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit effort="1000.0" lower="-1.57" upper="1.57" velocity="0.5"/>
  </joint>

</robot>
```
This URDF describes a robot with a base, and two arm links connected by revolute joints. This file can be used by ROS tools like RViz to visualize the robot model and by simulators like Gazebo to simulate its physics.

---

## 1.9 Using TF2 for Coordinate Transformations

Modern robots are complex systems with many moving parts and sensors, each with its own coordinate frame. For example, a humanoid robot might have a coordinate frame for its base, each of its arm links, its head, and each camera. **TF2** is the ROS 2 library that lets you keep track of all these coordinate frames over time. It maintains a tree of coordinate transformations and allows you to ask questions like "What is the position of the left hand relative to the right foot right now?".

### The Transform Tree
TF2 structures all coordinate frames in a tree. There is one fixed root frame (often called `world` or `map`), and all other frames are connected to it through a series of parent-child relationships. You cannot have cycles in the transform tree.

### Broadcasting Transforms
To add a transform to the tree, a node must broadcast it. This is typically done by a node that has information about the relationship between two frames, such as a joint state publisher or a localization system.

A **static transform** is one that never changes, like the location of a camera mounted on the robot's head. These can be published once using a `StaticTransformBroadcaster`.

A **dynamic transform** is one that changes over time, like the relationship between a robot's base and its moving hand. These must be broadcast continuously using a `TransformBroadcaster`.

#### Example: Broadcasting a Dynamic Transform

Here is a Python node that broadcasts a transform from a parent frame `world` to a child frame `child` that rotates around the world's Z-axis.

```python
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import TransformStamped
from tf2_ros import TransformBroadcaster
import math

class DynamicFrameBroadcaster(Node):

    def __init__(self):
        super().__init__('dynamic_frame_broadcaster')
        self.br = TransformBroadcaster(self)
        self.timer = self.create_timer(0.1, self.broadcast_timer_callback)
        self.x = 0.0
        self.y = 0.0

    def broadcast_timer_callback(self):
        t = TransformStamped()

        t.header.stamp = self.get_clock().now().to_msg()
        t.header.frame_id = 'world'
        t.child_frame_id = 'child'

        # The child frame rotates around the Z-axis of the world frame
        t.transform.translation.x = 2.0 * math.sin(self.get_clock().now().nanoseconds / 1e9)
        t.transform.translation.y = 2.0 * math.cos(self.get_clock().now().nanoseconds / 1e9)
        t.transform.translation.z = 0.0

        # For the sake of this example, the rotation is fixed
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = 0.0
        t.transform.rotation.z = 0.0
        t.transform.rotation.w = 1.0

        self.br.sendTransform(t)

def main(args=None):
    rclpy.init(args=args)
    node = DynamicFrameBroadcaster()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Listening for Transforms
Any node can listen for transforms that are being broadcast on the `/tf` and `/tf_static` topics. This is done using a `Buffer` to store the transforms and a `TransformListener` to receive them.

#### Example: Listening for a Transform

This node listens for the transform between `world` and `child` and prints the translation and rotation.

```python
import rclpy
from rclpy.node import Node
from tf2_ros.buffer import Buffer
from tf2_ros.transform_listener import TransformListener
from geometry_msgs.msg import TransformStamped

class FrameListener(Node):

    def __init__(self):
        super().__init__('frame_listener')

        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

        self.timer = self.create_timer(1.0, self.timer_callback)

    def timer_callback(self):
        try:
            # Get the transform from the 'world' frame to the 'child' frame
            t = self.tf_buffer.lookup_transform('world', 'child', rclpy.time.Time())
            self.get_logger().info(f'Got transform! x: {t.transform.translation.x}, y: {t.transform.translation.y}')
        except Exception as e:
            self.get_logger().info(f'Could not transform world to child: {e}')

def main(args=None):
    rclpy.init(args=args)
    node = FrameListener()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

By running the broadcaster and the listener nodes simultaneously, you will see the listener continuously printing the changing coordinates of the `child` frame relative to the `world` frame. TF2 is a powerful tool that is essential for almost any robotics application, from navigation to manipulation.

---

## 1.10 Introduction to the ROS 2 Navigation Stack (Nav2)

Autonomous navigation is a cornerstone of mobile robotics. The ROS 2 Navigation Stack, known as **Nav2**, provides a powerful, flexible, and fully-featured system for enabling a robot to move from a starting point to a goal destination safely and efficiently. It builds upon the concepts of its ROS 1 predecessor, but has been completely redesigned for ROS 2 to be more modular, reliable, and production-ready.

The primary role of Nav2 is to take a goal pose (an x, y position and a yaw orientation) and produce safe velocity commands to move the robot towards that goal while avoiding obstacles.

### High-Level Architecture
Nav2 is not a single node, but a collection of specialized servers that work in concert. The overall logic is orchestrated by a sophisticated behavior tree.

![Figure 1.2: Nav2 High-Level Architecture](img/nav2_stack.png)
*(Placeholder for Nav2 Stack Diagram)*

Here are the main components of the Nav2 stack:

-   **BT Navigator (Behavior Tree Navigator)**: This is the heart of Nav2. Instead of a hard-coded state machine, Nav2 uses Behavior Trees (BTs) to define the navigation logic. This allows for complex and easily customizable behaviors, such as recovering from a failure, cleaning a specific area, or waiting for an event before proceeding. The BT Navigator coordinates all the other components to achieve the high-level navigation goal.

-   **Planners**: Nav2 uses a planner server that can host multiple path planning algorithms. The primary role of a planner is to find a valid global path from the robot's current position to the goal, avoiding known obstacles in the map. A common default planner is a variation of the A* algorithm.

-   **Controllers**: The controller server (often called the local planner) is responsible for generating safe velocity commands for the robot's base. It takes the global plan from the planner as a guide and tries to follow it, but its main focus is on reacting to immediate surroundings (using local sensor data) to avoid collisions. The DWB (Dynamic Window Braitenberg) controller is a popular choice.

-   **Costmaps**: Nav2 uses two main costmaps to represent the environment and its obstacles:
    -   **Global Costmap**: A 2D grid that represents the static, known world, usually built from a map created by a SLAM algorithm. The global planner uses this to find a path.
    -   **Local Costmap**: A smaller, moving 2D grid that is centered on the robot. It updates in real-time with data from local sensors (like LiDAR or depth cameras) to represent the immediate environment around the robot, including dynamic obstacles. The local planner (controller) uses this to generate safe velocity commands.

-   **Lifecycle Manager**: Nav2 nodes are managed as ROS 2 Lifecycle Nodes. This means they have a standardized state machine (e.g., Unconfigured, Inactive, Active). The Lifecycle Manager is responsible for bringing up, shutting down, and transitioning all the Nav2 servers in a controlled and predictable manner. This is critical for robust system operation.

-   **Other Components**: The stack also includes servers for smoothing paths, performing recoveries (e.g., spinning to clear the costmap), and managing waypoints for more complex tasks.

By understanding these components and how they interact, you can begin to configure and customize the Nav2 stack to suit the specific needs of your robot and its environment.

---

## 1.11 SLAM for Autonomous Map Generation

For a mobile robot to navigate autonomously in an unknown environment, it must first create a map of its surroundings. **SLAM**, which stands for **Simultaneous Localization and Mapping**, is the process of building a map of an environment while simultaneously keeping track of the robot's location within that map. This is a classic chicken-and-egg problem in robotics: to build a good map, you need to know where you are, but to know where you are, you need a good map.

### Why is SLAM important?
SLAM is a fundamental capability for autonomous mobile robots. The map generated by a SLAM algorithm is essential for path planning, allowing the robot to find a route from its current location to a goal without colliding with obstacles.

### SLAM Toolbox in ROS 2
ROS 2 comes with a powerful and mature SLAM implementation called **SLAM Toolbox**. It is a highly configurable package that provides 2D SLAM using LiDAR (or other laser scan) data.

### The SLAM Process
The general workflow for using `slam_toolbox` is as follows:

1.  **Provide Sensor Data**: The SLAM algorithm requires input from sensors. The most critical input is a laser scan, typically provided on a `sensor_msgs/msg/LaserScan` topic. It also relies heavily on odometry information, which is the robot's estimate of its own motion. This odometry is usually provided as a TF2 transform between an `odom` frame and the robot's `base_link` frame.

2.  **Run the SLAM Node**: You run the `slam_toolbox` node, configured for your robot's specific topics and parameters. The node subscribes to the laser scan and TF2 topics.

3.  **Build the Map**: As the robot moves through the environment, the SLAM node processes the sensor data. It finds features in the laser scans and matches them between successive scans to build a map and estimate the robot's motion. This process corrects for drift that accumulates in the robot's internal odometry.

4.  **Visualize in RViz**: You can visualize the map being built in real-time using RViz. The `slam_toolbox` node publishes the map on a `/map` topic (of type `nav_msgs/msg/OccupancyGrid`). You can add a "Map" display in RViz and subscribe to this topic. You will see the map grow as the robot explores new areas.

5.  **Save the Map**: Once you are satisfied with the map, you can save it to a file. The `nav2_map_server` package provides a command-line tool for this.
    ```bash
    ros2 run nav2_map_server map_saver_cli -f my_map
    ```
    This command saves the map to two files: `my_map.yaml` (metadata) and `my_map.pgm` (the map image). This saved map can then be used by the Nav2 stack for localization and path planning in a known environment.

### Inputs and Outputs
-   **Inputs**:
    -   `/scan` (`sensor_msgs/msg/LaserScan`): Laser scan data from a LiDAR.
    -   `/tf` (`tf2_msgs/msg/TFMessage`): Transforms, especially the `odom` -> `base_link` transform.
-   **Outputs**:
    -   `/map` (`nav_msgs/msg/OccupancyGrid`): The 2D occupancy grid map being built.
    -   `/tf` (`tf2_msgs/msg/TFMessage`): The `map` -> `odom` transform. The SLAM node is responsible for publishing this transform, which corrects for odometry drift and localizes the robot within the global map.

By using a SLAM package like `slam_toolbox`, a robot can be placed in a completely new environment and can autonomously generate the map it needs for all subsequent navigation tasks.

---

## 1.12 Hands-on Exercise: Building a 6-DOF Robotic Arm URDF

In this exercise, you will apply your knowledge of URDF to create a model of a 6-DOF (Degrees of Freedom) robotic arm. You will then visualize this model in RViz.

### Goal
To create a complete URDF for a 6-DOF robotic arm and visualize it using ROS 2 tools.

### Step 1: Create a Package for the Robot Description

First, create a new package in your workspace to hold your robot's description files.

```bash
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python my_robot_description
```

### Step 2: Create the URDF File

Inside your new package, create a directory for your URDF files and create a new file named `six_dof_arm.urdf`.

```bash
mkdir -p ~/ros2_ws/src/my_robot_description/urdf
touch ~/ros2_ws/src/my_robot_description/urdf/six_dof_arm.urdf
```

Now, populate `six_dof_arm.urdf` with the following content. This URDF defines a simple 6-DOF arm with 7 links (a base and 6 arm links) and 6 revolute joints.

```xml
<?xml version="1.0"?>
<robot name="six_dof_arm">

  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
      <material name="grey">
        <color rgba="0.5 0.5 0.5 1"/>
      </material>
    </visual>
  </link>

  <!-- Link 1 -->
  <link name="link_1">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.04"/>
      </geometry>
      <origin xyz="0 0 0.1" rpy="0 0 0"/>
      <material name="red">
        <color rgba="1 0 0 1"/>
      </material>
    </visual>
  </link>

  <joint name="joint_1" type="revolute">
    <parent link="base_link"/>
    <child link="link_1"/>
    <origin xyz="0 0 0.025" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-3.14" upper="3.14" effort="100" velocity="1"/>
  </joint>

  <!-- Link 2 -->
  <link name="link_2">
    <visual>
      <geometry>
        <box size="0.3 0.05 0.05"/>
      </geometry>
      <origin xyz="0.15 0 0" rpy="0 0 0"/>
      <material name="green">
        <color rgba="0 1 0 1"/>
      </material>
    </visual>
  </link>

  <joint name="joint_2" type="revolute">
    <parent link="link_1"/>
    <child link="link_2"/>
    <origin xyz="0 0 0.2" rpy="0 1.5707 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <!-- Link 3 -->
  <link name="link_3">
    <visual>
      <geometry>
        <box size="0.3 0.05 0.05"/>
      </geometry>
      <origin xyz="0.15 0 0" rpy="0 0 0"/>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
  </link>

  <joint name="joint_3" type="revolute">
    <parent link="link_2"/>
    <child link="link_3"/>
    <origin xyz="0.3 0 0" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <!-- Link 4 -->
  <link name="link_4">
    <visual>
      <geometry>
        <cylinder length="0.1" radius="0.03"/>
      </geometry>
      <origin xyz="0 0 0.05" rpy="0 0 0"/>
      <material name="red"/>
    </visual>
  </link>

  <joint name="joint_4" type="revolute">
    <parent link="link_3"/>
    <child link="link_4"/>
    <origin xyz="0.3 0 0" rpy="0 1.5707 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-3.14" upper="3.14" effort="100" velocity="1"/>
  </joint>

  <!-- Link 5 -->
  <link name="link_5">
    <visual>
      <geometry>
        <box size="0.2 0.04 0.04"/>
      </geometry>
      <origin xyz="0.1 0 0" rpy="0 0 0"/>
      <material name="green"/>
    </visual>
  </link>

  <joint name="joint_5" type="revolute">
    <parent link="link_4"/>
    <child link="link_5"/>
    <origin xyz="0 0 0.1" rpy="0 -1.5707 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <!-- Link 6 (End-effector) -->
  <link name="link_6">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.02"/>
      </geometry>
      <origin xyz="0 0 0.025" rpy="0 0 0"/>
      <material name="blue"/>
    </visual>
  </link>

  <joint name="joint_6" type="revolute">
    <parent link="link_5"/>
    <child link="link_6"/>
    <origin xyz="0.2 0 0" rpy="0 1.5707 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-3.14" upper="3.14" effort="100" velocity="1"/>
  </joint>

</robot>
```

### Step 3: Create a Launch File for Visualization

To visualize the robot, you need to run a few nodes:
-   `robot_state_publisher`: Reads the URDF and publishes the `tf` transforms for the static parts of the robot.
-   `joint_state_publisher_gui`: Provides a GUI with sliders to control the robot's joint angles.
-   `rviz2`: The visualization tool.

Create a `launch` directory in your package and a new launch file `display.launch.py`.

```bash
mkdir -p ~/ros2_ws/src/my_robot_description/launch
touch ~/ros2_ws/src/my_robot_description/launch/display.launch.py
```

Populate `display.launch.py` with this content:

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    urdf_file = os.path.join(
        get_package_share_directory('my_robot_description'),
        'urdf',
        'six_dof_arm.urdf'
    )
    with open(urdf_file, 'r') as f:
        robot_description = f.read()

    return LaunchDescription([
        Node(
            package='robot_state_publisher',
            executable='robot_state_publisher',
            name='robot_state_publisher',
            output='screen',
            parameters=[{'robot_description': robot_description}]
        ),
        Node(
            package='joint_state_publisher_gui',
            executable='joint_state_publisher_gui',
            name='joint_state_publisher_gui',
            output='screen'
        ),
        Node(
            package='rviz2',
            executable='rviz2',
            name='rviz2',
            output='screen'
        )
    ])
```

### Step 4: Update `setup.py`

You need to tell `colcon` about your new launch and URDF files. Modify `my_robot_description/setup.py`:

```python
import os
from glob import glob
from setuptools import setup

package_name = 'my_robot_description'

setup(
    # ... other setup args ...
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        (os.path.join('share', package_name, 'launch'), glob('launch/*.py')),
        (os.path.join('share', package_name, 'urdf'), glob('urdf/*.urdf')),
    ],
)
```

### Step 5: Build and Launch

1.  **Build your package**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_robot_description
    ```
2.  **Source your workspace**:
    ```bash
    source install/setup.bash
    ```
3.  **Run the launch file**:
    ```bash
    ros2 launch my_robot_description display.launch.py
    ```

### Step 6: Configure RViz

When RViz opens:
1.  Set the "Fixed Frame" in the "Global Options" to `base_link`.
2.  Click the "Add" button and add a "RobotModel" display.
3.  Click "Add" again and add a "TF" display.

You should now see your 6-DOF robotic arm in the RViz window. Use the `joint_state_publisher_gui` to move the sliders and see the robot model articulate.

---

## 1.13 Hands-on Exercise: Broadcasting and Listening to TF2 Transforms

This exercise will guide you through broadcasting a static transform for a camera attached to your robotic arm and then listening to that transform.

### Goal
To use TF2 to manage a static transform between the robot's end-effector and a camera frame.

### Step 1: Create a Static Transform Broadcaster

In your `my_robot_description` package, create a new launch file `camera_tf.launch.py`.

```bash
touch ~/ros2_ws/src/my_robot_description/launch/camera_tf.launch.py
```

This launch file will use the `tf2_ros` package to run a `static_transform_publisher` node. This node publishes a static transform once and it will be available to all other nodes. We will attach a `camera_link` to the end-effector of our arm, `link_6`.

Populate `camera_tf.launch.py` with this content:

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='tf2_ros',
            executable='static_transform_publisher',
            name='static_transform_publisher_camera',
            output='screen',
            arguments=['0.1', '0', '0', '0', '0', '0', 'link_6', 'camera_link']
        )
    ])
```
The arguments for `static_transform_publisher` are: `x y z yaw pitch roll parent_frame_id child_frame_id`. So this will place the `camera_link` 0.1m in front of `link_6`.

### Step 2: Create a Transform Listener Node

Now, create a Python script in your `my_ros2_package` (the one from the earlier exercises) to listen for the transform. Create a file named `tf_listener.py` in `my_ros2_package/my_ros2_package/`.

```python
import rclpy
from rclpy.node import Node
from tf2_ros.buffer import Buffer
from tf2_ros.transform_listener import TransformListener

class FrameListener(Node):
    def __init__(self):
        super().__init__('arm_camera_tf_listener')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)
        self.timer = self.create_timer(1.0, self.on_timer)

    def on_timer(self):
        try:
            # Look up the transform from the base_link to the camera_link
            t = self.tf_buffer.lookup_transform(
                'base_link',
                'camera_link',
                rclpy.time.Time())
            self.get_logger().info(
                f'Camera position in base_link frame: x={t.transform.translation.x:.2f}, '
                f'y={t.transform.translation.y:.2f}, z={t.transform.translation.z:.2f}')
        except Exception as e:
            self.get_logger().warn(f'Could not transform base_link to camera_link: {e}')

def main():
    rclpy.init()
    node = FrameListener()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Step 3: Update `setup.py`

Add the new node to the `entry_points` in `my_ros2_package/setup.py`:
```python
'console_scripts': [
    # ... other nodes
    'tf_listener = my_ros2_package.tf_listener:main',
],
```
And add the new launch file to the `data_files` in `my_robot_description/setup.py`:
```python
(os.path.join('share', package_name, 'launch'), glob('launch/*.py')),
```
This line should already exist if you completed the previous exercise.

### Step 4: Build and Run

1.  **Build your packages**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_ros2_package my_robot_description
    ```
2.  **Source your workspace**:
    ```bash
    source install/setup.bash
    ```
3.  **Run the robot visualization and the static transform publisher in one terminal**:
    ```bash
    ros2 launch my_robot_description display.launch.py
    ```
4.  **In a second terminal, run the new launch file for the camera transform**:
    ```bash
    ros2 launch my_robot_description camera_tf.launch.py
    ```
5.  **In a third terminal, run your listener node**:
    ```bash
    ros2 run my_ros2_package tf_listener
    ```

You should see the listener node printing the position of the camera relative to the robot's base. If you move the sliders in the `joint_state_publisher_gui`, you will see the `x`, `y`, and `z` coordinates of the camera change in the listener's output, because the position of `link_6` is changing relative to `base_link`. This demonstrates the power of TF2 to calculate the full transform tree in real-time.

---

## 1.14 Hands-on Exercise: Basic Navigation with Nav2

This exercise will guide you through the process of launching the Nav2 stack to perform autonomous navigation in a simulated environment.

### Goal
To launch the Nav2 stack and send a navigation goal to a robot in a simulated, pre-mapped environment.

### Prerequisites
-   A simulated robot with a differential drive, a laser scanner, and proper TF2 transforms. The popular TurtleBot3 is an excellent starting point, and its simulation packages can be installed via `sudo apt-get install ros-humble-turtlebot3-gazebo`.
-   A pre-existing map of the simulation world, which you can generate using the SLAM exercise that will be covered next. For now, you can use a pre-existing map from the `turtlebot3_navigation2` package.
-   The Nav2 stack installed: `sudo apt-get install ros-humble-navigation2 ros-humble-nav2-bringup`.

### Step 1: Prepare the Environment

For this exercise, we will use the TurtleBot3 simulation as it provides a complete Nav2 setup out of the box.

1.  **Install TurtleBot3 packages**:
    ```bash
    sudo apt-get install ros-humble-turtlebot3*
    ```
2.  **Set the TurtleBot3 model**:
    ```bash
    echo "export TURTLEBOT3_MODEL=waffle" >> ~/.bashrc
    source ~/.bashrc
    ```

### Step 2: Create a Launch File

While the TurtleBot3 packages provide their own launch files, it's instructive to see what a minimal Nav2 launch file looks like. In your `my_robot_description` package, create a file `nav2_exercise.launch.py`.

This file will:
1.  Launch the simulation world.
2.  Launch the Nav2 stack.
3.  Launch RViz with a pre-configured navigation setup.

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource

def generate_launch_description():
    # Path to the launch file for the simulation
    turtlebot3_gazebo_dir = get_package_share_directory('turtlebot3_gazebo')
    gazebo_launch_file = os.path.join(turtlebot3_gazebo_dir, 'launch', 'turtlebot3_world.launch.py')

    # Path to the launch file for Nav2
    nav2_bringup_dir = get_package_share_directory('nav2_bringup')
    nav2_launch_file = os.path.join(nav2_bringup_dir, 'launch', 'bringup_launch.py')

    # Path to the RViz config file
    rviz_config_dir = get_package_share_directory('nav2_bringup')
    rviz_config_file = os.path.join(rviz_config_dir, 'rviz', 'nav2_default_view.rviz')
    
    # Path to the map file
    map_file = os.path.join(turtlebot3_gazebo_dir, 'maps', 'turtlebot3_world.yaml')

    return LaunchDescription([
        # Launch the simulation
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(gazebo_launch_file),
        ),

        # Launch Nav2
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(nav2_launch_file),
            launch_arguments={'map': map_file}.items(),
        ),

        # Launch RViz
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(os.path.join(nav2_bringup_dir, 'launch', 'rviz_launch.py')),
            launch_arguments={'rviz_config': rviz_config_file}.items(),
        ),
    ])
```

### Step 3: Build and Launch

1.  **Build your package**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_robot_description
    ```
2.  **Source your workspace**:
    ```bash
    source install/setup.bash
    ```
3.  **Run the launch file**:
    ```bash
    ros2 launch my_robot_description nav2_exercise.launch.py
    ```
    This will take a moment to launch Gazebo, all the Nav2 nodes, and RViz.

### Step 4: Localize the Robot

The robot starts without knowing where it is on the map. You need to provide an initial pose estimate.

1.  In the RViz window, click the "2D Pose Estimate" button in the top toolbar.
2.  Click and drag on the map where you see the robot in the Gazebo window. The green arrows in RViz should roughly align with the robot's orientation in Gazebo.
3.  Release the mouse button. The robot's laser scan should now align well with the map's walls, and you will see the robot's position being refined.

### Step 5: Send a Navigation Goal

Once the robot is localized, you can send it a navigation goal.

1.  In the RViz window, click the "2D Goal Pose" button in the top toolbar.
2.  Click and drag on the map to set a destination and orientation for the robot.
3.  Release the mouse button. You should see a global path (a blue line) appear, and the robot will start moving towards the goal, following the path and avoiding obstacles.

You have now successfully used the Nav2 stack to perform autonomous navigation in a simulated environment!

---

## 1.15 Hands-on Exercise: Mapping an Environment with SLAM

This exercise will guide you through using `slam_toolbox` to create a map of an unknown environment and save it for later use.

### Goal
To use SLAM to create and save a 2D map of a simulated environment.

### Prerequisites
-   A simulated robot with a differential drive and a laser scanner. We will continue to use the TurtleBot3 simulation.
-   The `slam_toolbox` package installed: `sudo apt-get install ros-humble-slam-toolbox`.

### Step 1: Create a SLAM Launch File

In your `my_robot_description` package, create a new launch file `slam_exercise.launch.py`.

This file will:
1.  Launch the simulation world.
2.  Launch the `slam_toolbox` node with an appropriate configuration.
3.  Launch RViz for visualization.

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():
    # Path to the launch file for the simulation
    turtlebot3_gazebo_dir = get_package_share_directory('turtlebot3_gazebo')
    gazebo_launch_file = os.path.join(turtlebot3_gazebo_dir, 'launch', 'turtlebot3_world.launch.py')

    # Path to the slam_toolbox launch file
    slam_toolbox_dir = get_package_share_directory('slam_toolbox')
    slam_launch_file = os.path.join(slam_toolbox_dir, 'launch', 'online_async_launch.py')
    
    # Path to the RViz config file
    rviz_config_file = os.path.join(get_package_share_directory('slam_toolbox'), 'rviz', 'slam_rviz.rviz')


    return LaunchDescription([
        # Launch the simulation
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(gazebo_launch_file),
        ),

        # Launch SLAM Toolbox
        IncludeLaunchDescription(
            PythonLaunchDescriptionSource(slam_launch_file),
            launch_arguments={
                'use_sim_time': 'true',
                'params_file': os.path.join(slam_toolbox_dir, 'config', 'mapper_params_online_async.yaml')
            }.items()
        ),
        
        # Launch RViz
        Node(
            package='rviz2',
            executable='rviz2',
            name='rviz2',
            output='screen',
            arguments=['-d', rviz_config_file]
        )
    ])
```

### Step 2: Create a Teleoperation Launch File
To build a map, you need to drive the robot around. You can do this with a keyboard teleoperation node. Create another launch file in the same directory called `teleop.launch.py`.

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='teleop_twist_keyboard',
            executable='teleop_twist_keyboard',
            name='teleop_twist_keyboard',
            output='screen',
            prefix='xterm -e'
        )
    ])
```

### Step 3: Build and Launch

1.  **Build your package**:
    ```bash
    cd ~/ros2_ws
    colcon build --packages-select my_robot_description
    ```
2.  **Source your workspace**:
    ```bash
    source install/setup.bash
    ```
3.  **In one terminal, run the SLAM launch file**:
    ```bash
    ros2 launch my_robot_description slam_exercise.launch.py
    ```
4.  **In a second terminal, run the teleoperation launch file**:
    ```bash
    ros2 launch my_robot_description teleop.launch.py
    ```

### Step 4: Map the Environment

A new terminal window will appear from the `teleop.launch.py` file. Click on this window to give it focus, and use the keys (i, j, k, l, etc.) as instructed to drive the robot around the Gazebo world.

As you drive the robot, you will see the map being built in the RViz window. The grey areas are unknown, white areas are free space, and black areas are obstacles. Try to drive the robot through all accessible areas of the environment until the map is complete.

### Step 5: Save the Map

Once you are happy with the map, you can save it. In a third terminal, run the `map_saver_cli` tool from the `nav2_map_server` package.

```bash
ros2 run nav2_map_server map_saver_cli -f ~/my_map
```

This will save the map as `my_map.yaml` and `my_map.pgm` in your home directory. This map can now be used for autonomous navigation with the Nav2 stack, as shown in the previous exercise.

---