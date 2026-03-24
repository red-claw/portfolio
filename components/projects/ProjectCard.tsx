import { Star, ExternalLink, Globe } from "lucide-react";
import type { Project } from "@/lib/github";

interface Props {
  project: Project;
}

const languageColors: Record<string, string> = {
  TypeScript: "text-blue-400",
  JavaScript: "text-yellow-400",
  Python: "text-green-400",
  Go: "text-cyan-400",
  Rust: "text-orange-400",
  CSS: "text-pink-400",
  HTML: "text-orange-300",
  Shell: "text-green-300",
};

export function ProjectCard({ project }: Props) {
  const langColor = project.language
    ? (languageColors[project.language] ?? "text-[#888]")
    : "text-[#888]";

  const updatedDate = new Date(project.updatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

  return (
    <div className="group bg-[#111] border border-[#222] rounded-xl p-6 hover:border-[#8b5cf6]/50 hover:bg-[#111]/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)] flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <h3
          className="font-semibold text-[#f5f5f5] leading-snug group-hover:text-[#8b5cf6] transition-colors"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          {project.name}
        </h3>
        <div className="flex items-center gap-2 flex-shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live site"
              className="text-[#555] hover:text-[#8b5cf6] transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Globe size={15} />
            </a>
          )}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#555] hover:text-[#8b5cf6] transition-colors"
          >
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[#888] leading-relaxed mb-6 flex-1 line-clamp-3">
        {project.description ?? "No description."}
      </p>

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 rounded-full text-[#8b5cf6]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-[#555] mt-auto">
        <div className="flex items-center gap-3">
          {project.language && (
            <span className={`flex items-center gap-1.5 ${langColor}`}>
              <span className="w-2 h-2 rounded-full bg-current opacity-80" />
              {project.language}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star size={11} />
            {project.stars}
          </span>
        </div>
        <span className="text-[#444]">{updatedDate}</span>
      </div>
    </div>
  );
}
