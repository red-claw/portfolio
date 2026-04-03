import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/lib/posts";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  posts: Post[];
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function HomeWritingTeaser({ posts }: Props) {
  const featured = posts.slice(0, 3);

  return (
    <section className="max-w-6xl mx-auto px-6 py-24 border-t border-[#222]">
      <Reveal className="mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-3">
            Writing
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#f5f5f5]"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Recent writing
          </h2>
        </div>
        <Link
          href="/writing"
          className="hidden sm:inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#8b5cf6] transition-colors group"
        >
          All writing
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {featured.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.06}>
            <Link
              href={`/writing/${post.slug}`}
              className="group block rounded-xl border border-[#222] bg-[#111] p-6 transition-all duration-300 hover:border-[#8b5cf6]/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
            >
              <div className="mb-3 flex items-center gap-3 text-xs text-[#555]">
                <span>{formatDate(post.frontmatter.date)}</span>
                <span>•</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[#f5f5f5] group-hover:text-[#8b5cf6] transition-colors">
                {post.frontmatter.title}
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-[#888]">
                {post.frontmatter.excerpt}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#8b5cf6] transition-colors group"
        >
          All writing
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
