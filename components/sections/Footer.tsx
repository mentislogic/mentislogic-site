import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-teal/10 bg-primary">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" aria-label="Mentis Logic home" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mentislogic-horizontal-white.svg"
                alt="Mentis Logic"
                style={{
                  height: "48px",
                  width: "auto",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </Link>
            <p className="mt-4 font-body text-[14px] text-[#9CA3AF]">
              Strategy without limits.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 md:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-[14px] text-white transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-white/5 pt-8 font-body text-[13px] text-[#6B7280]">
          © 2025 Mentis Logic Consulting. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
