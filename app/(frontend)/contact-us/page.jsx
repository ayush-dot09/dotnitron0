import { Header } from "@/components/Header/header";
import HeroSectionFour from "@/components/HeroSection/heroSectionFour";
import ContactFormOne from "@/components/ContactSection/contactFormOne";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";

import {
  heroSectionFourData,
  heroSectionThreeData,
} from "@/app/(frontend)/contact-us/pageData";

const ContactUs = () => (
  <>
    <Header />
    <HeroSectionFour
      backgroundImage={heroSectionFourData.backgroundImage}
      headingText={heroSectionFourData.headingText}
      subText={heroSectionFourData.subText}
    />
    <ContactFormOne />
    <HeroSectionThree
      backgroundImage={heroSectionThreeData.backgroundImage}
      title={heroSectionThreeData.title}
      buttonText={heroSectionThreeData.buttonText}
      buttonLink={heroSectionThreeData.buttonLink}
    />
    <Footer />
  </>
);

export default ContactUs;
