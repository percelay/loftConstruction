import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/kitchen.avif"
        alt="Loft Contracting — NYC kitchen renovation"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Overlay: dark gradient for legibility */}
      <div className="absolute inset-0 bg-linear-to-b from-navy-950/85 via-navy-950/65 to-navy-950/85" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Eyebrow */}
        <p className="text-bronze uppercase tracking-widest text-xs font-semibold mb-6">
          Premier NYC Renovation Firm
        </p>

        {/* Headline */}
        <h1 className="font-heading font-bold text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6">
          Expert NYC Renovations,{" "}
          <span className="text-bronze">On Time</span> and On Budget.
        </h1>

        {/* Subheadline */}
        <p className="text-white/75 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Transforming Manhattan apartments and homes with precision,
          transparency, and unparalleled craftsmanship. We navigate co-op boards
          and permits so you don&apos;t have to.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-bronze text-white font-semibold px-9 py-4 rounded text-base hover:bg-bronze-light transition-colors duration-200 text-center"
          >
            Get a Free Estimate
          </a>
          <a
            href="tel:2122352015"
            className="w-full sm:w-auto border border-white/50 text-white font-semibold px-9 py-4 rounded text-base hover:bg-white/10 transition-colors duration-200 text-center"
          >
            Call 212-235-2015
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-10 bg-white" />
      </div>
    </section>
  );
}
