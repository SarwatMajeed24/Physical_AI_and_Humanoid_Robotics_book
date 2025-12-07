import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  bookSidebar: [ // Renamed from tutorialSidebar
    'intro',
    'setup', // Added setup guide
    'ui_customization_guide', // Added UI customization guide
    'referencing_workflow', // Added referencing workflow guide
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1-ros2', // This will be the main module content
        // Further sub-sections could be added here later if needed
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2-digital-twin',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3-isaac',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4-vla',
      ],
    },
    'capstone',
    'references',
  ],
};

export default sidebars;
