"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Connection",
    description:
      "Submit your request via phone or our digital form. Our dispatch system handles emergency calls with immediate priority.",
  },
  {
    number: "02",
    title: "Quotation",
    description:
      "Receive a comprehensive digital breakdown of the work required. We provide fixed, transparent pricing with no hidden fees.",
  },
  {
    number: "03",
    title: "Expertise",
    description:
      "A certified specialist arrives at your location. We provide real-time updates so you know exactly when to expect us.",
  },
  {
    number: "04",
    title: "Guarantee",
    description:
      "Work is completed to British Standards. We provide an instant digital warranty and a full safety breakdown.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="bg-white py-10 lg:py-15 border-t border-zinc-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        {/* Section Header - Centered & Minimal */}
        <div className="text-start mb-10 lg:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 mb-6 text-emerald-600 font-bold text-xs uppercase tracking-widest">
              <span className="h-px w-8 bg-emerald-600" />
              Professional Workflow
            </div>
            <h2 className="font-black tracking-tight text-slate-700 leading-tight">
              Engineering Excellence <br />
              in Every{" "}
              <span className="text-emerald-600 italic font-medium">
                Spark.
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Steps Grid - Minimalist Horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 lg:gap-x-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Subtle Numeral Background */}
              <div className="absolute -top-12 -left-4 pointer-events-none select-none">
                <span className="text-display font-black text-zinc-50 group-hover:text-emerald-50 transition-colors duration-700 leading-none opacity-80">
                  {step.number}
                </span>
              </div>

              <div className="relative pt-8">
                <h3 className="text-h4 font-bold text-slate-700 mb-6 tracking-tight group-hover:text-emerald-600 transition-colors duration-300">
                  {step.title}
                </h3>

                <div className="h-px w-12 bg-emerald-600 mb-8 transition-all duration-500 group-hover:w-full" />

                <p className="text-sm leading-relaxed text-zinc-500">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicator - Minimalist */}
        <div className="mt-5 lg:mt-10 pt-10 border-t border-zinc-50 text-center">
          <p className="text-xs font-black uppercase tracking-widest text-zinc-300">
            Certified to British Standards BS 7671
          </p>
        </div>
      </div>
    </section>
  );
}
