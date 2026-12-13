// // components/BatteriesWeProvide.jsx
// "use client";

// import { Battery, Zap, Shield, CheckCircle, Truck, Clock } from "lucide-react";
// import { batteriesData } from "@/data/battriesData";

// const allBatteries = [
//   ...batteriesData.premiumBrands,
//   ...batteriesData.standardBrands
// ];
// const totalBrands = allBatteries.length;
// const popularBrands = allBatteries.filter(b => b.popular === true);

// export function BatteriesWeProvide() {


//   return (
//     <section className="py-5 bg-gray-50 dark:bg-gray-800">
//       <div className="container mx-auto px-4">
        
//         {/* Section Header */}
//         <div className="text-center max-w-2xl mx-auto mb-6">
          
//           <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
//             Genuine <span className="text-primary">Batteries</span> We Provide
//           </h2>
          
//           {/* <div className="w-12 h-0.5 bg-primary mx-auto my-2"></div> */}
          
//           <p className="text-sm md:text-lg text-gray-600 dark:text-gray-300">
//             {totalBrands}+ top brands | All types available | Free installation
//           </p>
//         </div>

//         {/* Popular Brands Highlight */}
//         <div className="mb-5">
//           <div className="flex items-center justify-center gap-1 mb-2">
//             <Shield className="h-3 w-3 text-primary" />
//             <span className="text-md font-medium text-gray-700 dark:text-gray-300">
//               Most Demanded:
//             </span>
//           </div>
//           <div className="flex flex-wrap justify-center gap-1.5">
//             {popularBrands.map((brand, index) => (
//               <span
//                 key={index}
//                 className="px-2 py-0.5 bg-primary/10 text-primary text-sm font-medium rounded"
//               >
//                 {brand.name}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Battery Brands Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
//           {/* Premium Brands */}
//           <div className="bg-white dark:bg-gray-900 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
//             <div className="flex items-center justify-between mb-2 pb-1 border-b border-gray-200 dark:border-gray-700">
//               <div className="flex items-center gap-1.5">
//                 <Zap className="h-3.5 w-3.5 text-primary" />
//                 <h3 className="text-md md:text-lg font-bold text-gray-900 dark:text-white">
//                   Premium Brands
//                 </h3>
//               </div>
//               <span className="text-xs text-primary font-medium">2 Yrs Warranty</span>
//             </div>
//             <div className="space-y-1">
//               {batteriesData.premiumBrands.map((brand, index) => (
//                 <div key={index} className="flex items-center justify-between">
//                   <span className="text-md text-gray-700 dark:text-gray-300">
//                     {brand.name}
//                   </span>
//                   <span className="text-xs text-green-600 dark:text-green-400">
//                     {brand.origin}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Standard Brands */}
//           <div className="bg-white dark:bg-gray-900 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
//             <div className="flex items-center justify-between mb-2 pb-1 border-b border-gray-200 dark:border-gray-700">
//               <div className="flex items-center gap-1.5">
//                 <Shield className="h-3.5 w-3.5 text-primary" />
//                 <h3 className="text-md md:text-lg font-bold text-gray-900 dark:text-white">
//                   Standard Brands
//                 </h3>
//               </div>
//               <span className="text-xs text-primary font-medium">18 Months</span>
//             </div>
//             <div className="space-y-1">
//               {batteriesData.standardBrands.map((brand, index) => (
//                 <div key={index} className="flex items-center justify-between">
//                   <span className="text-md text-gray-700 dark:text-gray-300">
//                     {brand.name}
//                   </span>
//                   <span className="text-xs text-green-600 dark:text-green-400">
//                     {brand.origin}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Battery Types */}
//         <div className="mb-5">
//           <h3 className="text-sm font-bold text-gray-900 dark:text-white text-center mb-2">
//             Battery Technologies
//           </h3>
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
//             {batteriesData.batteryTypes.map((type, index) => {
//               const Icon = type.icon;
//               return (
//                 <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-2 text-center border border-primary dark:border-gray-700">
//                   <Icon className="h-3.5 w-3.5 text-primary mx-auto mb-1" />
//                   <p className="text-xs font-medium text-gray-800 dark:text-gray-200">
//                     {type.name}
//                   </p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
//                     {type.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Vehicle Compatibility */}
//         <div className="mb-5">
//           <div className="flex items-center justify-center gap-1 mb-2">
//             <Truck className="h-3 w-3 text-primary" />
//             <span className="text-md font-medium text-gray-700 dark:text-gray-300">
//               Compatible With:
//             </span>
//           </div>
//           <div className="flex flex-wrap justify-center gap-1.5">
//             {batteriesData.vehicleCompatibility.map((vehicle, index) => (
//               <span
//                 key={index}
//                 className="px-2 py-0.5 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm rounded border border-gray-200 dark:border-gray-700"
//               >
//                 {vehicle}
//               </span>
//             ))}
//           </div>
//         </div>
//         {/* Trust Badge */}
//         <div className="p-2.5 bg-primary/5 rounded-lg text-center border border-primary/20">
//           <p className="text-xs text-gray-600 dark:text-gray-400">
//             🔋 All batteries come with warranty | Old battery disposal included | On-site installation | 30 Min Service
//           </p>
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

