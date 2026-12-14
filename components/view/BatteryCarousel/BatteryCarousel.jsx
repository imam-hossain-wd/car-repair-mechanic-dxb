"use client";

import Image from "next/image";
import { Phone, Shield, Clock, CheckCircle2, ArrowUpRight, Battery } from "lucide-react";
import { batteryBrands } from "@/utils/assets";
import { SiteConfig } from "@/config/siteConfig";

const {
  acDelco,
  amaron,
  bosch,
  duracell,
  energizer,
  exide,
  fiamm,
  forgo,
  globatt,
  infinity,
  jpc,
  kays,
  metro,
  optimaBlue,
  optimaRed,
  optimaYellow,
  panasonic,
  sbk,
  seban,
  solite,
  tuflong,
  varta,
  zeetex,
} = batteryBrands;

const batteries = [
  { id: 1, name: "AC Delco", image: acDelco },
  { id: 2, name: "Amaron", image: amaron },
  { id: 3, name: "Exide", image: exide },
  { id: 4, name: "Bosch", image: bosch },
  { id: 5, name: "Varta", image: varta },
  { id: 6, name: "Solite", image: solite },
  { id: 7, name: "Panasonic", image: panasonic },
  { id: 8, name: "Seban", image: seban },
  { id: 9, name: "Duracell", image: duracell },
  { id: 10, name: "Energizer", image: energizer },
  { id: 11, name: "Fiamm", image: fiamm },
  { id: 12, name: "Forgo", image: forgo },
  { id: 13, name: "Globatt", image: globatt },
  { id: 14, name: "Infinity", image: infinity },
  { id: 15, name: "JPC", image: jpc },
  { id: 16, name: "Kays", image: kays },
  { id: 17, name: "Metro", image: metro },
  { id: 18, name: "SBK", image: sbk },
  { id: 19, name: "Tuflong", image: tuflong },
  { id: 20, name: "Zeetex", image: zeetex },
];

// Split into two rows for opposite-direction marquee
const row1 = batteries.slice(0, Math.ceil(batteries.length / 2));
const row2 = batteries.slice(Math.ceil(batteries.length / 2));

export function BatteryCarousel() {
  const { phone = "+971500000000", city = "Dubai" } = SiteConfig || {};

  return (
    <section className="relative overflow-hidden bg-background py-8">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            HEADER — editorial
        ========================================== */}
        <div className="mx-auto mb-8 max-w-3xl text-center">
          {/* <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
            <Battery className="h-3 w-3 text-primary" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              Genuine Batteries
            </span>
          </div> */}

          <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[46px]">
            100% Genuine Car Batteries,
            <br />
            <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              delivered in 30 minutes.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            From Amaron and Solite to Varta and Bosch — official manufacturer
            batteries installed at your doorstep across {city}.
          </p>
        </div>

        {/* ==========================================
            MARQUEE — two rows, opposite directions
        ========================================== */}
        <div className="relative">

          {/* Row 1 — scroll left */}
          <div className="group flex overflow-hidden py-2">
            <div className="flex shrink-0 animate-marquee-left gap-3 pr-3 group-hover:[animation-play-state:paused]">
              {[...row1, ...row1].map((battery, i) => (
                <BrandTile key={`r1-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
            <div
              className="flex shrink-0 animate-marquee-left gap-3 pr-3 group-hover:[animation-play-state:paused]"
              aria-hidden="true"
            >
              {[...row1, ...row1].map((battery, i) => (
                <BrandTile key={`r1b-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
          </div>

          {/* Row 2 — scroll right */}
          <div className="group mt-3 flex overflow-hidden py-2">
            <div className="flex shrink-0 animate-marquee-right gap-3 pr-3 group-hover:[animation-play-state:paused]">
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
            <div
              className="flex shrink-0 animate-marquee-right gap-3 pr-3 group-hover:[animation-play-state:paused]"
              aria-hidden="true"
            >
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2b-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Brand Tile
// ============================================
function BrandTile({ battery }) {
  return (
    <div className="group/tile relative flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-border bg-card p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 sm:h-28 sm:w-28">
      <div className="relative h-full w-full">
        <Image
          src={battery.image}
          alt={`${battery.name} car battery`}
          fill
          quality={75}
          className="object-contain  transition-all duration-500 group-hover/group-hover/tile:scale-105"
          sizes="112px"
        />
      </div>
      {/* Brand name label on hover */}
        <div className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background opacity-10  0 transition-opacity group-hover/tile:opacity-100">
            {battery.name}
        </div>
    </div>
  );
}