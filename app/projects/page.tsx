import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { getProjects, type Project } from "@/lib/github";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return {
    title: "Projects",
    description: "Open source projects and work by Greg Hayes.",
    openGraph: {
      title: "Projects — Greg Hayes",
      description: "Open source projects and work by Greg Hayes.",
      url: "/projects",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Projects — Greg Hayes",
      description: "Open source projects and work by Greg Hayes.",
      images: ["/og-image.png"],
    },
  };
}

export default async function ProjectsPage() {
  let projects: Project[] = [];

  try {
    projects = await getProjects();
  } catch {
    projects = [];
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-4">
            Work
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Projects
          </h1>
          <p className="text-lg text-[#888] max-w-2xl leading-relaxed">
            A selection of open source work from GitHub. Sorted by recent activity.
          </p>
        </div>

        {projects.length > 0 && (
          <p className="text-sm text-[#555] mb-8">
            {projects.length} public repositories
          </p>
        )}

        <ProjectGrid projects={projects} />
      </div>
    </div>
  );
}
