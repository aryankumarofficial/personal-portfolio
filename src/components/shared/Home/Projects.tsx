import { projects } from "@/lib/data/profile/projects";
import Link from "next/link";
import { ProjectCard } from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-32">
      <h2 className="mb-10 text-3xl font-bold">Selected work</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
      <Link
        href="/projects"
        className="mt-8 inline-block underline underline-offset-4"
      >
        More projects →
      </Link>
    </section>
  );
}
