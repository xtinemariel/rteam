import AnimateOnScroll from "./AnimateOnScroll";
import {
  Building2,
  Waves,
  UtensilsCrossed,
  Users,
  Hotel,
} from "lucide-react";

const industries = [
  {
    icon: Hotel,
    title: "Hotels",
    description:
      "Full-service hotel management covering reservations, front desk, housekeeping, billing, and PABX integration.",
    tags: ["EasyCheckIn", "RTEAM POS", "ACCTSYS"],
  },
  {
    icon: Waves,
    title: "Resorts",
    description:
      "Manage multiple revenue centers — rooms, restaurants, spa, and activities — under one integrated platform.",
    tags: ["EasyCheckIn", "RTEAM POS", "ACCTSYS"],
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    description:
      "From quick-service counters to full-service dining, our BIR-accredited POS handles every service style.",
    tags: ["RTEAM POS"],
  },
  {
    icon: Users,
    title: "Membership Clubs",
    description:
      "Manage member accounts, dues, statements, and charges across corporate, individual, and nominee memberships.",
    tags: ["MEMSYS", "ACCTSYS"],
  },
  {
    icon: Building2,
    title: "Hospitality Groups",
    description:
      "Multi-property support for hotel groups and resort chains needing a consistent platform across all locations.",
    tags: ["EasyCheckIn", "RTEAM POS", "ACCTSYS", "MEMSYS"],
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-100 rounded-full text-slate-600 text-xs font-medium mb-5">
              Industries We Serve
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              Built for hospitality,{" "}
              <span className="text-blue-900">every type of it</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Whether you run a single restaurant or a multi-property resort group, our systems scale to match your operation.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Industries grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry, index) => (
            <AnimateOnScroll key={industry.title} delay={index * 80}>
              <div className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white h-full flex flex-col">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-5 group-hover:bg-blue-900 transition-colors duration-300">
                  <industry.icon size={22} className="text-white" />
                </div>

                {/* Title & description */}
                <h3 className="font-semibold text-slate-900 mb-2 text-base">
                  {industry.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-1">
                  {industry.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {industry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
