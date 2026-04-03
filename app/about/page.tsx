import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import fs from "fs";
import path from "path";
import { User } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function generateMetadata(): Metadata {
  return {
    title: "About",
    description: "About Greg Hayes — full-stack engineer.",
    openGraph: {
      title: "About — Greg Hayes",
      description: "About Greg Hayes — full-stack engineer.",
      url: "/about",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "About — Greg Hayes",
      description: "About Greg Hayes — full-stack engineer.",
      images: ["/og-image.png"],
    },
  };
}

function getAboutContent(): string {
  const filePath = path.join(process.cwd(), "content/about.mdx");
  return fs.readFileSync(filePath, "utf-8");
}

export default function AboutPage() {
  const source = getAboutContent();

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <Reveal className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#6d28d9]/10 border border-[#333] flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <User size={64} className="text-[#8b5cf6]/60" />
              </div>
              <div className="text-center lg:text-left">
                <h2
                  className="text-xl font-bold text-[#f5f5f5] mb-1"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  Greg Hayes
                </h2>
                <p className="text-sm text-[#888]">Full-Stack Engineer</p>
                <p className="text-sm text-[#555] mt-1">Chicago, IL</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0.08}>
            <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-6">
              About
            </p>
            <div className="mdx-content">
              <MDXRemote source={source} />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
