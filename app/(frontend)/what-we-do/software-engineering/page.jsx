import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import FeatureCardEight from "@/components/FeatureCards/featureCardEight";
import FeatureCardSeven from "@/components/FeatureCards/featureCardSeven";
import FeatureCardSix from "@/components/FeatureCards/featureCardSix";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";

import {
  heroSectionTwoData,
  featureCardEightData,
  featureCardSevenData,
  featureCardSixData,
  heroSectionThreeData,
} from "@/app/(frontend)/what-we-do/software-engineering/pageData";

export default function SoftwareEngineering() {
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
      <FeatureCardEight
        title={featureCardEightData.title}
        description={featureCardEightData.description}
        benefits={featureCardEightData.benefits}
      />
      <FeatureCardSeven
        title={featureCardSevenData.title}
        description={featureCardSevenData.description}
        items={featureCardSevenData.items}
      />
      <FeatureCardSix
        heading={featureCardSixData.heading}
        data={featureCardSixData.data}
      />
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
