"use client"
import { Brain, Smartphone, Lock, Zap, Eye, Cpu, ChevronLeft, ChevronRight } from "lucide-react"
import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"

export const TechTrends = () => {
  const trends = [
    {
      icon: Brain,
      title: "Artificial Intelligence & Machine Learning",
      description: "Integrating AI/ML capabilities to create intelligent, adaptive applications.",
      applications: [
        "Predictive Analytics",
        "Natural Language Processing",
        "Computer Vision",
        "Recommendation Systems",
      ],
      impact: "Enhanced user experiences with personalized content and automated decision-making.",
    },
    {
      icon: Lock,
      title: "Zero-Trust Security Architecture",
      description: "Implementing comprehensive security models that verify every transaction.",
      applications: [
        "Multi-factor Authentication",
        "End-to-end Encryption",
        "Behavioral Analytics",
        "Threat Detection",
      ],
      impact: "Maximum security with minimal user friction and robust data protection.",
    },
    {
      icon: Smartphone,
      title: "Progressive Web Apps (PWAs)",
      description: "Building web applications that provide native app-like experiences.",
      applications: ["Offline Functionality", "Push Notifications", "App-like Interface", "Fast Loading"],
      impact: "Reduced development costs with broader reach and improved user engagement.",
    },
    {
      icon: Zap,
      title: "Edge Computing & CDN",
      description: "Leveraging edge infrastructure for faster, more efficient applications.",
      applications: ["Real-time Processing", "Reduced Latency", "Local Data Storage", "Improved Performance"],
      impact: "Lightning-fast user experiences with globally distributed content delivery.",
    },
    {
      icon: Eye,
      title: "Extended Reality (AR/VR/MR)",
      description: "Creating immersive experiences that blend digital and physical worlds.",
      applications: ["Virtual Shopping", "Training Simulations", "Interactive Presentations", "Remote Collaboration"],
      impact: "Revolutionary user engagement through immersive digital experiences.",
    },
    {
      icon: Cpu,
      title: "Microservices & Serverless",
      description: "Building scalable, maintainable applications with modern architecture.",
      applications: ["Auto-scaling", "Independent Deployment", "Cost Optimization", "High Availability"],
      impact: "Improved scalability, reliability, and cost-effectiveness for growing businesses.",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number>(0)
  const touchEndX = useRef<number>(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % trends.length)
  }, [trends.length])

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + trends.length) % trends.length)
  }

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
  }

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    if (!isPaused) {
      timeoutRef.current = setTimeout(handleNext, 5000) // 5-second auto-play
    }
  }, [isPaused, handleNext])

  useEffect(() => {
    resetTimeout()
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [currentIndex, resetTimeout])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.targetTouches.length > 0) {
      touchStartX.current = e.targetTouches[0]?.clientX ?? 0
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.targetTouches.length > 0) {
      touchEndX.current = e.targetTouches[0]?.clientX ?? 0
    }
  }

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 75) {
      // Swiped left
      handleNext()
    } else if (touchEndX.current - touchStartX.current > 75) {
      // Swiped right
      handlePrev()
    }
    // Reset values
    touchStartX.current = 0
    touchEndX.current = 0
  }

  return (
    <section className={`py-20 font-inter`} id="tech-trends">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D420FF] to-[#FF6A00]">Trends</span> We Follow
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Staying ahead of the curve with emerging technologies that shape the future of digital experiences.
            We research, experiment, and implement cutting-edge solutions that give our clients a competitive advantage.
          </p>
        </div>

        {/* Optimized Carousel Section */}
        <div
          className="relative flex items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Mobile: Closer arrows, Desktop: Further arrows */}
          <button
            onClick={handlePrev}
            className="absolute -left-2 sm:-left-4 md:-left-6 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group"
            aria-label="Previous Trend"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>

          {/* Carousel Content - Optimized for mobile and desktop */}
          <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 md:px-8">
            <div
              className="overflow-hidden rounded-2xl"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform ease-in-out duration-500"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {trends.map((trend, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    {/* Optimized card layout */}
                    <div className="group relative bg-white rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden min-h-[420px] sm:min-h-[440px] md:min-h-[400px]">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

                      <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                        {/* Icon section - responsive sizing */}
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          <trend.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-600" />
                        </div>

                        {/* Content section - better mobile layout */}
                        <div className="flex-grow">
                          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-3">
                            {trend.title}
                          </h3>
                          <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-3 leading-relaxed">
                            {trend.description}
                          </p>

                          {/* Applications section - optimized grid */}
                          <div className="mb-2 md:mb-3">
                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Applications:</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 md:gap-y-2">
                              {trend.applications.map((app, appIndex) => (
                                <div
                                  key={appIndex}
                                  className="flex items-center text-xs md:text-sm text-gray-600 group/app"
                                >
                                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 group-hover/app:bg-[#FF6A00] transition-colors duration-200"></div>
                                  <span className="group-hover/app:text-gray-800 transition-colors duration-200">
                                    {app}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Impact section - responsive padding */}
                          <div className="p-3 md:p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Business Impact:</h4>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{trend.impact}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next button with optimized positioning */}
          <button
            onClick={handleNext}
            className="absolute -right-2 sm:-right-4 md:-right-6 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group"
            aria-label="Next Trend"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        {/* Pagination Dots - Better mobile spacing */}
        <div className="flex justify-center mt-6 md:mt-8 space-x-2">
          {trends.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ease-in-out ${
                currentIndex === index
                  ? "bg-gradient-to-r from-[#D420FF] to-[#FF6A00] w-8"
                  : "bg-gray-300 w-3 hover:bg-gray-400"
              }`}
              aria-label={`Go to trend ${index + 1}`}
            />
          ))}
        </div>

        {/* Innovation Lab Section - Better mobile layout */}
        <div className="mt-12 md:mt-16 lg:mt-24 bg-gray-50 rounded-2xl p-6 md:p-8 lg:p-12 shadow-sm border border-gray-100">
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">Innovation Lab & Research</h3>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Our dedicated research team continuously explores emerging technologies, ensuring we're always ready to
              implement the next big breakthrough.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 text-center">
            <div className="p-4 md:p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-1 md:mb-2">
                20%
              </div>
              <div className="text-sm md:text-base text-gray-900 font-medium mb-1 md:mb-2">R&D Investment</div>
              <div className="text-xs md:text-sm text-gray-600">
                Of our time dedicated to research and experimentation
              </div>
            </div>

            <div className="p-4 md:p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-1 md:mb-2">
                12+
              </div>
              <div className="text-sm md:text-base text-gray-900 font-medium mb-1 md:mb-2">Tech Conferences</div>
              <div className="text-xs md:text-sm text-gray-600">Attended annually to stay current with trends</div>
            </div>

            <div className="p-4 md:p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-1 md:mb-2">
                48hrs
              </div>
              <div className="text-sm md:text-base text-gray-900 font-medium mb-1 md:mb-2">New Tech Adoption</div>
              <div className="text-xs md:text-sm text-gray-600">
                Average time to evaluate and integrate new technologies
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
