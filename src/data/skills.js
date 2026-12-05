/**
 * Skills Data
 *
 * Organized by category with clean technology badges.
 * Rules followed:
 * - Strictly NO fake percentages (e.g. no "React 90%", "CSS 85%").
 * - Clean metadata: name, category, and level/focus description.
 * - Easily customizable: you can toggle or edit technologies at any time.
 */

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Building responsive, accessible, and high-performance user interfaces.",
    skills: [
      { name: "HTML5", highlight: true },
      { name: "CSS3 / Modern CSS", highlight: true },
      { name: "JavaScript (ES6+)", highlight: true },
      { name: "React.js", highlight: true },
      { name: "Next.js (App Router)", highlight: true },
      { name: "Tailwind CSS", highlight: true },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    description: "Architecting server-side logic, routing, and scalable web endpoints.",
    skills: [
      { name: "Node.js", highlight: true },
      { name: "Express.js", highlight: false },
      { name: "RESTful APIs", highlight: true },
      { name: "Serverless Functions", highlight: false },
    ],
  },
  {
    id: "database",
    title: "Data & Storage",
    description: "Designing schema structures, relational tables, and document collections.",
    skills: [
      { name: "MongoDB", highlight: false },
      { name: "SQL (PostgreSQL / MySQL)", highlight: true },
      { name: "Database Schema Design", highlight: false },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core algorithmic thinking and language-level problem solving.",
    skills: [
      { name: "JavaScript", highlight: true },
      { name: "Python", highlight: true },
      { name: "Java", highlight: false },
    ],
  },
  {
    id: "tools",
    title: "Developer Tooling",
    description: "Version control, local environments, and modern developer workflows.",
    skills: [
      { name: "Git", highlight: true },
      { name: "GitHub", highlight: true },
      { name: "VS Code", highlight: false },
      { name: "npm / Package Ecosystems", highlight: false },
    ],
  },
  {
    id: "aiml",
    title: "AI & Emerging Tech",
    description: "Integrating modern generative AI capabilities and intelligence into web apps.",
    skills: [
      { name: "Machine Learning Concepts", highlight: false },
      { name: "AI APIs & Tool Integration", highlight: true },
      { name: "Generative AI Workflows", highlight: true },
    ],
  },
];
