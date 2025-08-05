import Image from 'next/image';

const FeatureCardFive = ({ title, images }) => {
    return (
        <section className='bg-white text-black'>
            <div className="container px-6 mx-auto pt-16">
                <div className="flex flex-col lg:flex-row md:flex-row items-center">
                    <div className="text-left lg:p-8 md:p-8 md:w-1/2 lg:w-1/2 xl:w-1/2">
                        <h2 className="text-4xl font-thin lg:text-5xl mb-4 lg:leading-tight section-title">
                            {title}
                        </h2>
                    </div>
                    <div className="relative w-full flex-1 section-image animation-parallax-image-container mb-16">
                        <div>
                            {/* Image 1 */}
                            {images[0] && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 animation-item hidden md:block">
                                    <Image
                                        className="w-full"
                                        alt={images[0].alt}
                                        src={images[0].src}
                                        width={500}
                                        height={500}
                                    />
                                </div>
                            )}

                            {/* Image 2 */}
                            {images[1] && (
                                <div className="absolute right-8 bottom-0 w-1/3 animation-item hidden md:block">
                                    <Image
                                        className="w-full"
                                        alt={images[1].alt}
                                        src={images[1].src}
                                        width={500}
                                        height={500}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureCardFive;
