// components/LandingHero.js
import Link from 'next/link';

export default function LandingHero({
    backgroundImage,
    title,
    description,
    buttonText,
    buttonLink,
}) {
    return (
        <section id="header-container">
            <div
                className="w-full block left-0 top-0 bg-no-repeat bg-center bg-cover h-[32.5rem] lg:h-[28.125rem] 2xl:h-[39.375rem]"
                style={{ backgroundImage: `url('${backgroundImage}')` }}
            >
                <div className="container mx-auto flex flex-col justify-center h-full relative">
                    <div className="md:w-10/12 mx-auto text-center banner-head-title space-y-6">

                        <div className="inline-block bg-white bg-opacity-80 rounded-md p-8 pb-16 shadow-lg">
                            <h2 className="text-3xl lg:text-5xl font-bold text-[#1C1C1C] drop-shadow-md mb-4 lg:mb-8 tracking-wide">
                                {title}
                            </h2>
                            <p className="text-lg lg:text-2xl text-gray-600 mb-12">
                                {description}
                            </p>
                            <div className="flex justify-center">
                                <Link href={buttonLink}>
                                    <span className="border-2 border-transparent py-3 px-8 w-fit flex justify-between items-center bg-black text-white font-semibold hover:bg-white hover:text-black hover:border-black ease-in-out transition-all duration-300 shadow-lg">
                                        <span className="pr-2">{buttonText}</span>
                                        <span className="icon-arrow-right text-2xl"></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}