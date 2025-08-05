import Image from 'next/image';

const FeatureCardTen = ({ id, title, imageSrc, imageAlt, content, listItems, learnMoreLink }) => {
  return (
    <section id={id} className='bg-white text-black'>
      <div className="container px-6 py-16 mx-auto flex flex-col">
        <div className="lg:px-6">
          <div className="lg:w-11/12 flex flex-wrap mx-auto">
            <div className="lg:w-3/6 md:w-full w-full mb-4 lg:mb-0">
              <div className="lg:px-8 lg:pt-16">
                <Image
                  src={imageSrc}
                  className="w-full"
                  alt={imageAlt}
                  width={703}
                  height={446}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:w-3/6 md:w-full w-full">
              <div className="lg:px-8 combo-1 accent-li-badge">
                <div className="text-2xl md:text-5xl mb-4">{title}</div>
                <p>{content}</p>
                <ul className="list-disc pl-5 mt-4">
                  {listItems.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <div className="flex justify-start mt-12">
                  <a
                    className="border-2 border-neutral-800 py-2 px-6 w-fit flex justify-between items-center bg-transparent hover:bg-zinc-900 hover:text-white ease-in-out transition-all"
                    href={learnMoreLink}
                  >
                    <span className="pr-2">Learn more</span>
                    <span className="icon-arrow-right text-xl"></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCardTen;
