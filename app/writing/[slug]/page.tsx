import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";

const prettyCodeOptions = {
  theme: "github-dark",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      url: `/writing/${post.slug}`,
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      images: ["/og-image.png"],
    },
  };
}

export default function WritingPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-12 border-b border-[#222] pb-8">
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-4">
            Writing
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-[#f5f5f5] mb-5"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            {post.frontmatter.title}
          </h1>
          <p className="text-lg text-[#888] leading-relaxed mb-6">
            {post.frontmatter.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#555]">
            <span>{formatDate(post.frontmatter.date)}</span>
            <span>•</span>
            <span>{post.readingTime} min read</span>
            {post.frontmatter.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#2a2a2a] bg-[#111] px-2.5 py-1 text-xs text-[#8b5cf6]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mdx-content">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
              },
            }}
          />
        </div>
      </div>
    </article>
  );
}
