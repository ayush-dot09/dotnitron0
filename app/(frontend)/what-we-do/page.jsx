import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import FeatureCardFive from "@/components/FeatureCards/featureCardFive";
import BrandSectionTwo from "@/components/BrandSection/brandSectionTwo";
import FeatureCardNine from "@/components/FeatureCards/featureCardNine";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";

import {
  heroSectionTwoData,
  featureCardFiveData,
  brandSectionTwoData,
  featureCardNineData,
  heroSectionThreeData,
} from "@/app/(frontend)/what-we-do/pageData";

export default function WhatWeDo() {
  return (
    <div>
      <Header />
      <HeroSectionTwo
        backgroundImage={heroSectionTwoData.backgroundImage}
        heading={heroSectionTwoData.heading}
        subheading={heroSectionTwoData.subheading}
        description={heroSectionTwoData.description}
        buttonText={heroSectionTwoData.buttonText}
        buttonLink={heroSectionTwoData.buttonLink}
      />
      <FeatureCardFive
        title={featureCardFiveData.title}
        images={featureCardFiveData.images}
      />
      <BrandSectionTwo
        description1={brandSectionTwoData.description1}
        description2={brandSectionTwoData.description2}
        linkUrl={brandSectionTwoData.linkUrl}
        linkText={brandSectionTwoData.linkText}
      />
      <FeatureCardNine serviceData={featureCardNineData} />
      <HeroSectionThree
        backgroundImage={heroSectionThreeData.backgroundImage}
        title={heroSectionThreeData.title}
        buttonText={heroSectionThreeData.buttonText}
        buttonLink={heroSectionThreeData.buttonLink}
      />
      <Footer />
    </div>
  );
}
