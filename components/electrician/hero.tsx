"use client";

import { Phone, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] pt-22 pb-16 lg:pt-30 lg:pb-12">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-emerald-400/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-sky-400/5 blur-[100px] pointer-events-none" />
        {/* Subtle texture/noise if wanted, keeping it clean for now */}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 flex flex-col items-start"
          >
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/50 border border-emerald-200/50 mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-emerald-800">
                UK's #1 Rated Electricians
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-[3.25rem] font-black tracking-tight text-slate-800 leading-[1.05]">
              Reliable Solutions <br />
              <div className="relative inline-block mt-2">
                <span className="relative z-10 text-white px-4 py-1 italic text-5xl sm:text-6xl lg:text-[4.25rem]">
                  Expertly
                </span>
                <div className="absolute inset-0 bg-emerald-600 rounded-xl -rotate-2 scale-105 transition-transform duration-300 hover:rotate-0" />
              </div>{" "}
              <span className="mt-2 block sm:inline">Delivered.</span>
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-zinc-500 max-w-lg font-medium">
              Professional electrical installations and 24/7 emergency support
              across the UK. Certified excellence for your home and business.
            </p>

            {/* Call To Actions */}
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center gap-4 w-full">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-2 py-4 h-auto text-base font-bold shadow-xl shadow-emerald-900/20 transition-all hover:scale-105 hover:-translate-y-1 group"
              >
                Get a Free Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto rounded-lg px-2 py-4 h-auto text-sm font-bold border-zinc-200 bg-white hover:bg-zinc-50 hover:text-emerald-700 transition-all shadow-sm group"
              >
                <Phone className="mr-2 h-5 w-5 text-emerald-600 group-hover:animate-bounce" />
                Emergency Call
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 pt-8 border-t border-zinc-200/60 w-full">
              {[
                { text: "NICEIC Certified", icon: ShieldCheck },
                { text: "Trustpilot 5.0", icon: Star },
                { text: "24/7 UK Emergency", icon: Phone },
              ].map((item, i) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 group cursor-default"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 group-hover:bg-emerald-600 transition-colors duration-300">
                    <item.icon className="h-3.5 w-3.5 text-emerald-700 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-slate-800 transition-colors">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full flex items-center justify-center lg:justify-end mt-5 lg:mt-0"
          >
            {/* The Main Image Mask */}
            <div className="relative w-full aspect-[4/5] sm:aspect-square lg:h-[550px] lg:w-[80%] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-emerald-900/15 border-[10px] border-white group">
              <Image
                src="/hero-premium.png"
                alt="Professional UK Electrician"
                sizes="(max-width: 768px) 100vw, 50vw"
                fill
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 via-transparent to-transparent opacity-80" />
            </div>

            {/* Decorative Dots Pattern Background */}
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-[radial-gradient(#10b981_2.5px,transparent_2.5px)] [background-size:20px_20px] opacity-20 -z-10" />
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[radial-gradient(#10b981_2.5px,transparent_2.5px)] [background-size:20px_20px] opacity-20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
