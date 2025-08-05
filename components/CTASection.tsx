import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Orb from "./animations/Orb"

interface CTASectionProps {
  title: string
  description: string
  buttonText: string
}

export const CTASection = ({ title, description, buttonText }: CTASectionProps) => {
  return (
    <section className="w-full relative">
      {/* Full viewport width background container with light gradient */}
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-visible">
        {/* Light overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF]/5 via-transparent to-[#FF6A00]/5"></div>

        {/* Subtle animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#D420FF]/10 to-[#FF6A00]/10"></div>
        </div>

        {/* Orb Animation Background */}
        <div className="absolute inset-0 w-full h-full opacity-20 overflow-visible">
          <div className="w-full h-full min-h-[400px] sm:min-h-[500px]">
            <Orb hue={280} hoverIntensity={0.3} rotateOnHover={true} forceHoverState={false} />
          </div>
        </div>

        {/* Content container */}
        <div className="relative z-10 py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 px-2 sm:px-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8 leading-tight pb-2">
              <span className="block">{title}</span>
              <span className="block mt-3 sm:mt-4 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent leading-tight pb-2">
                Start Today
              </span>
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-10 md:mb-12 leading-relaxed max-w-4xl mx-auto">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center max-w-md sm:max-w-none mx-auto">
              <Link href="/#contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:from-[#FF6A00] hover:to-[#D420FF] text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 text-lg sm:text-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 rounded-full border-2 border-transparent hover:border-gray-200"
                >
                  {buttonText}
                  <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Link href="/#success-stories" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400 px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-semibold transition-all duration-300 rounded-full bg-white shadow-sm hover:shadow-md"
                >
                  View Our Work
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            {/* <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                  500+
                </div>
                <div className="text-sm sm:text-base text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <div className="text-sm sm:text-base text-gray-600">Client Satisfaction</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <div className="text-sm sm:text-base text-gray-600">Support Available</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                  5★
                </div>
                <div className="text-sm sm:text-base text-gray-600">Average Rating</div>
              </div>
            </div> */}

            {/* Urgency indicator */}
            {/* <div className="mt-8 sm:mt-12 inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm sm:text-base text-gray-700 font-medium">
                Free consultation available - Limited slots this month
              </span>
            </div> */}
          </div>
        </div>

        {/* Bottom decorative element */}
        {/* <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00]"></div> */}
      </div>
    </section>
  )
}
