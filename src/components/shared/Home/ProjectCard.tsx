import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GitFork } from "lucide-react";
import type { Project } from "@/lib/data/profile/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-card text-card-foreground">
      <div className="relative aspect-video">
        <Image
          fill
          src={project.image}
          alt={project.imageAlt}
          sizes="(min-width: 1152px) 540px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 48px)"
          className="object-cover object-top"
        />
      </div>
      <div className="grid gap-3 p-5">
        <h3 className="text-lg font-semibold">
          <Link
            className="underline decoration-border underline-offset-4 hover:decoration-current"
            href={`/projects/${project.id}`}
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{project.description}</p>
        <p className="text-sm">{project.contribution}</p>
        <div className="flex flex-wrap gap-5 text-sm">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Live site for ${project.title}`}
              className="inline-flex items-center gap-1 underline"
            >
              Live site <ExternalLink size={14} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`Source code for ${project.title}`}
              className="inline-flex items-center gap-1 underline"
            >
              Source code <GitFork size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
