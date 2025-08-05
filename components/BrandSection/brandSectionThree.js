const BrandSectionThree = ({ quote, iconClass, name, title, description }) => {
  return (
    <section className="bg-gray-100 text-black">
      <div className="container px-6 py-16 mx-auto">
        <div className="flex flex-col text-center lg:w-2/3 mx-auto">
          <div className="mx-auto w-fit mb-5 flex">
            <i className={`bg-accent px-4 py-7 rounded-full ${iconClass}`}></i>
          </div>
          <h2 className="lg:text-3xl font-medium mb-4">
            {quote}
          </h2>
          <div className="flex items-center gap-4 justify-center mt-6">
            <div className="flex flex-col">
              <h4 className="font-medium md:text-xl">{name}</h4>
              <p className="text-base">{title}</p>
              <p className="text-base">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandSectionThree;
