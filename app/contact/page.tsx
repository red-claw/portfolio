import type { Metadata } from "next";
import { Mail, ArrowUpRight } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterXIcon,
} from "@/components/ui/SocialIcons";

export function generateMetadata(): Metadata {
  return {
    title: "Contact",
    description: "Get in touch with Greg Hayes.",
    openGraph: {
      title: "Contact — Greg Hayes",
      description: "Get in touch with Greg Hayes.",
      url: "/contact",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact — Greg Hayes",
      description: "Get in touch with Greg Hayes.",
      images: ["/og-image.png"],
    },
  };
}

const socialLinks = [
  {
    label: "GitHub",
    handle: "@red-claw",
    href: "https://github.com/red-claw",
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    handle: "Greg Hayes",
    href: "#",
    Icon: LinkedinIcon,
  },
  {
    label: "Twitter / X",
    handle: "@greghayes",
    href: "#",
    Icon: TwitterXIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <p className="text-xs text-[#8b5cf6] tracking-widest uppercase font-medium mb-4">
            Contact
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Get in touch
          </h1>
          <p className="text-lg text-[#888] leading-relaxed">
            Open to interesting conversations, collaboration, and the occasional well-reasoned argument about architecture decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <a
              href="mailto:hi@greghayes.com"
              className="group block bg-[#111] border border-[#222] rounded-2xl p-8 hover:border-[#8b5cf6]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 flex items-center justify-center">
                  <Mail size={20} className="text-[#8b5cf6]" />
                </div>
                <div>
                  <p className="text-xs text-[#555] uppercase tracking-widest mb-0.5">
                    Email
                  </p>
                  <p className="text-[#f5f5f5] font-medium">hi@greghayes.com</p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-[#555] group-hover:text-[#8b5cf6] ml-auto transition-colors"
                />
              </div>
              <p className="text-sm text-[#888] leading-relaxed">
                Best way to reach me. I read everything and reply to things that make me think.
              </p>
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {socialLinks.map(({ label, handle, href, Icon }) => (
              <a
                key={label}
                href={href}
                className="group flex items-center gap-4 bg-[#111] border border-[#222] rounded-xl p-5 hover:border-[#8b5cf6]/40 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center flex-shrink-0 text-xl">
                  <Icon className="text-[#888] group-hover:text-[#8b5cf6] transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#f5f5f5]">{label}</p>
                  <p className="text-xs text-[#555] mt-0.5">{handle}</p>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[#444] group-hover:text-[#8b5cf6] flex-shrink-0 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
