import AnimateOnScroll from "./AnimateOnScroll";
import {
  Award,
  Settings,
  ShieldCheck,
  BarChart3,
  MapPin,
  HeadphonesIcon,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "21+ Years Experience",
    description:
      "Over two decades of delivering business systems specifically for the Philippine hospitality sector — not just software, but deep domain expertise.",
    accent: "bg-blue-50 text-blue-900",
  },
  {
    icon: Settings,
    title: "Tailored to Your Business",
    description:
      "Every deployment is configured to your operational workflow. We adapt the system to fit your processes, not the other way around.",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: ShieldCheck,
    title: "Trusted by Leading Properties",
    description:
      "From boutique resorts to award-winning hotel groups, our solutions power daily operations across some of the Philippines' most recognized hospitality brands.",
    accent: "bg-blue-50 text-blue-900",
  },
  {
    icon: MapPin,
    title: "Local Industry Expertise",
    description:
      "BIR-accredited, PH compliance-ready. We build with Philippine tax law, discount mandates, and local business practices baked in from day one.",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: BarChart3,
    title: "Real-Time Reporting",
    description:
      "Drill down from trial balance to transaction-level detail instantly. Decision-makers get live financial and operational data without waiting for end-of-day summaries.",
    accent: "bg-blue-50 text-blue-900",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Client Support",
    description:
      "We take care of our clients. Direct access to the team that built your system means faster resolutions and a support experience that feels personal.",
    accent: "bg-emerald-50 text-emerald-700",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-xs font-medium mb-5">
              Why RTEAM
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              The partner your{" "}
              <span className="text-blue-900">operations deserve</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              We don&apos;t just sell software. We build long-term partnerships with the businesses we serve.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <AnimateOnScroll key={feature.title} delay={index * 80}>
              <div className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white h-full">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.accent} group-hover:scale-110 transition-transform duration-200`}
                >
                  <feature.icon size={22} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-3 text-base">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
