// components/FeatureCardOne.js
import Link from 'next/link';
import PropTypes from 'prop-types';

export default function FeatureCardOne({
    heading,
    subheading,
    description,
    cards,
}) {
    return (
        <section className="relative py-16 bg-white from-white via-purple-50 to-white">
            <div className="container mx-auto px-6">
                {/* Heading Section */}
                <div className="text-center mb-10 text-black">
                    <h2 className="text-2xl md:text-4xl font-thin mb-2">
                        {heading}
                    </h2>
                    <h2 className="text-xl md:text-4xl font-bold mb-4">
                        {subheading}
                    </h2>
                    <p className="text-sm lg:text-center lg:mx-60 text-gray-700">
                        {description}
                    </p>
                </div>

                {/* Cards Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
                    {cards.map((card, index) => (
                        <div className="relative group" key={index}>
                            <Link href={card.link}>
                                {/* Using Link to wrap the entire card without an <a> tag */}
                                <div
                                    className="flex flex-col w-full h-[130px] lg:h-[130px] shadow-xl rounded-lg overflow-hidden bg-cover bg-center bg-no-repeat cursor-pointer"
                                    style={{ backgroundImage: `url('${card.backgroundImage}')` }}
                                >
                                    <div className="p-5 z-10 relative bg-black bg-opacity-50 h-full flex flex-col justify-end">
                                        <span className="text-white text-xl font-medium">
                                            {card.title}
                                        </span>
                                        <span className="text-white text-sm font-semibold">
                                            {card.description}
                                        </span>
                                    </div>
                                    {/* Brighter and more vibrant purple bar */}
                                    <div className="h-4 bg-gradient-to-r from-[#5e2bff] to-[#ff6b00] absolute bottom-0 left-0 right-0 group-hover:h-6 transition-all duration-300"></div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

FeatureCardOne.propTypes = {
    heading: PropTypes.string.isRequired,
    subheading: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    cards: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            description: PropTypes.string.isRequired,
            backgroundImage: PropTypes.string.isRequired,
            link: PropTypes.string.isRequired,
        })
    ).isRequired,
};
