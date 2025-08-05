"use client";
import { useState, useRef, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// React Icons
import {
  FaReact, FaNodeJs, FaPython, FaJava, FaAws, FaDocker, FaGithub, FaBrain,
  FaDatabase, FaServer, FaCode, FaShieldAlt, FaChartLine, FaTools, FaRobot
} from 'react-icons/fa';
import { SiTypescript, SiJavascript, SiNextdotjs, SiExpress, SiKubernetes, SiPostgresql, SiMongodb, SiMysql, SiRedis, SiOpenai, SiLangchain } from 'react-icons/si';
import { RiRobot2Line } from 'react-icons/ri';
import { TbBrandVscode } from 'react-icons/tb';

export const TechStack = () => {
  const [activeTab, setActiveTab] = useState("frontend");

  const stacks = [
    {
      id: "frontend",
      title: "Frontend",
      icon: FaReact,
      description: "Modern frontend technologies for interactive and responsive user interfaces.",
      features: [
        { icon: FaReact, title: "React.js", desc: "Component-based UI development" },
        { icon: SiTypescript, title: "TypeScript", desc: "Strongly typed JavaScript" },
        { icon: SiNextdotjs, title: "Next.js", desc: "Server-side rendering and routing" },
        { icon: SiJavascript, title: "JavaScript", desc: "Core web technologies" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "backend",
      title: "Backend",
      icon: FaDatabase,
      description: "Scalable and secure backend services using robust frameworks and databases.",
      features: [
        { icon: FaNodeJs, title: "Node.js", desc: "Asynchronous event-driven JavaScript runtime" },
        { icon: SiExpress, title: "Express.js", desc: "Minimalist backend framework" },
        { icon: FaServer, title: "Microservices", desc: "Decoupled and scalable services" },
        { icon: FaShieldAlt, title: "Secure APIs", desc: "JWT, OAuth authentication mechanisms" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "devops",
      title: "DevOps",
      icon: FaTools,
      description: "Automation, deployment, and performance monitoring for reliable delivery.",
      features: [
        { icon: FaGithub, title: "CI/CD", desc: "Continuous Integration & Deployment pipelines" },
        { icon: FaAws, title: "Cloud Providers", desc: "AWS, Azure, and GCP support" },
        { icon: FaChartLine, title: "Monitoring", desc: "Real-time performance insights" },
        { icon: FaTools, title: "Infra as Code", desc: "Terraform, CloudFormation" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    },
    {
      id: "ai",
      title: "AI & Automation",
      icon: FaBrain,
      description: "Enhance products with intelligent automation, ML models, and LLM integrations.",
      features: [
        { icon: SiOpenai, title: "OpenAI GPT", desc: "Language model integration" },
        { icon: SiLangchain, title: "LangChain", desc: "LLM-powered workflows" },
        { icon: FaRobot, title: "Whisper", desc: "Open-source speech-to-text" },
        { icon: FaPython, title: "Python + ML", desc: "Custom ML models with scikit-learn, transformers" },
      ],
      color: "from-[#D420FF] to-[#FF6A00]",
    }
  ];

  // Removed useEffect for Intersection Observer as animation is no longer desired

  return (
    <section className="py-16 bg-white"> {/* Removed ref={sectionRef} and transition classes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12"> {/* Removed transition classes */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Tech Stack</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build fast, scalable, and maintainable applications.
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mb-8"
        >
          <TabsList className="w-full flex flex-wrap justify-center py-3 px-1 gap-2">
            {stacks.map((stack) => (
              <TabsTrigger
                key={stack.id}
                value={stack.id}
                className="px-5 py-2.5 text-base font-medium whitespace-nowrap transition-all duration-200 relative overflow-hidden
                  hover:bg-gray-50 hover:text-gray-900 rounded-lg
                  data-[state=active]:text-gray-900 group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-data-[state=active]:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center">
                  <stack.icon className="w-5 h-5 mr-2" />
                  {stack.title}
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Spacer between tabs and content */}
          <div className="h-20"></div>

          {stacks.map((stack) => (
            <TabsContent key={stack.id} value={stack.id} className="mt-0">
              <div className="border border-gray-200 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <stack.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {stack.title}
                    </h3>
                    <p className="text-lg leading-relaxed opacity-90">
                      {stack.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {stack.features.map((feature, featureIndex) => (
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
      </div>
    </section>
  );
};
