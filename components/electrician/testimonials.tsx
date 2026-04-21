"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
const testimonials = [
  {
    name: "James Patterson",
    location: "Manchester",
    text: "Brilliant service! The electrician arrived within 30 minutes and fixed our power outage quickly. Very professional and reasonably priced.",
  },
  {
    name: "Sarah Thompson",
    location: "Birmingham",
    text: "Used SparkElectric for a complete house rewiring. The team was excellent, tidy, and completed the work ahead of schedule. Highly recommend!",
  },
  {
    name: "Michael Davies",
    location: "Leeds",
    text: "Emergency callout at 11pm on a Sunday — they were there in 25 minutes. Can't fault the service. Will definitely use again.",
  },
  {
    name: "Rachel Moore",
    location: "London",
    text: "Had a full EV charger installation done. Clean, efficient and explained everything clearly. Competitive pricing and top-quality workmanship.",
  },
  {
    name: "David Wilson",
    location: "Bristol",
    text: "Safety inspection completed thoroughly. The engineer found an issue we didn't even know about and fixed it on the spot. Excellent peace of mind.",
  },
  {
    name: "Emma Clarke",
    location: "Sheffield",
    text: "Replaced all the sockets and light switches in our new home. Prompt, tidy, and great value. Would absolutely use SparkElectric again.",
  },
];

const CARDS_PER_SLIDE = 3;

const slides = Array.from(
  { length: Math.ceil(testimonials.length / CARDS_PER_SLIDE) },
  (_, i) => testimonials.slice(i * CARDS_PER_SLIDE, (i + 1) * CARDS_PER_SLIDE),
);

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const prev = () => emblaApi?.scrollPrev();

  const next = () => emblaApi?.scrollNext();

  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="bg-white py-10 lg:py-20 overflow-hidden border-t border-zinc-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-4 text-emerald-600 font-bold text-xs uppercase tracking-widest">
              <span className="h-px w-8 bg-emerald-600" />
              Client Reviews
            </div>
            <h2 className="text-h2 font-black tracking-tight text-slate-700 leading-tight">
              Trusted by UK <br />
              <span className="text-emerald-600 italic font-medium">
                Homeowners.
              </span>
            </h2>
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="h-12 w-12 rounded-xl border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="h-12 w-12 rounded-xl border border-zinc-200 flex items-center justify-center hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Slide Area */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] p-3"
              >
                <div className="p-8 rounded-2xl border border-zinc-100 bg-zinc-50 flex flex-col justify-between group hover:border-emerald-200 hover:bg-white transition-all duration-500">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600"
                      />
                    ))}
                  </div>

                  <blockquote className="text-sm font-medium text-zinc-700 mb-8">
                    "{testimonial.text}"
                  </blockquote>

                  <div className="pt-5 border-t border-zinc-100 flex justify-between">
                    <div>
                      <p className="text-sm font-black text-slate-700">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-emerald-600 uppercase">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="mt-12 flex items-center gap-2">
          {Array.from({ length: testimonials.length }).map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? "w-12 bg-emerald-600"
                  : "w-4 bg-zinc-200"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
