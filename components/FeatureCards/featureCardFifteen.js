const FeatureCardFifteen = ({ title, description, imageUrls }) => {
  return (
    <section id="innovation" className="bg-white text-black">
      <div className="container px-6 mx-auto py-16">
        <div className="flex flex-col lg:flex-row md:flex-row items-center">
          {/* Image section */}
          <div className="md:w-1/2 lg:w-2/3 lg:p-8 w-full">
            <div className="md:w-4/5">
              <div className="relative w-full flex-1 section-image">
                <div className="absolute left-0 top-8 w-1/2">
                  <img
                    className="w-full"
                    loading="lazy"
                    width="336"
                    height="505"
                    alt={title}
                    src={imageUrls[0]}
                  />
                </div>
                <div className="absolute -bottom-12 lg:bottom-12 left-1/2 -translate-x-1/2 w-3/4 z-10">
                  <img
                    className="w-full"
                    loading="lazy"
                    width="524"
                    height="332"
                    alt={title}
                    src={imageUrls[1]}
                  />
                </div>
                <div className="absolute right-8 -top-8 w-1/2">
                  <img
                    className="w-full"
                    loading="lazy"
                    width="352"
                    height="504"
                    alt={title}
                    src={imageUrls[2]}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Text content section */}
          <div className="md:w-1/2 lg:w-2/3 lg:p-8 lg:mt-16 mt-24">
            <div className="md:w-5/5 mb-8 leading-relaxed">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 lg:leading-tight">
                {title}
              </h2>
              <p className="text-lg font-medium my-8">{description.main}</p>
              <p>{description.sub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardFifteen;
