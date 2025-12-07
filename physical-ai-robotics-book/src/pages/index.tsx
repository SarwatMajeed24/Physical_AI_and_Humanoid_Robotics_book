import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Learning - 5min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

const ModuleList = [
  {
    title: 'Module 1: The Robotic Nervous System (ROS 2)',
    description: 'Learn the fundamentals of ROS 2, the core communication framework for robotics.',
    link: '/docs/module-1-ros2',
    icon: '💡', // Placeholder for icon
  },
  {
    title: 'Module 2: The Digital Twin (Gazebo & Unity)',
    description: 'Master robotic simulation with high-fidelity digital twins using Gazebo and Unity.',
    link: '/docs/module-2-digital-twin',
    icon: '💻', // Placeholder for icon
  },
  {
    title: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
    description: 'Integrate AI perception and autonomous navigation with NVIDIA Isaac Sim and Isaac ROS.',
    link: '/docs/module-3-isaac',
    icon: '🧠', // Placeholder for icon
  },
  {
    title: 'Module 4: Vision-Language-Action (VLA)',
    description: 'Develop multi-modal AI systems for robots to interpret visual and linguistic commands.',
    link: '/docs/module-4-vla',
    icon: '👁️', // Placeholder for icon
  },
];

const FeatureList = [
  {
    title: 'Featured Capstone Project',
    Svg: require('../../static/img/undraw_robotics_action.svg').default, // Placeholder SVG
    description: (
      <>
        Synthesize your knowledge to build an Autonomous Humanoid robot capable of voice command processing, planning, navigation, and object manipulation.
      </>
    ),
    link: '/docs/capstone',
  },
  {
    title: 'Hardware & Software Setup',
    Svg: require('../../static/img/undraw_setup_wizard.svg').default, // Placeholder SVG
    description: (
      <>
        Comprehensive guides for setting up your development environment, including ROS 2, Gazebo, Unity, and NVIDIA Isaac platforms.
      </>
    ),
    link: '/docs/setup', // This will link to the setup guide
  },
];

function HomepageCard({title, description, link, icon}) {
  return (
    <div className={clsx('col col--4 margin-bottom--md')}>
      <div className="card shadow--md">
        <div className="card__header">
          <h3>{icon} {title}</h3>
        </div>
        <div className="card__body">
          <p>{description}</p>
        </div>
        <div className="card__footer">
          <Link
            className="button button--primary button--block"
            to={link}>
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

function HomepageFeatureCard({title, Svg, description, link}) {
  return (
    <div className={clsx('col col--6')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
        <Link
            className="button button--secondary button--lg"
            to={link}>
            View Details
          </Link>
      </div>
    </div>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <section className="container padding-vert--xl">
          <div className="row">
            <div className="col col--10 col--offset-1 text--center">
              <h2>Course Overview & Learning Outcomes</h2>
              <p>This book explores the exciting convergence of Physical AI and Humanoid Robotics. Through a modular, hands-on approach, you will gain the knowledge and practical skills to design, simulate, and implement intelligent robotic systems capable of complex interactions.</p>
              <ul>
                <li>Understand core ROS 2 concepts for robot communication.</li>
                <li>Master digital twin creation and sensor simulation with Gazebo and Unity.</li>
                <li>Integrate AI perception (VSLAM) and autonomous navigation (Nav2) using NVIDIA Isaac platform.</li>
                <li>Develop multi-modal AI for Vision-Language-Action (VLA) pipelines.</li>
                <li>Apply all concepts to build an autonomous humanoid robot.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="container padding-vert--xl">
          <div className="row">
            <div className="col col--10 col--offset-1">
              <h2 className="text--center margin-bottom--lg">Our Modules</h2>
              <div className="row">
                {ModuleList.map((props, idx) => (
                  <HomepageCard key={idx} {...props} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container padding-vert--xl">
          <div className="row">
            <div className="col col--10 col--offset-1">
              <h2 className="text--center margin-bottom--lg">Key Highlights</h2>
              <div className="row">
                {FeatureList.map((props, idx) => (
                  <HomepageFeatureCard key={idx} {...props} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
