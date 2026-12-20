import { Suspense } from "react";
import { getHomepageData } from "@/lib/homepage-service";
import { ConsultationProvider } from "@/components/ConsultationProvider";
import { HeroSection } from "@/components/HeroSection";
import { TrustedDevelopers } from "@/components/TrustedDevelopers";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExploreMarkets } from "@/components/ExploreMarkets";
import { MarketIntelligence } from "@/components/MarketIntelligence";
import { AwardsSection } from "@/components/AwardsSection";
import { ConsultationBanner } from "@/components/ConsultationBanner";
import { WhyInvestoXpert } from "@/components/WhyInvestoXpert";
import { OurPresence } from "@/components/OurPresence";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { PastEvents } from "@/components/PastEvents";
import { InvestmentJourney } from "@/components/InvestmentJourney";
import { WhatWeStandFor } from "@/components/WhatWeStandFor";
import { DreamHomeSection } from "@/components/DreamHomeSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

async function HomepageContent() {
  const data = await getHomepageData();

  return (
    <ConsultationProvider>
      <main className="flex min-h-screen w-full flex-col bg-white">
        <HeroSection />
        <TrustedDevelopers developers={data.developers} />
        <FeaturedProjects projects={data.projects} />
        <ExploreMarkets cities={data.cities} />
        <MarketIntelligence insights={data.insights} />
        <AwardsSection awards={data.awards} />
        <ConsultationBanner />
        <WhyInvestoXpert features={data.whyFeatures} />
        <OurPresence offices={data.offices} />
        <VideoTestimonials testimonials={data.testimonials} />
        <PastEvents events={data.events} />
        <InvestmentJourney steps={data.journeySteps} />
        <WhatWeStandFor values={data.coreValues} />
        <DreamHomeSection />
        <FaqSection faqs={data.faqs} />
        <Footer />
      </main>
    </ConsultationProvider>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white text-sm text-neutral-600">
          Loading InvestoXpert...
        </div>
      }
    >
      <HomepageContent />
    </Suspense>
  );
}
