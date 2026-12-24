import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import { buttonVariants } from "@/components/ui/button";
import { projects, type ProjectStatus } from "@/content/projects";
import { socials } from "@/content/socials";
import { cn } from "@/lib/utils";

const githubHref = socials.find((s) => s.id === "github")?.href;

const statuses: readonly ProjectStatus[] = ["delivered", "building"];

export async function ProjectsSection() {
  const t = await getTranslations("projects");
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <SectionHeading
        id="projects"
        title={t("title")}
        intro={t("intro")}
      />
      {statuses.map((status) => (
        <div key={status} data-testid={`projects-${status}`} className="mt-12 md:mt-16">
          <h3 className="border-b border-border pb-4 font-display text-2xl tracking-tight">
            {t(`groups.${status}`)}
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {projects
              .filter((project) => project.status === status)
              .map((project, i, group) => (
                <ProjectCard
                  key={project.id}
                  index={i}
                  featured={i === 0 && group.length % 2 === 1}
                  project={project}
                  niche={t(`items.${project.id}.niche`)}
                  description={t(`items.${project.id}.description`)}
                  academicLabel={t("academic")}
                  visitLabel={t("visit")}
                  deliveryLabel={project.delivery ? t(`delivery.${project.delivery}`) : null}
                  tagLabels={project.tags.map((tag) => t(`tags.${tag}`))}
                />
              ))}
          </div>
        </div>
      ))}
      {githubHref && (
        <div className="mt-12 flex justify-center">
          <a
            data-testid="projects-github"
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "rounded-full border-border transition-all duration-200 ease-in-out hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            )}
          >
            {t("more")}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </section>
  );
}
