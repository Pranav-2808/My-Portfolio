import { Github, Linkedin, Mail, Code2, Database, Layout, Terminal, Github as GitIcon, Monitor, Cog, Phone, Cpu } from 'lucide-react';
import React from 'react';

export const HERO_CONTENT = {
  headline: "I build scalable systems, not just websites.",
  subtext: "Java Full Stack Developer focused on real-world problem solving and performance-driven applications.",
  typing: ["Full Stack Developer", "DevOps Learner", "System Thinker"]
};

export const JOURNEY_CONTENT = {
  text: "I’m a final-year Computer Engineering student (2026 passout) focused on Full Stack Development and DevOps. I believe in building real-world systems instead of just learning theory. Most of my skills come from hands-on projects and continuous learning.",
  approach: "Consistency. Deep work. Execution.",
  philosophy: "I spend focused hours building projects, improving my skills, and understanding how real systems work behind the scenes."
};

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    period: "2022 – 2026",
    status: "Final Year Student",
    focus: ["Full Stack Development", "DevOps (Learning Phase)", "Software Development"],
    note: "Focused on practical learning and real-world application beyond academics."
  }
];

export const SKILLS_DATA = [
  {
    category: "Languages",
    skills: [
      { name: "Java", icon: <Cpu className="w-5 h-5" /> },
      { name: "JavaScript", icon: <Code2 className="w-5 h-5" /> },
      { name: "C", icon: <Terminal className="w-5 h-5" /> }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", icon: <Layout className="w-5 h-5" /> },
      { name: "CSS3", icon: <Layout className="w-5 h-5" /> },
      { name: "Tailwind CSS", icon: <Monitor className="w-5 h-5" /> },
      { name: "React.js", icon: <Monitor className="w-5 h-5" /> }
    ]
  },
  {
    category: "Backend & DB",
    skills: [
      { name: "Spring Boot", icon: <Cog className="w-5 h-5" /> },
      { name: "REST APIs", icon: <Layout className="w-5 h-5" /> },
      { name: "MySQL", icon: <Database className="w-5 h-5" /> },
      { name: "MongoDB", icon: <Database className="w-5 h-5" /> }
    ]
  },
  {
    category: "Tools & Core",
    skills: [
      { name: "Git", icon: <GitIcon className="w-5 h-5" /> },
      { name: "Docker", icon: <Cog className="w-5 h-5" /> },
      { name: "OOP", icon: <Terminal className="w-5 h-5" /> },
      { name: "DSA", icon: <Terminal className="w-5 h-5" /> },
      { name: "System Thinking", icon: <Layout className="w-5 h-5" /> }
    ]
  }
];

export const PROJECTS_DATA = [
  {
    id: "smart-parking",
    title: "Smart Parking Management System",
    tagline: "Smart way to find parking instantly",
    description: "A smart parking system designed to reduce the time users spend searching for available parking spaces.",
    problem: "Urban parking is inefficient and time-consuming.",
    solution: "Built a structured parking allocation and slot detection system.",
    tech: ["Java", "Web Technologies"],
    image: "/smart-parking.png"
  },
  {
    id: "health-sync",
    title: "Health Sync",
    tagline: "Personalized fitness powered by data",
    description: "A smart health and fitness platform that generates personalized recommendations using user body metrics.",
    problem: "Most fitness applications provide generic plans.",
    solution: "Built a personalized health tracking and recommendation system.",
    tech: ["Java", "Spring Boot", "Database Systems"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "kulkarni-food",
    title: "Kulkarni Food Products System",
    tagline: "Bringing digital efficiency to traditional business",
    description: "A management system built to streamline inventory handling and operations for a food products business.",
    problem: "Manual operations create inefficiency and tracking issues.",
    solution: "Developed a digital system for product management, inventory tracking, and workflow organization.",
    tech: ["Java", "Database Systems"],
    image: "/kulkarni.png"
  }
];

export const WORK_ETHIC = {
  title: "How I Work",
  items: [
    "Daily focused development",
    "Building instead of consuming",
    "Continuous improvement"
  ],
  quotes: [
    { text: "Execution > Overthinking", highlighted: true },
    { text: "Systems > Shortcuts", highlighted: false },
    { text: "Consistency > Motivation", highlighted: false }
  ]
};

export const BEYOND_CODE = [
  { title: "Table Tennis", icon: "🏓" },
  { title: "Tabla", icon: "🪘" },
  { title: "Sports", desc: "Volleyball & Cricket", icon: "🏐" },
  { title: "Travelling", desc: "Exploring new places", icon: "🌍" }
];

export const CONTACT_DATA = {
  email: "upasanipranav9059@gmail.com",
  linkedin: "https://linkedin.com/in/pranav-upasani",
  github: "https://github.com/pranavupasani",
  tagline: "Open to internships and real-world opportunities."
};
