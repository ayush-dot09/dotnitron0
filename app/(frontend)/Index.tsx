import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { WeWorkWith } from "@/components/WeWorkWith";
import { WhatWeOffer } from "@/components/WhatWeOffer";
import { CTASection } from "@/components/CTASection";
import { WorkProcess } from "@/components/WorkProcess";
import { Solutions } from "@/components/Solutions";
import { Industries } from "@/components/Industries";
import { TechStack } from "@/components/TechStack";
import { TechTrends } from "@/components/TechTrends";
import { SuccessStories } from "@/components/SuccessStories";
import FeaturedInsights from "@/components/FeaturedInsights";
import { FAQ } from "@/components/FAQ";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";

const Index = ({
  searchParams = {},
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Intro />
      <WeWorkWith />
      <WhatWeOffer />
      <CTASection
        title="Ready to Transform Your Ideas?"
        description="Let's discuss your project and create something amazing together"
        buttonText="Start Your Project"
      />
      <div className="mt-20">
        <WorkProcess />
      </div>
      <Solutions />
      <CTASection
        title="Need Custom App Development?"
        description="Our expert team delivers scalable solutions tailored to your business needs"
        buttonText="Get a Quote"
      />
      <Industries />
      <TechStack />
      <TechTrends />
      <SuccessStories />
      <FeaturedInsights searchParams={searchParams} />
      <FAQ />
      <Testimonials />
      <ContactForm />
    </div>
  );
};

export default Index;
