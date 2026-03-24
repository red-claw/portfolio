import Link from "next/link";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterXIcon,
} from "@/components/ui/SocialIcons";

const socialLinks = [
  { label: "GitHub", href: "#", Icon: GithubIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
  { label: "Twitter", href: "#", Icon: TwitterXIcon },
];

const footerLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#222] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: name + nav */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Link
              href="/"
              className="text-[#f5f5f5] font-semibold tracking-tight hover:text-[#8b5cf6] transition-colors"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Greg Hayes
            </Link>
            <div className="flex items-center gap-6">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#888] hover:text-[#f5f5f5] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-[#888] hover:text-[#8b5cf6] transition-colors text-lg"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#222] text-center">
          <p className="text-xs text-[#555]">
            © {year} Greg Hayes. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
