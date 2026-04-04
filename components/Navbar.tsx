"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

const navLinks = [
  { label: "หน้าแรก", href: "/#hero" },
  { label: "หลักสูตร", href: "/#courses" },
  { label: "บทความ", href: "/articles/claude-cowork-mode" },
  { label: "เกี่ยวกับ", href: "/#stats" },
  { label: "ติดต่อ", href: "/contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      if (pathname === "/") {
        const el = document.querySelector(href.replace("/", ""));
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(href);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-9e-navy/80 backdrop-blur-xl shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("/#hero")}
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary rounded-lg"
            aria-label="กลับหน้าแรก"
          >
            <Image
              src="https://www.9experttraining.com/themes/training/css/images/logo-9expert.svg"
              alt="9Expert Logo"
              width={140}
              height={40}
              className="h-8 lg:h-10 w-auto dark:brightness-0 dark:invert"
              unoptimized
            />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-9e-navy dark:text-white hover:text-9e-primary dark:hover:text-9e-bright transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl text-9e-navy dark:text-white hover:bg-9e-navy/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
                aria-label={theme === "dark" ? "เปลี่ยนเป็น Light Mode" : "เปลี่ยนเป็น Dark Mode"}
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {/* CTA Button */}
            <button
              onClick={() => handleNavClick("/register")}
              className="hidden sm:inline-flex items-center px-5 py-2.5 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
            >
              สมัครเรียน
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 rounded-xl text-9e-navy dark:text-white hover:bg-9e-navy/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
              aria-label="เมนู"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-9e-navy/95 backdrop-blur-xl border-t border-9e-navy/5 dark:border-white/10">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-9e-navy dark:text-white hover:bg-9e-primary/5 dark:hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("/register")}
              className="w-full mt-2 px-5 py-3 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt transition-colors"
            >
              สมัครเรียน
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
