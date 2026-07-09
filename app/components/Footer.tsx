import { Phone, MapPin } from "lucide-react";

const solutions = [
  { label: "RTEAM POS", href: "#solutions" },
  { label: "EasyCheckIn (HMS)", href: "#solutions" },
  { label: "ACCTSYS", href: "#solutions" },
  { label: "MEMSYS", href: "#solutions" },
];

const quickLinks = [
  { label: "About RTEAM", href: "#about" },
  { label: "Why Choose Us", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Our Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

const industries = [
  "Hotels & Resorts",
  "Restaurants",
  "Golf Clubs",
  "Membership Clubs",
  "Hospitality Groups",
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">RT</span>
              </div>
              <span className="font-semibold text-white text-lg">RTEAM</span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Right Technology Enhances Administration and Management. Delivering integrated business systems for the Philippine hospitality industry since 2003.
            </p>
            <div className="space-y-2.5">
              <a
                href="tel:09989960509"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors group"
              >
                <Phone size={14} className="text-blue-500 group-hover:text-blue-400" />
                0998 996 0509
              </a>
              <a
                href="tel:09662063055"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors group"
              >
                <Phone size={14} className="text-blue-500 group-hover:text-blue-400" />
                0966 206 3055
              </a>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={14} className="text-blue-500 shrink-0" />
                Baguio City, Philippines
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Solutions</h4>
            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Company</h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Industries</h4>
            <ul className="space-y-3">
              {industries.map((item) => (
                <li key={item}>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} RTEAM Information Technology Consulting. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Right Technology Enhances Administration and Management
          </p>
        </div>
      </div>
    </footer>
  );
}
