import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/", label: "Twitter" },
  { icon: Mail, href: "mailto:krishna@example.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-charcoal/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <span className="font-display text-3xl font-black gradient-accent leading-none block mb-3">
              KY
            </span>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Physics graduate turned AI engineer, building intelligent systems
              at the frontier of technology.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-gold mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-gold mb-4">
              Connect
            </p>
            <div className="space-y-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted hover:text-white transition-colors duration-200 group"
                >
                  <Icon
                    size={14}
                    className="group-hover:text-gold transition-colors"
                  />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.07] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © 2025 Krishna Yadav. Built with passion and precision.
          </p>
          <p className="text-xs text-muted font-mono">
            Next.js · TypeScript · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
