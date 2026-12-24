import { ArrowUpRight, Timer } from "lucide-react";
import Image from "next/image";
import { CursorLabel } from "@/components/motion/cursor-label";
import { ProjectArtCaminu } from "@/components/sections/project-art-caminu";
import { ProjectFrame } from "@/components/sections/project-frame";
import { ProjectReveal } from "@/components/sections/project-reveal";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/content/projects";
import { hasShot } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  featured: boolean;
  niche: string;
  description: string;
  academicLabel: string;
  visitLabel: string;
  deliveryLabel: string | null;
  tagLabels: readonly string[];
}

export function ProjectCard({
  project,
  index,
  featured,
  niche,
  description,
  academicLabel,
  visitLabel,
  deliveryLabel,
  tagLabels,
}: ProjectCardProps) {
  const shot = project.hasImage && hasShot(project.id);
  const image = shot ? (
    <Image
      src={`/projects/${project.id}.jpg`}
      alt=""
      fill
      sizes={featured ? "(min-width: 768px) 700px, 100vw" : "(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"}
      className="shot-touch-scroll object-cover object-top transition-[object-position] duration-1000 ease-linear group-focus-within:object-bottom group-focus-within:duration-[7000ms] group-hover:object-bottom group-hover:duration-[7000ms] motion-reduce:!object-top motion-reduce:transition-none"
    />
  ) : project.hasImage ? (
    <div className="flex size-full items-center justify-center font-display text-6xl text-muted-foreground">
      {project.number}
    </div>
  ) : (
    <ProjectArtCaminu />
  );

  return (
    <ProjectReveal
      index={index}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background",
        featured && "md:grid md:grid-cols-[1.4fr_1fr]",
      )}
      wrapperClassName={featured ? "md:col-span-2" : undefined}
    >
      <ProjectFrame />
      <CursorLabel
        label={visitLabel}
        enabled={Boolean(project.url)}
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border bg-muted",
          featured && "md:aspect-auto md:min-h-[26rem] md:border-b-0 md:border-r",
        )}
      >
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden
              className="absolute inset-0"
            >
              {image}
            </a>
          ) : (
            image
          )}
      </CursorLabel>
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <p className="text-sm font-medium text-muted-foreground">
          {project.number} · {niche}
        </p>
        <h4 className="font-display text-4xl tracking-tight">{project.name}</h4>
        {deliveryLabel && (
          <p data-testid="project-delivery" className="flex items-center gap-2 text-sm font-medium text-signal-ink">
            <Timer className="size-4" />
            {deliveryLabel}
          </p>
        )}
        <p className="leading-relaxed text-muted-foreground">{description}</p>
        <ul className="flex flex-wrap gap-2">
          {tagLabels.map((label) => (
            <li key={label}>
              <Badge
                variant="outline"
                className="rounded-full border-border font-normal"
              >
                {label}
              </Badge>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-muted-foreground">
          {project.stack.join(" · ")}
        </p>
        {project.url ? (
          <a
            data-testid="project-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1 self-start pt-2 text-sm font-medium text-signal-ink transition-all duration-200 ease-in-out hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {visitLabel}
            <ArrowUpRight className="size-4" />
          </a>
        ) : project.kind === "academic" ? (
          <p data-testid="project-academic" className="mt-auto pt-2 text-sm font-medium text-muted-foreground">
            {academicLabel}
          </p>
        ) : null}
      </div>
    </ProjectReveal>
  );
}
