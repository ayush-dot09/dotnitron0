import Link from 'next/link';
import { FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';


export default function Footer() {
    return (
        <footer className="bg-zinc-900 text-white py-12">
            <div className="container mx-auto px-4">
                {/* Footer Content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    <div>
                        <Link href="/">
                            <img src="/images/logo.svg" alt="Dotnitron" className="h-8 w-auto" />
                        </Link>
                    </div>

                    {/* Who we are */}
                    <div>
                        <h3 className="text-lg font-bold mb-4"><a href="/who-we-are" className="hover:text-gray-400">Who We Are</a></h3>
                        <ul className="space-y-2">
                            <li><a href="/who-we-are#our-company" className="text-gray-400 hover:text-gray-300">Our Company</a></li>
                            <li><a href="/who-we-are#our-core-values" className="text-gray-400 hover:text-gray-300">Our Core Values</a></li>
                        </ul>

                    {/* What we do */}
                        <h3 className="text-lg font-bold mb-4 mt-6"><a href="/what-we-do" className="hover:text-gray-400">What We Do</a></h3>
                        <ul className="space-y-2">
                            <li><a href="/what-we-do/ai" className="text-gray-400 hover:text-gray-300">Artificial Intelligence</a></li>
                            <li><a href="/what-we-do/consulting" className="text-gray-400 hover:text-gray-300">Consulting</a></li>
                            <li><a href="/what-we-do/digital" className="text-gray-400 hover:text-gray-300">Digital</a></li>
                            <li><a href="/what-we-do/cloud-devops" className="text-gray-400 hover:text-gray-300">Cloud & DevOps</a></li>
                            <li><a href="/what-we-do/data" className="text-gray-400 hover:text-gray-300">Data</a></li>
                            <li><a href="/what-we-do/software-engineering" className="text-gray-400 hover:text-gray-300">Software Engineering</a></li>
                        </ul>
                    </div>
                        
                    {/* Industries */}
                    <div>
                        <h3 className="text-lg font-bold mb-4"><a href="/industries" className="hover:text-gray-400">Industries</a></h3>
                        <ul className="space-y-2">
                            <li><a href="/industries/financial-services" className="text-gray-400 hover:text-gray-300">Financial Services</a></li>
                            <li><a href="/industries/private-equity" className="text-gray-400 hover:text-gray-300">Private Equity</a></li>
                            <li><a href="/industries/healthcare" className="text-gray-400 hover:text-gray-300">Healthcare</a></li>
                            <li><a href="/industries/manufacturing" className="text-gray-400 hover:text-gray-300">Manufacturing</a></li>
                            <li><a href="/industries/energy-utilities" className="text-gray-400 hover:text-gray-300">Energy and Utilities</a></li>
                            <li><a href="/industries/retail-ecommerce" className="text-gray-400 hover:text-gray-300">Retail and E-Commerce</a></li>
                            <li><a href="/industries/logistics" className="text-gray-400 hover:text-gray-300">Logistics</a></li>
                        </ul>
                    </div>

                    {/* Insights */}
                    <div>
                        <h3 className="text-lg font-bold mb-4"><a href="/insights" className="hover:text-gray-400">Insights</a></h3>
                        <ul className="space-y-2">
                            <li><a href='/insights/quantum-computing-and-ai' className="text-gray-400 hover:text-gray-300">Quantum Computing and AI</a></li>
                            <li><a href='/insights/navigating-ai-compliance' className="text-gray-400 hover:text-gray-300">Navigating AI Compliance</a></li>
                            <li><a href="/insights/data-privacy-in-the-age-of-ai" className="text-gray-400 hover:text-gray-300">Data Privacy in the Age of AI</a></li>
                            <li><a href="/insights/ethical-ai-development" className="text-gray-400 hover:text-gray-300">Ethical AI Development</a></li>
                            <li><a href="/insights/ai-driven-business-transformation" className="text-gray-400 hover:text-gray-300">AI-Driven Business Transformation</a></li>
                            <li><a href="/insights/revolutionizing-finance-with-ai" className="text-gray-400 hover:text-gray-300">Revolutionizing Finance with AI</a></li>
                            <li><a href="/insights/integrating-ai-into-legacy-systems" className="text-gray-400 hover:text-gray-300">Integrating AI into Legacy Systems</a></li>
                            <li><a href="/insights/auditing-ai-systems-best-practices" className="text-gray-400 hover:text-gray-300">Auditing AI Systems</a></li>
                            <li><a href="/insights/sustainable-ai-minimizing-environmental-impact" className="text-gray-400 hover:text-gray-300">Sustainable AI</a></li>
                            <li><a href="/insights/data-governance-frameworks-building-a-solid-foundation-for-ai-initiatives" className="text-gray-400 hover:text-gray-300">Data Governance Frameworks</a></li>
                            <li><a href="/insights/blockchain-and-ai-unlocking-new-possibilities-through-integration" className="text-gray-400 hover:text-gray-300">Blockchain and AI</a></li>
                        </ul>
                    </div>

                    {/* Careers*/}
                    <div>
                        <h3 className="text-lg font-bold mb-4"><a href="/careers" className="hover:text-gray-400">Careers</a></h3>
                        <h3 className="text-lg font-bold mb-4 mt-6"><a href="/contact-us" className="hover:text-gray-400">Contact Us</a></h3>
                    </div>
                </div>

                {/* Social Icons and Additional Links */}
                <div className="flex flex-col items-center space-y-4 lg:flex-row lg:justify-between lg:space-y-0 text-gray-400 text-sm">
                    <div className="flex space-x-6 text-2xl">
                        <a href="https://x.com/dotnitron" target="_blank" className="hover:text-white"><FaTwitter /></a>
                        <a href="https://www.linkedin.com/company/dotnitron" target="_blank" className="hover:text-white"><FaLinkedinIn /></a>
                        <a href="https://www.instagram.com/dotnitron" target="_blank" className="hover:text-white"><FaInstagram /></a>
                    </div>

                    <p className="mt-4 lg:mt-0 text-gray-400 text-sm">© 2023 Dotnitron Technologies Private Limited – Empowering Business Futures Through AI Innovation.</p>
                </div>
            </div>
        </footer>
    );
}
