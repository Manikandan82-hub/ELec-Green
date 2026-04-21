"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Areas", href: "#areas" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.08)] border-b border-slate-200/60 py-0"
          : "bg-transparent border-b border-transparent py-0"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-2">
        {/* Brand - Professional & Minimal */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 transition-transform group-hover:scale-105">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-black text-zinc-900 tracking-tight">
            SparkElectric
          </span>
        </a>

        {/* Desktop Navigation - Minimalist */}
        <div className="hidden items-center gap-10 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xs font-bold uppercase tracking-widest text-zinc-500 transition-colors hover:text-emerald-600"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA - Corporate Style */}
        <div className="hidden lg:block">
          <Button
            asChild
            size="lg"
            className="h-12 px-6 bg-zinc-900 text-white hover:bg-zinc-800 rounded-xl text-sm font-bold transition-all shadow-lg shadow-zinc-100"
          >
            <a href="tel:+441234567890">
              <Phone className="h-4 w-4 mr-2" />
              +44 1234 567 890
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-zinc-50 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-zinc-600" />
          ) : (
            <Menu className="h-6 w-6 text-zinc-600" />
          )}
        </button>
      </nav>

      {/* Mobile Menu - Minimalist Slide-down */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-100 bg-white animate-in slide-in-from-top duration-300">
          <div className="space-y-1 px-4 py-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-4 text-base font-bold text-zinc-600 transition-colors hover:text-emerald-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="pt-8">
              <Button
                asChild
                className="w-full h-14 bg-zinc-900 text-white rounded-xl font-black"
              >
                <a href="tel:+441234567890">
                  <Phone className="h-5 w-5 mr-3" />
                  Call Support
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
