import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { HomeProjectTeaser } from "@/components/home/HomeProjectTeaser";
import { HomeWritingTeaser } from "@/components/home/HomeWritingTeaser";
import { getProjects, type Project } from "@/lib/github";
import { getAllPosts } from "@/lib/posts";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return {
    title: "Greg Hayes — Full-Stack Engineer",
    description:
      "Greg Hayes builds fast, thoughtful software across the modern web.",
    openGraph: {
      title: "Greg Hayes — Full-Stack Engineer",
      description:
        "Greg Hayes builds fast, thoughtful software across the modern web.",
      url: "/",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Greg Hayes — Full-Stack Engineer",
      description:
        "Greg Hayes builds fast, thoughtful software across the modern web.",
      images: ["/og-image.png"],
    },
  };
}

export default async function HomePage() {
  let projects: Project[] = [];

  try {
    projects = await getProjects();
  } catch {
    projects = [];
  }

  const posts = getAllPosts();

  return (
    <>
      <Hero />
      <HomeProjectTeaser projects={projects} />
      <HomeWritingTeaser posts={posts} />
    </>
  );
}
