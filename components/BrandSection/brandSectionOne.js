// components/BrandSectionOne.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';
import React from 'react';

export default function BrandSectionOne({
    heading,
    expertiseItems,
    images,
}) {
    return (
        <section id="expertise-box" className="bg-white text-black">
            <div className="container px-6 lg:py-16 mx-auto">
                <div className="flex flex-col md:flex-row items-center">

                    {/* Text Section */}
                    <div className="text-center md:text-left p-8 md:w-1/2 lg:w-2/3">
                        <h2 className="text-2xl lg:text-5xl md:text-4xl font-bold mb-4">
                            {heading}
                        </h2>
                        <div className="flex">
                            <div className="flex flex-wrap flex-row text-2xl lg:text-5xl md:text-4xl font-light expertise-box">
                                {expertiseItems.map((item, index) => (
                                    <React.Fragment key={index}>
                                        <span className="relative p-2">
                                            <Link href={item.link} className="relative z-10 text-black">
                                                {item.text}
                                            </Link>
                                            <span
                                                className="absolute bottom-0 left-0 w-full h-[0.3em]"
                                                style={{ backgroundColor: item.underlineColor }}
                                            ></span>
                                        </span>
                                        {index < expertiseItems.length - 1 && (
                                            <span className="text-gray-400 py-4">//</span>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Image Section */}
                    <div className="flex relative py-12 px-6 w-full md:w-1/2 lg:w-1/3">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className={img.className}
                            >
                                <Image
                                    className="w-full"
                                    loading="lazy"
                                    alt={img.alt}
                                    src={img.src}
                                    width={img.width}
                                    height={img.height}
                                />
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}

BrandSectionOne.propTypes = {
    heading: PropTypes.string.isRequired,
    expertiseItems: PropTypes.arrayOf(
        PropTypes.shape({
            text: PropTypes.string.isRequired,
            link: PropTypes.string.isRequired,
            underlineColor: PropTypes.string.isRequired, // Color for the underline
        })
    ).isRequired,
    images: PropTypes.arrayOf(
        PropTypes.shape({
            alt: PropTypes.string.isRequired,
            src: PropTypes.string.isRequired,
            width: PropTypes.number.isRequired,
            height: PropTypes.number.isRequired,
            className: PropTypes.string.isRequired, // Tailwind classes for positioning
        })
    ).isRequired,
};
