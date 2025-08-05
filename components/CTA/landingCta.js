// components/LandingCta.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';

export default function LandingCta({
    title,
    description,
    buttonText,
    buttonLink,
    images,
}) {
    return (
        <section className="bg-white">
            <div className="relative container mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row items-center">

                    {/* Text Section */}
                    <div className="text-left lg:w-1/2">
                        {/* Assuming the title contains HTML for bold text */}
                        <h2
                            className="text-2xl lg:text-5xl font-thin mb-4 lg:leading-tight text-black"
                            dangerouslySetInnerHTML={{ __html: title }}
                        ></h2>
                        <p
                            className="mb-8 leading-relaxed text-black"
                            dangerouslySetInnerHTML={{ __html: description }}
                        ></p>
                        <div className="flex justify-start">
                            <Link href={buttonLink}
                                className="mt-12 py-3 px-8 w-fit flex justify-between items-center bg-black text-white border-2 border-transparent font-semibold ease-in-out transition-all duration-300 hover:bg-white hover:text-black hover:border-black hover:shadow-lg"
                            >
                                <span className="pr-2">{buttonText}</span>
                                <span className="icon-arrow-right text-xl"></span>
                            </Link>
                        </div>
                    </div>

                    {/* Image Section */}
                    <div className="relative lg:w-1/2 h-[450px] hidden lg:block">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className={img.className}
                            >
                                <Image
                                    alt={img.alt}
                                    src={img.src}
                                    width={img.width}
                                    height={img.height}
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section >
    );
}

LandingCta.propTypes = {
    title: PropTypes.string.isRequired, // HTML string to allow <strong> tags
    description: PropTypes.string.isRequired, // HTML string to allow <strong> tags
    buttonText: PropTypes.string.isRequired,
    buttonLink: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(
        PropTypes.shape({
            alt: PropTypes.string.isRequired,
            src: PropTypes.string.isRequired,
            width: PropTypes.number.isRequired,
            height: PropTypes.number.isRequired,
            className: PropTypes.string.isRequired, // Ensuring className is provided
        })
    ).isRequired,
};
