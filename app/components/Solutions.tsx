import AnimateOnScroll from "./AnimateOnScroll";
import {
  UtensilsCrossed,
  BedDouble,
  BookOpen,
  Users,
  ChevronRight,
  Check,
} from "lucide-react";

const solutions = [
  {
    id: "pos",
    badge: "RTEAM POS",
    icon: UtensilsCrossed,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    badgeBg: "bg-orange-50 text-orange-700 border-orange-200",
    accentColor: "border-orange-200",
    title: "Restaurant Point of Sale",
    description:
      "A fast, intuitive POS system built for quick-service and full-service restaurants. BIR-accredited and fully compliant with Philippine tax and discount regulations.",
    features: [
      "BIR Accredited & compliant",
      "Senior Citizen & PWD discounts",
      "Table layout & floor plan",
      "Kitchen & bar printing",
      "Multiple payment methods",
      "Cashier shift management",
      "Guest type classification",
      "Void and reprint controls",
    ],
    highlight: "BIR Accredited",
  },
  {
    id: "checkin",
    badge: "EasyCheckIn",
    icon: BedDouble,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-900",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    accentColor: "border-blue-200",
    title: "Hotel Management System",
    description:
      "A comprehensive property management platform that keeps your front desk, housekeeping, and billing teams synchronized in real time.",
    features: [
      "Reservations & rate control",
      "Front desk & check-in",
      "Housekeeping floor plan",
      "Billing & collection",
      "Night audit automation",
      "PABX / key card / Wi-Fi integration",
      "Group & individual bookings",
      "System-generated registration cards",
    ],
    highlight: "PABX Ready",
  },
  {
    id: "acctsys",
    badge: "ACCTSYS",
    icon: BookOpen,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-700",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    accentColor: "border-violet-200",
    title: "Accounting & Finance",
    description:
      "Automate your financial close, eliminate manual reconciliation, and get real-time visibility into your business performance — from trial balance to P&L.",
    features: [
      "Accounts payable automation",
      "Accounts receivable ageing",
      "Purchase orders & receipts",
      "Inventory control & issuance",
      "Journal entries & adjustments",
      "Income statement & balance sheet",
      "Real-time drill-down reports",
      "Cost & profitability tracking",
    ],
    highlight: "Real-Time P&L",
  },
  {
    id: "memsys",
    badge: "MEMSYS",
    icon: Users,
    iconBg: "bg-teal-50",
    iconColor: "text-teal-700",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    accentColor: "border-teal-200",
    title: "Membership Management",
    description:
      "Designed for golf clubs, resorts, and membership organizations. Manage member profiles, billing cycles, tee time reservations, and automated statements with ease.",
    features: [
      "Individual, corporate & nominee profiles",
      "Account activation & suspension",
      "Monthly dues & outlet charges",
      "Statement of account via email",
      "Tee time reservation",
      "Ageing & collection reports",
      "AR integration",
      "Charge barring controls",
    ],
    highlight: "Golf Club Ready",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-blue-800 text-xs font-medium mb-5">
              Our Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              Purpose-built software for{" "}
              <span className="text-blue-900">every part of your business</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Four integrated platforms that cover your entire operation — from the front desk to the back office.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Solutions grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <AnimateOnScroll key={solution.id} delay={index * 100}>
              <div
                className={`bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group h-full flex flex-col`}
              >
                {/* Card header */}
                <div className="p-7 pb-5">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${solution.iconBg} group-hover:scale-110 transition-transform duration-200`}
                    >
                      <solution.icon size={22} className={solution.iconColor} />
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-semibold ${solution.badgeBg}`}
                    >
                      {solution.highlight}
                    </span>
                  </div>

                  <div
                    className={`inline-block px-2.5 py-0.5 rounded-md border text-xs font-medium mb-3 ${solution.badgeBg}`}
                  >
                    {solution.badge}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="mx-7 border-t border-slate-100" />

                {/* Features */}
                <div className="p-7 pt-5 flex-1">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                    Key Features
                  </p>
                  <ul className="grid grid-cols-1 gap-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                          <Check size={10} className="text-emerald-600" />
                        </div>
                        <span className="text-sm text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="px-7 pb-7">
                  <button className="w-full py-3 px-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 hover:text-blue-900 text-sm font-medium transition-all duration-200 group/btn cursor-pointer">
                    Learn More
                    <ChevronRight
                      size={15}
                      className="group-hover/btn:translate-x-0.5 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimateOnScroll delay={200}>
          <div className="mt-12 text-center p-8 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-600 mb-4">
              Need a custom integration or a system that bridges multiple platforms?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-900/20"
            >
              Discuss Your Requirements
              <ChevronRight size={15} />
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
