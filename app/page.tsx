import { Hero } from "@/components/home/Hero";
import { HomeProjectTeaser } from "@/components/home/HomeProjectTeaser";
import { HomeWritingTeaser } from "@/components/home/HomeWritingTeaser";
import { getProjects, type Project } from "@/lib/github";

export const revalidate = 60;

export default async function HomePage() {
  let projects: Project[] = [];
  try {
    projects = await getProjects();
  } catch {
    // Graceful degradation if GitHub API is unavailable
    projects = [];
  }

  return (
    <>
      <Hero />
      <HomeProjectTeaser projects={projects} />
      <HomeWritingTeaser />
    </>
  );
}
