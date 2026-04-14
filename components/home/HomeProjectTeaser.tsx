import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { Project } from "@/lib/github";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  projects: Project[];
}

export function HomeProjectTeaser({ projects }: Props) {
  const featured = projects.slice(0, 3);

  return (
    <section className="max-w-6xl mx-auto px-6 py-24 border-t border-[#222]">
      <Reveal className="mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-3">
            Work
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#f5f5f5]"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Recent Projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="hidden sm:inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#8b5cf6] transition-colors group"
        >
          All projects
          <ArrowRight
            size={14}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.05}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[#111] border border-[#222] rounded-xl p-6 hover:border-[#8b5cf6]/50 hover:bg-[#111]/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-semibold text-[#f5f5f5] group-hover:text-[#8b5cf6] transition-colors leading-snug">
                  {project.name}
                </h3>
                {project.language && (
                  <span className="flex-shrink-0 text-xs px-2 py-0.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-[#888]">
                    {project.language}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#888] leading-relaxed mb-6 line-clamp-2">
                {project.description ?? "No description."}
              </p>
              <div className="flex items-center gap-4 text-xs text-[#555]">
                <span className="flex items-center gap-1">
                  <Star size={12} />
                  {project.stars}
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#8b5cf6] transition-colors group"
        >
          All projects
          <ArrowRight
            size={14}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </section>
  );
}
