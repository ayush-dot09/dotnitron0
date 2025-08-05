import { Header } from "@/components/Header/header";
import HeroSectionFour from "@/components/HeroSection/heroSectionFour";
import FeatureCardSixteen from "@/components/FeatureCards/featureCardSixteen";
import BrandSectionThree from "@/components/BrandSection/brandSectionThree";
import FeatureCardSeventeen from "@/components/FeatureCards/featureCardSeventeen";
import FeatureCardFifteen from "@/components/FeatureCards/featureCardFifteen";
import FaqSectionOne from "@/components/FAQ/faqSectionOne";
import Footer from "@/components/Footer/footer";

import {
  heroSectionFourData,
  featureCardSixteenData,
  brandSectionThreeData,
  featureCardSeventeenData,
  featureCardFifteenData,
} from "@/app/(frontend)/careers/pageData";

const Careers = () => (
  <>
    <Header />
    <HeroSectionFour
      backgroundImage={heroSectionFourData.backgroundImage}
      headingText={heroSectionFourData.headingText}
      subText={heroSectionFourData.subText}
    />
    <FeatureCardSixteen
      title={featureCardSixteenData.title}
      description1={featureCardSixteenData.description1}
      description2={featureCardSixteenData.description2}
      buttonText={featureCardSixteenData.buttonText}
      buttonLink={featureCardSixteenData.buttonLink}
      images={featureCardSixteenData.images}
    />
    <BrandSectionThree
      quote={brandSectionThreeData.quote}
      iconClass={brandSectionThreeData.iconClass}
      name={brandSectionThreeData.name}
      title={brandSectionThreeData.title}
      description={brandSectionThreeData.description}
    />
    <FeatureCardSeventeen
      heading={featureCardSeventeenData.heading}
      description={featureCardSeventeenData.description}
      subDescription={featureCardSeventeenData.subDescription}
      items={featureCardSeventeenData.items}
      images={featureCardSeventeenData.images}
    />
    <FeatureCardFifteen
      title={featureCardFifteenData.title}
      description={featureCardFifteenData.description}
      imageUrls={featureCardFifteenData.imageUrls}
    />
    <FaqSectionOne />
    <Footer />
  </>
);

export default Careers;
