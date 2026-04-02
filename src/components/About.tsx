import Image from "next/image";
import { ShieldCheck, Award, Clock } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Worry-Free Guarantee",
    body: "No payment is due until you are 100% satisfied with the progress and quality of your project.",
  },
  {
    icon: Award,
    title: "5-Year Limited Warranty",
    body: "Comprehensive warranty on our workmanship — we stand behind every project we deliver.",
  },
  {
    icon: Clock,
    title: "Ahead of Schedule",
    body: "We pride ourselves on transparent pricing, clear communication, and delivering stunning results ahead of schedule.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* Left: copy */}
          <div>
            <p className="text-bronze uppercase tracking-widest text-xs font-semibold mb-4">
              About Us
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight mb-6">
              NYC&apos;s Premier Renovation Partner
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-10">
              Loft Contracting is a premier New York City renovation firm
              specializing in high-quality, stress-free remodels. We know that
              NYC renovations can be notoriously difficult, which is why we
              handle everything from co-op board approvals and NY State safety
              checks to meticulous daily cleanups. We pride ourselves on
              transparent pricing, clear communication, and delivering stunning
              results ahead of schedule.
            </p>

            <div className="space-y-6">
              {pillars.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="shrink-0 mt-0.5 w-9 h-9 rounded-lg bg-bronze-pale flex items-center justify-center">
                    <Icon size={17} className="text-bronze" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-navy mb-1">
                      {title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image + badge */}
          <div className="relative">
            <div className="relative h-[480px] lg:h-[580px] rounded-xl overflow-hidden">
              <Image
                src="/bathroom2.avif"
                alt="Loft Contracting bathroom renovation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Floating stat badge */}
            <div className="absolute -bottom-5 -left-5 bg-navy text-white px-6 py-5 rounded-xl shadow-2xl">
              <p className="font-heading font-extrabold text-3xl text-bronze leading-none">
                100%
              </p>
              <p className="text-xs text-white/60 mt-1.5 leading-snug">
                Satisfaction<br />Guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
