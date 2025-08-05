import React from 'react';

const FeatureCardSix = ({ heading, data }) => {
    return (
        <section className="bg-white text-black">
            <div className="container px-6 py-16 mx-auto">
                <div className="flex flex-col lg:w-11/12 mx-auto">
                    <div className="w-full animation-item">
                        <div className="lg:text-center space-y-5 mx-auto">
                            <h2 className="text-2xl md:text-4xl font-bold mb-8">
                                {heading}
                            </h2>
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center">
                        {data.map((card, index) => (
                            <div
                                key={index}
                                className="w-full md:w-1/3 lg:w-1/3 px-4 mb-8"
                            >
                                <div className="bg-white shadow-lg rounded-lg flex flex-col h-full p-6">
                                    <div className="w-fit mb-5 flex">
                                        <img
                                            src={card.imageSrc}
                                            className="rounded-t-md"
                                            alt={card.altText}
                                        />
                                    </div>
                                    <h4 className="font-semibold text-lg mb-3">
                                        {card.title}
                                    </h4>
                                    <p className="text-gray-700 mb-4">
                                        {card.description}
                                    </p>
                                    {card.listItems && card.listItems.length > 0 && (
                                        <ul className="list-disc list-inside mb-4 text-gray-700">
                                            {card.listItems.map((item, idx) => (
                                                <li key={idx}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                                    {card.subSections && card.subSections.length > 0 && (
                                        <div className="space-y-4">
                                            {card.subSections.map((section, idx) => (
                                                <div key={idx}>
                                                    <strong>{section.title}</strong>
                                                    <p>{section.content}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureCardSix;
