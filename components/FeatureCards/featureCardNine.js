// components/FeatureCard.js

import Image from 'next/image';

const FeatureCardNine = ({ serviceData }) => {
    return (
        <section className="bg-gray-100 text-black">
            <div className="container px-6 py-16 mx-auto">
                <div className="flex flex-wrap mt-10 animation-stagger-container">
                    {serviceData.map((service, index) => (
                        <div key={index} className="lg:w-1/3 md:w-1/3 w-full animation-item">
                            <div className="pb-6 lg:p-4 md:p-4 h-full flex">
                                <a href={service.href} className="text-sm flex grow">
                                    <div className="w-full card-box-overlay animation-up-custom drop-shadow-md hover:drop-shadow-xl bg-white rounded-b-md rounded-t-md">
                                        <div className="relative img-hover-state">
                                            <Image
                                                className="w-full object-cover object-center rounded-t-md h-48"
                                                src={service.src}
                                                loading="lazy"
                                                width={490}
                                                height={280}
                                                alt={service.alt}
                                            />
                                        </div>
                                        <div className="p-5 space-y-2">
                                            <h3 className="font-bold text-3xl">{service.title}</h3>
                                            <p className="text-sm py-4">{service.description}</p>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureCardNine;
