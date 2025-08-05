import Image from 'next/image';

const FeatureCardEight = ({ title, description, benefits }) => {
    return (
        <section className="bg-gray-100 text-black">
            <div className="container px-6 pt-16 mx-auto pb-16 accent-li-badge">
                <div className="lg:w-11/12 flex flex-wrap mx-auto">
                    <div className="w-full">
                        <div className="pb-12 lg:px-4 lg:w-2/4 mx-auto text-center">
                            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-center">
                                {title}
                            </h2>
                            <p className="text-base font-medium">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="lg:w-10/12 flex flex-wrap mx-auto">
                    <div className="w-full">
                        <div className="lg:w-full flex flex-wrap mx-auto">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="lg:w-1/2 md:w-1/2 w-full flex items-stretch h-auto">
                                    <div className="py-6 px-4">
                                        <div className="w-full flex items-stretch h-full">
                                            <div className="combo-2 lg:shadow-md bg-white rounded-md">
                                                <div className="w-full mb-5 flex">
                                                    <Image
                                                        className="rounded-t-md w-full"
                                                        loading="lazy"
                                                        width={491}
                                                        height={257}
                                                        src={benefit.imageSrc}
                                                        alt={benefit.imageAlt}
                                                    />
                                                </div>
                                                <div className="px-4 pb-4">
                                                    <h4>{benefit.title}</h4>
                                                    <div>
                                                        {benefit.description}
                                                    </div>
                                                    <div>
                                                        <ul>
                                                            {benefit.points.map((point, idx) => (
                                                                <li key={idx}>{point}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureCardEight;
