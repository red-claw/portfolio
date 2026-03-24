import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/lib/github";

interface Props {
  projects: Project[];
}

export function ProjectGrid({ projects }: Props) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-[#555] text-sm mb-2">No projects found.</p>
        <p className="text-[#444] text-xs">Check back soon.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={`${project.url}-${project.name}`} project={project} />
      ))}
    </div>
  );
}
