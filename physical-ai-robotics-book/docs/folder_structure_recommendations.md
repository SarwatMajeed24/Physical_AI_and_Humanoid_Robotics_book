# Docusaurus Folder Structure Recommendations for Physical AI & Humanoid Robotics Book

This document outlines the recommended folder structure for the Docusaurus project, adhering to best practices for organization, scalability, and maintainability.

## Current Docusaurus Project Structure (`physical-ai-robotics-book/`)

The existing folder structure generally follows Docusaurus conventions and is well-suited for the book's content.

```
physical-ai-robotics-book/
├───.gitignore                // Git ignore rules for node_modules, build outputs, etc.
├───docusaurus.config.ts      // Main Docusaurus configuration file
├───package-lock.json         // npm dependency lock file
├───package.json              // Project metadata and scripts
├───README.md                 // Project README (for the Docusaurus site itself)
├───sidebars.ts               // Configuration for the documentation sidebar navigation
├───tsconfig.json             // TypeScript configuration
├───blog/                     // (Optional) Directory for blog posts if enabled
├───docs/                     // Main directory for documentation content (Markdown files)
│   ├───capstone.md           // Capstone Project content
│   ├───intro.md              // Book Introduction/Preface
│   ├───module-1-ros2.md      // Module 1 content
│   ├───module-2-digital-twin.md // Module 2 content
│   ├───module-3-isaac.md     // Module 3 content
│   ├───module-4-vla.md       // Module 4 content
│   ├───references.md         // Consolidated references for the book
│   └───ui_customization_guide.md // Guide for UI customization
├───node_modules/             // Installed Node.js dependencies
├───src/                      // Source code for custom React components, CSS, and pages
│   ├───components/           // Reusable React components (e.g., HomepageFeatures)
│   │   └───HomepageFeatures/
│   │       ├───index.tsx
│   │       └───styles.module.css
│   ├───css/                  // Global CSS styles (e.g., custom.css)
│   │   └───custom.css
│   └───pages/                // Custom React pages (e.g., index.tsx for homepage)
│       └───index.tsx
└───static/                   // Static assets (images, fonts, PDFs, etc.)
    ├───.nojekyll             // Required for GitHub Pages deployment
    └───img/                  // Image assets used across the site
        ├───docusaurus-social-card.jpg
        ├───docusaurus.png
        ├───docusaurus.svg
        ├───favicon.ico
        ├───logo.svg          // Site logo
        ├───undraw_docusaurus_mountain.svg
        ├───undraw_docusaurus_react.svg
        ├───undraw_docusaurus_tree.svg
        ├───undraw_robotics_action.svg // Homepage hero image
        ├───undraw_setup_wizard.svg
        ├───ros2_architecture.svg     // Custom diagram for Module 1
        ├───digital_twin_concept.svg  // Custom diagram for Module 2
        ├───robot_model_hierarchy.svg // Custom diagram for Module 2
        ├───isaac_ecosystem.svg       // Custom diagram for Module 3
        ├───vslam_pipeline.svg        // Custom diagram for Module 3
        ├───vla_pipeline.svg          // Custom diagram for Module 4
        ├───ros2_action_vla.svg       // Custom diagram for Module 4
        └───capstone_overview.svg     // Custom diagram for Capstone
```

## Recommended Additions and Best Practices

### 1. Dedicated Setup Guide (`docs/setup.md`)
As per the book plan, a comprehensive setup guide is crucial. This should reside directly in the `docs/` folder.

*   **Location**: `physical-ai-robotics-book/docs/setup.md`
*   **Content**: Detailed instructions for OS, ROS 2, simulation environments, NVIDIA Isaac platform, AI libraries, and hardware recommendations.

### 2. Referencing Workflow (`docs/referencing_workflow.md`)
To ensure academic rigor and adherence to APA style, a document outlining the referencing process is beneficial.

*   **Location**: `physical-ai-robotics-book/docs/referencing_workflow.md`
*   **Content**: Guidelines on source tracing, APA 7th edition formatting, and use of reference management tools.

### 3. Centralized Code Examples (Optional but Recommended for larger projects)
For complex, multi-file code examples that cannot be easily embedded inline, a dedicated directory can improve organization. For this book, current inline examples are sufficient, but for future expansion, consider:

*   **Location**: `physical-ai-robotics-book/code_examples/` (at the root level, alongside `docs/` and `src/`)
*   **Structure**: Subdirectories per module (e.g., `code_examples/module-1-ros2/publisher_subscriber/`)
*   **Usage**: Markdown files can link to these external files directly or include them using Docusaurus's `// highlight-next-line` or similar features for embedding.

### 4. Module-Specific Assets (Optional but Good Practice)
While `static/img/` works well for general images, for very large projects or if modules have many specific diagrams/images, organizing them directly within module subfolders in `docs/` can be cleaner.
*   **Example**: `physical-ai-robotics-book/docs/module-1-ros2/assets/`
*   **Note**: For this book, `static/img/` is used for all custom diagrams, which is perfectly acceptable given the scope.

## Conclusion

The current Docusaurus folder structure is robust. The primary additions recommended are dedicated Markdown files for the **Setup Guide** and **Referencing Workflow** within the `docs/` directory to fulfill content requirements. These additions will complete the necessary structural elements for the book.
