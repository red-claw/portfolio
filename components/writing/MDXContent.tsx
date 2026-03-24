"use client";

import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import Link from "next/link";

const components = {
  a: ({ href = "#", ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8b5cf6] hover:text-[#7c3aed] underline underline-offset-2 transition-colors"
          {...props}
        />
      );
    }
    return (
      <Link
        href={href}
        className="text-[#8b5cf6] hover:text-[#7c3aed] underline underline-offset-2 transition-colors"
        {...props}
      />
    );
  },
};

interface Props {
  source: MDXRemoteSerializeResult;
}

export function MDXContent({ source }: Props) {
  return (
    <div className="prose prose-invert prose-lg max-w-none">
      <MDXRemote {...source} components={components} />
    </div>
  );
}
