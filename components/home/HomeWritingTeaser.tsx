import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Writing teaser: placeholder until Phase 2 MDX posts are added
export function HomeWritingTeaser() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 border-t border-[#222]">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-3">
            Writing
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#f5f5f5]"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Thoughts
          </h2>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-[#222] rounded-xl">
        <p className="text-[#555] text-sm mb-2">Posts coming soon.</p>
        <p className="text-[#444] text-xs">
          Writing section launches in Phase 2.
        </p>
      </div>
    </section>
  );
}
