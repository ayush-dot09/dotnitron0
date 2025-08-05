import Image from 'next/image';

const HeroSectionFour = ({ backgroundImage, headingText, subText }) => {
  return (
    <section id="header-container">
      <div
        className="banner-head-carousel w-full block left-0 top-0 bg-no-repeat bg-center bg-cover h-[32.5rem] lg:h-[28.125rem] 2xl:h-[39.375rem]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      > 
        <div className="container mx-auto flex items-center h-full text-black">
          <div className="flex flex-col justify-start mx-4 px-2 z-10">
            <div className="flex flex-col sm:flex-row">
              <div className="md:w-2/3 mb-4 xl:mb-6">
                <div className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-[5rem]">
                  <h1>
                    <span>{headingText}</span>
                  </h1>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 mb-4">
              <div className="text-lg lg:text-xl 2xl:text-2xl">
                <p>
                  <span>{subText}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFour;
