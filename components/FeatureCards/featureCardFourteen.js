const FeatureCardFourteen = ({ sectionId, heading, description, values }) => {
  return (
    <section id={sectionId} className="bg-white text-black">
      <div className="container px-6 py-16 mx-auto">
        <div className="flex flex-col lg:text-center md:text-center lg:w-2/3 space-y-5 mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">{heading}</h2>
          <p className="mx-auto leading-relaxed text-lg">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap mt-10">
          {values.map((value, index) => (
            <div key={index} className="lg:w-1/3 md:w-1/3 w-full">
              <div className="pb-6 lg:p-4 md:p-4">
                <div className="w-fit bg-accent px-3 py-2 rounded-full text-xl font-medium mb-6">{value.number}</div>
                <h4 className="font-bold md:text-xl mb-4">{value.title}</h4>
                <p className="text-base">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCardFourteen;
