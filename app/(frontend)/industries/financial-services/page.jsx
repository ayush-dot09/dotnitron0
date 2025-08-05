import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import FeatureCardTwelwe from "@/components/FeatureCards/featureCardTwelwe";
import Footer from "@/components/Footer/footer";

import {
  heroSectionTwoData,
  heroSectionThreeData,
  featureCardTwelweData1,
  featureCardTwelweData2,
  featureCardTwelweData3,
} from "@/app/(frontend)/industries/financial-services/pageData";

const FinancialServices = () => (
  <>
    <Header />
    <HeroSectionTwo
      backgroundImage={heroSectionTwoData.backgroundImage}
      heading={heroSectionTwoData.heading}
      subheading={heroSectionTwoData.subheading}
      description={heroSectionTwoData.description}
      buttonText={heroSectionTwoData.buttonText}
      buttonLink={heroSectionTwoData.buttonLink}
    />
    <FeatureCardTwelwe
      title={featureCardTwelweData1.title}
      description={featureCardTwelweData1.description}
      features={featureCardTwelweData1.features}
      imageSrc={featureCardTwelweData1.imageSrc}
    />
    <FeatureCardTwelwe
      title={featureCardTwelweData2.title}
      description={featureCardTwelweData2.description}
      features={featureCardTwelweData2.features}
      imageSrc={featureCardTwelweData2.imageSrc}
    />
    <FeatureCardTwelwe
      title={featureCardTwelweData3.title}
      description={featureCardTwelweData3.description}
      features={featureCardTwelweData3.features}
      imageSrc={featureCardTwelweData3.imageSrc}
    />
    <HeroSectionThree
      backgroundImage={heroSectionThreeData.backgroundImage}
      title={heroSectionThreeData.title}
      buttonText={heroSectionThreeData.buttonText}
      buttonLink={heroSectionThreeData.buttonLink}
    />
    <Footer />
  </>
);

export default FinancialServices;
