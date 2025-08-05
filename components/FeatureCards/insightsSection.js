import Image from 'next/image';
import Link from 'next/link';

const InsightsSection = ({ data }) => {
    return (
        <section className="bg-white text-black">
            <div className="container px-6 pb-16 mx-auto ">
                <div className="flex flex-wrap">
                    <div className="w-full flex flex-col md:flex-row pb-8 pt-16">
                        <div className="w-full lg:w-1/2 animation-item">
                            <h2 className="text-3xl lg:text-5xl font-bold mb-6 md:mb-12 md:px-4">
                                Insights
                            </h2>
                        </div>
                    </div>
                </div>
                {/* <div className="w-full flex flex-wrap mx-auto"> */}
                {/* Dynamically generate insight cards */}
                {/* Commenting out the card mapping section */}
                {
                    /*
                    {data?.map((insight, index) => (
                        <div key={index} className="lg:w-1/3 md:w-1/2 w-full flex items-stretch" data-filter-value={insight.category}>
                            <div className="lg:p-4 md:p-4 w-full pb-6 card-box-overlay">
                                <Link href={insight.link} className="flex sm:flex-row flex-col relative text-black">
                                    <div className="relative img-hover-state">
                                        <Image
                                            className="w-full rounded-t-md border-b-8 border-accent"
                                            src={insight.image}
                                            alt={insight.title}
                                            width={765}
                                            height={592}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="bkgrd-v-linear"></div>
                                    <div className="p-5 w-full absolute bottom-0 space-y-1">
                                        <span className="stroke-center text-base uppercase block featured-line">{insight.label}</span>
                                        <span className="text-sm w-full block featured-line">{insight.category}</span>
                                        <p className="text-xl md:text-2xl lg:text-2xl xl:text-3xl">{insight.title}</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    ))}
                    */
                }
                {/* </div> */}
            </div>
        </section>
    );
};

export default InsightsSection;
