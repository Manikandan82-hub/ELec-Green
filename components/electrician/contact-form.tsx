"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";

const services = [
  "Emergency Repair",
  "Wiring & Rewiring",
  "Switch & Socket Repair",
  "Electrical Installation",
  "Safety Inspection",
  "Other",
];

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you would send this to an API
  };

  return (
    <section
      id="contact"
      className="bg-white py-10 lg:py-20 border-t border-zinc-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-2">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-emerald-600 font-bold text-xs uppercase tracking-widest">
            <span className="h-px w-8 bg-emerald-600" />
            Contact Inquiry
          </div>
          <h2 className="text-h2 font-black tracking-tight text-slate-700 leading-tight">
            Let&apos;s Discuss <br />
            Your{" "}
            <span className="text-emerald-600 italic font-medium">
              Project.
            </span>
          </h2>
        </div>

        {/* 2-Column Grid — matches all other sections */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* Left — Emerald Brand Card (2/5) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 bg-emerald-600 relative overflow-hidden rounded-3xl flex flex-col justify-between p-10"
          >
            {/* Decorative circles */}
            <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-emerald-500 opacity-40" />
            <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-emerald-700 opacity-30" />

            {/* Top: Heading */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-8 text-emerald-200 font-bold text-xs uppercase tracking-widest">
                <span className="h-px w-8 bg-emerald-400" />
                Get In Touch
              </div>
              <h3 className="text-h2 font-black tracking-tight text-white leading-tight">
                Ready to Help
                <br />
                <span className="text-emerald-200 italic font-medium">
                  24/7.
                </span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-emerald-100 max-w-xs">
                Whether it&apos;s an emergency or a full installation — our
                certified team responds fast.
              </p>
            </div>

            {/* Bottom: Contact Details */}
            <div className="relative z-10 space-y-4 mt-10">
              <a
                href="tel:+441234567890"
                className="flex items-center gap-3 group"
              >
                <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300 flex-shrink-0">
                  <Phone className="h-4 w-4 text-white group-hover:text-emerald-600 transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
                    Emergency Line
                  </p>
                  <span className="text-sm font-bold text-white">
                    +44 1234 567 890
                  </span>
                </div>
              </a>

              <a
                href="mailto:info@sparkelectric.co.uk"
                className="flex items-center gap-3 group"
              >
                <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300 flex-shrink-0">
                  <Mail className="h-4 w-4 text-white group-hover:text-emerald-600 transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
                    Email
                  </p>
                  <span className="text-sm font-bold text-white">
                    info@sparkelectric.co.uk
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
                    Office
                  </p>
                  <span className="text-sm font-bold text-white">
                    London, United Kingdom
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-emerald-300 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-widest text-emerald-200">
                  Available 24/7
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right — Clean Form (3/5) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 flex flex-col justify-center"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="mx-auto h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center mb-8">
                  <Zap className="h-10 w-10 text-emerald-600" />
                </div>
                <h3 className="text-h3 font-black text-slate-700 mb-4">
                  Inquiry Received
                </h3>
                <p className="text-base text-zinc-500 leading-relaxed max-w-xs mx-auto">
                  Thank you for reaching out. A specialist will contact you
                  shortly.
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="link"
                  className="mt-8 text-emerald-600 font-bold"
                >
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <div className="lg:pl-10">
                <div className="mb-10">
                  <p className="text-h3 font-black text-slate-700 tracking-tight">
                    Send us a message
                  </p>
                  <p className="mt-2 text-sm text-zinc-400">
                    We respond within 24 hours, 7 days a week.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-xs font-black uppercase tracking-widest text-zinc-400"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="h-12 border-zinc-100 bg-zinc-50 focus:bg-white focus:ring-emerald-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-xs font-black uppercase tracking-widest text-zinc-400"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+44 7123 456789"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        className="h-12 border-zinc-100 bg-zinc-50 focus:bg-white focus:ring-emerald-500 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="service"
                      className="text-xs font-black uppercase tracking-widest text-zinc-400"
                    >
                      Service Required
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData({ ...formData, service: value })
                      }
                    >
                      <SelectTrigger
                        id="service"
                        className="h-12 border-zinc-100 bg-zinc-50 focus:bg-white rounded-xl"
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-xs font-black uppercase tracking-widest text-zinc-400"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your electrical needs..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={4}
                      className="resize-none border-zinc-100 bg-zinc-50 focus:bg-white focus:ring-emerald-500 rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-14 w-full gap-3 bg-emerald-600 text-white hover:bg-emerald-700 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-200"
                  >
                    <Send className="h-4 w-4" />
                    Submit Request
                  </Button>

                  <p className="text-xs text-zinc-400 text-center">
                    By submitting, you agree to our privacy policy.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
