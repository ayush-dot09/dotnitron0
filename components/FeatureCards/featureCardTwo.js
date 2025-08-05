// components/FeatureCardTwo.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';

export default function FeatureCardTwo({
    heading,
    subheading,
    descriptions,
    buttonText,
    buttonLink,
    images,
}) {
    return (
        <section className="bg-white text-black">
            <div className="container px-6 mx-auto py-16">
                <div className="flex flex-col lg:flex-row md:flex-row items-center">

                    {/* Text Section */}
                    <div className="text-left lg:p-8 md:p-8 md:w-1/2 lg:w-1/2 xl:w-1/2 combo-1-list accent-li-badge">
                        <h2 className="text-2xl lg:text-5xl font-thin mb-4 lg:leading-tight">
                            {heading}
                        </h2>
                        <h2 className="text-xl md:text-4xl font-bold mb-4">
                            {subheading}
                        </h2>
                        {descriptions.map((desc, index) => (
                            <p key={index} className={`mb-4 ${desc === '&nbsp;' ? 'hidden' : 'leading-relaxed'}`}>
                                {desc === '&nbsp;' ? '\u00A0' : desc}
                            </p>
                        ))}
                        <p>
                            <Link
                                href={buttonLink}
                                className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition hover:transition-all"
                            >
                                <span className="pr-2">{buttonText}</span>
                                <span className="icon-arrow-right text-xl">&nbsp;</span>
                            </Link>
                        </p>
                    </div>

                    {/* Image Section */}
                    <div className="relative w-full flex-1 section-image animation-parallax-image-container mb-16 hidden lg:block">
                        <div className="relative h-[500px] w-full">
                            {/* First image */}
                            <div className="absolute left-8 top-10 w-1/2">
                                <Image
                                    className="w-full"
                                    alt={images[0].alt}
                                    src={images[0].src}
                                    width={images[0].width}
                                    height={images[0].height}
                                    loading="lazy"
                                />
                            </div>

                            {/* Second image */}
                            <div className="absolute bottom-0 left-[55%] translate-x-[-50%] w-[32%]">
                                <Image
                                    className="w-full"
                                    alt={images[1].alt}
                                    src={images[1].src}
                                    width={images[1].width}
                                    height={images[1].height}
                                    loading="lazy"
                                />
                            </div>

                            {/* Third image */}
                            <div className="absolute right-12 top-16 w-[28%]">
                                <Image
                                    className="w-full"
                                    alt={images[2].alt}
                                    src={images[2].src}
                                    width={images[2].width}
                                    height={images[2].height}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

FeatureCardTwo.propTypes = {
    heading: PropTypes.string.isRequired,
    subheading: PropTypes.string.isRequired,
    descriptions: PropTypes.arrayOf(PropTypes.string).isRequired,
    buttonText: PropTypes.string.isRequired,
    buttonLink: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(
        PropTypes.shape({
            alt: PropTypes.string.isRequired,
            src: PropTypes.string.isRequired,
            width: PropTypes.number.isRequired,
            height: PropTypes.number.isRequired,
        })
    ).isRequired,
};
