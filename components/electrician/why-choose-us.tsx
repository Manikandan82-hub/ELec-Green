"use client";

import { Clock, BadgeCheck, Banknote, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Clock,
    title: "Rapid Service",
    description: "Most electrical jobs completed within 48 hours of booking.",
  },
  {
    icon: BadgeCheck,
    title: "Fully Certified",
    description: "All specialists are NICIEC certified and background-checked.",
  },
  {
    icon: Banknote,
    title: "Fair Pricing",
    description: "Honest, transparent quotes with zero hidden charges.",
  },
  {
    icon: Rocket,
    title: "Always Available",
    description: "Emergency response units on standby 24/7 across the UK.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-5 lg:py-10 border-t border-zinc-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Premium Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/4] overflow-hidden rounded-3xl shadow-2xl shadow-zinc-200">
              <img
                src="/uk-electrician-professional.png"
                alt="Professional UK Electrician at work"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/20 to-transparent" />
            </div>
          </motion.div>

          {/* Right Column - Brand Story & Features */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 mb-6 text-emerald-600 font-bold text-xs uppercase tracking-widest">
                <span className="h-px w-8 bg-emerald-600" />
                Trusted Excellence
              </div>

              <h2 className="text-h2 font-black tracking-tight text-slate-700 leading-tight mb-8">
                Why UK Homeowners <br />
                Choose{" "}
                <span className="text-emerald-600 italic font-medium">
                  SparkElectric
                </span>
              </h2>

              <p className="text-base text-zinc-500 mb-12 leading-relaxed">
                We bridge the gap between technical complexity and home comfort.
                Our certified specialists deliver engineering excellence with a
                focus on professional integrity, safety, and transparent
                service.
              </p>

              {/* Compact features list */}
              <div className="grid gap-10 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div key={feature.title} className="flex flex-col">
                    <div className="mb-4 h-px w-8 bg-emerald-600/30" />
                    <h3 className="text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-500 font-medium">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
