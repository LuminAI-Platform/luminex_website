"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import AccraHoursStatus from "@/components/AccraHoursStatus";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

/**
 * Executive closing CTA band displayed at the bottom of the homepage.
 * Pairs live Accra dispatch status with direct web booking and WhatsApp fast-track.
 */
export default function HomeCtaBanner() {
  const { bookings } = SITE_CONFIG.desks;
  const whatsappUrl = `https://wa.me/${bookings.wa}?text=${encodeURIComponent(
    "Hello Luminex Logistics, I would like to schedule a secure document delivery."
  )}`;

  return (
    <section
      aria-label="Schedule a secure delivery"
      className="bg-navy-950 text-white border-t border-navy-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-navy-900/90 via-navy-950 to-navy-900/60 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3 flex-wrap">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-red-400">
                Immediate Dispatch
              </p>
              <span className="text-slate-700" aria-hidden="true">
                •
              </span>
              <AccraHoursStatus variant="dark" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-[-0.025em] leading-[1.2]">
              Ready to dispatch a sensitive document?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[56ch]">
              Schedule a vetted courier pickup online in under a minute with
              mandatory ID verification, or message our Accra dispatch desk
              directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/book"
              onClick={() =>
                trackEvent("cta_click", {
                  location: "home_cta",
                  target: "book",
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-brand-red-500 hover:bg-brand-red-600 text-white font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <span>Schedule Pickup</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "home_cta" })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <MessageSquareText
                className="w-4 h-4 text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>WhatsApp Dispatch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
