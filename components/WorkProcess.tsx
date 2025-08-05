"use client";
import {
  Clock,
  DollarSign,
  Users,
  Target,
  CheckCircle,
  Calendar,
  Search,
  ClipboardList,
  Code,
  CheckCheck,
  Rocket
} from "lucide-react";
import { cn } from "@/lib/utils"; // Assuming cn utility is available
import { useState, useEffect, useRef } from "react";

export const WorkProcess = () => {
  const processAspects = [
    {
      icon: Clock,
      title: "Project Timeline",
      description: "Efficient project management with clear milestones and deadlines",
      details: [
        "Detailed project roadmap",
        "Sprint-based development",
        "Regular progress updates",
        "Flexible timeline adjustments"
      ]
    },
    {
      icon: DollarSign,
      title: "Cost Planning",
      description: "Transparent pricing with no hidden costs and flexible payment options",
      details: [
        "Fixed-price projects",
        "Hourly rate options",
        "Milestone-based payments",
        "Budget optimization"
      ]
    },
    {
      icon: Users,
      title: "Resource Planning",
      description: "Strategic allocation of our best talent for optimal project outcomes",
      details: [
        "Dedicated project teams",
        "Skill-matched assignments",
        "Scalable team size",
        "Knowledge transfer"
      ]
    },
    {
      icon: Target,
      title: "Quality Assurance",
      description: "Rigorous testing and quality control at every development stage",
      details: [
        "Code review process",
        "Automated testing",
        "Performance optimization",
        "Security validation"
      ]
    },
    {
      icon: CheckCircle,
      title: "Delivery Excellence",
      description: "On-time delivery with comprehensive documentation and support",
      details: [
        "Staged deployments",
        "User training",
        "Technical documentation",
        "Post-launch support"
      ]
    },
    {
      icon: Calendar,
      title: "Ongoing Support",
      description: "Continuous maintenance and updates to keep your app current",
      details: [
        "24/7 monitoring",
        "Regular updates",
        "Performance analytics",
        "Feature enhancements"
      ]
    }
  ];

  return (
    <section className="relative overflow-hidden font-inter">
      {/* Gradient background elements (kept for visual effect, but opacity reduced) */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_var(--tw-gradient-stops))] from-[#FF6A00]/10 via-transparent to-transparent w-full h-full animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Work Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A clear, structured approach to delivering exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processAspects.map((aspect, index) => (
            <div
              key={index}
              className={cn(
                "bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 border border-gray-100",
                "group hover:bg-gray-50 hover:shadow-xl",
                "relative overflow-hidden"
              )}
            >
              {/* Gradient highlight on hover - kept for subtle effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

              <div className="relative z-10">
                {/* Icon and Title Grouped */}
                <div className="flex items-center mb-5">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mr-4 shadow-sm bg-gray-100 group-hover:bg-gray-200 transition-colors duration-300">
                    <aspect.icon className="w-6 h-6 text-gray-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 transition-colors">
                    {aspect.title}
                  </h3>
                </div>

                <p className="text-gray-600 mb-5">
                  {aspect.description}
                </p>
                <ul className="space-y-3">
                  {aspect.details.map((detail, i) => (
                    <li
                      key={i}
                      className="flex items-start group/item"
                    >
                      <div className="flex-shrink-0 mt-1 mr-3">
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover/item:bg-gray-200 transition-colors">
                          <CheckCircle className="w-3.5 h-3.5 text-gray-600" />
                        </div>
                      </div>
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-sm">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Development</span> Methodology
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A proven process that ensures quality, efficiency, and successful project delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 justify-items-center">
            <div className="text-center max-w-[200px] w-full">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group hover:bg-gray-200 transition-colors duration-300">
                <Search className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">Discovery</h4>
              <p className="text-sm text-gray-600">Understanding requirements and goals</p>
            </div>
            <div className="text-center max-w-[200px] w-full">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group hover:bg-gray-200 transition-colors duration-300">
                <ClipboardList className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">Planning</h4>
              <p className="text-sm text-gray-600">Architecture and timeline definition</p>
            </div>
            <div className="text-center max-w-[200px] w-full">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group hover:bg-gray-200 transition-colors duration-300">
                <Code className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">Development</h4>
              <p className="text-sm text-gray-600">Agile development with regular reviews</p>
            </div>
            <div className="text-center max-w-[200px] w-full">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group hover:bg-gray-200 transition-colors duration-300">
                <CheckCheck className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">Testing</h4>
              <p className="text-sm text-gray-600">Comprehensive QA and optimization</p>
            </div>
            <div className="text-center max-w-[200px] w-full">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group hover:bg-gray-200 transition-colors duration-300">
                <Rocket className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">Launch</h4>
              <p className="text-sm text-gray-600">Deployment and ongoing support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
