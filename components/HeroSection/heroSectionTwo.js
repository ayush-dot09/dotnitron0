import Link from 'next/link';

const HeroSectionTwo = ({ backgroundImage, heading, subheading, description, buttonText, buttonLink }) => {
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
                                        <span>
                                            {heading}
                                        </span>
                                    </h1>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-2/3 mb-4">
                            <div className="text-lg lg:text-xl 2xl:text-2xl">
                                <p>
                                    <span>
                                        {subheading}
                                    </span>
                                </p>
                            </div>
                            <div className="text-lg lg:text-xl 2xl:text-2xl pt-4">
                                <p>
                                    <span>
                                        <strong>{description}</strong>
                                    </span>
                                </p>
                            </div>
                        </div>
                        <div className="md:w-2/3">
                            <div className="flex mt-4">
                                {/* Check if buttonLink is passed and valid */}
                                {buttonLink && (
                                    <Link href={buttonLink}>
                                        <span className="border-2 border-black py-2 px-6 text-black hover:bg-black hover:text-white transition-all duration-300 ease-in-out flex items-center"
                                            style={{
                                                borderTopLeftRadius: "0px",
                                                borderBottomLeftRadius: "0px",
                                                borderTopRightRadius: "10px",  // Adjust this value for less rounding
                                                borderBottomRightRadius: "20px",  // Adjust this value for more rounding
                                            }}
                                        >
                                            <span className="pr-2"><strong>{buttonText}</strong></span>
                                            <span className="icon-arrow-right text-xl"></span>
                                        </span>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSectionTwo;
