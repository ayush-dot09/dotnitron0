import React from 'react';
import Image from 'next/image';


const InsightsGrid = ({ data }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((insight, index) => (
                <div key={index} className="w-full animation-item">
                    <a href={insight.href}>
                        <div className="w-full card-box-overlay">
                            <div className="relative img-hover-state">
                                <Image
                                    className="w-full h-[200px] object-cover rounded-t-md border-b-8 border-accent"
                                    src={insight.imgSrc}
                                    alt="insight"
                                    width={353}
                                    height={160}
                                    loading="lazy"
                                />
                            </div>
                            <div className="py-3 space-y-1">
                                {insight.category && (
                                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                        {insight.category}
                                    </span>
                                )}
                                <p className="text-xl font-bold text-black">{insight.title}</p>
                            </div>
                        </div>
                    </a>
                </div>
            ))}
        </div>
    );
};

export default InsightsGrid;