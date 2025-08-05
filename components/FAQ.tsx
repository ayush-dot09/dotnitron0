"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link"; 
export const FAQ = () => { // Changed to default export
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of mobile apps do you develop?",
      answer:
        "We develop native iOS and Android apps, cross-platform applications using React Native and Flutter, progressive web apps (PWAs), and hybrid mobile solutions. Our expertise covers consumer apps, enterprise applications, e-commerce platforms, and specialized industry solutions.",
    },
    {
      question: "How long does it typically take to develop a mobile app?",
      answer:
        "Development timelines vary based on app complexity and features. Simple apps typically take 8-12 weeks, medium complexity apps take 12-20 weeks, and complex enterprise applications can take 20+ weeks. We provide detailed project timelines during our initial consultation and follow agile development practices with regular milestones.",
    },
    {
      question: "What is your development process like?",
      answer:
        "Our process includes: 1) Discovery and planning phase, 2) UI/UX design and prototyping, 3) Agile development with regular sprints, 4) Comprehensive testing and QA, 5) Deployment and launch, 6) Post-launch support and maintenance. We maintain transparent communication throughout with regular updates and demos.",
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer:
        "Yes, we offer comprehensive post-launch support including bug fixes, performance optimization, feature updates, security patches, and OS compatibility updates. We provide different support packages ranging from basic maintenance to full ongoing development partnerships.",
    },
    {
      question: "How much does app development cost?",
      answer:
        "Costs vary based on app complexity, features, platform choice, and timeline. Simple apps start from $15,000-$30,000, medium complexity apps range from $30,000-$75,000, and complex enterprise solutions can range from $75,000+. We provide detailed quotes after understanding your specific requirements.",
    },
    {
      question: "Can you help with app store submission and approval?",
      answer:
        "Absolutely! We handle the entire app store submission process for both Apple App Store and Google Play Store, including preparing app store assets, writing descriptions, ensuring compliance with guidelines, and managing the review process. We also provide guidance on app store optimization (ASO).",
    },
    {
      question: "Do you work with startups or only established companies?",
      answer:
        "We work with businesses of all sizes, from early-stage startups to large enterprises. We understand the unique challenges startups face and offer flexible engagement models, MVP development approaches, and scalable solutions that grow with your business.",
    },
    {
      question: "What technologies and frameworks do you use?",
      answer:
        "We use modern, proven technologies including React Native, Flutter, Swift, Kotlin, React, Node.js, Python, AWS, Firebase, and more. Our technology choices depend on your project requirements, scalability needs, and long-term goals. We always recommend the best technology stack for your specific use case.",
    },
    {
      question: "How do you ensure the security of our app and data?",
      answer:
        "Security is our top priority. We implement end-to-end encryption, secure authentication, API security, regular security audits, GDPR compliance, and follow industry best practices. For healthcare and financial apps, we ensure compliance with relevant regulations like HIPAA and PCI DSS.",
    },
    {
      question: "Can you integrate our app with existing business systems?",
      answer:
        "Yes, we specialize in system integrations including CRM systems, ERP platforms, payment gateways, third-party APIs, legacy systems, and cloud services. Our team has extensive experience in creating seamless integrations that enhance your existing business workflows.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 font-inter" id="faq"> {/* Removed bg and dark classes, added font-inter */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"> {/* Removed dark:text-white */}
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-gray-600"> {/* Changed text-gray-700 to text-gray-600, removed dark:text-gray-300 */}
            Get answers to the most common questions about our app development
            services, process, and what you can expect when working with
            dotnitron.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1" /* Removed dark:border, updated shadow/transform */
            >
              <button
                className="w-full text-left p-6 bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D420FF]/30 focus:ring-offset-2 focus:ring-offset-white rounded-xl" /* Removed dark bg/hover, updated focus ring color/offset */
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 pr-4"> {/* Removed dark:text-white */}
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 bg-clip-text text-transparent bg-gradient-to-r from-[#D420FF] to-[#FF6A00] flex-shrink-0 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0 transition-transform duration-300" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 overflow-hidden"
                  >
                    <div className="pt-2 pb-6 border-t border-gray-100"> {/* Removed dark:border */}
                      <p className="text-gray-600 leading-relaxed"> {/* Changed text-gray-700 to text-gray-600, removed dark:text-gray-300 */}
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="relative bg-gray-50 rounded-2xl p-8 overflow-hidden shadow-sm border border-gray-100"> {/* Updated background, added shadow/border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-5"></div> {/* Removed dark opacity */}
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4"> {/* Removed dark:text-white */}
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto"> {/* Changed text-gray-700 to text-gray-600, removed dark:text-gray-300 */}
                Our team is here to help! Get in touch and we'll provide detailed
                answers to any specific questions about your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="#contact">
                <button className="px-6 py-3 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] text-white rounded-full hover:from-[#FF6A00] hover:to-[#D420FF] shadow-lg hover:shadow-xl hover:shadow-purple-200 transition-all duration-300 transform hover:scale-105 focus:ring-2 focus:ring-offset-2 focus:ring-[#D420FF]/50"> {/* Changed rounded-lg to rounded-full, updated shadow/hover/focus */}
                  Schedule a Consultation
                </button>
                </Link>
                <a href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full hover:bg-gray-100 hover:text-gray-900 transition-all duration-300 transform hover:scale-105" /* Replaced Link, updated styling */
                >
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
