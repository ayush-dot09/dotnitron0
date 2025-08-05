// components/FeatureCardThree.js
import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';
import React from 'react';

export default function FeatureCardThree({
    heading,
    mainArticle,
    secondaryArticles,
    exploreLink,
}) {
    return (
        <section id="thought-box" className="bg-gray-100">
            <div className="container px-6 py-16 mx-auto">
                <h2 className="text-2xl md:text-5xl font-bold mb-12 text-black">{heading}</h2>
                <div className="flex flex-wrap -m-4">

                    {/* Main Article Section */}
                    <div className="lg:w-1/2 md:w-1/2 w-full">
                        <Link href={mainArticle.link}>
                            <div className="p-4 w-full card-box-overlay">
                                <div className="flex sm:flex-row flex-col relative text-black">
                                    <div className="relative img-hover-state">
                                        <Image
                                            className="w-full rounded-t-md border-b-8 border-accent"
                                            src={mainArticle.image.src}
                                            loading="lazy"
                                            width={mainArticle.image.width}
                                            height={mainArticle.image.height}
                                            alt={mainArticle.image.alt}
                                        />
                                    </div>
                                    <div className="bkgrd-v-linear"></div>
                                    <div className="p-5 w-full absolute bottom-0 space-y-1 text-black">
                                        <span className="stroke-center text-base uppercase block featured-line">
                                            {mainArticle.category}
                                        </span>
                                        <span className="text-sm w-full block featured-line text-black">
                                            {mainArticle.subCategory}
                                        </span>
                                        <p className="text-xl md:text-3xl text-black">
                                            {mainArticle.title}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Two Smaller Articles Section */}
                    <div className="p-0 lg:w-1/2 md:w-1/2 w-full">
                        <div className="flex flex-row">

                            {/* Article 1 */}
                            <div className="w-1/2">
                                <Link href={secondaryArticles[0].link}>
                                    <div className="p-4 w-full card-box-overlay">
                                        <div className="relative img-hover-state">
                                            <Image
                                                className="w-full rounded-t-md border-b-8 border-accent"
                                                src={secondaryArticles[0].image.src}
                                                loading="lazy"
                                                width={secondaryArticles[0].image.width}
                                                height={secondaryArticles[0].image.height}
                                                alt={secondaryArticles[0].image.alt}
                                            />
                                        </div>
                                        <div className="py-3 space-y-1 text-black">
                                            <span className="text-sm w-full block text-black">
                                                {secondaryArticles[0].category}
                                            </span>
                                            <p className="text-lg font-medium text-black">
                                                {secondaryArticles[0].title}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Article 2 */}
                            <div className="w-1/2">
                                <Link href={secondaryArticles[1].link}>
                                    <div className="p-4 w-full card-box-overlay">
                                        <div className="relative img-hover-state">
                                            <Image
                                                className="w-full rounded-t-md border-b-8 border-accent"
                                                src={secondaryArticles[1].image.src}
                                                loading="lazy"
                                                width={secondaryArticles[1].image.width}
                                                height={secondaryArticles[1].image.height}
                                                alt={secondaryArticles[1].image.alt}
                                            />
                                        </div>
                                        <div className="py-3 space-y-1 text-black">
                                            <span className="text-sm w-full block text-black">
                                                {secondaryArticles[1].category}
                                            </span>
                                            <p className="text-lg font-medium text-black">
                                                {secondaryArticles[1].title}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div >

                        {/* Explore Articles Link */}
                        < div className="flex sm:flex-row justify-center md:justify-start" >
                            <div className="p-4 lg:w-1/2 md:w-full">
                                <Link
                                    href={exploreLink.href}
                                    className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition-all text-black"
                                >
                                    <span className="pr-2">{exploreLink.text}</span>
                                    <span className="icon-arrow-right text-xl"></span>
                                </Link>
                            </div>
                        </div >
                    </div >
                </div >
            </div >
        </section >
    );
}

FeatureCardThree.propTypes = {
    heading: PropTypes.string.isRequired,
    mainArticle: PropTypes.shape({
        link: PropTypes.string.isRequired,
        image: PropTypes.shape({
            src: PropTypes.string.isRequired,
            alt: PropTypes.string.isRequired,
            width: PropTypes.number.isRequired,
            height: PropTypes.number.isRequired,
        }).isRequired,
        category: PropTypes.string.isRequired,
        subCategory: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
    }).isRequired,
    secondaryArticles: PropTypes.arrayOf(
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
