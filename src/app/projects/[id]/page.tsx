import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data/profile/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ id: string }> };

function findProject(id: string) {
  return projects.find((project) => project.id === id) ?? notFound();
}

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const project = findProject((await params).id);
  return pageMetadata({ ...project, path: `/projects/${project.id}` });
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).id);
  return (
    <article className="mx-auto grid max-w-4xl gap-6 px-6 py-28 text-foreground">
      <Link href="/#projects" className="w-fit underline underline-offset-4">
        ← Selected work
      </Link>
      <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="text-lg text-muted-foreground">{project.description}</p>
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1280}
        height={720}
        sizes="(min-width: 896px) 848px, 100vw"
        className="h-auto w-full rounded-xl border"
      />
      <section>
        <h2 className="mb-2 text-2xl font-semibold">My contribution</h2>
        <p>{project.contribution}</p>
      </section>
      <section>
        <h2 className="mb-2 text-2xl font-semibold">How it works</h2>
        <p>{project.implementation}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              className="rounded-full border bg-muted px-3 py-1 text-sm"
              key={tech}
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>
      <div className="flex gap-6">
        {project.live && (
          <a
            className="underline"
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Visit live site
          </a>
        )}
        {project.github && (
          <a
            className="underline"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            View source code
          </a>
        )}
      </div>
    </article>
  );
}
