import React from 'react';

const FeatureCardTwelwe = ({ title, description, features, imageSrc }) => {
  return (
    <section
      id={title.toLowerCase().replace(/\s+/g, '-')}
      className="bg-gray-100 bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: 'url("")' }} // Add your background image path here if needed
    >
      <div className="container px-6 py-16 mx-auto flex flex-col lg:flex-row lg:items-center">
        {/* Left Column */}
        <div className="lg:w-4/12 md:w-full text-left">
          <h2 className="text-2xl md:text-5xl mb-4 font-bold">{title}</h2>
          <p className="text-base font-medium">{description}</p>
        </div>

        {/* Right Column */}
        <div className="lg:w-8/12 md:w-full flex flex-wrap mt-12 lg:mt-0 lg:ml-8">
          {features.map((feature, index) => (
            <div key={index} className="w-full lg:w-1/2 p-4">
              <div className="p-5 bg-white rounded-md shadow-lg flex flex-col h-full">
                <h4 className="font-bold">{feature.heading}</h4>
                <p className="mt-2">{feature.description}</p>
                {feature.points && (
                  <ul className="list-disc pl-5 mt-2">
                    {feature.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}

          {/* Image Box */}
          <div className="w-full lg:w-1/2 p-4">
            <div className="rounded-md shadow-lg overflow-hidden">
              <img
                className="w-full rounded-md"
                alt="Tech Modernization"
                src={imageSrc}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardTwelwe;
