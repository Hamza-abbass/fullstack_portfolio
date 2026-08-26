export const profile = {
  name: "Hamza Abbas",
  role: "Full Stack & DevOps Developer",
  tagline:
    "Building scalable web apps, robust APIs, and production-ready deployments — from code to cloud.",
  email: "abbashamza59099@gmail.com",
  phone: "+923365814351",
  github: "https://github.com/Hamza-abbass/",
  linkedin: "https://www.linkedin.com/in/abbashamza59099",
  availability: "Available for work / opportunities",
  image: "/hamza-abbas.jpg",
};

export const techStack = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
  Backend: [
    "Node.js",
    "Express",
    "Laravel",
    "PHP",
    "REST APIs",
    "GraphQL",
  ],
  Database: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma"],
  "DevOps & Deployments": [
    "Docker",
    "CI/CD",
    "GitHub Actions",
    "AWS",
    "Nginx",
    "Linux",
    "Vercel",
    "Kubernetes",
  ],
} as const;

export const projects = [
  {
    title: "Cordinator-Project",
    description:
      "A CodeIgniter stack application for coordinating workflows and managing project operations with a clean PHP backend.",
    tags: ["PHP", "CodeIgniter", "MIT"],
    githubUrl: "https://github.com/Hamza-abbass/Cordinator-Project",
    accent: "from-teal-500/20 to-cyan-500/5",
  },
  {
    title: "Carswap-Project",
    description:
      "A custom WordPress project built for car swap listings and related marketplace flows.",
    tags: ["PHP", "WordPress"],
    githubUrl: "https://github.com/Hamza-abbass/Carswap-Project",
    accent: "from-sky-500/20 to-blue-500/5",
  },
  {
    title: "Easyprint-project",
    description:
      "A Laravel web application focused on streamlined print and service workflows with Blade templates.",
    tags: ["Laravel", "Blade", "PHP"],
    githubUrl: "https://github.com/Hamza-abbass/Easyprint-project",
    accent: "from-rose-500/20 to-orange-500/5",
  },
  {
    title: "Turkiyegov-project",
    description:
      "A Laravel-based government-oriented web application with structured forms, roles, and content management.",
    tags: ["Laravel", "PHP"],
    githubUrl: "https://github.com/Hamza-abbass/Turkiyegov-project",
    accent: "from-emerald-500/20 to-teal-500/5",
  },
  {
    title: "Gigtry-project",
    description:
      "A Laravel web app with Livewire for real-time dynamic components, built for managing events and tasks efficiently.",
    tags: ["Laravel", "Livewire", "PHP"],
    githubUrl: "https://github.com/Hamza-abbass/Gigtry-project",
    accent: "from-violet-500/15 to-teal-500/5",
  },
  {
    title: "Fynd-supplier-project",
    description:
      "A PHP stack project for supplier management, inventory coordination, and operational workflows.",
    tags: ["PHP"],
    githubUrl: "https://github.com/Hamza-abbass/Fynd-supplier-project",
    accent: "from-amber-500/20 to-teal-500/5",
  },
] as const;

export const experience = [
  {
    role: "Full Stack & DevOps Engineer",
    company: "Independent / Freelance",
    period: "2023 — Present",
    points: [
      "Designed and shipped end-to-end web apps with Laravel, PHP, Node.js, and modern frontends.",
      "Containerized apps with Docker and automated releases via CI/CD (GitHub Actions).",
      "Deployed and maintained production workloads on AWS, Vercel, and Linux/Nginx servers.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Product Teams",
    period: "2021 — 2023",
    points: [
      "Crafted responsive, accessible UIs with React, TypeScript, and Tailwind.",
      "Improved Core Web Vitals and reduced client bundle size through code-splitting.",
      "Collaborated with designers to ship polished, interaction-rich experiences.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "Community",
    period: "2020 — Present",
    points: [
      "Contributed bug fixes and docs to developer tooling and UI libraries.",
      "Maintained personal projects focused on DX, deployments, and scalable architecture.",
      "Shared learnings through readable code and technical write-ups.",
    ],
  },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;