// components/FeatureCardFour.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';
import React from 'react';

export default function FeatureCardFour({
    heading,
    caseStudies,
    exploreLink,
}) {
    return (
        <section id="slider-box" className="bg-gray-100">
            <div className="container px-6 py-16 mx-auto">
                <h2 className="text-2xl md:text-5xl font-bold mb-12 text-black">{heading}</h2>
                <div className="w-full flex flex-wrap mx-auto">

                    {caseStudies.map((study, index) => (
                        <div key={index} className="lg:w-1/3 md:w-1/3 w-full flex items-stretch">
                            <div className="pb-6 lg:p-4 md:p-4 flex grow">
                                <div className="w-full flex items-stretch h-full">
                                    <Link href={study.link}>
                                        <div className="w-full card-box-overlay">
                                            <div className="relative img-hover-state">
                                                <Image
                                                    className="w-full object-cover object-center rounded-md"
                                                    src={study.image.src}
                                                    loading="lazy"
                                                    width={study.image.width}
                                                    height={study.image.height}
                                                    alt={study.image.alt}
                                                />
                                            </div>
                                            <div className="p-4 bg-gray-100 mr-16 md:mr-16 xl:mr-24 -mt-24 lg:-mt-16 relative">
                                                <span className="text-sm w-full block py-2 text-gray-400">
                                                    {study.category}
                                                </span>
                                                <p className="text-xl md:text-md lg:text-xl text-black">
                                                    {study.title}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>

                {/* Explore All Case Studies Button */}
                <div className="py-12 w-full flex justify-center">
                    <Link
                        href={exploreLink.href}
                        className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition-all text-black"
                    >
                        <span className="pr-2">{exploreLink.text}</span>
                        <span className="icon-arrow-right text-xl"></span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

FeatureCardFour.propTypes = {
    heading: PropTypes.string.isRequired,
    caseStudies: PropTypes.arrayOf(
        PropTypes.shape({
            link: PropTypes.string.isRequired,
            image: PropTypes.shape({
                src: PropTypes.string.isRequired,
                alt: PropTypes.string.isRequired,
                width: PropTypes.number.isRequired,
                height: PropTypes.number.isRequired,
            }).isRequired,
            category: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
        })
    ).isRequired,
    exploreLink: PropTypes.shape({
        text: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
    }).isRequired,
};
