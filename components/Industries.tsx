"use client";
import {
  Building2,
  ShoppingBag,
  GraduationCap,
  Heart,
  Car,
  Home,
  Utensils,
  Gamepad2,
  Plane,
  Shield,
  TrendingUp,
  Music
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export const Industries = () => {
  const industries = [
    {
      icon: ShoppingBag,
      title: "E-commerce & Retail",
      description: "Online stores, marketplaces, and retail management systems",
      projects: "6 Projects",
      expertise: ["Multi-vendor platforms", "Inventory management", "Payment gateways", "Mobile commerce"]
    },
    {
      icon: Heart,
      title: "Healthcare & MedTech",
      description: "HIPAA-compliant healthcare solutions and medical applications",
      projects: "3 Projects",
      expertise: ["Telemedicine apps", "Patient portals", "Health monitoring", "Medical records"]
    },
    {
      icon: GraduationCap,
      title: "Education & E-learning",
      description: "Learning management systems and educational platforms",
      projects: "5 Projects",
      expertise: ["LMS development", "Online courses", "Virtual classrooms", "Student tracking"]
    },
    {
      icon: TrendingUp,
      title: "FinTech & Banking",
      description: "Financial applications and payment processing solutions",
      projects: "4 Projects",
      expertise: ["Mobile banking", "Payment systems", "Trading platforms", "Cryptocurrency"]
    },
    {
      icon: Car,
      title: "Automotive & Transportation",
      description: "Connected car apps and fleet management solutions",
      projects: "2 Projects",
      expertise: ["Fleet tracking", "Driver apps", "Vehicle diagnostics", "Route optimization"]
    },
    {
      icon: Home,
      title: "Real Estate & PropTech",
      description: "Property management and real estate marketplace applications",
      projects: "4 Projects",
      expertise: ["Property listings", "Virtual tours", "Rental management", "Investment platforms"]
    },
    {
      icon: Utensils,
      title: "Food & Hospitality",
      description: "Restaurant management and food delivery applications",
      projects: "5 Projects",
      expertise: ["Food delivery", "Restaurant POS", "Table booking", "Menu management"]
    },
    {
      icon: Gamepad2,
      title: "Gaming & Entertainment",
      description: "Mobile games and entertainment platform development",
      projects: "2 Projects",
      expertise: ["Mobile games", "Streaming platforms", "Social gaming", "AR/VR experiences"]
    },
    {
      icon: Plane,
      title: "Travel & Tourism",
      description: "Travel booking and tourism management applications",
      projects: "3 Projects",
      expertise: ["Booking systems", "Travel guides", "Hotel management", "Trip planning"]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Cybersecurity solutions and compliance management systems",
      projects: "2 Projects",
      expertise: ["Security audits", "Compliance tracking", "Access control", "Data protection"]
    },
    {
      icon: Building2,
      title: "Enterprise & B2B",
      description: "Business process automation and enterprise solutions",
      projects: "9 Projects",
      expertise: ["CRM systems", "ERP solutions", "Workflow automation", "Business intelligence"]
    },
    {
      icon: Music,
      title: "Media & Content",
      description: "Content management and media streaming applications",
      projects: "5 Projects",
      expertise: ["Content platforms", "Media streaming", "Social networks", "Digital publishing"]
    }
  ];
  

  return (
    <section className="py-20 font-inter">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Industries We <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] text-transparent bg-clip-text">Cater To</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our diverse portfolio spans across multiple industries, bringing specialized knowledge
            and domain expertise to deliver solutions that meet industry-specific requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden`}
            >
              {/* Gradient highlight on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              
              {/* Icon and Title Grouped */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                  <industry.icon className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {industry.title}
                </h3>
              </div>

              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                {industry.description}
              </p>

              <div className="text-sm text-gray-600 font-semibold mb-3">
                {industry.projects}
              </div>

              <ul className="space-y-1">
                {industry.expertise.slice(0, 2).map((item, itemIndex) => (
                  <li key={itemIndex} className="text-xs text-gray-600 flex items-center group/expertise">
                    <div className="w-1 h-1 bg-gray-400 rounded-full mr-2 group-hover/expertise:bg-[#FF6A00] transition-colors duration-200"></div>
                    <span className="group-hover/expertise:text-gray-800 transition-colors duration-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Industry-Specific Expertise
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We understand that each industry has unique challenges, regulations, and user expectations.
              Our team brings deep domain knowledge to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-2">50+</div>
              <div className="text-gray-900 font-medium mb-2">Projects Delivered</div>
              <div className="text-sm text-gray-600">Across all industries</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-2">12</div>
              <div className="text-gray-900 font-medium mb-2">Industries Served</div>
              <div className="text-sm text-gray-600">With specialized solutions</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-2">98%</div>
              <div className="text-gray-900 font-medium mb-2">Client Retention</div>
              <div className="text-sm text-gray-600">Long-term partnerships</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
