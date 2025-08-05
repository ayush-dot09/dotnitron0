"use client"

import type React from "react"

import { CheckCircle, Users, Target, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  spotlightColor?: string
}

const SpotlightCard = ({ children, className, spotlightColor }: SpotlightCardProps) => {
  // Type assertion for CSS properties with custom properties
  const style = {
    "--spotlight-color": spotlightColor,
  } as React.CSSProperties

  return (
    <div className={`group relative rounded-xl overflow-hidden ${className}`} style={style}>
      {children}
      {/* Visual for spotlight effect, adjust as needed */}
      {spotlightColor && (
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={
            {
              background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor} 0%, transparent 80%)`,
              "--spotlight-color": spotlightColor,
            } as React.CSSProperties
          }
        ></div>
      )}
    </div>
  )
}

const ScrollFloat = ({ children }: any) => <div>{children}</div> // Simple placeholder

export const Intro = () => {
  // Changed to default export
  return (
    <section id="about" className="py-12 md:py-20 font-inter">
      {" "}
      {/* Reduced mobile padding from py-20 to py-12 md:py-20 */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Reduced mobile padding */}
        <div className="text-center mb-12 md:mb-16">
          {/* Reduced mobile margin */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
            {/* Responsive text sizes and margins */}
            Why Choose{" "}
            <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
              dotnitron
            </span>
            ?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're not just another development company. We're your strategic technology partner, committed to delivering
            exceptional digital solutions that drive real business results.
          </p>
        </div>

        {/* Reduced horizontal gap between columns to gap-3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* Main column for feature cards and the button, using space-y-3 for consistent vertical gaps */}
          <div className="space-y-3 lg:pr-8">
            {/* Feature Card 1 */}
            <div className="group relative flex items-start space-x-4 p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-700/50 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors duration-300">
                <Target className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="text-left mt-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                  Strategic Approach
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We don't just code; we strategize. Every project begins with understanding your business goals, target
                  audience, and market positioning to ensure optimal results.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group relative flex items-start space-x-4 p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-700/50 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors duration-300">
                <Users className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="text-left mt-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                  Expert Team
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Our diverse team of senior developers, designers, and project managers brings years of experience
                  across various industries and technologies.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group relative flex items-start space-x-4 p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-700/50 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors duration-300">
                <Zap className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="text-left mt-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                  Agile Development
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We use proven agile methodologies to deliver projects faster, with regular updates, transparent
                  communication, and the flexibility to adapt to changing requirements.
                </p>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="group relative flex items-start space-x-4 p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-700/50 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors duration-300">
                <CheckCircle className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="text-left mt-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                  Quality Assurance
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Every line of code is thoroughly tested. We maintain the highest quality standards through
                  comprehensive testing, code reviews, and performance optimization.
                </p>
              </div>
            </div>

            {/* Left-aligned button with proper padding */}
            {/* Center button on mobile, left-align on desktop */}
            <div className="flex justify-center lg:justify-start pt-4 pb-2">
              <Link href="#contact" passHref>
                <button className="group relative overflow-hidden px-6 py-3 md:px-8 md:py-4 rounded-full text-white font-medium bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:from-[#FF6A00] hover:to-[#D420FF] transition-all duration-500 hover:shadow-lg hover:shadow-[#D420FF]/30">
                  {/* Added responsive padding: px-6 py-3 on mobile, px-8 py-4 on desktop */}
                  <span className="relative z-10 flex items-center text-sm md:text-base">
                    {/* Added responsive text size */}
                    Learn More About Us
                    <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                    {/* Made icon responsive */}
                  </span>
                </button>
              </Link>
            </div>
          </div>

          <div className="relative lg:mt-16">
            {" "}
            {/* Applied lg:mt-16 for desktop bento offset */}
            <SpotlightCard className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-white shadow-xl p-6 md:p-8">
              {/* Added responsive padding */}
              {/* This is the new hover effect div */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
                {/* Made responsive */}
                Our{" "}
                <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
                  Mission
                </span>
              </h3>
              <p className="text-base md:text-lg mb-6 md:mb-8 leading-relaxed text-gray-700 dark:text-gray-300">
                {/* Made responsive */}
                To empower businesses with innovative digital solutions that not only meet current needs but also
                prepare them for future growth and technological evolution.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {/* Made gap responsive */}
                <div className="text-center p-3 md:p-4 bg-white/5 dark:bg-white/5 rounded-xl backdrop-blur-sm hover:bg-white/10 dark:hover:bg-white/10 transition-all duration-300 group">
                  {/* Made padding responsive */}
                  <div className="text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
                    5+
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    Years Experience
                  </div>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 dark:bg-white/5 rounded-xl backdrop-blur-sm hover:bg-white/10 dark:hover:bg-white/10 transition-all duration-300 group">
                  <div className="text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
                    15+
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    Team Members
                  </div>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 dark:bg-white/5 rounded-xl backdrop-blur-sm hover:bg-white/10 dark:hover:bg-white/10 transition-all duration-300 group">
                  <div className="text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
                    10+
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    Technologies
                  </div>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 dark:bg-white/5 rounded-xl backdrop-blur-sm hover:bg-white/10 dark:hover:bg-white/10 transition-all duration-300 group">
                  <div className="text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
                    5
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    Countries Served
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
