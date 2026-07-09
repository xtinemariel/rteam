"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const stats: Stat[] = [
  {
    value: 21,
    suffix: "+",
    label: "Years of Experience",
    sublabel: "Serving the Philippine hospitality industry since 2003",
  },
  {
    value: 9,
    suffix: "+",
    label: "Live Client Sites",
    sublabel: "Active deployments across hotels, resorts, and clubs",
  },
  {
    value: 4,
    suffix: "",
    label: "Core Products",
    sublabel: "Covering POS, Hotel, Accounting, and Membership",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section className="py-24 lg:py-32 bg-blue-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(to right, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
            Numbers that tell our story
          </h2>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Two decades of consistent delivery across the Philippine hospitality sector.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-blue-900/50 backdrop-blur-sm px-8 py-10 text-center group hover:bg-white/5 transition-colors duration-300"
            >
              <div className="text-5xl lg:text-6xl font-bold text-white mb-3 tabular-nums">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-lg font-semibold text-blue-100 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-blue-300 leading-relaxed max-w-xs mx-auto">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Hospitality focused badge */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-3 px-5 py-3 bg-white/10 border border-white/20 rounded-full text-white text-sm backdrop-blur-sm">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="font-medium">Hospitality-Focused</span>
            <span className="text-blue-300">·</span>
            <span className="text-blue-200">Philippines-Based</span>
            <span className="text-blue-300">·</span>
            <span className="text-blue-200">Locally Built</span>
          </div>
        </div>
      </div>
    </section>
  );
}
