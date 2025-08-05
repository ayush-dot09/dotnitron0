"use client"
import { useState, useEffect } from "react"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Rocket,
  LineChart,
  Building,
  Handshake,
  Smartphone,
  Server,
  Laptop,
  Shield,
  Database,
  Settings,
  Globe,
  Tag,
  Users,
} from "lucide-react"
import Link from "next/link"

export const WeWorkWith = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const clientTypes = [
    {
      icon: Rocket,
      title: "Early-Stage Startups",
      description: "Transform your innovative ideas into market-ready products with our MVP development expertise.",
      features: [
        { text: "MVP Development", icon: Rocket },
        { text: "Product Strategy", icon: LineChart },
        { text: "UI/UX Design", icon: Laptop },
        { text: "Rapid Prototyping", icon: Settings },
      ],
    },
    {
      icon: Building,
      title: "Growing Businesses",
      description: "Scalable operations and enhance your digital presence with our comprehensive solutions.",
      features: [
        { text: "Web Applications", icon: Laptop },
        { text: "Mobile Apps", icon: Smartphone },
        { text: "Cloud Solutions", icon: Server },
        { text: "API Integration", icon: Database },
      ],
    },
    {
      icon: Globe,
      title: "Enterprise Organizations",
      description: "Enterprise-grade solutions to optimize your complex business processes and digital infrastructure.",
      features: [
        { text: "Enterprise Software", icon: Server },
        { text: "Security & Compliance", icon: Shield },
        { text: "System Integration", icon: Database },
        { text: "Dedicated Support", icon: LineChart },
      ],
    },
    {
      icon: Handshake,
      title: "Digital Agencies",
      description: "Partner with us to deliver exceptional client projects with our white-label development services.",
      features: [
        { text: "White-label Solutions", icon: Tag },
        { text: "Agency Partnership", icon: Handshake },
        { text: "Client Collaboration", icon: Users },
        { text: "Brand Customization", icon: Tag },
      ],
    },
  ]

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % clientTypes.length)
    }, 5000) // Changed to 5 seconds for better readability
    return () => clearInterval(timer)
  }, [clientTypes.length])

  // Navigation functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % clientTypes.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + clientTypes.length) % clientTypes.length)
  }

  return (
    <section className="py-16 md:py-24 bg-gray-50 overflow-hidden font-inter">
      {/* Main content container with horizontal padding for mobile and larger screens */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title and Description */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Who We <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">Partner With</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From ambitious startups to established enterprises, we collaborate
            with visionary organizations ready to embrace digital
            transformation.
          </p>
        </div>
        {/* Optimized Carousel Container */}
        <div className="relative flex items-center justify-center">
          {/* Mobile: Closer arrows, Desktop: Further arrows */}
          <button
            onClick={prevSlide}
            className="absolute -left-2 sm:-left-4 md:-left-6 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>

          {/* Carousel Content - Optimized for mobile and desktop */}
          <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 md:px-8">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {clientTypes.map((client, index) => (
                  <div key={index} className="w-full flex-shrink-0" aria-hidden={index !== currentSlide}>
                    {/* Optimized card layout */}
                    <div className="p-4 sm:p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-lg min-h-[400px] sm:min-h-[420px] md:min-h-[380px] flex flex-col md:flex-row items-center gap-4 md:gap-8">
                      {/* Client Type Description - Better mobile layout */}
                      <div className="flex-1 w-full text-center md:text-left">
                        <div className="flex justify-center md:justify-start items-center gap-2 mb-3">
                          <client.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#D420FF]" />
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{client.title}</h3>
                        </div>
                        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
                          {client.description}
                        </p>
                        <Link href="#contact">
                          <button className="group relative overflow-hidden px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-full text-white font-medium bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:from-[#FF6A00] hover:to-[#D420FF] transition-all duration-500 hover:shadow-lg hover:shadow-purple-200 text-sm md:text-base">
                            <span className="relative z-10 flex items-center">
                              Learn More
                              <ArrowRight className="ml-1.5 w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </button>
                        </Link>
                      </div>

                      {/* Features Grid - Optimized spacing */}
                      <div className="flex-1 w-full grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                        {client.features.map(({ text, icon: Icon }, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="relative bg-gray-50 rounded-lg p-2 sm:p-3 text-center hover:bg-white transition-all duration-300 group flex flex-col items-center justify-center border border-gray-100 shadow-sm hover:shadow-md overflow-hidden h-20 sm:h-24 md:h-28"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                            <div className="relative z-10">
                              <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 mx-auto mb-1 sm:mb-1.5 flex items-center justify-center bg-white group-hover:bg-gray-100 border rounded-lg md:rounded-xl text-gray-600 transition-colors duration-300">
                                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
                              </div>
                              <span className="text-xs sm:text-xs md:text-sm font-medium text-gray-800 leading-tight">
                                {text}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next button with optimized positioning */}
          <button
            onClick={nextSlide}
            className="absolute -right-2 sm:-right-4 md:-right-6 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        {/* Pagination Dots - Better mobile spacing */}
        <div className="flex justify-center mt-6 md:mt-8 space-x-2">
          {clientTypes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ease-in-out ${
                currentSlide === index
                  ? "bg-gradient-to-r from-[#D420FF] to-[#FF6A00] w-8"
                  : "bg-gray-300 w-3 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Statistics Section - Better mobile layout */}
        <div className="mt-12 md:mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { number: "25+", label: "Happy Clients" },
            { number: "50+", label: "Projects Delivered" },
            { number: "98%", label: "Client Retention" },
            { number: "5+", label: "Years of Experience" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-gray-600 group-hover:text-gray-900 transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
