import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "I cannot recommend Algert and his team at Loft Contracting highly enough. I renovated a small space in Manhattan that required clever design and precision. They navigated me through the process of getting board approval from my co-op board... and came in under budget.",
    author: "Daniel Benge",
  },
  {
    quote:
      "The team is truly professional and efficient. They finished our project on time and did great work... Algert is highly-organized, detailed-oriented and very responsive.",
    author: "Jade Lam",
  },
  {
    quote:
      "I was doing a renovation on my kitchen in NYC and anytime someone does a renovation all you hear about is how long it took, how over budget they went... Algert was great, he came in on time and on budget! He was truly a pleasure to work with.",
    author: "Erin DeFazio",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-36 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-bronze uppercase tracking-widest text-xs font-semibold mb-4">
            Testimonials
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ quote, author }) => (
            <div
              key={author}
              className="bg-white p-8 rounded-xl border border-border shadow-sm flex flex-col"
            >
              <Quote size={28} className="text-bronze mb-5 shrink-0" />
              <p className="text-charcoal leading-relaxed italic flex-1 mb-6 text-[15px]">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="border-t border-border pt-5">
                <p className="font-heading font-semibold text-navy">{author}</p>
                <p className="text-xs text-muted mt-0.5 uppercase tracking-wide">
                  Verified Client
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
