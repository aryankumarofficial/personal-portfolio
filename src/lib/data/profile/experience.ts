export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  tech: string[];
};

export const experiences: Experience[] = [
  {
    id: "madrocket",
    role: "Frontend Developer Intern",
    company: "Madrocket Media & Technology",
    period: "Feb – Apr 2025",
    location: "Remote",
    description:
      "Built responsive React components for the company’s MVP and connected them to APIs and third-party services.",
    tech: ["React", "JavaScript", "API integration"],
  },

  {
    id: "freelance",
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    period: "2023 — Present",
    location: "Remote",
    description:
      "Developed SaaS dashboards, admin panels, and backend systems with authentication, analytics, and scalable architecture.",
    tech: ["Next.js", "Node.js", "MongoDB", "Docker"],
  },
];
