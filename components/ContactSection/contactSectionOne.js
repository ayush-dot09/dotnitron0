// components/ContactSectionOne.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';
import React from 'react';

export default function ContactSectionOne({
    heading,
    description,
    link,
    images,
}) {
    return (
        <section id="discover-box" className="bg-white text-black">
            <div className="container px-6 mx-auto lg:py-16">
                <div className="flex flex-col md:flex-row items-center">

                    {/* Image Section */}
                    <div className="flex flex-row items-center relative p-6 animation-parallax-image-container md:w-1/2 lg:w-2/3">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className={img.className}
                            >
                                <Image
                                    className="w-full"
                                    src={img.src}
                                    loading="lazy"
                                    width={img.width}
                                    height={img.height}
                                    alt={img.alt}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Text Section */}
                    <div className="text-center md:text-left p-8 md:w-1/2 lg:w-1/3 xl:w-2/6">
                        <h2 className="text-2xl lg:text-5xl font-bold mb-4">
                            {heading}
                        </h2>
                        <p className="mb-8 leading-relaxed">
                            {description}
                        </p>
                        <div className="py-4 w-full">
                            <Link
                                href={link.href}
                                className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition-all"
                            >
                                <span className="pr-2">{link.text}</span>
                                <span className="icon-arrow-right text-xl"></span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

ContactSectionOne.propTypes = {
    heading: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    link: PropTypes.shape({
        href: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
    }).isRequired,
    images: PropTypes.arrayOf(
        PropTypes.shape({
            src: PropTypes.string.isRequired,
            alt: PropTypes.string.isRequired,
            width: PropTypes.number.isRequired,
            height: PropTypes.number.isRequired,
            className: PropTypes.string.isRequired,
        })
    ).isRequired,
};
