// components/Dropdown.js
import { useState } from 'react';
import Link from 'next/link';

export default function Dropdown({ label, sections }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <div className="relative group">
            {/* Dropdown Button */}
            <button
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
                className="text-white hover:text-black inline-flex items-center"
            >
                {label}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>

            {/* Dropdown Content */}
            {isDropdownOpen && (
                <div
                    className="absolute mt-2 bg-white shadow-lg rounded-md p-4 min-w-[200px] transition-opacity duration-200 ease-in-out z-50"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                >
                    {sections.map((section, index) => (
                        <div key={index} className="mb-4">
                            <h3 className="text-gray-800 font-semibold mb-2">{section.heading}</h3>
                            <ul>
                                {section.links.map((link, idx) => (
                                    <li key={idx} className="mb-2">
                                        <Link href={link.href}>
                                            <a className="text-gray-600 hover:text-blue-600 transition duration-150">
                                                {link.label}
                                            </a>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
