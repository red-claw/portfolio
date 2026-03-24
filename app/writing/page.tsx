export const metadata = {
  title: "Writing — Greg Hayes",
  description: "Essays and notes from Greg Hayes.",
};

export default function WritingPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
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
            Occasional essays, notes, and opinions on software.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center py-24 border border-dashed border-[#222] rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center mb-4">
            <span className="text-xl">✍️</span>
          </div>
          <p className="text-[#555] text-sm mb-1">Coming soon.</p>
          <p className="text-[#3a3a3a] text-xs">
            Writing section launches in Phase 2.
          </p>
        </div>
      </div>
    </div>
  );
}
