import { AboutUs } from "@/components/view/AboutUs/AboutUs";
import { BatteryCarousel } from "@/components/view/BatteryCarousel/BatteryCarousel";
import BrandsWeService from "@/components/view/BrandsWeService/BrandsWeService";

import { ClientReviews } from "@/components/view/ClientReviews/ClientReviews";
import { FAQ } from "@/components/view/FAQ/FAQ";
import { FeaturedServices } from "@/components/view/FeaturedServices/FeaturedServices";
import { HomeHero } from "@/components/view/Hero/HomeHero";
// import { TrustedBadges } from "@/components/view/Hero/TrustedBadges";
import { Maps } from "@/components/view/Maps/Maps";
import { MobileMechanicDubai } from "@/components/view/MobileMechanicDubai/MobileMechanicDubai";
import { StillHasQuestionSection } from "@/components/view/StillHasQuestionSection/StillHasQuestionSection";
import { WhyChooseUs } from "@/components/view/WhyChooseUs/WhyChooseUs";
import { WorkGallery } from "@/components/view/WorkGallery/WorkGallery";


const HomePage = () => {

  return (
    <div>
      <HomeHero />
      {/* <TrustedBadges /> */}
      <BatteryCarousel />
      <FeaturedServices />
      <AboutUs />
      <WhyChooseUs />
      <MobileMechanicDubai />
      <BrandsWeService />
      <WorkGallery />
      <FAQ />
      <ClientReviews />
      <Maps />
      <StillHasQuestionSection />
    </div>
  );
};

export default HomePage;
