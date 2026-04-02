import { Mail, Phone, MapPin } from "lucide-react";

const navLinks = ["Services", "About", "Testimonials", "Contact"];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-900">
      {/* CTA band */}
      <div className="bg-bronze">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                Ready to Transform Your Space?
              </h2>
              <p className="text-white/75 mt-1 text-sm">
                Get in touch for a free, no-obligation estimate.
              </p>
            </div>
            <a
              href="mailto:info@loftcontracting.com"
              className="shrink-0 bg-white text-bronze font-semibold text-sm px-8 py-3.5 rounded hover:bg-white/90 transition-colors duration-200"
            >
              Get a Free Estimate
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-heading font-bold text-lg tracking-widest uppercase text-white mb-4">
              Loft Contracting
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Premier New York City renovation firm. Precision, transparency,
              and unparalleled craftsmanship.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-bronze mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-bronze mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@loftcontracting.com"
                  className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors duration-200"
                >
                  <Mail size={13} className="shrink-0" />
                  info@loftcontracting.com
                </a>
              </li>
              <li>
                <a
                  href="tel:2122352015"
                  className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors duration-200"
                >
                  <Phone size={13} className="shrink-0" />
                  212-235-2015
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-white/50 text-sm">
                  <MapPin size={13} className="shrink-0" />
                  New York, NY
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Loft Contracting. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">New York, NY</p>
        </div>
      </div>
    </footer>
  );
}
