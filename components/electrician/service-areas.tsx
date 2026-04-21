"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const areas = [
  "Central London",
  "Manchester City",
  "Greater Birmingham",
  "North Bristol",
  "East Liverpool",
  "South Sheffield",
  "West Leeds",
  "Central Glasgow",
];

export function ServiceAreas() {
  return (
    <section
      id="areas"
      className="bg-zinc-50/50 py-24 lg:py-20 border-t border-zinc-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Minimalist Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-2xl shadow-zinc-200">
              <iframe
                title="Service Area Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540422241538!2d-0.12775829999999997!3d51.5073509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604c38c8cd1d9%3A0x2db489e248b941!2sLondon!5e0!3m2!1sen!2suk!4v1713580000000!5m2!1sen!2suk"
                className="h-full w-full rounded-2xl filter grayscale contrast-[1.1] brightness-[1.05]"
                allowFullScreen
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
            </div>
          </motion.div>

          {/* Right Column - Coverage Details */}
          <div>
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 mb-6 text-emerald-600 font-bold text-xs uppercase tracking-widest">
                <span className="h-px w-8 bg-emerald-600" />
                Coverage Network
              </div>

              <h2 className="text-h1 font-black tracking-tight text-slate-700 leading-tight mb-8">
                Professional Coverage <br />
                <span className="text-emerald-600 italic font-medium">
                  Across
                </span>{" "}
                the UK
              </h2>

              <p className="text-base text-zinc-500 mb-12 leading-relaxed">
                We maintain a strategic network of certified specialists to
                ensure rapid response times in all major metropolitan areas. Our
                engineers are localized to provide expert support within
                minutes.
              </p>

              {/* Areas Grid - Compact 2 Column */}
              <div className="grid grid-cols-2 gap-4">
                {areas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="h-6 w-6 rounded-full bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-300">
                      <MapPin className="h-3 w-3 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span className="text-sm font-bold text-zinc-600 group-hover:text-zinc-900 transition-colors">
                      {area}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Trust Indicator */}
              <div className="mt-12 pt-8 border-t border-zinc-100 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-white bg-zinc-100 overflow-hidden"
                    >
                      <img
                        src={`https://i.pravatar.cc/100?u=${i}`}
                        alt="User"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs font-bold text-zinc-400">
                  Trusted by <span className="text-zinc-900">500+</span>{" "}
                  Homeowners this month
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
