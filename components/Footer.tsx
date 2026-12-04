import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import BackgroundVideo from "./BackgroundVideo";

export const CTA_VIDEO = "/media/cta.mp4";

const services = [
  "Operations Strategy",
  "AI Implementation",
  "Fractional C-Suite",
  "Executive Development",
];

export function FooterContent() {
  return (
    <div className="py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <Image
              src="/assets/mentislogic-lockup-white.svg"
              alt="Mentis Logic Consulting"
              width={930}
              height={515}
              unoptimized
              className="h-28 w-auto mb-4 -ml-1"
            />
            <p className="text-body text-white/70 font-light">Strategy without limits.</p>
          </div>

          <div>
            <h4 className="font-body font-medium text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((label) => (
                <li key={label}>
                  <Link href="/services" className="text-body text-white/70 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body font-medium text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-body text-white/70 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/virtual-staffing" className="text-body text-white/70 hover:text-white transition-colors">
                  Virtual Staffing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-body text-white/70 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-body font-medium text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@mentislogic.com"
                  className="text-body text-white/70 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Mail size={16} />
                  info@mentislogic.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+12025197722"
                  className="text-body text-white/70 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone size={16} />
                  202.519.7722
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-small text-white/50">
              © {new Date().getFullYear()} Mentis Logic Consulting. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link href="/privacy-policy" className="text-small text-white/50 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-small text-white/50 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookie-policy" className="text-small text-white/50 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <BackgroundVideo src={CTA_VIDEO} className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="relative">
        <FooterContent />
      </div>
    </footer>
  );
}
