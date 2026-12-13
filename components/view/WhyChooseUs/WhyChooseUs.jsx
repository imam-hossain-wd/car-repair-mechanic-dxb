"use client";

import {
  Zap,
  Shield,
  Clock,
  ThumbsUp,
  Award,
  Truck,
  Users,
  BadgeCheck,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { SiteConfig } from "@/config/siteConfig";
import Link from "next/link";

export function WhyChooseUs() {
  const {
    brandName = "Car Repair Mechanic",
    city = "Dubai",
    phone = "+971500000000",
  } = SiteConfig || {};

  const reasons = [
    {
      icon: Zap,
      title: "Rapid Response",
      description: "5–15 min arrival",
      tag: "FASTEST",
    },
    {
      icon: Shield,
      title: "Certified Experts",
      description: "5+ yrs experience",
      tag: "LICENSED",
    },
    {
      icon: Clock,
      title: "24/7 Available",
      description: "Day or night",
      tag: "365 DAYS",
    },
    {
      icon: BadgeCheck,
      title: "Warranty Backed",
      description: "12-month guarantee",
      tag: "GUARANTEED",
    },
    {
      icon: Truck,
      title: "Doorstep Service",
      description: "We come to you",
      tag: "ON-SITE",
    },
    {
      icon: ThumbsUp,
      title: "Top Rated",
      description: "4.9/5 · 5,000+ reviews",
      tag: "TRUSTED",
    },
  ];

  const quickFacts = [
    { label: "Arrival", value: "5–15m", icon: Clock },
    { label: "Rating", value: "4.9/5", icon: Award },
    { label: "Cars Fixed", value: "5K+", icon: Users },
    { label: "Warranty", value: "12mo", icon: Shield },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: brandName,
    areaServed: city,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "5000",
    },
  };

  return (
    <section
      className="relative overflow-hidden bg-background py-10"
      aria-label="Why Choose Our Mobile Car Repair Services"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            HEADER — 3-column: title | metrics | CTA
        ========================================== */}
        <div className="mb-8 grid items-center gap-6 lg:mb-10 lg:grid-cols-[1.3fr_1.1fr_auto]">
          {/* Left: Title + eyebrow */}
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Dubai&apos;s{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Fastest Mobile Mechanics
              </span>
            </h2>
          </div>

          {/* Middle: Compact metrics ribbon */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="group bg-card px-2.5 py-2.5 transition-colors hover:bg-primary/[0.04]"
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-3 w-3 text-primary" strokeWidth={2.5} />
                    <span className="font-heading text-sm font-bold tracking-tight text-foreground">
                      {fact.value}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {fact.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Compact CTA */}
          <Link
            href={SiteConfig?.numberCallLink}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Call Now</span>
            <span className="sm:hidden">Call</span>
          </Link>
        </div>

        {/* ==========================================
            6 CARDS — single row on desktop, dense design
        ========================================== */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article
                key={reason.title}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10"
              >
                {/* Icon */}
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary ring-1 ring-inset ring-primary/20 transition-all duration-300 group-hover:bg-primary group-hover:ring-primary">
                  <Icon
                    className="h-4 w-4 text-white transition-colors duration-300 group-hover:text-primary-foreground"
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-3 font-heading text-sm font-semibold leading-tight tracking-tight text-foreground">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-[12px] leading-snug text-gray-800">
                  {reason.description}
                </p>

                {/* Tiny tag */}
                <span className="mt-2 inline-block font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-primary transition-colors group-hover:text-primary">
                  {reason.tag}
                </span>

                {/* Bottom shimmer */}
                <div className="absolute inset-x-3 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            );
          })}
        </div>

                {/* ==========================================
            SUMMARY — bullet-point value statement
        ========================================== */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            {/* Left: Heading + bullets */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-8 bg-primary" />
                <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  In Short
                </h3>
              </div>

              <p className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                Why {city} drivers choose{" "}
                <span className="text-primary">{brandName}</span>:
              </p>

              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {[
                  "5–15 minute on-site arrival across Dubai",
                  "RTA-certified mechanics · 5+ years experience",
                  "24/7 emergency availability, 365 days a year",
                  "Genuine parts with up to 12-month warranty",
                  "Transparent pricing — no hidden charges",
                  "4.9/5 rating from 5,000+ verified customers",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="font-medium leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Micro-CTA card */}
            <div className="rounded-xl border border-primary/20 bg-primary/[0.04] p-5 lg:min-w-[200px] lg:text-center">
              <div className="flex items-center gap-2 lg:flex-col">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="lg:mt-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Available 24/7
                  </p>
                  <p className="mt-0.5 font-heading text-base font-bold tracking-tight text-foreground">
                    {SiteConfig?.displayNumber}
                  </p>
                </div>
              </div>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
              >
                Call Now
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}