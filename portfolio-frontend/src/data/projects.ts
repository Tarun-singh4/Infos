import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "lubitrack",
    title: "LubiTrack",
    tagline: "A complete inventory intelligence system built for Enbull Lubricants.",
    description: "LubiTrack is a full-stack inventory management system developed for Enbull Lubricants to simplify the management of lubricant products, stock levels, and inventory operations. The system provides a centralized view of inventory, detailed stock analysis, automated low-stock alerts, and report generation, helping users understand their current stock position and make better inventory decisions.",
    problem: "Managing lubricant inventory manually can make it difficult to maintain an accurate view of stock, identify products that are running low, analyze inventory trends, and generate useful reports. Important information can become scattered across spreadsheets or manual records, increasing the risk of stock shortages and making routine inventory analysis time-consuming.",

    solution: "I built LubiTrack as a centralized inventory management platform that brings stock information, product management, analytics, alerts, and reporting into one system. Users can monitor inventory levels, analyze stock data, identify low-stock products through alerts, and generate reports from the available inventory data. The system is designed to turn raw stock records into useful information for day-to-day inventory management.",

    technologies: [ "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST API"],
    myRole: "Full Stack Developer",
    challenges: "One of the main challenges was designing the system so that inventory data could be presented clearly while still supporting detailed analysis and reporting. Another challenge was keeping stock information consistent across different parts of the application and ensuring that low-stock conditions could be identified reliably.",

  
    lessonsLearned: "This project strengthened my understanding of building a real-world business application rather than just a basic CRUD system. I learned how important data structure, validation, API design, meaningful analytics, and clear information presentation are when building software that people depend on for operational decisions.",

    githubUrl: "https://github.com/Tarun-singh4/lubitrack.git",
    liveDemoUrl: "https://lubitrack.vercel.app",
    thumbnail: "/assets/projects/enbull.jpeg",
    gallery: ["/assets/projects/Album1.png", "/assets/projects/Album3.png"],
    featured: true,
  },
  {
    id: "REPLACE_ME_project-two",
    title: "REPLACE_ME_PROJECT_TITLE_2",
    tagline: "REPLACE_ME_ONE_LINE_HOOK_2",
    description: "REPLACE_ME_FULL_DESCRIPTION_2",
    problem: "REPLACE_ME_WHAT_PROBLEM_THIS_SOLVES_2",
    solution: "REPLACE_ME_HOW_YOU_SOLVED_IT_2",
    technologies: ["REPLACE_ME_TECH_1", "REPLACE_ME_TECH_2"],
    myRole: "REPLACE_ME_YOUR_ROLE_2",
    githubUrl: "https://github.com/REPLACE_ME/REPLACE_ME_REPO_2",
    thumbnail: "/assets/projects/PROJECT_IMAGE_02.jpg",
    gallery: ["/assets/projects/PROJECT_IMAGE_02.jpg"],
    featured: true,
  },
];