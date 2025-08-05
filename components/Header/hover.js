// components/Hover.js
import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";

const Hover = ({ data }) => {
    const { mainTitle, mainContent, columns, sidebar } = data;

    return (
        <div className="flex flex-row gap-12 p-8 bg-gray-50 text-gray-900 font-sans">
            {/* Left Main Content */}
            <div className="flex-2 w-2/3">
                <h2 className="text-2xl font-semibold mb-4">{mainTitle}</h2>
                <div className="border-b border-gray-300 mb-6"></div>
                <div className="flex gap-20">
                    <p className="text-base w-1/2 text-gray-700 leading-relaxed mb-8">
                        {mainContent}
                    </p>

                    {/* Dynamic Columns of Links */}
                    {columns.map((column, index) => (
                        <div key={index} className={`w-${column.width}`}>
                            <h3 className="text-lg font-semibold mb-4 text-gray-900">{column.title}</h3>
                            <ul className="space-y-2">
                                {column.links.map((link, linkIndex) => (
                                    <li key={linkIndex} className="text-sm text-gray-800 font-medium">
                                        <Link href={link.url} passHref>
                                            <p className="cursor-pointer hover:underline">
                                                {link.text}
                                            </p>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="flex-1 w-1/3 bg-gray-100 p-6 rounded-lg">
                {sidebar.map((item, index) => (
                    <div key={index} className="mb-6">
                        <h3 className="text-lg font-semibold mb-4 text-gray-900">{item.title}</h3>
                        <Link href={item.url} passHref>
                        <p className="text-sm text-gray-700">{item.content}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};


export default Hover;