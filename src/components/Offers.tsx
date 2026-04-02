import { ShieldCheck, Tag, Award, Users, Gift } from "lucide-react";

const topOffers = [
  {
    icon: ShieldCheck,
    title: "Worry-Free Guarantee",
    description: "No payment due until you are 100% satisfied.",
  },
  {
    icon: Tag,
    title: "Price Match",
    description: "We guarantee to beat our competitor's prices by up to 10%.",
  },
  {
    icon: Award,
    title: "5-Year Warranty",
    description: "Comprehensive warranty on our workmanship.",
  },
];

const bottomOffers = [
  {
    icon: Users,
    title: "Existing Customers",
    description: "$1,000 off your next project over $15,000.",
  },
  {
    icon: Gift,
    title: "Referral Bonus",
    description: "$300 Visa Gift Card for referring a signed project over $15,000.",
  },
];

function OfferCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="p-7 rounded-xl bg-white/5 border border-white/10 hover:border-bronze/40 hover:bg-white/8 transition-all duration-300">
      <div className="w-11 h-11 rounded-lg bg-bronze/15 flex items-center justify-center mb-5">
        <Icon size={19} className="text-bronze" />
      </div>
      <h3 className="font-heading font-semibold text-lg text-white mb-2">
        {title}
      </h3>
      <p className="text-white/55 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default function Offers() {
  return (
    <section id="offers" className="py-24 lg:py-36 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-bronze uppercase tracking-widest text-xs font-semibold mb-4">
            Offers & Guarantees
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Unbeatable Value
          </h2>
        </div>

        {/* Row 1: 3 items */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          {topOffers.map((offer) => (
            <OfferCard key={offer.title} {...offer} />
          ))}
        </div>

        {/* Row 2: 2 items centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {bottomOffers.map((offer) => (
            <OfferCard key={offer.title} {...offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
