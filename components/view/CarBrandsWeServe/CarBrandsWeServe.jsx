// "use client";

// import { useState } from "react";
// import { CheckCircle2, Star, ArrowUpRight, Phone, ChevronRight } from "lucide-react";
// import { SiteConfig } from "@/config/siteConfig";
// import { carBrands } from "@/data/carBrands";

// // ============================================
// // DATA
// // ============================================
// const allBrands = Object.values(carBrands).flat();
// const totalBrands = allBrands.length;

// const categories = [
//   { id: "japanese", label: "Japanese", region: "Japan", flag: "🇯🇵" },
//   { id: "german", label: "German", region: "Germany", flag: "🇩🇪" },
//   { id: "american", label: "American", region: "USA", flag: "🇺🇸" },
//   { id: "korean", label: "Korean", region: "Korea", flag: "🇰🇷" },
//   { id: "european", label: "European", region: "Europe", flag: "🇪🇺" },
//   { id: "chinese", label: "Chinese", region: "China", flag: "🇨🇳" },
// ];

// export function CarBrandsWeServe() {
//   const { phone = "+971500000000", city = "Dubai" } = SiteConfig || {};
//   const [activeTab, setActiveTab] = useState("japanese");

//   const currentBrands = carBrands[activeTab] || [];
//   const currentCategory = categories.find((c) => c.id === activeTab);
//   const popularCount = currentBrands.filter((b) => b.popular).length;

//   return (
//     <section className="relative overflow-hidden bg-background py-8">
//       {/* Ambient background */}
//       <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
//         <div className="absolute left-1/2 top-0 h-72 w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
//         <div
//           className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//           }}
//         />
//       </div>

//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* ==========================================
//             HEADER — editorial, left-aligned, large
//         ========================================== */}
//         <div className="mb-12 grid items-end gap-8 lg:mb-16 lg:grid-cols-[1.5fr_1fr]">
//           <div>
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
//               <span className="h-1.5 w-1.5 rounded-full bg-primary" />
//               <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
//                 Coverage
//               </span>
//             </div>

//             <h2 className="font-heading text-3xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:text-[52px]">
//               Service for{" "}
//               <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
//                 every make
//               </span>
//               <br />
//               on {city}&apos;s roads.
//             </h2>

//             <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
//               From everyday sedans to luxury imports — our certified technicians
//               carry the tools, parts, and expertise to service them all, wherever
//               you are.
//             </p>
//           </div>

//           {/* Right meta block — trust stack */}
//           <div className="flex flex-col gap-3">
//             <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
//               {[
//                 { value: totalBrands, label: "Brands" },
//                 { value: "24/7", label: "Coverage" },
//                 { value: "4.9★", label: "Rating" },
//               ].map((stat) => (
//                 <div key={stat.label} className="bg-card px-4 py-4 text-center">
//                   <div className="font-heading text-xl font-bold tracking-tight text-foreground">
//                     {stat.value}
//                   </div>
//                   <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
//                     {stat.label}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <a
//               href={`tel:${phone.replace(/\s/g, "")}`}
//               className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-primary/[0.03]"
//             >
//               <span className="flex items-center gap-2">
//                 <Phone className="h-4 w-4 text-primary" />
//                 Confirm your vehicle
//               </span>
//               <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
//             </a>
//           </div>
//         </div>

//         {/* ==========================================
//             MASTER-DETAIL LAYOUT — sidebar + panel
//         ========================================== */}
//         <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
//           {/* ---------- LEFT: Category Rail ---------- */}
//           <aside className="lg:sticky lg:top-6 lg:self-start">
//             <div className="mb-3 flex items-center gap-2">
//               <span className="h-px w-6 bg-primary" />
//               <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
//                 Browse by Origin
//               </span>
//             </div>

//             <div
//               className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
//               role="tablist"
//               aria-label="Car brand categories"
//             >
//               {categories.map((category) => {
//                 const isActive = activeTab === category.id;
//                 const count = carBrands[category.id]?.length || 0;
//                 return (
//                   <button
//                     key={category.id}
//                     onClick={() => setActiveTab(category.id)}
//                     role="tab"
//                     aria-selected={isActive}
//                     className={`group relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-left transition-all duration-200 lg:w-full ${
//                       isActive
//                         ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
//                         : "text-foreground hover:bg-muted/60"
//                     }`}
//                   >
//                     <span className="text-base leading-none">{category.flag}</span>
//                     <div className="flex-1 min-w-0">
//                       <div className="flex items-center gap-1.5">
//                         <span className="text-sm font-semibold">{category.label}</span>
//                         {isActive && (
//                           <ChevronRight className="h-3 w-3 opacity-60" />
//                         )}
//                       </div>
//                       <span
//                         className={`block text-[10px] ${
//                           isActive
//                             ? "text-primary-foreground/70"
//                             : "text-muted-foreground"
//                         }`}
//                       >
//                         {count} brands
//                       </span>
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>
//           </aside>

