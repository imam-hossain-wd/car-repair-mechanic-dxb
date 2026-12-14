"use client";

import {
  Wrench,
  Users,
  Award,
  Clock,
  CheckCircle2,
  ThumbsUp,
  Target,
  Heart,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { SiteConfig } from "@/config/siteConfig";

export function  AboutUs() {
  const {
    brandName = "Car Repair Mechanic Dubai",
    description,
    city = "Dubai",
    country = "UAE",
    displayNumber,
    operatingHours,
  } = SiteConfig;

  // Safely format operatingHours (string | object | array)
  const formatOperatingHours = (value) => {
    if (!value) return "";
    if (typeof value === "string") return value;
    if (typeof value === "object" && !Array.isArray(value)) {
      if (value.day && value.hours) return `${value.day}: ${value.hours}`;
      return value.hours ?? value.day ?? "";
    }
    if (Array.isArray(value)) {
      return value
        .map((item) =>
          typeof item === "string"
            ? item
            : item?.day && item?.hours
              ? `${item.day}: ${item.hours}`
              : item?.hours ?? item?.day ?? ""
        )
        .filter(Boolean)
        .join(" · ");
    }
    return "";
  };

  // ============================================
  // COMPACT DATA
  // ============================================
  const stats = [
    { value: "13+", label: "Years", icon: Award },
    { value: "5K+", label: "Cars Fixed", icon: Wrench },
    { value: "24/7", label: "Support", icon: Clock },
    { value: "100%", label: "Satisfaction", icon: ThumbsUp },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      text: "Premium mobile repairs with 24/7 reliability across Dubai.",
    },
    {
      icon: Heart,
      title: "Our Vision",
      text: "Dubai's most trusted on-demand repair network.",
    },
    {
      icon: Users,
      title: "Our Promise",
      text: "Certified mechanics, genuine parts, full warranty.",
    },
  ];

  const highlights = [
    "Doorstep service",
    "Certified mechanics",
    "Genuine parts + warranty",
    "Transparent pricing",
    "24/7 emergency response",
    "Free inspection",
  ];

  const trustedBrands = ["Bosch", "TRW", "ATE", "Snap-on", "Mobil 1"];

  return (
    <section className="relative overflow-hidden bg-background py-6">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            HEADER + STATS — merged into one compact block
        ========================================== */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          {/* Header (left) */}
          <div>
            {/* <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                About {brandName}
              </span>
            </div> */}

            <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
              Dubai&apos;s Most Trusted{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-md text-transparent">
                Mobile Mechanics
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>

          {/* Stats (right) — inline, compact */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative bg-card px-3 py-3.5 transition-colors hover:bg-primary/[0.04]"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
                    <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                      {stat.value}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </div>
                  <div className="absolute inset-x-3 bottom-0 h-px scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ==========================================
            MAIN CONTENT — tighter 2-column grid
        ========================================== */}
        <div className="mt-8 grid items-start gap-8 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          {/* LEFT: Story + checklist */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Why <span className="text-primary">{brandName}</span>?
              </h3>
              <p className="mt-3 text-md lg:text-lg leading-relaxed text-gray/700">
                Founded to revolutionize car care in Dubai — we bring certified
                mechanic expertise to your home, office, or roadside. With{" "}
                <span className="font-semibold text-foreground">
                  10+ years
                </span>{" "}
                of experience and{" "}
                <span className="font-semibold text-foreground">
                  5,000+ vehicles
                </span>{" "}
                serviced across the UAE, we&apos;re available{" "}
                <span className="font-semibold text-foreground">24/7</span> —
                wherever you are.
              </p>
            </div>

            {/* Compact 2-column checklist */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-6 bg-primary" />
                <h4 className="text-md font-bold uppercase tracking-[0.18em]">
                  What Sets Us Apart
                </h4>
              </div>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-2 text-sm md:text-md text-foreground"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="font-medium text-sm md:text-md">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Compact values — 3 in one card */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="border-b border-border bg-primary/[0.03] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-primary" />
                <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Our Core Principles
                </h4>
              </div>
            </div>

            <div className="divide-y divide-border">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="group relative flex gap-3 px-4 py-3.5 transition-colors hover:bg-primary/[0.02]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary ring-1 ring-inset ring-primary/20 transition-all duration-300 group-hover:bg-primary group-hover:ring-primary">
                      <Icon className="h-4 w-4 text-white transition-colors duration-300 bg-text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <h5 className="text-sm font-semibold text-foreground">
                          {value.title}
                        </h5>
                        <span className="font-mono text-[9px] font-bold text-muted-foreground/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {value.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Certifications row — merged into the same card */}
            <div className="flex items-center gap-2 border-t border-border bg-primary/[0.04] px-4 py-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
              <p className="text-[11px] font-medium text-muted-foreground">
                <span className="font-semibold text-foreground">
                  RTA-certified
                </span>{" "}
                · fully insured
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}