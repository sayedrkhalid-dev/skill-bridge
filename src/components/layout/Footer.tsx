import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Explore",
      links: [
        { name: "Home", href: "/" },
        { name: "Explore courses", href: "/explore" },
        { name: "About project", href: "/about" },
        { name: "Contact support", href: "/contact" },
      ],
    },
    {
      title: "Dashboard",
      links: [
        { name: "Your dashboard", href: "/dashboard" },
        { name: "Add new course", href: "/add-course" },
        { name: "Manage catalog", href: "/manage-courses" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of service", href: "/terms" },
        { name: "Privacy policy", href: "/privacy" },
        { name: "Cookie preferences", href: "/cookies" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand section */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 shrink-0 w-fit">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight">
                SkillHub
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Empowering global learning through adaptive tech education,
              structural insights, and dynamic course architectures.
            </p>
          </div>

          {/* Dynamic Link sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-sm font-semibold tracking-wide text-foreground uppercase">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom border section */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} SkillHub Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              Built with Next.js & React 19
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
