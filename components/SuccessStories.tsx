"use client"
import { useState, useEffect, useCallback } from "react"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { Star, ArrowUpRight, Users, TrendingUp, Zap, ChevronLeft, ChevronRight } from "lucide-react"

export const SuccessStories = () => {
  const [api, setApi] = useState<CarouselApi>()
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)

  const stories = [
    {
      title: "E-Commerce Revolution",
      client: "TechMart Solutions",
      industry: "Retail Technology",
      challenge: "Legacy system causing 40% cart abandonment",
      solution: "Modern React Native app with seamless UX",
      results: {
        metric1: { value: "150%", label: "Sales Increase" },
        metric2: { value: "65%", label: "Cart Abandonment Reduction" },
        metric3: { value: "4.8★", label: "App Store Rating" },
      },
      testimonial:
        "dotnitron transformed our entire business model. The app they built increased our revenue by 150% in just 6 months.",
    },
    {
      title: "HealthTech Innovation",
      client: "MediConnect Pro",
      industry: "Healthcare",
      challenge: "Complex patient management system needed",
      solution: "HIPAA-compliant web platform with AI integration",
      results: {
        metric1: { value: "10K+", label: "Active Users" },
        metric2: { value: "80%", label: "Time Saved" },
        metric3: { value: "99.9%", label: "Uptime" },
      },
      testimonial:
        "The platform has revolutionized how we manage patient care. Our efficiency has improved dramatically.",
    },
    {
      title: "FinTech Disruption",
      client: "PayFlow Dynamics",
      industry: "Financial Services",
      challenge: "Need for secure, fast payment processing",
      solution: "Blockchain-integrated mobile payment app",
      results: {
        metric1: { value: "$2M+", label: "Transactions Daily" },
        metric2: { value: "0.3s", label: "Average Processing Time" },
        metric3: { value: "100%", label: "Security Compliance" },
      },
      testimonial:
        "Security and speed were crucial for us. dotnitron delivered beyond our expectations with zero security incidents.",
    },
    {
      title: "EdTech Transformation",
      client: "LearnHub Academy",
      industry: "Education",
      challenge: "Remote learning platform for 50K+ students",
      solution: "Scalable LMS with real-time collaboration",
      results: {
        metric1: { value: "50K+", label: "Active Students" },
        metric2: { value: "95%", label: "Completion Rate" },
        metric3: { value: "24/7", label: "Platform Availability" },
      },
      testimonial: "The platform handles our entire student base seamlessly. Student engagement has never been higher.",
    },
    {
      title: "Logistics Optimization",
      client: "Global Freight Co.",
      industry: "Logistics & Supply Chain",
      challenge: "Inefficient route planning and fleet management",
      solution: "AI-powered logistics platform with real-time tracking",
      results: {
        metric1: { value: "30%", label: "Cost Reduction" },
        metric2: { value: "20%", label: "Delivery Time Decrease" },
        metric3: { value: "99%", label: "On-time Deliveries" },
      },
      testimonial:
        "Our operations are now smoother than ever. The platform has significantly cut our fuel costs and delivery times.",
    },
    {
      title: "Real Estate Digitalization",
      client: "Urban Properties",
      industry: "Real Estate",
      challenge: "Outdated property listing and client management",
      solution: "Interactive property portal with CRM integration",
      results: {
        metric1: { value: "70%", label: "Lead Conversion Boost" },
        metric2: { value: "2X", label: "Website Traffic" },
        metric3: { value: "5★", label: "User Satisfaction" },
      },
      testimonial:
        "The new portal has transformed our online presence and made client management effortless. A truly remarkable solution.",
    },
    {
      title: "Manufacturing Automation",
      client: "Precision Robotics",
      industry: "Manufacturing",
      challenge: "Manual processes leading to production bottlenecks",
      solution: "IoT-enabled factory automation system",
      results: {
        metric1: { value: "40%", label: "Production Efficiency" },
        metric2: { value: "15%", label: "Waste Reduction" },
        metric3: { value: "99.8%", label: "System Reliability" },
      },
      testimonial:
        "dotnitron's automation system has streamlined our entire production line, leading to significant gains in efficiency and reduced waste.",
    },
  ]

  useEffect(() => {
    if (!api) {
      return
    }
    setCurrentStoryIndex(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrentStoryIndex(api.selectedScrollSnap())
    })

    const AUTO_PLAY_INTERVAL = 8000 // Increased for mobile users to have more time to read
    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        // Smooth loop back to first slide
        api.scrollTo(0)
      }
    }, AUTO_PLAY_INTERVAL)

    return () => clearInterval(interval)
  }, [api])

  const handleIndicatorClick = useCallback(
    (index: number) => {
      if (api) {
        api.scrollTo(index)
      }
    },
    [api],
  )

  return (
    <section className="py-12 md:py-16 lg:py-20 font-inter" id="success-stories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Keeping original sizes */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Success{" "}
            <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real results from real clients. See how we've helped businesses transform their operations and achieve
            remarkable growth.
          </p>
        </div>

        {/* Optimized Carousel Section */}
        <div className="mb-12 sm:mb-16 relative flex items-center justify-center">
          {/* Mobile: Closer arrows, Desktop: Further arrows */}
          <button
            onClick={() => api?.scrollPrev()}
            className="absolute -left-2 sm:-left-4 md:-left-6 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group border border-gray-200"
            aria-label="Previous Story"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>

          {/* Carousel Content - Optimized for mobile and desktop */}
          <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 md:px-8">
            <Carousel className="w-full overflow-visible" setApi={setApi}>
              <CarouselContent className="ml-0 overflow-visible">
                {stories.map((story, index) => (
                  <CarouselItem key={index} className="px-2 sm:px-4 flex items-center">
                    {/* Optimized card layout */}
                    <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg border border-gray-100 relative overflow-hidden min-h-[420px] sm:min-h-[440px] md:min-h-[400px] w-full flex flex-col">
                      {/* Responsive Layout */}
                      <div className="flex-1 flex flex-col justify-between h-full">
                        <div className="lg:grid lg:grid-cols-2 lg:gap-6 xl:gap-8 h-full">
                          {/* Left Column - Content */}
                          <div className="flex flex-col justify-between h-full space-y-4 sm:space-y-5">
                            {/* Industry Tag and Counter */}
                            <div className="flex justify-between items-start">
                              <div className="inline-block px-2 py-1 sm:px-3 sm:py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-700 hover:bg-gray-200 hover:text-gray-800 transition-colors duration-200">
                                {story.industry}
                              </div>
                              <div className="text-right text-xs text-gray-500 lg:hidden">
                                {index + 1} / {stories.length}
                              </div>
                            </div>

                            {/* Title - Keeping original size */}
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] leading-tight">
                              {story.title}
                            </h3>

                            {/* Challenge & Solution */}
                            <div className="space-y-3 sm:space-y-4 flex-1 flex flex-col justify-center">
                              <div>
                                <h4 className="font-semibold mb-0.5 text-gray-900 text-sm">Challenge:</h4>
                                <p className="text-sm text-gray-600">{story.challenge}</p>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-0.5 text-gray-900 text-sm">Solution:</h4>
                                <p className="text-sm text-gray-600">{story.solution}</p>
                              </div>
                            </div>

                            {/* Testimonial */}
                            <blockquote className="text-xs sm:text-sm italic border-l-2 border-gray-300 pl-2 text-gray-700 my-1">
                              "{story.testimonial}"
                            </blockquote>
                            <div className="text-xs text-gray-600 mt-0.5">- {story.client}</div>
                          </div>

                          {/* Right Column - Results Metrics */}
                          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-1 lg:gap-4 xl:gap-5 h-full place-content-center">
                            {Object.values(story.results).map((result, resultIndex) => (
                              <div
                                key={resultIndex}
                                className="bg-gray-50 rounded-lg p-2 sm:p-3 lg:p-4 text-center border border-gray-100 hover:bg-gray-100 transition-colors duration-200 h-full flex flex-col justify-center items-center min-h-[80px]"
                              >
                                <div className="text-sm sm:text-base lg:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-0.5">
                                  {result.value}
                                </div>
                                <div className="text-[10px] xs:text-xs text-gray-600 leading-tight">{result.label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Next button with optimized positioning */}
          <button
            onClick={() => api?.scrollNext()}
            className="absolute -right-2 sm:-right-4 md:-right-6 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-all group border border-gray-200"
            aria-label="Next Story"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        {/* Carousel Indicator - Better mobile spacing */}
        <div className="flex justify-center mt-6 md:mt-8 space-x-2 mb-8 sm:mb-12">
          {stories.map((_, index) => (
            <button
              key={index}
              onClick={() => handleIndicatorClick(index)}
              className={`h-2 rounded-full transition-all ${
                currentStoryIndex === index ? "bg-gradient-to-r from-[#D420FF] to-[#FF6A00] w-8" : "bg-gray-300 w-3"
              }`}
              aria-label={`Go to story ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Section - Better mobile layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12 lg:mb-16">
          {[
            {
              icon: Users,
              value: "25+",
              label: "Happy Clients",
            },
            {
              icon: TrendingUp,
              value: "50+",
              label: "Projects Delivered",
            },
            {
              icon: Star,
              value: "4.9/5",
              label: "Average Rating",
            },
            {
              icon: Zap,
              value: "98%",
              label: "Client Retention",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-3 sm:p-4 md:p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-[#D420FF]/20 group-hover:to-[#FF6A00]/20 transition-all duration-300">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gray-600" />
              </div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Section - Better mobile layout */}
        <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-center shadow-sm border border-gray-100">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of satisfied clients who have transformed their businesses with our solutions.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:from-[#D420FF] hover:to-[#FF6A00] text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full font-medium transition-all hover:shadow-lg"
          >
            Start Your Project
            <ArrowUpRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
