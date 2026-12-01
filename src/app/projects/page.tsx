import Link from "next/link";
import { ProjectCard } from "@/components/shared/Home/ProjectCard";
import { projects } from "@/lib/data/profile/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "More projects",
  description:
    "Explore Aryan Kumar’s journal, community, commerce and student projects.",
  path: "/projects",
  image: "/images/projects/jct-journal.png",
});

export default function MoreProjects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <Link href="/#projects" className="underline">
        ← Selected work
      </Link>
      <h1 className="my-8 text-4xl font-bold">More projects</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {projects
          .filter((project) => !project.featured)
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
    </section>
  );
}
