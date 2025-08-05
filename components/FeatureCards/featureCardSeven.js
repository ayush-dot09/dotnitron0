const FeatureCardSeven = ({ title, description, items }) => {
    return (
        <section className="bg-white text-black">
            <div className="container px-6 pt-16 mx-auto pb-16 accent-li-badge">
                <div className="lg:w-11/12 flex flex-wrap mx-auto">
                    <div className="w-full">
                        <div className="lg:px-4 lg:w-2/4 mx-auto text-center">
                            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-center">{title}</h2>
                            <p className="text-base font-medium">{description}</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap mt-10 animation-stagger-container">
                    {items.map((item, index) => (
                        <div key={index} className="lg:w-1/4 md:w-full animation-item">
                            <div className="pb-6 lg:p-4">
                                <div className="w-fit mb-5 flex">
                                    <i className={`${item.icon} p-3 bg-accent rounded-full`}></i>
                                </div>
                                <h4 className="font-medium md:text-xl mb-4">
                                    {item.heading}
                                </h4>
                                <p className="text-base">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureCardSeven;
