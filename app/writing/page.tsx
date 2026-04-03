import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { getAllPosts } from "@/lib/posts";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function generateMetadata(): Metadata {
  return {
    title: "Writing",
    description: "Essays, notes, and opinions from Greg Hayes.",
    openGraph: {
      title: "Writing — Greg Hayes",
      description: "Essays, notes, and opinions from Greg Hayes.",
      url: "/writing",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Writing — Greg Hayes",
      description: "Essays, notes, and opinions from Greg Hayes.",
      images: ["/og-image.png"],
    },
  };
}

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-16">
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-4">
            Writing
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Thoughts
          </h1>
          <p className="text-lg text-[#888] max-w-2xl leading-relaxed">
            Essays, field notes, and opinions on building software without unnecessary theatre.
          </p>
        </Reveal>

        <div className="space-y-5">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.06}>
              <Link
                href={`/writing/${post.slug}`}
                className="group block rounded-2xl border border-[#222] bg-[#111] p-6 transition-all duration-300 hover:border-[#8b5cf6]/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
              >
                <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#555]">
                  <span>{formatDate(post.frontmatter.date)}</span>
                  <span>•</span>
                  <span>{post.readingTime} min read</span>
                </div>
                <h2
                  className="mb-3 text-2xl font-bold text-[#f5f5f5] transition-colors group-hover:text-[#8b5cf6]"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  {post.frontmatter.title}
                </h2>
                <p className="mb-4 max-w-3xl text-[#888] leading-relaxed">
                  {post.frontmatter.excerpt}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.frontmatter.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-2.5 py-1 text-xs text-[#8b5cf6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-[#888] transition-colors group-hover:text-[#8b5cf6]">
                    Read more
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
