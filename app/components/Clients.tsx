import AnimateOnScroll from "./AnimateOnScroll";

const clients = [
  {
    name: "Crimson Filinvest",
    category: "Luxury Hotel",
    solution: "PABX Interface to RMS",
    initials: "CF",
    color: "bg-red-900",
  },
  {
    name: "Discovery Suites",
    category: "Serviced Residences",
    solution: "PABX Interface to HMS",
    initials: "DS",
    color: "bg-blue-900",
  },
  {
    name: "Club Astoria",
    category: "Private Club",
    solution: "Complete Solution",
    initials: "CA",
    color: "bg-slate-800",
  },
  {
    name: "Anvaya Cove",
    category: "Beach & Nature Club",
    solution: "Complete Solution",
    initials: "AC",
    color: "bg-teal-800",
  },
  {
    name: "Anvaya Cove Golf",
    category: "Golf & Sports Club",
    solution: "Complete Solution",
    initials: "AG",
    color: "bg-emerald-800",
  },
  {
    name: "Ban-aw Resort",
    category: "Resort",
    solution: "Hotel, POS & Accounting",
    initials: "BR",
    color: "bg-green-800",
  },
  {
    name: "HBH Hotel",
    category: "Hotel",
    solution: "Hotel Solution",
    initials: "HH",
    color: "bg-indigo-800",
  },
  {
    name: "Pacific Manila",
    category: "Hotel",
    solution: "PABX Interface to OPERA",
    initials: "PM",
    color: "bg-violet-800",
  },
  {
    name: "The Auhana",
    category: "Boracay Resort",
    solution: "PABX Interface",
    initials: "TA",
    color: "bg-amber-800",
  },
];

const solutionBadgeColor: Record<string, string> = {
  "Complete Solution": "bg-blue-50 text-blue-700 border-blue-200",
  "Hotel Solution": "bg-slate-100 text-slate-600 border-slate-200",
  "Hotel, POS & Accounting": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "PABX Interface to RMS": "bg-purple-50 text-purple-700 border-purple-200",
  "PABX Interface to HMS": "bg-purple-50 text-purple-700 border-purple-200",
  "PABX Interface to OPERA": "bg-purple-50 text-purple-700 border-purple-200",
  "PABX Interface": "bg-purple-50 text-purple-700 border-purple-200",
};

export default function Clients() {
  return (
    <section id="clients" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-blue-800 text-xs font-medium mb-5">
              Trusted Clients
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              Powering operations at{" "}
              <span className="text-blue-900">leading properties</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              From Baguio to Boracay, our systems run at some of the Philippines&apos; most recognized hospitality destinations.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Client grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((client, index) => (
            <AnimateOnScroll key={client.name} delay={index * 60}>
              <div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-300 p-5 flex items-center gap-4 group">
                {/* Logo placeholder */}
                <div
                  className={`w-12 h-12 rounded-xl ${client.color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}
                >
                  <span className="text-white text-sm font-bold">
                    {client.initials}
                  </span>
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-900 text-sm truncate">
                    {client.name}
                  </div>
                  <div className="text-xs text-slate-400 mb-1.5">{client.category}</div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-medium ${
                      solutionBadgeColor[client.solution] ||
                      "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    {client.solution}
                  </span>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Bottom note */}
        <AnimateOnScroll delay={200}>
          <div className="mt-10 text-center">
            <p className="text-sm text-slate-400">
              And more clients across the Philippines trusting RTEAM for their daily operations.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
