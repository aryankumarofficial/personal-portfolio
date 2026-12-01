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
    id: "flyseas",
    role: "IT Intern",
    company: "Flyseas Pvt. Ltd.",
    period: "Dec 2022 – Jan 2023",
    location: "Patna",
    description:
      "Helped update and test web interfaces while learning the team's development workflow.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];
