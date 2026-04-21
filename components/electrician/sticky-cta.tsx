"use client";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StickyCTA() {
  return (
    <>
      {/* Floating Action Button - Clean Professional */}
      <a
        href="tel:+441234567890"
        className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-white shadow-2xl transition-transform hover:scale-110 lg:bottom-12 lg:right-12 lg:h-16 lg:w-16"
        aria-label="Direct Phone Line"
      >
        <Phone className="h-6 w-6 lg:h-7 lg:w-7" />
      </a>

      {/* Mobile Bottom Bar - Ultra Minimal */}
      {/* <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-100 bg-white/90 backdrop-blur-lg p-4 lg:hidden">
        <div className="flex gap-4">
          <Button
            asChild
            size="lg"
            className="h-14 flex-1 gap-2 bg-zinc-900 text-white rounded-xl font-bold shadow-lg shadow-zinc-200"
          >
            <a href="tel:+441234567890">
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 flex-1 gap-2 border-zinc-200 text-zinc-900 rounded-xl font-bold"
          >
            <a href="mailto:info@sparkelectric.co.uk">
              <MessageCircle className="h-5 w-5" />
              Email Us
            </a>
          </Button>
        </div>
      </div> */}
    </>
  );
}
