"use client";
import { useState, useEffect, useRef } from "react";
import {
  Smartphone,
  Globe,
  Database,
  Cloud,
  Shield,
  Zap,
  Code,
  Palette,
  Search,
  BarChart3,
  Headphones,
  Wrench,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const WhatWeOffer = () => {
 
  const sectionRef = useRef<HTMLDivElement>(null); 

  const services = [
    {
      id: "mobile",
      title: "Mobile App Development",
      icon: Smartphone,
      description:
        "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: [
        { icon: Code, title: "Native iOS & Android", desc: "Platform-specific development for optimal performance" },
        { icon: Zap, title: "Cross-Platform", desc: "React Native & Flutter solutions for faster deployment" },
        { icon: Shield, title: "Security First", desc: "Advanced security measures and data protection" },
        { icon: BarChart3, title: "Analytics Integration", desc: "Built-in analytics for user behavior insights" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "web",
      title: "Web Development",
      icon: Globe,
      description:
        "Modern, responsive web applications built with cutting-edge technologies.",
      features: [
        { icon: Code, title: "Modern Frameworks", desc: "React, Next.js, Vue.js for robust applications" },
        { icon: Search, title: "SEO Optimized", desc: "Search engine friendly architecture and content" },
        { icon: Zap, title: "Performance", desc: "Lightning-fast loading times and optimization" },
        { icon: Shield, title: "Secure", desc: "Industry-standard security implementations" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "backend",
      title: "Backend & API Development",
      icon: Database,
      description:
        "Scalable backend solutions and RESTful APIs for seamless data management.",
      features: [
        { icon: Database, title: "Database Design", desc: "Optimized database architecture and management" },
        { icon: Cloud, title: "Cloud Integration", desc: "AWS, Azure, Google Cloud deployment" },
        { icon: Zap, title: "Microservices", desc: "Scalable microservices architecture" },
        { icon: Shield, title: "API Security", desc: "OAuth, JWT, and advanced authentication" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "design",
      title: "UI/UX Design",
      icon: Palette,
      description:
        "User-centered design that combines aesthetics with functionality.",
      features: [
        { icon: Palette, title: "Visual Design", desc: "Beautiful, modern interfaces that captivate users" },
        { icon: Search, title: "User Research", desc: "Data-driven design decisions and user testing" },
        { icon: Smartphone, title: "Responsive Design", desc: "Seamless experience across all devices" },
        { icon: BarChart3, title: "Design Systems", desc: "Consistent, scalable design components" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "maintenance",
      title: "Maintenance & Support",
      icon: Wrench,
      description:
        "Ongoing support and maintenance to keep your applications running smoothly.",
      features: [
        { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock technical assistance" },
        { icon: Wrench, title: "Regular Updates", desc: "Feature updates and security patches" },
        { icon: BarChart3, title: "Performance Monitoring", desc: "Continuous monitoring and optimization" },
        { icon: Shield, title: "Security Audits", desc: "Regular security assessments and updates" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
  ];


  return (
    <section ref={sectionRef} id="services" className="py-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className={`text-center mb-16`}>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          What We <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Offer</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive digital solutions tailored to your business needs, from concept to deployment and beyond.
        </p>
      </div>

        <Tabs defaultValue="mobile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12 h-auto">
            {services.map((service) => (
              <TabsTrigger
                key={service.id}
                value={service.id}
                className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg transition-colors relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-data-[state=active]:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <service.icon className="w-6 h-6 mb-2" />
                  <span className="text-xs font-medium text-center">{service.title}</span>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service) => (
            <TabsContent key={service.id} value={service.id} className="mt-0">
              <div className="border border-gray-200 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                      <service.icon className="w-8 h-8 text-gray-600" />
                    </div>
                    <h3 className="text-3xl font-bold">{service.title}</h3>
                    <p className="text-lg leading-relaxed opacity-90">
                      {service.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="relative bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md overflow-hidden group"
                      >
                        {/* Gradient highlight on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                        <div className="relative z-10">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gray-200 transition-colors duration-300">
                            <feature.icon className="w-5 h-5 text-gray-600" />
                          </div>
                          <h4 className="font-semibold mb-2">{feature.title}</h4>
                          <p className="text-sm opacity-80">{feature.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

      
        <div className="mt-16 relative h-32 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center space-x-4"> {/* Added space-x-4 for static spacing */}
            {services.map((service, index) => (
              <div
                key={index}
               
                className={`w-10 h-10 bg-gradient-to-br from-[#D420FF] to-[#FF6A00] rounded-lg flex items-center justify-center border border-transparent shadow-sm`}
              >
                <service.icon className="w-6 h-6 text-white" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
