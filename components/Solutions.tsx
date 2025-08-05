"use client";
import { Smartphone, Globe, Database, ShoppingCart, GraduationCap, Heart, Building, Car } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export const Solutions = () => {
  const solutions = [
    {
      icon: Smartphone,
      title: "Mobile-First Solutions",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences",
      technologies: ["React Native", "Flutter", "iOS Native", "Android Native"],
      useCases: ["Consumer Apps", "Enterprise Mobility", "IoT Integration", "Offline-First Apps"]
    },
    {
      icon: Globe,
      title: "Web Applications",
      description: "Scalable web platforms built with modern frameworks and cloud-native architecture",
      technologies: ["React/Next.js", "Node.js", "Python/Django", "Vue.js"],
      useCases: ["SaaS Platforms", "Admin Dashboards", "Customer Portals", "Progressive Web Apps"]
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Platforms",
      description: "Complete e-commerce solutions with payment integration and inventory management",
      technologies: ["Shopify", "WooCommerce", "Magento", "Custom Solutions"],
      useCases: ["Online Stores", "Marketplaces", "B2B Platforms", "Subscription Services"]
    },
    {
      icon: Database,
      title: "Enterprise Systems",
      description: "Robust enterprise applications that streamline operations and improve efficiency",
      technologies: ["Microservices", "API Integration", "Cloud Infrastructure", "DevOps"],
      useCases: ["CRM Systems", "ERP Solutions", "Workflow Automation", "Data Analytics"]
    },
    {
      icon: GraduationCap,
      title: "EdTech Solutions",
      description: "Educational technology platforms that enhance learning experiences",
      technologies: ["LMS Development", "Video Streaming", "Interactive Content", "Mobile Learning"],
      useCases: ["Online Courses", "Virtual Classrooms", "Assessment Tools", "Student Management"]
    },
    {
      icon: Heart,
      title: "Healthcare Apps",
      description: "HIPAA-compliant healthcare solutions for better patient care and management",
      technologies: ["FHIR Integration", "Telemedicine", "Health Analytics", "Wearable Integration"],
      useCases: ["Patient Portals", "Telehealth Apps", "Medical Records", "Health Monitoring"]
    }
  ];

  return (
    <section className="py-20 font-inter">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Solutions We <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Deliver</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to your industry needs,
            built with cutting-edge technologies and best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden`}
            >
              {/* Gradient highlight on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* Icon and Title Grouped */}
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-gray-200">
                    <solution.icon className="w-8 h-8 text-gray-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {solution.title}
                  </h3>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-gray-200 hover:text-gray-800 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Use Cases:</h4>
                  <ul className="space-y-2">
                    {solution.useCases.map((useCase, useCaseIndex) => (
                      <li key={useCaseIndex} className="text-sm text-gray-600 flex items-center group/usecase">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3 group-hover/usecase:bg-[#FF6A00] transition-colors duration-200"></div>
                        <span className="group-hover/usecase:text-gray-800 transition-colors duration-200">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Custom Solutions for Every Need</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't see exactly what you need? We specialize in creating bespoke solutions
              tailored to your unique requirements and business objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Improved Custom Solution Cards */}
            <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF]/5 to-[#FF6A00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#D420FF]/20 group-hover:to-[#FF6A00]/20 transition-all duration-300">
                  <Building className="w-8 h-8 text-gray-600 group-hover:text-[#D420FF] transition-colors duration-300 group-hover:animate-pulse" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] transition-all duration-300">Enterprise</h4>
                <p className="text-sm text-gray-600">Large-scale solutions for complex business needs</p>
              </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF]/5 to-[#FF6A00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#D420FF]/20 group-hover:to-[#FF6A00]/20 transition-all duration-300">
                  <Car className="w-8 h-8 text-gray-600 group-hover:text-[#FF6A00] transition-colors duration-300 group-hover:animate-pulse" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#D420FF] to-[#FF6A00] transition-all duration-300">Automotive</h4>
                <p className="text-sm text-gray-600">Connected car apps and automotive solutions</p>
              </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF]/5 to-[#FF6A00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#D420FF]/20 group-hover:to-[#FF6A00]/20 transition-all duration-300">
                  <Database className="w-8 h-8 text-gray-600 group-hover:text-[#D420FF] transition-colors duration-300 group-hover:animate-pulse" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#D420FF] to-[#FF6A00] transition-all duration-300">FinTech</h4>
                <p className="text-sm text-gray-600">Secure financial applications and payment systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
