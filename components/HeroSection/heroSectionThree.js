import Image from 'next/image';


const HeroSectionThree = ({ 
  backgroundImage, 
  title, 
  buttonText, 
  buttonLink, 
  buttonIcon = 'icon-arrow-right', 
  containerClasses = "lg:w-2/3", 
  gradientFrom = 'black', 
  gradientTo = 'transparent' 
}) => {
  return (
    <section>
      <div
        className="w-full block left-0 top-0 bg-no-repeat bg-center bg-cover relative"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className={`absolute inset-0 bg-gradient-to-b from-${gradientFrom} to-${gradientTo}`}></div>
        <div className={`container px-6 mx-auto flex flex-col justify-center h-96 ${containerClasses} relative z-10`}>
          <div className="md:w-6/12 text-left space-y-8 text-white">
            <h2 className="text-3xl md:text-4xl font-bold">
              {title}
              <div className="flex justify-start"></div>
            </h2>
            <a
              href={buttonLink}
              className="border-2 border-white py-2 px-6 w-fit flex justify-between items-center hover:bg-white hover:text-zinc-900 ease-in-out transition-all"
            >
              <span className="pr-2">{buttonText}</span>
              <span className={buttonIcon + " text-xl"}></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionThree;
