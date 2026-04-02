"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navLinks = ["Services", "About", "Testimonials", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-1.5">
            <span className="font-heading font-bold text-lg tracking-widest text-navy uppercase">
              Loft
            </span>
            <span className="font-heading font-light text-lg tracking-widest text-navy uppercase">
              Contracting
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted hover:text-navy transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:2122352015"
              className="flex items-center gap-2 text-sm text-muted hover:text-navy transition-colors duration-200"
            >
              <Phone size={13} />
              212-235-2015
            </a>
            <a
              href="#contact"
              className="bg-navy text-white text-sm font-medium px-5 py-2.5 rounded hover:bg-navy-light transition-colors duration-200"
            >
              Get a Free Estimate
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden p-2 -mr-2 text-navy"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-charcoal hover:text-navy transition-colors duration-200"
              >
                {item}
              </a>
            ))}
            <a
              href="tel:2122352015"
              className="flex items-center gap-2 text-sm text-muted"
            >
              <Phone size={13} />
              212-235-2015
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="bg-navy text-white text-sm font-medium px-5 py-3 rounded text-center hover:bg-navy-light transition-colors duration-200"
            >
              Get a Free Estimate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
