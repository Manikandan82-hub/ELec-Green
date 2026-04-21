"use client";

import { Cable, ToggleLeft, Plug, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Cable,
    title: "Full Rewiring",
    description:
      "Comprehensive home and commercial rewiring services by certified technicians.",
  },
  {
    icon: ToggleLeft,
    title: "Switch & Socket",
    description:
      "Precision installation and repair of all electrical switches and power outlets.",
  },
  {
    icon: Plug,
    title: "System Install",
    description:
      "Expert setup of new electrical systems, lighting fixtures, and appliances.",
  },
  {
    icon: Zap,
    title: "Emergency Care",
    description:
      "24/7 priority emergency response for critical electrical failures.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-10 lg:py-15 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        {/* Section Header - Minimalist */}
        <div className="mb-8 lg:mb-15">
          <div className="inline-flex items-center gap-2 mb-4 text-emerald-600 font-bold text-xs uppercase tracking-widest">
            <span className="h-px w-8 bg-emerald-600" />
            Our Expertise
          </div>
          <h2 className="text-h2 font-black tracking-tight text-slate-700 leading-tight">
            Professional <br />
            <span className="text-emerald-600 italic font-medium">
              Electrical
            </span>{" "}
            Solutions
          </h2>
        </div>

        {/* Services Grid - Minimalist Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-white border border-zinc-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-500"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-50 group-hover:bg-emerald-50 transition-colors">
                  <Icon className="h-6 w-6 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
                </div>
                <h3 className="text-h4 font-bold text-slate-700 mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
