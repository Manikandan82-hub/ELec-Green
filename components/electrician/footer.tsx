"use client";

import { Zap, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { name: "Services", href: "#services" },
  { name: "How It Works", href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Service Areas", href: "#areas" },
  { name: "Contact Us", href: "#contact" },
];

const services = [
  "Emergency Repairs",
  "Wiring & Rewiring",
  "Switch & Socket Repair",
  "Electrical Installation",
  "Safety Inspections",
  "Commercial Services",
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white pb-5 text-zinc-600 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 group-hover:scale-105 transition-transform">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-h3 font-black text-zinc-900 tracking-tight">
                SparkElectric
              </span>
            </a>
            <p className="text-sm leading-relaxed text-zinc-500">
              Professional UK electrical services available 24/7. Engineering
              safety and reliability into every home and business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-widest text-zinc-900">
              Company
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-zinc-500 transition-colors hover:text-emerald-600"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-widest text-zinc-900">
              Services
            </h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm font-medium text-zinc-500">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-widest text-zinc-900">
              Support
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100">
                  <Phone className="h-4 w-4 text-emerald-600" />
                </div>
                <a
                  href="tel:+441234567890"
                  className="text-sm font-medium text-zinc-500 transition-colors hover:text-emerald-600"
                >
                  +44 1234 567 890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100">
                  <Mail className="h-4 w-4 text-emerald-600" />
                </div>
                <a
                  href="mailto:info@sparkelectric.co.uk"
                  className="text-sm font-medium text-zinc-500 transition-colors hover:text-emerald-600"
                >
                  info@sparkelectric.co.uk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100 mt-1">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-zinc-500">
                  London, United Kingdom
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-zinc-100 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <p className="text-xs font-medium text-zinc-400">
              © {new Date().getFullYear()} SparkElectric. Certified Excellence.
            </p>
            <div className="flex gap-8">
              <a
                href="#"
                className="text-xs font-black text-zinc-400 transition-colors hover:text-zinc-900"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs font-black text-zinc-400 transition-colors hover:text-zinc-900"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
