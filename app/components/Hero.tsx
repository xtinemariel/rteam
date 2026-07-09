import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white pt-16">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(to right, #1e3a8a 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-emerald-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-4rem)]">
          {/* Left: Content */}
          <div className="flex flex-col justify-center py-20 lg:py-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-blue-800 text-xs font-medium mb-8 w-fit animate-fade-in">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              21+ Years of Hospitality Technology
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-6 animate-fade-in-up">
              Reliable Business{" "}
              <span className="text-blue-900">Systems Built</span>{" "}
              <br className="hidden sm:block" />
              for Hospitality
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-slate-500 leading-relaxed max-w-xl mb-10 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              From hotel management and restaurant POS to accounting and
              membership systems — RTEAM delivers integrated, localized software
              solutions trusted by leading hospitality businesses across the
              Philippines.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5 text-sm"
              >
                Contact Us
                <ArrowRight size={16} />
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-900 font-medium rounded-xl transition-all duration-200 hover:shadow-md text-sm"
              >
                Our Solutions
              </a>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-slate-100 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div>
                <div className="text-2xl font-bold text-slate-900">21+</div>
                <div className="text-xs text-slate-500 mt-0.5">Years Experience</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">100+</div>
                <div className="text-xs text-slate-500 mt-0.5">Implementations</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">4</div>
                <div className="text-xs text-slate-500 mt-0.5">Core Products</div>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="hidden lg:flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <HeroIllustration />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 animate-bounce">
        <span className="text-xs font-medium tracking-widest uppercase opacity-60">Scroll</span>
        <ChevronDown size={18} />
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg">
      {/* Main card */}
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-6 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-xs text-slate-500 font-medium">EasyCheckIn</div>
            <div className="text-sm font-semibold text-slate-900 mt-0.5">Hotel Dashboard</div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs text-slate-500">Live</span>
          </div>
        </div>

        {/* Room grid */}
        <div className="grid grid-cols-5 gap-2 mb-5">
          {[
            { num: "101", status: "occupied" },
            { num: "102", status: "available" },
            { num: "103", status: "available" },
            { num: "104", status: "occupied" },
            { num: "105", status: "cleaning" },
            { num: "201", status: "available" },
            { num: "202", status: "occupied" },
            { num: "203", status: "available" },
            { num: "204", status: "available" },
            { num: "205", status: "occupied" },
          ].map((room) => (
            <div
              key={room.num}
              className={`rounded-lg p-2 text-center text-xs font-medium ${
                room.status === "occupied"
                  ? "bg-blue-900 text-white"
                  : room.status === "cleaning"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
              }`}
            >
              {room.num}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mb-5 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-blue-900" />
            <span className="text-slate-500">Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-emerald-100 border border-emerald-300" />
            <span className="text-slate-500">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-amber-100" />
            <span className="text-slate-500">Cleaning</span>
          </div>
        </div>

        {/* Revenue bar */}
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-600">Today&apos;s Revenue</span>
            <span className="text-xs font-bold text-emerald-600">↑ 12.4%</span>
          </div>
          <div className="text-xl font-bold text-slate-900 mb-3">₱ 48,250</div>
          <div className="flex gap-1 h-10 items-end">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-blue-900 opacity-80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating POS card */}
      <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl border border-slate-200 p-4 w-44 z-20">
        <div className="text-xs text-slate-500 font-medium mb-2">RTEAM POS</div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-800">Order #1042</div>
            <div className="text-xs text-emerald-600 font-medium">Paid</div>
          </div>
        </div>
        <div className="text-sm font-bold text-slate-900">₱ 2,340</div>
      </div>

      {/* Floating membership card */}
      <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl border border-slate-200 p-4 w-48 z-20">
        <div className="text-xs text-slate-500 font-medium mb-2">MEMSYS</div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-800">Active Members</div>
            <div className="text-lg font-bold text-blue-900">1,248</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <span className="text-blue-900 text-base">♦</span>
          </div>
        </div>
      </div>
    </div>
  );
}
