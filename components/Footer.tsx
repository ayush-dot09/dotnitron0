"use client";

import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: "Mobile App Development", href: "/#tech-trends" },
      { name: "Web Development", href: "/#tech-trends" },
      { name: "UI/UX Design", href: "/#tech-trends" },
      { name: "Cloud Solutions", href: "/#tech-trends" },
      { name: "DevOps Services", href: "/#tech-trends" },
      { name: "Consulting", href: "/#success-stories" }
    ],
    company: [
      { name: "About Us", href: "/#about" },
      { name: "Our Solutions", href: "/#solutions" },
      { name: "Tech Trends", href: "/#tech-trends" },
      { name: "What We Offer", href: "/#what-we-offer" },
      { name: "Success Stories", href: "/#success-stories" },
      { name: "FAQ", href: "/#faq" },
    ],
    resources: [
      { name: "Human Productivity", href: "/articles/human-productivity" },
      { name: "Operational Efficiency", href: "/articles/operational-efficiency" },
      { name: "The Future of Work", href: "/articles/the-future-of-work-ai-automation-workforce-displacement-and-economic-transformation" },
      { name: "AI & Internet of Things", href: "/articles/ai-and-iot-creating-intelligent-connected-environments" },
      { name: "Mitigating Bias in AI", href: "/articles/mitigating-bias-in-ai" },
      { name: "Sustainable AI", href: "/articles/sustainable-ai-minimizing-environmental-impact-through-green-computing" }
    ]
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/dotnitron", name: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/dotnitron", name: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/dotnitron", name: "Twitter" },
    { icon: Instagram, href: "https://www.instagram.com/dotnitron/", name: "Instagram" }
  ];

  const FooterSection = ({ title, links }: { title: string; links: { name: string; href: string }[] }) => (
    <div className="col-span-1">
      <h3 className="text-lg font-semibold mb-6">{title}</h3>
      <ul className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-3">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="text-gray-300 hover:text-[#FF6A00] dark:hover:text-[#FF8A3D] transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <Link href="/">
                <div className="flex items-center space-x-2 mb-6">
                  <img src="/images/logo.svg" alt="Dotnitron Logo" className="w-8 h-8" />
                  <span className="text-2xl font-bold">dotnitron</span>
                </div>
              </Link>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transforming ideas into digital excellence. We're a passionate team of developers, designers,
                and strategists dedicated to creating innovative solutions that drive business growth.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="w-5 h-5 text-[#FF6A00]" />
                  <span>info@dotnitron.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-[#FF6A00]" />
                  <span>B-9/16 Ground Floor, B-block, Krishna Nagar, Shahdara, Delhi, India</span>
                </div>
              </div>
            </div>

            {/* Footer Sections */}
            <FooterSection title="Services" links={footerLinks.services} />
            <FooterSection title="Company" links={footerLinks.company} />
            <FooterSection title="Resources" links={footerLinks.resources} />
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 py-8 px-4">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-6">
              Get the latest insights on app development trends and tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/30 text-white"
              />
              <button className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] rounded-lg hover:from-[#FF6A00] hover:to-[#D420FF] shadow-md hover:shadow-lg hover:shadow-[#FF6A00]/30 transition-all duration-300 transform hover:-translate-y-0.5 focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6A00]/50 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-300 mb-4 md:mb-0">
              <p>&copy; {currentYear} dotnitron. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-[#FF6A00] dark:hover:text-[#FF8A3D] transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
