import { Building2, Wrench, Paintbrush } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Full Apartment & Home Renovations",
    description:
      "Comprehensive, end-to-end remodeling services tailored to NYC living. We manage all aspects of construction, ensuring a seamless process from demolition to final walkthrough.",
  },
  {
    icon: Wrench,
    title: "Kitchen & Bathroom Remodeling",
    description:
      "Custom design and execution for kitchens and baths. From high-end plumbing fixtures and flawless tile work to custom cabinetry, we build beautiful, functional spaces.",
  },
  {
    icon: Paintbrush,
    title: "Flooring, Painting & Drywall",
    description:
      "Complete interior finishing services, including expert hardwood floor installation and repair, drywall installation, waterproofing, and premium interior painting.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-bronze uppercase tracking-widest text-xs font-semibold mb-4">
            Our Services
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight">
            What We Do Best
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group p-8 rounded-xl border border-border bg-surface hover:border-bronze hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center mb-6 group-hover:bg-bronze transition-colors duration-300">
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-muted leading-relaxed text-sm">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
