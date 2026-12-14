"use client";

import onsite from "../../../assets/onsite.jpeg";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteConfig } from "@/config/siteConfig";

export function MobileMechanicDubai() {
  const {
    displayNumber = "+971 56 831 6301",
    city = "Dubai",
    brandName = "Car Repair Mechanic Dubai",
  } = SiteConfig || {};

  const telHref = `tel:${displayNumber.replace(/\s/g, "")}`;

  // 8 short bullet points — scannable & complete
  const keyPoints = [
    "Fast 5–15 min response",
    "24/7 emergency roadside assistance",
    "On-site mobile mechanic",
    "Certified & experienced technicians",
    "Genuine parts with warranty",
    "All Dubai areas covered",
    "Transparent upfront pricing",
    "Eco-friendly waste disposal",
  ];

  return (
    <section className="relative overflow-hidden bg-background py-8">
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-72 w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* ==========================================
              LEFT — Image with overlays
          ========================================== */}
          <div className="relative">
            {/* Ambient glow behind image */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[calc(var(--radius-2xl)+8px)] bg-gradient-to-br from-primary/20 via-transparent to-primary/10 opacity-60 blur-2xl"
              aria-hidden="true"
            />

            {/* Image container */}
            <div className="group relative aspect-[4/4] overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src={onsite}
                alt={`${brandName} — mobile mechanic service in ${city}`}
                fill
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                priority
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Corner crop marks */}
              <div
                className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-white/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute left-3 bottom-3 h-5 w-5 border-l-2 border-b-2 border-white/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* ==========================================
              RIGHT — Copy + Key Points + CTA
          ========================================== */}
          <div>
            {/* Headline */}
            <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
              Dubai&apos;s 24/7{" "}
              <span className="text-primary">onsite mobile mechanic</span> at
              your doorstep.
            </h2>

            {/* Paragraph */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-800">
              When your car breaks down, every minute matters. Our certified
              mobile mechanics arrive at your home, office, or roadside location
              anywhere in Dubai usually within 5 to 15 minutes fully equipped
              with professional diagnostic tools, genuine replacement parts, and
              the hands-on expertise to fix most problems on the spot. Whether
              it's a dead battery, a flat tyre, a failing alternator, an engine
              warning light, a broken AC, or a starter that won't turn over, we
              handle it all 24 hours a day, 7 days a week, 365 days a year. No
              towing. No workshop queues. No hidden charges. Just fast,
              reliable, onsite car repair in Dubai delivered by Qualified
              technicians and backed by a 12-month service warranty.
            </p>

            {/* Key points — 2-column checkmark list */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                  />
                  <span className="font-medium leading-snug">{point}</span>
                </li>
              ))}
            </ul>

            {/* Bottom trust line */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span>No call-out fee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span>Upfront pricing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span>12-month warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
