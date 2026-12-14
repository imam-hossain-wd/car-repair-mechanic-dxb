// components/FeaturedServices.jsx
"use client";

import Link from "next/link";
import {
  Wrench,
  Eye
} from "lucide-react";
import { services } from "@/data/services/services";
import { ServiceCard } from "@/components/shared/ServiceCard/ServiceCard";



export function FeaturedServices() {
  return (
    <section className="py-8 bg-linear-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">

          {/* Title */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Professional Mobile 
            <span className="text-primary"> Car Repair Services</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm md:text-lg">
            Comprehensive automotive solutions delivered directly to your location. Certified mechanics equipped with advanced diagnostic tools available 24/7
          </p>
        </div>

        {services?.length > 0 && (
          <div className="container mx-auto px-4 py-">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services?.slice(0, 8)?.map((service, index) => (
  <ServiceCard
    key={service.slug}
    name={service.name}
    slug={service.slug}
    features={service.features}
    image={service.service_banner}
    intro={service.intro}
    index={index}
  />
))}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <div className="inline-flex flex-col sm:flex-row gap-3">
            <Link
              href="services"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-primary text-sm text-white font-semibold rounded"
            >
              <Eye className="h-4 w-4" />
              View All Services
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}