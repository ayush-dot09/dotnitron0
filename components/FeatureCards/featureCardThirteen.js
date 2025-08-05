import Image from 'next/image';

const FeatureCardThirteen = ({ images, title, paragraphs, links }) => {
  return (
    <section className='bg-white' id="our-company">
      <div className="container px-6 mx-auto lg:py-16 bg-white text-black">
        <div className="flex flex-col lg:flex-row md:flex-row items-center">
          <div className="relative w-full flex-1 mb-16">
            <div>
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`absolute ${image.position} w-${image.widthFraction}`}
                >
                  <Image
                    className="w-full"
                    alt={image.alt}
                    src={image.src}
                    loading="lazy"
                    width={image.width}
                    height={image.height}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="text-left md:w-1/2 lg:w-1/2 p-8">
            <h2 className="lg:text-3xl font-bold mb-4">{title}</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="mb-8 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {links.map((link, index) => (
              <p key={index}>
                <strong>
                  <a href={link.href}>{link.text}</a>
                </strong>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardThirteen;
