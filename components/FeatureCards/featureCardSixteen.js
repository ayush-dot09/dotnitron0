const FeatureCardSixteen = ({
  title,
  description1,
  description2,
  buttonText,
  buttonLink,
  images = []  // Default to an empty array to prevent the error
}) => {
  return (
    <section id="evp" className="bg-white text-black">
      <div className="container px-6 mx-auto py-16">
        <div className="flex flex-col lg:flex-row md:flex-row items-center">
          {/* Left Text Section */}
          <div className="text-left lg:p-8 md:p-8 md:w-1/2 lg:w-1/2 xl:w-1/2">
            <h2 className="text-3xl lg:text-5xl font-thin mb-4 lg:leading-tight">
              {title}
            </h2>
            <div className="lg:w-full flex flex-wrap mx-auto">
              <div className="w-full flex flex-wrap">
                <div className="pb-6 lg:inline-block">
                  <div className="w-full lg:flex h-full">
                    <div className="p-5 bg-white rounded-md shadow-lg">
                      <p>{description1}</p>
                      <p>{description2}</p>
                      <div className="flex justify-start mt-12">
                        <a
                          className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition"
                          href={buttonLink}
                        >
                          <span className="pr-2">{buttonText}</span>
                          <span className="icon-arrow-right text-xl">&nbsp;</span>
                        </a>
                      </div>
                      <div className="single-rte mt-8">
                        <h4><strong></strong></h4>
                      </div>
                      <p></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative w-full flex-1">
            <div className="relative w-full flex-1 section-image animation-parallax-image-container mb-16">
              <div>
                {/* Check if images is an array and has length */}
                {Array.isArray(images) && images.length > 0 ? (
                  images.map((image, index) => (
                    <div
                      key={index}
                      className={`absolute ${image.position} animation-item`}
                      style={{ transform: image.transform }}
                    >
                      <img
                        className="w-full"
                        alt={image.alt}
                        src={image.src}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                      />
                    </div>
                  ))
                ) : (
                  <p>No images available</p> // Fallback in case images prop is empty
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardSixteen;
