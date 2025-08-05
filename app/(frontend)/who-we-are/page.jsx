import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import FeatureCardThirteen from "@/components/FeatureCards/featureCardThirteen";
import FeatureCardFourteen from "@/components/FeatureCards/featureCardFourteen";
import BrandSectionThree from "@/components/BrandSection/brandSectionThree";
import FeatureCardFifteen from "@/components/FeatureCards/featureCardFifteen";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";

import {
  heroSectionTwoData,
  featureCardThirteenData,
  featureCardFourteenData,
  brandSectionThreeData,
  featureCardFifteenData,
  heroSectionThreeData,
} from "@/app/(frontend)/who-we-are/pageData";

const WhoWeAre = () => (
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
    <FeatureCardThirteen
      images={featureCardThirteenData.images}
      title={featureCardThirteenData.title}
      paragraphs={featureCardThirteenData.paragraphs}
      links={featureCardThirteenData.links}
    />
    <BrandSectionThree
      quote={brandSectionThreeData.quote}
      iconClass={brandSectionThreeData.iconClass}
      name={brandSectionThreeData.name}
      title={brandSectionThreeData.title}
      description={brandSectionThreeData.description}
    />
    <FeatureCardFourteen
      sectionId={featureCardFourteenData.sectionId}
      heading={featureCardFourteenData.heading}
      description={featureCardFourteenData.description}
      values={featureCardFourteenData.values}
    />
    <FeatureCardFifteen
      title={featureCardFifteenData.title}
      description={featureCardFifteenData.description}
      imageUrls={featureCardFifteenData.imageUrls}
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

export default WhoWeAre;
