"use client"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Code, Smartphone, Globe } from "lucide-react"
import Link from "next/link"
import Particles from "@/components/animations/Particles"
import TextType from "@/components/animations/TextType"

export const Hero = () => {
  const dynamicTexts = ["Digital Excellence", "Mobile Innovation", "Web Solutions", "App Experiences"]

  return (
    <section className="relative min-h-0 md:min-h-screen text-gray-900 dark:text-white overflow-hidden pt-20 sm:pt-24 pb-8 md:pb-16 font-inter">
      {/* Particles Background */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <Particles
          particleCount={200}
          particleSpread={6}
          speed={0.1}
          particleColors={["#D420FF", "#FF6A00"]}
          moveParticlesOnHover={true}
          alphaParticles={true}
          particleBaseSize={150}
          sizeRandomness={0.5}
          className="w-full h-full"
        />
      </div>

      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/90 dark:from-gray-900/90 to-white/30 dark:to-gray-900/30 z-0"></div>

      {/* Hero Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 md:pt-12 pb-0 space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-10">
            {/* Icon Row */}
            <div className="flex justify-center space-x-3 sm:space-x-4 mb-6 sm:mb-8 md:mb-10">
              <div className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border dark:border-gray-700">
                <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border dark:border-gray-700">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="p-2 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border dark:border-gray-700">
                <Code className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-300" />
              </div>
            </div>

            {/* Main Heading */}
            <div className="max-w-5xl mx-auto mb-6 sm:mb-8 md:mb-10">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
                <span className="text-gray-900 dark:text-white block mb-2 sm:mb-3 md:mb-4">
                  Transforming Ideas into
                </span>
                <span className="relative inline-flex justify-center items-center min-h-[1.2em] leading-[1.1] pt-1">
                  <TextType
                    text={dynamicTexts}
                    typingSpeed={75}
                    pauseDuration={1500}
                    showCursor={true}
                    className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent"
                    cursorCharacter="|"
                    variableSpeed={{ min: 50, max: 100 }}
                    onSentenceComplete={() => {}}
                  />
                </span>
              </h1>
            </div>

            {/* Description */}
            <div className="max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
              <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                We're dotnitron - a cutting-edge app development startup that crafts innovative mobile and web
                solutions. From concept to deployment, we turn your vision into powerful digital experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto mb-6 sm:mb-8 md:mb-10">
              <Link href="#contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:shadow-lg hover:shadow-purple-500/25 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold transition-all duration-300 rounded-xl"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold transition-all duration-300 rounded-xl bg-transparent"
              >
                <Play className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats - Completely eliminate bottom spacing on mobile */}
            <div className="flex justify-center items-center space-x-4 sm:space-x-6 md:space-x-8 pt-4 sm:pt-6 md:pt-8">
              <div className="text-center group cursor-pointer">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-0 sm:mb-1 transition-all">
                  50+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-tight">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-0 sm:mb-1 transition-all">
                  99%
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-tight">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-0 sm:mb-1 transition-all">
                  24/7
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-tight">
                  Support Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
