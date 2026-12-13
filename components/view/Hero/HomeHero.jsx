// "use client";

// import { useState, useEffect } from "react";
// import {
//   Wrench,
//   Clock,
//   Battery,
//   Wind,
//   Car,
//   Zap,
//   Navigation,
//   Activity,
// } from "lucide-react";


// export function HomeHero() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const animationFrame = requestAnimationFrame(() => {
//       setIsVisible(true);
//     });
//     return () => cancelAnimationFrame(animationFrame);
//   }, []);


//   // Professional service checklist
//   const serviceChecklist = [
//     { icon: Clock, text: "24/7 Emergency Car Repair", highlight: true },
//     { icon: Zap, text: "5–15 Minute Response Time", highlight: true },
//     { icon: Navigation, text: "Mobile Mechanic at Your Location", highlight: false },
//     { icon: Battery, text: "Battery Replacement & Jump Start", highlight: false },
//     { icon: Car, text: "Roadside Assistance Across Dubai", highlight: false },
//     { icon: Wind, text: "Car AC & Electrical Repairs", highlight: false },
//     { icon: Wrench, text: "Engine Diagnostics On-Site", highlight: false },
//   ];


//   return (
//     <section className="relative bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">

//       {/* Animated Background Elements - Same as Footer */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
//         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
//       </div>

//       {/* Grid Pattern Overlay - Same as Footer */}
//       <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvc3ZnPg==')]"></div>


//       <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

//           {/* Left Column - Content */}
//           <div className={`space-y-5 transition-all duration-1000 transform ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>

//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white">
//               <div className="w-2 h-2 bg-white rounded-full"></div>
//               <span className="text-xs font-medium text-white uppercase tracking-wide">24/7 Emergency Service</span>
//             </div>

//             {/* Main Heading */}
//             <h1 className="text-3xl md:text-4xl lg:text-5xl  font-bold leading-tight">
//               <span className="text-white">Fast & Reliable Car </span>
//               <br />
//               <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
//                 Repair Mechanic
//               </span>
//               <br />
//               <span className="text-white">Dubai At Your Doorstep</span>
//             </h1>

//             <p className="text-md text-white max-w-lg">
//             Dubai&lsquo;s top-rated mobile mechanic service brought directly to your doorstep. On-site car battery replacement, auto AC repair, engine diagnostics, and 24/7 emergency roadside assistance in 5–15 minutes.
//             </p>
//           </div>

//           {/* Right Column - Professional Service Checklist */}
//           <div className={`space-y-5 transition-all duration-1000 delay-300 transform ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}>

//             {/* Service Checklist Card */}
//             <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden hover:border-primary/30 transition-all duration-300">
//               <div className="bg-linear-to-r from-primary/20 to-primary/5 px-4 py-3 border-b border-white/10">
//                 <div className="flex items-center gap-2">
//                   <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
//                     <Activity className="h-5 w-5 text-primary" />
//                   </div>
//                   <h3 className="text-sm md:text-lg font-semibold text-white">Emergency Services We Offer</h3>
//                   {/* <span className="text-xs md:text-sm text-white ml-auto font-medium">24/7 Available</span> */}
//                 </div>
//               </div>
//               <div className="p-4">
//                 <div className="space-y-2">
//                   {serviceChecklist.map((item, index) => {
//                     const Icon = item.icon;
//                     return (
//                       <div
//                         key={index}
//                         className={`flex items-center gap-4`}
//                       >
//                         <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-primary `}>
//                           <Icon className="h-4 w-4 text-white" />
//                         </div>
//                         <span className={`text-sm md:text-base text-gray-200 ${item.highlight ? "font-medium" : "font-normal"}`}>
//                           {item.text}
//                         </span>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import {
  Wrench,
  Clock,
  Battery,
  Wind,
  Car,
  Zap,
  Navigation,
  Activity,
  Phone,
  ArrowRight,
  Star,
  ChartNoAxesColumnIncreasing, 
  MapPin,
  ShieldCheck,
} from "lucide-react";

