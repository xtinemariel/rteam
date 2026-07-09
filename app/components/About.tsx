import AnimateOnScroll from "./AnimateOnScroll";
import { Building2, Code2, Users, Zap } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Localized by Design",
    description:
      "Our systems are built around Philippine business practices — from BIR compliance to local hospitality workflows — reducing double-entry and human error.",
  },
  {
    icon: Zap,
    title: "Real-Time Intelligence",
    description:
      "Every module is fully integrated, giving you live data across operations — revenue, occupancy, inventory, and membership — at a glance.",
  },
  {
    icon: Users,
    title: "Built for Teams",
    description:
      "Multi-user, multi-tasking architecture allows your front desk, kitchen, accounting, and management teams to work simultaneously without conflict.",
  },
  {
    icon: Building2,
    title: "End-to-End Coverage",
    description:
      "From a single restaurant to a full resort with golf, spa, and accommodations — RTEAM scales to cover every revenue center in your operation.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100 rounded-full text-blue-800 text-xs font-medium mb-5">
              About RTEAM
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              Two decades of building{" "}
              <span className="text-blue-900">hospitality technology</span> that works
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              RTEAM — <em className="not-italic font-medium text-slate-700">Right Technology Enhances Administration and Management</em> — is a Baguio City-based IT consulting firm founded by Rolando Ramos, a computing science professional with over 21 years of hands-on experience in system development for hospitality, real estate, club membership, and accounting industries.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: story */}
          <div>
            <AnimateOnScroll delay={100}>
              <div className="prose prose-slate max-w-none">
                <div className="space-y-5 text-slate-600 leading-relaxed">
                  <p>
                    We built our solutions from the ground up to reflect how Philippine hospitality businesses actually operate. Every module reflects local best practices, compliance requirements, and operational realities — not generic templates adapted from abroad.
                  </p>
                  <p>
                    Our integrated approach means your point-of-sale, hotel management, accounting, and membership systems speak to each other in real time. No more reconciling data across disconnected platforms. No more end-of-day surprises.
                  </p>
                  <p>
                    Whether you need a complete enterprise solution or a specific system to complement what you already have, we customize our platform to fit your workflow — not the other way around.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Experience callout */}
            <AnimateOnScroll delay={200}>
              <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-900 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">21+</span>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">
                      Years of industry-specific expertise
                    </div>
                    <div className="text-sm text-slate-500">
                      Spanning hotels, resorts, golf clubs, restaurants, real estate, dental, loans, and accounting across the Philippines.
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right: pillars grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, index) => (
              <AnimateOnScroll key={pillar.title} delay={100 + index * 100}>
                <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all duration-300 group h-full">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                    <pillar.icon size={20} className="text-blue-900" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2 text-sm">{pillar.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{pillar.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
