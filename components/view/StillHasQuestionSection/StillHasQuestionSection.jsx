"use client";

import { SiteConfig } from "@/config/siteConfig";
import { Mail, MessageCircle, Phone, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function StillHasQuestionSection() {
  const { displayNumber = "+971 56 831 6301", whatsappCallLink } = SiteConfig || {};
  const telHref = `tel:${displayNumber.replace(/\s/g, "")}`;

  return (
    <section className="relative overflow-hidden bg-background py-10 sm:py-12">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-56 w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Card with gradient border */}
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
          {/* Gradient top accent */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
            aria-hidden="true"
          />

          {/* Corner crop marks */}
          <div
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          >
            <div className="absolute left-0 top-0 h-px w-2 bg-primary" />
            <div className="absolute left-0 top-0 h-2 w-px bg-primary" />
          </div>
          <div
            className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          >
            <div className="absolute right-0 bottom-0 h-px w-2 bg-primary" />
            <div className="absolute right-0 bottom-0 h-2 w-px bg-primary" />
          </div>

          {/* Main content — 2-column on desktop */}
          <div className="relative grid items-center gap-6 sm:grid-cols-[1.4fr_1fr] sm:gap-8">
            {/* Left: Copy */}
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Still have questions?
                </span>
              </div>

              <h2 className="font-heading text-2xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                Talk to a certified mechanic{" "}
                <span className="text-primary">in under 60 seconds.</span>
              </h2>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-700 sm:text-base">
                Our team is on standby 24/7 — no waiting, no bots, just real
                people who can diagnose your car over the phone.
              </p>

              {/* Trust signals inline */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-700">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  <span>24/7 availability</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  <span>Certified mechanics</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span>Avg. 60s response</span>
                </div>
              </div>
            </div>

            {/* Right: CTA stack */}
            <div className="flex flex-col gap-2.5">
              <Link
                href={telHref}
                className="group/btn relative inline-flex items-center justify-between gap-3 overflow-hidden rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
              >
                {/* Shine sweep */}
                <span
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                  aria-hidden="true"
                />
                <span className="relative flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Call {displayNumber}
                </span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>

              {whatsappCallLink && (
                <Link
                  href={whatsappCallLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/wa relative inline-flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-emerald-500/[0.04]"
                >
                  <span className="relative flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/10">
                      <MessageCircle className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    </span>
                    WhatsApp us
                  </span>
                  <ArrowUpRight className="relative h-4 w-4 text-muted-foreground transition-all group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5 group-hover/wa:text-emerald-600 dark:group-hover/wa:text-emerald-400" />
                </Link>
              )}
            </div>
          </div>

          {/* Bottom shimmer on hover */}
          <div
            className="absolute inset-x-6 bottom-0 h-px scale-x-100 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}