const serviceChecklist = [
  { icon: Clock, text: "24/7 Emergency Car Repair", highlight: true },
  { icon: Zap, text: "5–15 Minute Response Time", highlight: true },
  { icon: Navigation, text: "Mobile Mechanic at Your Location" },
  { icon: Battery, text: "Battery Replacement & Jump Start" },
  { icon: Car, text: "Roadside Assistance Across Dubai" },
  { icon: Wind, text: "Car AC & Electrical Repairs" },
  { icon: Wrench, text: "Engine Diagnostics On-Site" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* ============================================
          BACKGROUND LAYERS
      ============================================ */}
      {/* Base radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-[800px] w-[1200px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] opacity-60" />
        <div className="absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-pulse-slow [animation-delay:2s]" />
      </div>

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      {/* Subtle noise */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      {/* ============================================
          CONTENT
      ============================================ */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* ==========================================
              LEFT COLUMN — Hero Copy
          ========================================== */}
          <div className="space-y-7">
            {/* Status pill */}
            <div className="inline-flex animate-hero-rise items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/90">
                24/7 Emergency Service · Dubai
              </span>
            </div>

            {/* Headline */}
            <h1 className="animate-hero-rise [animation-delay:120ms] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[64px]">
              <span className="block text-white">Fast & Reliable</span>
              <span className="block bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent">
                Car Repair Mechanic
              </span>
              <span className="block text-white">
                At Your Doorstep
              </span>
            </h1>

            {/* Subheadline */}
            <p className="animate-hero-rise [animation-delay:240ms] max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              Dubai&apos;s top-rated mobile mechanic — bringing{" "}
              <span className="font-medium text-white">battery replacement</span>,{" "}
              <span className="font-medium text-white">AC repair</span>, engine
              diagnostics, and{" "}
              <span className="font-medium text-white">
                24/7 emergency roadside assistance
              </span>{" "}
              straight to you in 5–15 minutes.
            </p>

            {/* Trust bar */}
            <div className="animate-hero-rise [animation-delay:360ms] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                <ChartNoAxesColumnIncreasing className="h-4 w-4 text-primary" />
                </div>
                <span>Fast Response</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Certified Mechanics</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                <span>All Dubai Areas</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="animate-hero-rise [animation-delay:480ms] flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="tel:+971568316301"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
              >
                {/* Shine sweep */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Phone className="relative h-4 w-4" />
                <span className="relative">Call Now: +971 56 831 6301</span>
              </a>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/10"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* ==========================================
              RIGHT COLUMN — Live Service Panel
          ========================================== */}
          <div className="animate-hero-rise [animation-delay:600ms] relative">
            {/* Glow behind panel */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[calc(var(--radius-2xl)+8px)] bg-gradient-to-br from-primary/30 via-primary/5 to-transparent opacity-60 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-primary/15 to-transparent px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-inset ring-primary/30">
                    <Activity className="h-4.5 w-4.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Emergency Services We Offer
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Live · 24/7 available
                    </p>
                  </div>
                </div>

                {/* Status indicator */}
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Online
                  </span>
                </span>
              </div>

              {/* Checklist */}
              <ul className="divide-y divide-white/5">
                {serviceChecklist.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={index}
                      className="group flex items-center gap-3.5 px-5 py-3.5 transition-colors duration-200 hover:bg-white/5"
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                          item.highlight
                            ? "bg-primary/20 text-primary ring-1 ring-inset ring-primary/30 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary"
                            : "bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10 group-hover:bg-white/10 group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={`text-sm ${
                          item.highlight
                            ? "font-semibold text-white"
                            : "font-medium text-slate-300 group-hover:text-white"
                        } transition-colors`}
                      >
                        {item.text}
                      </span>
                      {item.highlight && (
                        <span className="ml-auto rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                          Fast
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Panel footer */}
              <div className="border-t border-white/10 bg-black/20 px-5 py-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Avg. response time</span>
                  <span className="font-semibold text-white">
                    ~8 minutes
                  </span>
                </div>
              </div>
            </div>

            {/* Corner crop marks */}
            <div
              className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-primary/40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-2 -top-2 h-6 w-6 border-r-2 border-t-2 border-primary/40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-primary/40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-primary/40"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* ============================================
          BOTTOM FADE (smooth transition to next section)
      ============================================ */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}