//           {/* ---------- RIGHT: Brand Panel ---------- */}
//           <div className="min-w-0">
//             <div className="overflow-hidden rounded-2xl border border-border bg-card">
//               {/* Panel header */}
//               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
//                 <div className="flex items-center gap-3">
//                   <span className="text-2xl">{currentCategory?.flag}</span>
//                   <div>
//                     <h3 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
//                       {currentCategory?.label} Brands
//                     </h3>
//                     <p className="mt-0.5 text-xs text-muted-foreground">
//                       {currentBrands.length} manufacturers · {popularCount} popular
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1">
//                   <CheckCircle2 className="h-3 w-3 text-primary" />
//                   <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
//                     All Supported
//                   </span>
//                 </div>
//               </div>

//               {/* Brand list — editorial rows, not chips */}
//               <div className="p-5">
//                 {currentBrands.length > 0 ? (
//                   <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
//                     {currentBrands.map((brand, index) => (
//                       <div
//                         key={`${brand.name}-${index}`}
//                         className="group relative flex items-center justify-between rounded-lg border border-transparent px-3 py-2.5 transition-all duration-200 hover:border-border hover:bg-muted/40"
//                       >
//                         <div className="flex min-w-0 items-center gap-2.5">
//                           <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60 transition-all group-hover:bg-primary group-hover:shadow-[0_0_8px] group-hover:shadow-primary/50" />
//                           <span className="truncate text-sm font-medium text-foreground">
//                             {brand.name}
//                           </span>
//                           {brand.popular && (
//                             <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-amber-500/10 px-1.5 py-0.5">
//                               <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
//                               <span className="text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
//                                 Popular
//                               </span>
//                             </span>
//                           )}
//                         </div>
//                         <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="py-12 text-center">
//                     <p className="text-sm text-muted-foreground">
//                       No brands in this category yet.
//                     </p>
//                   </div>
//                 )}
//               </div>

//               {/* Panel footer — CTA */}
//               <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-muted/20 px-5 py-4 sm:flex-row sm:items-center">
//                 <div>
//                   <p className="text-sm font-semibold text-foreground">
//                     Don&apos;t see your brand?
//                   </p>
//                   <p className="mt-0.5 text-xs text-muted-foreground">
//                     We service most vehicles — call to confirm yours in 30 seconds.
//                   </p>
//                 </div>
//                 <a
//                   href={`tel:${phone.replace(/\s/g, "")}`}
//                   className="group inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
//                 >
//                   <Phone className="h-3.5 w-3.5" />
//                   Call Now
//                   <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { brandsImages } from "@/utils/assets";

export default function BrandsWeService() {
    const [activeTab, setActiveTab] = useState("american");
    const [searchQuery, setSearchQuery] = useState("");

    const tabs = [
        { id: "american", label: "American Brands", brands: brandsImages.americanbrands },
        { id: "british", label: "British Brands", brands: brandsImages.britishbrands },
        { id: "japanese", label: "Japanese Brands", brands: brandsImages.japanesebrands },
        { id: "french", label: "French Brands", brands: brandsImages.frenchbrands },
        { id: "other", label: "Other Brands", brands: brandsImages.otherbrands },
    ];

    const allBrands = tabs.flatMap((tab) =>
        Object.entries(tab.brands || {}).map(([name, logo]) => ({
            name,
            logo,
            category: tab.id,
        }))
    );

    const filteredBrands = searchQuery
        ? allBrands.filter((brand) =>
            brand.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : Object.entries(
            tabs.find((tab) => tab.id === activeTab)?.brands || {}
        ).map(([name, logo]) => ({ name, logo }));

    return (
        <section className="py-8 sm:py-12 bg-linear-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                        Car Makes We{" "}
                        <span className="relative inline-block text-primary">
                            Service & Repair
                            <span className="absolute bottom-0 left-0 w-full h-1 bg-primary/20 rounded-full" />
                        </span>{" "}
                        in Dubai
                    </h2>

                    <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
                        Certified mobile mechanics offering bumper-to-bumper maintenance and emergency repairs for all major vehicle brands across the UAE.
                    </p>
                </div>

                {/* Pill-Style Tabs Navigation */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setSearchQuery(""); // Clears search when switching tabs
                            }}
                            className={cn(
                                "px-4 py-2 text-xs sm:text-sm font-medium rounded transition-all duration-200 cursor-pointer",
                                activeTab === tab.id && !searchQuery
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                    : "bg-primary/10 text-foreground hover:bg-primary/20 hover:text-foreground"
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Brands Grid */}
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-9 gap-3 container md:w-[80%] mx-auto">
                    {filteredBrands.length > 0 ? (
                        filteredBrands.map((brand, index) => (
                            <Card
                                key={index}
                                className="group overflow-hidden rounded-lg border border-primary/20 w-26 h-26"
                            >
                                <CardContent className="flex flex-col gap-2 items-center justify-center aspect-square">
                                    <div className="relative w-18 h-18 flex items-center justify-center">
                                        <Image
                                            src={brand.logo}
                                            alt={`${brand.name} repair service dubai`}
                                            fill
                                            className="object-contain -mt-4"
                                            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-10">
                            <p className="text-gray-500">No brands found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}