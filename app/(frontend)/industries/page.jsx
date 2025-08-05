import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import FeatureCardTen from "@/components/FeatureCards/featureCardTen";
import FeatureCardEleven from "@/components/FeatureCards/featureCardEleven";
import Footer from "@/components/Footer/footer";

import {
  heroSectionTwoData,
  featureCardTenDataInd1,
  featureCardElevenDataInd2,
  featureCardTenDataInd3,
  featureCardElevenDataInd4,
  featureCardTenDataInd5,
  featureCardElevenDataInd6,
  featureCardTenDataInd7,
} from "@/app/(frontend)/industries/pageData";

const Industries = () => (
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
    <FeatureCardTen
      title={featureCardTenDataInd1.title}
      imageSrc={featureCardTenDataInd1.imageSrc}
      imageAlt={featureCardTenDataInd1.imageAlt}
      content={featureCardTenDataInd1.content}
      listItems={featureCardTenDataInd1.listItems}
      learnMoreLink={featureCardTenDataInd1.learnMoreLink}
    />
    <FeatureCardEleven
      title={featureCardElevenDataInd2.title}
      description={featureCardElevenDataInd2.description}
      items={featureCardElevenDataInd2.items}
      imageSrc={featureCardElevenDataInd2.imageSrc}
      link={featureCardElevenDataInd2.link}
    />
    <FeatureCardTen
      title={featureCardTenDataInd3.title}
      imageSrc={featureCardTenDataInd3.imageSrc}
      imageAlt={featureCardTenDataInd3.imageAlt}
      content={featureCardTenDataInd3.content}
      listItems={featureCardTenDataInd3.listItems}
      learnMoreLink={featureCardTenDataInd3.learnMoreLink}
    />
    <FeatureCardEleven
      title={featureCardElevenDataInd4.title}
      description={featureCardElevenDataInd4.description}
      items={featureCardElevenDataInd4.items}
      imageSrc={featureCardElevenDataInd4.imageSrc}
      link={featureCardElevenDataInd4.link}
    />
    <FeatureCardTen
      title={featureCardTenDataInd5.title}
      imageSrc={featureCardTenDataInd5.imageSrc}
      imageAlt={featureCardTenDataInd5.imageAlt}
      content={featureCardTenDataInd5.content}
      listItems={featureCardTenDataInd5.listItems}
      learnMoreLink={featureCardTenDataInd5.learnMoreLink}
    />
    <FeatureCardEleven
      title={featureCardElevenDataInd6.title}
      description={featureCardElevenDataInd6.description}
      items={featureCardElevenDataInd6.items}
      imageSrc={featureCardElevenDataInd6.imageSrc}
      link={featureCardElevenDataInd6.link}
    />
    <FeatureCardTen
      title={featureCardTenDataInd7.title}
      imageSrc={featureCardTenDataInd7.imageSrc}
      imageAlt={featureCardTenDataInd7.imageAlt}
      content={featureCardTenDataInd7.content}
      listItems={featureCardTenDataInd7.listItems}
      learnMoreLink={featureCardTenDataInd7.learnMoreLink}
    />
    <Footer />
  </>
);

export default Industries;
