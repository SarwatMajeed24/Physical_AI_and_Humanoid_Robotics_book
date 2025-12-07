# Docusaurus UI Customization Guide for Physical AI & Humanoid Robotics Book

This guide provides instructions and recommendations for customizing the user interface (UI) of the Docusaurus-based book, aligning with the project's aesthetic and functional goals.

## 1. Color Scheme

The book utilizes a modern, technical, and visually appealing color palette defined in `src/css/custom.css`.

**Light Mode Palette:**
*   **Primary (Deep Blue)**: `--ifm-color-primary: #00008B;` (Used for headings, main accents)
*   **Secondary (Electric Cyan)**: `--ifm-color-secondary: #00FFFF;` (Used for links, secondary accents)
*   **Action (Neon Orange)**: `--ifm-color-action: #FF6600;` (Used for buttons, interactive elements, hover states)
*   **Gray Accents**: `--ifm-color-gray: #D3D3D3;` (For text on dark backgrounds, subtle dividers)
*   **Background**: `linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);` (Subtle light gradient)

**Dark Mode Palette:**
*   **Primary (Electric Cyan)**: `--ifm-color-primary: #00FFFF;` (Used for headings, main accents, inverted from light mode)
*   **Secondary (Deep Blue)**: `--ifm-color-secondary: #00008B;` (Used for links, secondary accents, inverted from light mode)
*   **Action (Neon Orange)**: `--ifm-color-action: #FF6600;` (Consistent)
*   **Gray Accents**: `--ifm-color-gray: #A9A9A9;` (For text on dark backgrounds, subtle dividers)
*   **Background**: `linear-gradient(135deg, #00001a 0%, #000033 100%);` (Dark subtle gradient)

To modify these colors, edit the respective CSS variables in `physical-ai-robotics-book/src/css/custom.css`.

## 2. Font Styles

The typography is chosen for readability and a professional, technical feel, integrating Google Fonts.
*   **Headings (`h1` - `h6`)**: `'Roboto Slab', serif;` (Strong, academic feel)
*   **Body Text**: `'Roboto', sans-serif;` (Clean, highly readable)

These font families are imported via `docusaurus.config.ts` and applied in `src/css/custom.css`. To change fonts, update both the `@import` statements in `docusaurus.config.ts` and the `font-family` properties in `custom.css`.

## 3. Layout Suggestions

### Homepage (`src/pages/index.tsx`)
*   **Hero Section**: Keep it concise and visually impactful. The current setup includes a hero image (`undraw_robotics_action.svg`) and a clear call to action.
*   **Module Cards**: The existing card-based layout for modules is effective for discoverability. Ensure module titles, descriptions, and icons are consistent. Consider adding progress indicators or completion badges for learners.
*   **Featured Sections**: Use these for key takeaways, project highlights, or testimonials. Maintain visual balance and avoid overcrowding.

### Sidebar (`sidebars.ts`)
*   **Logical Grouping**: Modules are grouped logically. Ensure sub-sections within modules are well-organized and clearly labeled for easy navigation.
*   **Collapsible Categories**: Utilize Docusaurus's collapsible sidebar features to manage complexity for longer modules.

### Module Pages (`docs/*.md`)
*   **Consistent Structure**: Each module follows a consistent structure (Learning Objectives, Overview, Sections, Summary, References). This uniformity aids readability.
*   **Code Blocks**: Use Docusaurus's built-in syntax highlighting for all code snippets. Ensure code blocks are easily copyable.
*   **Diagrams/Images**: Embed diagrams directly using Markdown image syntax (`![Alt Text](/img/image.svg)`). Ensure alt text is descriptive for accessibility. For complex diagrams, provide a caption.

## 4. Iconography and Hero Images

*   **Consistency**: Maintain a consistent icon style (e.g., flat, line, or glyph icons) throughout the site. The current placeholder SVGs are simple and align with a modern, clean aesthetic.
*   **Hero Image (`undraw_robotics_action.svg`)**: This image should be engaging and convey the essence of physical AI and humanoid robotics.
*   **Module Icons**: Each module card on the homepage could benefit from a unique, representative icon.
    *   **Module 1 (ROS 2)**: Gear icon, network icon, or abstract representation of data flow.
    *   **Module 2 (Digital Twin)**: Mirror icon, 3D cube, or a physical robot casting a virtual shadow.
    *   **Module 3 (NVIDIA Isaac)**: Brain icon, chip icon, or an abstract AI symbol.
    *   **Module 4 (VLA)**: Speech bubble + eye + robot arm icon, or a combination of vision and language symbols.
    *   **Capstone**: Trophy icon, humanoid robot silhouette, or a complex system diagram.

## 5. Interactive and Visual Elements Recommendations

*   **Interactive Code Examples**: Consider integrating live, executable code examples using tools like CodeSandbox or custom Docusaurus plugins for Python and ROS 2 snippets where feasible.
*   **3D Model Viewers**: For modules involving URDF/SDF (Module 2), embed interactive 3D model viewers (e.g., using Three.js or a custom component that integrates a WebGL viewer) to allow users to rotate and inspect robot models directly in the browser.
*   **Animated Diagrams**: For complex processes (e.g., VSLAM, VLA pipeline), consider using animated SVGs or short GIFs to explain the flow more effectively than static images.
*   **Glossary/Tooltips**: Implement a glossary for technical terms, possibly with tooltips that appear on hover, to enhance learning without disrupting the flow.
*   **Dark Mode Toggle**: Ensure the default Docusaurus dark mode toggle is prominent and functional, and that all custom styling gracefully adapts to both themes.

By following these guidelines, the Docusaurus site will provide an intuitive, engaging, and aesthetically pleasing learning experience for the "Physical AI & Humanoid Robotics" book.
