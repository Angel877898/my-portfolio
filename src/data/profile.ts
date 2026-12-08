// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: "Angel Hernandez",
  title: "Full-Stack Software Engineer",
  location: "Querétaro, Mexico",
  email: "angel877898@gmail.com",
  github: "https://github.com/angel877898",
  linkedin: "https://linkedin.com/in/angelhernandezmaldonado",
  tagline: "I build web and mobile products end to end, from user interfaces to APIs and databases.",
  summary: [
    "Full-Stack Software Engineer with 5+ years of experience building web and mobile products, from user interfaces to APIs and databases. I've worked across fintech and aerospace, using TypeScript, React, React Native, Node.js, Python and FastAPI.",
    "I care about reliable, well-tested software and I adapt quickly to new stacks.",
  ],
};

export const experience = [
  {
    period: "Jun 2025 – Present",
    role: "Frontend Developer",
    company: "GlobalLogic",
    description:
      "Full-stack work for FIS: shipping features for a new money transfer mobile app and integrating its backend services and APIs.",
    tech: ["React Native", "iOS", "Android", "REST APIs"],
  },
  {
    period: "Aug 2024 – Jun 2025",
    role: "Frontend Developer",
    company: "Elevation Ideas",
    description:
      "Full-stack work on Kash, a Central American payment app, with features on mobile and web.",
    tech: ["React Native", "React", "Vue.js"],
  },
  {
    period: "Feb 2024 – Jul 2024",
    role: "Frontend Developer",
    company: "Cantera Digital",
    description:
      "Led frontend development of a new system for an Argentine client, integrating REST APIs and third-party services.",
    tech: ["React", "TypeScript", "React Native"],
  },
  {
    period: "Sep 2023 – Feb 2024",
    role: "Frontend Developer",
    company: "EDSA Consulting",
    description: "Full-stack work on LegalZoom, leading development of scalable frontend solutions and building with FastAPI on the backend.",
    tech: ["React", "TypeScript", "Node.js", "Python", "FastAPI"],
  },
  {
    period: "Jan 2021 – Feb 2023",
    role: "Software Engineer",
    company: "GE Aerospace",
    description:
      "Designed and developed full-stack applications, and wrote unit and integration tests to reduce production bugs.",
    tech: ["React", "React Native", "Vue.js", "Python"],
  },
  {
    period: "Jan 2020 – Jan 2021",
    role: "Software Engineer",
    company: "Universidad Autónoma de Querétaro",
    description: "Built, as part of a team, a learning app that helps users improve their database skills.",
    tech: [],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"] },
  { group: "Backend & Data", items: ["Node.js", "Express", "FastAPI", "REST APIs", "MySQL", "MongoDB"] },
  { group: "Web & Mobile", items: ["React", "React Native", "Vue.js", "iOS", "Android"] },
  { group: "Cloud & Tools", items: ["AWS", "Docker", "Git"] },
  { group: "Practices", items: ["Unit testing", "Integration testing", "Agile/Scrum"] },
];

export const education = {
  degree: "B.S. in Software Engineering",
  school: "Universidad Autónoma de Querétaro",
  period: "2017 – 2021",
  extra: "Diploma in Software Architecture and Development with Agile Methodologies (2021)",
  languages: "English (C1, IELTS certified) · Spanish (native)",
};

export const story = [
  "I studied Software Engineering at Universidad Autónoma de Querétaro, where I also started working as a software engineer. Since then I've built products at GE Aerospace, consultancies and fintech teams serving the US and Latin America.",
  "My work usually sits where the product meets the system: screens people use every day, the APIs behind them, and the tests that keep both from breaking. For the past two years that has meant payments and money transfers, where details matter.",
  "I like picking up whatever the problem needs, whether that's a React Native screen, a Node.js service or a Python script.",
];

export const principles = [
  { name: "readability()", text: "Code is read far more often than it's written. I'd rather be clear than clever." },
  { name: "test()", text: "Unit and integration tests are how I change things with confidence and catch bugs before users do." },
  { name: "ship()", text: "Small, frequent deliveries with an Agile team beat a big release that arrives late." },
  { name: "learn()", text: "Stacks change. Fundamentals and curiosity carry over to the next one." },
];

// image: put a screenshot in /public/projects and use "/projects/name.jpg".
export type Project = {
  title: string;
  description: string;
  tech: string[];
  company: string;
  privateCode?: boolean;
  image?: string;
  demo?: string;
  repo?: string;
};

// TODO: confirm the tech list of each project before publishing.
export const projects: Project[] = [
  {
    title: "Kash",
    company: "Elevation Ideas",
    privateCode: true,
    description:
      "Full-stack development on a mobile payments app backed by BAC, used to send and receive money across Central America. Worked on the app interface and the services and APIs behind it.",
    tech: ["React Native", "React", "Node.js", "REST APIs"],
    image: "/projects/kash-app.png",
    demo: "https://apps.apple.com/cr/app/kash/id1476122795",
  },
  {
    title: "LegalZoom",
    company: "EDSA Consulting",
    privateCode: true,
    description:
      "Full-stack development on a US online legal services platform for business formation, trademarks and estate planning. Worked on user-facing features and their backend integrations.",
    tech: ["React", "TypeScript", "Python", "FastAPI", "REST APIs"],
    image: "/projects/legalzoom.png",
    demo: "https://apps.apple.com/us/app/legalzoom/id6760735891",
  },
  {
    title: "FIS Digital One Commercial",
    company: "GlobalLogic",
    privateCode: true,
    description:
      "Full-stack development of a new money transfer mobile app for iOS and Android, plus the integration of its backend services and APIs.",
    tech: ["React Native", "Node.js", "REST APIs"],
    demo: "https://www.fisglobal.com/products/digital-one-commercial",
  },
  {
    title: "El Fisio Orlando",
    company: "Client project",
    description: "Landing page for a physiotherapist, with guided video programs, WhatsApp booking, FAQ, map and structured data for search engines.",
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/fisio-orlando.jpg",
    demo: "https://elfisioorlando.com/",
    repo: "https://github.com/Angel877898/H-fisioOrlando",
  },
  {
    title: "DataBass",
    company: "Universidad Autónoma de Querétaro",
    description: "Team project: a web platform where students learn SQL. Teachers create classes and exercises, and students run queries against a cloud database and get instant grading.",
    tech: ["Python", "Django", "JavaScript", "SQL"],
    repo: "https://github.com/urimeba/database",
  },
];
