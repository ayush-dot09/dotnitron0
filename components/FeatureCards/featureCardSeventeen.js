import Image from 'next/image';

const FeatureCardSeventeen = ({ heading, description, subDescription, items, images }) => {
  return (
    <section className='bg-white text-black'>
      <div className="container px-6 mx-auto py-16">
        <div className="flex flex-col lg:flex-row md:flex-row items-center">
          <div className="text-left lg:p-8 md:p-8 md:w-1/2 lg:w-1/2 xl:w-1/2">
            <h2 className="text-2xl lg:text-5xl font-thin mb-4 lg:leading-tight">
              {heading}
            </h2>
            <p className="mb-8 leading-relaxed">{description}</p>
            <p>{subDescription}</p>
            <ul className="list-disc ml-6">
              {items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="relative w-full flex-1 mb-16">
            <div>
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`absolute ${image.position} w-${image.width}`}
                  style={{ top: image.top, left: image.left, transform: image.transform }}
                >
                  <Image
                    className="w-full"
                    alt={image.alt}
                    src={image.src}
                    width={image.imgWidth}
                    height={image.imgHeight}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardSeventeen;
