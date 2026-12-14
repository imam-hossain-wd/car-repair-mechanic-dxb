"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Phone, ArrowUpRight, Car, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { brandsImages } from "@/utils/assets";
import { SiteConfig } from "@/config/siteConfig";

// ============================================
// DATA — computed once at module scope
// ============================================
const TABS = [
  { id: "american", label: "American", flag: "🇺🇸", brands: brandsImages.americanbrands || {} },
  { id: "british", label: "British", flag: "🇬🇧", brands: brandsImages.britishbrands || {} },
  { id: "japanese", label: "Japanese", flag: "🇯🇵", brands: brandsImages.japanesebrands || {} },
  { id: "french", label: "French", flag: "🇫🇷", brands: brandsImages.frenchbrands || {} },
  { id: "other", label: "Other", flag: "🌍", brands: brandsImages.otherbrands || {} },
];

const TOTAL_BRANDS = TABS.reduce(
  (sum, tab) => sum + Object.keys(tab.brands).length,
  0
);

export default function BrandsWeService() {
  const { phone = "+971500000000", city = "Dubai" } = SiteConfig || {};
  const [activeTab, setActiveTab] = useState("american");

  const activeTabData = TABS.find((tab) => tab.id === activeTab) || TABS[0];
  const brands = Object.entries(activeTabData.brands).map(([name, logo]) => ({
    name,
    logo,
    category: activeTabData.id,
  }));

  return (
    <section className="relative overflow-hidden bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            HEADER — single line + inline CTA
        ========================================== */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground ">
                Car brands we serve in{" "}
                <span className="text-primary">{city}</span>
              </h2>
              <p className=" text-xs md:text-sm text-muted-foreground">
                {TOTAL_BRANDS}+ manufacturers · 24/7 mobile service
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================
            MASTER-DETAIL — rail + panel
        ========================================== */}
        <div className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-6">
          {/* ---------- Rail ---------- */}
          <aside className="lg:sticky lg:top-4 lg:self-start">
            <div
              className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0"
              role="tablist"
              aria-label="Car brand categories"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const count = Object.keys(tab.brands).length;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    role="tab"
                    aria-selected={isActive}
                    className={cn(
                      "group flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-all duration-200 lg:w-full",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                        : "text-foreground hover:bg-muted/60"
                    )}
                  >
                    <span className="text-sm leading-none">{tab.flag}</span>
                    <span className="flex-1 text-xs font-semibold">{tab.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                    {isActive && (
                      <ChevronRight className="h-3 w-3 opacity-60" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ---------- Panel ---------- */}
          <div className="min-w-0 overflow-hidden rounded-xl">

            {/* Brand grid — all uniform, compact */}
            <div key={activeTab} className="animate-fade-in p-3.5">
              {brands.length > 0 ? (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
                  {brands.map((brand) => (
                    <BrandTile
                      key={`${brand.category}-${brand.name}`}
                      brand={brand}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-xs text-muted-foreground">
                    No brands in this category yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Brand Tile — compact uniform
// ============================================
function BrandTile({ brand }) {
  return (
    <div className="group relative flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/[0.03]">
      <div className="relative flex h-12 w-full items-center justify-center">
        <Image
          src={brand.logo}
          alt={`${brand.name} repair service Dubai`}
          fill
          quality={75}
          sizes="(max-width: 640px) 25vw, 12vw"
          className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <span className="line-clamp-1 text-center text-[9px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary">
        {brand.name}
      </span>
    </div>
  );
}