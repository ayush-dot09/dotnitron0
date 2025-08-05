import Image from 'next/image';
import PropTypes from 'prop-types';


const FeatureCardEleven = ({ title, description, items, imageSrc, link }) => {
  return (
    <section id="Capital-Markets" className="bg-gray-100 text-black">
      <div className="container px-6 py-16 mx-auto flex flex-col">
        <div className="lg:px-6">
          <div className="lg:w-11/12 flex flex-wrap mx-auto">
            {/* Left Column */}
            <div className="lg:w-3/6 md:w-full w-full mb-4 lg:mb-0">
              <div className="lg:px-8">
                <div className="text-2xl md:text-5xl mb-4">{title}</div>
                <p className="text-base font-medium mb-4">{description}</p>
                <ul className="list-disc pl-5 mt-4">
                  {items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <div className="flex justify-start mt-12">
                  <a
                    className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white transition-all"
                    href={link.url}
                  >
                    <span className="pr-2">{link.label}</span>
                    <span className="icon-arrow-right text-xl"></span>
                  </a>
                </div>
              </div>
            </div>
            {/* Right Column */}
            <div className="lg:w-3/6 md:w-full w-full">
              <div className="lg:px-8 lg:pt-16">
                <Image
                  src={imageSrc}
                  className="w-full"
                  width={703}
                  height={446}
                  alt="Industries"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

FeatureCardEleven.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  imageSrc: PropTypes.string.isRequired,
  link: PropTypes.shape({
    url: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  }).isRequired,
};

export default FeatureCardEleven;
