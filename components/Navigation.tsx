"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/virtual-staffing", label: "Virtual Staffing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Pages that open on a full-bleed dark hero, so the nav can start transparent.
// Every other page opens on white, so the nav stays solid dark from the top.
const HERO_PATHS = ["/", "/services", "/virtual-staffing"];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const solid = isScrolled || isMenuOpen || !HERO_PATHS.includes(pathname);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-500 ${
        solid
          ? "bg-black/45 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.25)] py-2"
          : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Mentis Logic Consulting, home" className="block">
            <Image
              src="/assets/mentislogic-lockup-white.svg"
              alt="Mentis Logic Consulting"
              width={930}
              height={515}
              priority
              unoptimized
              className={`w-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] transition-all duration-500 ${
                solid ? "h-20 sm:h-24" : "h-28 sm:h-32"
              }`}
            />
          </Link>

          <div className="hidden xl:flex items-center space-x-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`font-body text-sm tracking-wider uppercase transition-all duration-300 hover:opacity-60 ${
                  pathname === href ? "font-medium opacity-100" : "font-normal opacity-80"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="font-body text-sm font-medium tracking-wider uppercase px-6 py-2 border-2 border-white rounded-sm transition-all duration-300 hover:bg-white hover:text-black"
            >
              Book a Discovery Call
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden p-2 transition-all duration-300 hover:opacity-60"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden mt-4 py-6 border-t border-white/10 animate-fade-in">
            <div className="flex flex-col space-y-5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`font-body text-sm tracking-wider uppercase ${
                    pathname === href ? "font-medium" : "font-normal opacity-80"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="font-body text-sm tracking-wider uppercase font-medium text-gold"
              >
                Book a Discovery Call
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
