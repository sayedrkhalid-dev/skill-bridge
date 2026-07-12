"use client"

import Link from "next/link";
import { GraduationCap, LogIn, Menu, PlusCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const session = useSession();

  const publicLinks: { name: string; href: string; icon?: object }[] = [
    { name: "Home", href: "/" },
    { name: "Explore", href: "/explore" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Login", href: "/login", icon: <LogIn /> },
    { name: "Register", href: "/register" },
  ];

  const privateLinks: { name: string; href: string; icon?: object }[] = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Add course", href: "/add-course", icon: <PlusCircle /> },
    { name: "Manage courses", href: "/manage-courses" },
    { name: "Logout", href: "/logout" },
  ];

  // Dynamically select the list based on the user's login state
  const navLinks = session?.data ? privateLinks : publicLinks;

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">
              SkillHub
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors text-muted-foreground hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {session?.data ? (
              <>
                <Link
                  href="/manage-courses"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5"
                >
                  Dashboard
                </Link>
                <Link
                  href="/logout"
                  className="text-sm font-medium px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  Log out
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-semibold px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                  Sign up free
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 space-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors text-muted-foreground"
            >
              {item.name}
            </Link>
          ))}

          <div className="pt-3 space-y-2 border-t border-border mt-3">
            {session?.data ? (
              <>
                <Link
                  href="/manage-courses"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/logout"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors"
                >
                  Log out
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold"
                >
                  Sign up free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
