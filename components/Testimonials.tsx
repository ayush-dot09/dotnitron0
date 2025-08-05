"use client";
import { Star, Quote } from "lucide-react";
import { useState, useEffect, useRef } from "react"; // Import hooks for fade-in animation

export const Testimonials = () => { // Changed to default export
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechStart Inc.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "dotnitron transformed our vision into a remarkable mobile app that exceeded all expectations. Their attention to detail, technical expertise, and commitment to deadlines made the entire process seamless. Our app now has over 100K downloads and growing!",
      rating: 5,
      project: "E-commerce Mobile App"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      company: "HealthTech Solutions",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: "Working with dotnitron on our telemedicine platform was exceptional. They understood the complex requirements of healthcare compliance and delivered a HIPAA-compliant solution that our doctors and patients love. The platform handles thousands of consultations monthly.",
      rating: 5,
      project: "Telemedicine Platform"
    },
    {
      name: "Emily Rodriguez",
      role: "Founder",
      company: "EduFuture",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "The team at dotnitron created an engaging e-learning platform that revolutionized how our students learn. The interactive features, gamification elements, and smooth performance across devices have significantly improved student engagement and completion rates.",
      rating: 5,
      project: "E-learning Platform"
    },
    {
      name: "David Park",
      role: "Product Manager",
      company: "FinanceFlow",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      content: "dotnitron's expertise in fintech development is outstanding. They built our financial management app with robust security features and intuitive UX. The app has helped our users manage over $50M in transactions with zero security incidents.",
      rating: 5,
      project: "Financial Management App"
    },
    {
      name: "Lisa Thompson",
      role: "Marketing Director",
      company: "RetailPro",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      content: "Our e-commerce platform built by dotnitron has been a game-changer for our business. The seamless checkout process, inventory management system, and mobile responsiveness have increased our online sales by 300%. Highly recommended!",
      rating: 5,
      project: "E-commerce Platform"
    },
    {
      name: "James Wilson",
      role: "Operations Manager",
      company: "LogiTech Corp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "The logistics management system developed by dotnitron streamlined our entire operation. Real-time tracking, automated reporting, and intuitive dashboard design have improved our efficiency by 40%. Their post-launch support has been excellent too.",
      rating: 5,
      project: "Logistics Management System"
    }
  ];

  // Intersection Observer for fade-in effect on the main section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current); // Clean up observer
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="pb-10 font-inter"> 
      <div className="max-w-7xl mx-auto px-6">
        {/* <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Clients Have to Say <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">About Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"> 
            Don't just take our word for it. Here's what our satisfied clients say about
            their experience working with dotnitron and the results we've delivered.
          </p>
        </div> */}

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-gray-200
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-5 h-5 fill-[#FF6A00] text-[#FF6A00] group-hover:scale-110 transition-transform" />
                ))}
              </div>
              
              <div className="relative mb-6">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-gray-300" /> 
                <p className="text-gray-600 leading-relaxed italic pl-6"> 
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center space-x-4">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] rounded-full opacity-0 group-hover:opacity-100 transition-opacity -m-0.5"></div>
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="relative w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-gray-200 transition-all"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4> 
                    <p className="text-sm text-gray-600">{testimonial.role} at {testimonial.company}</p> 
                    <p className="text-xs text-gray-700 font-medium mt-1">{testimonial.project}</p> 
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div> */}

        <div className="mt-16 bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100"> {/* Changed bg, removed dark classes */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6"> {/* Removed dark classes */}
              Join Our Growing List of Satisfied Clients
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"> {/* Updated bg, removed dark classes, added border/shadow/hover */}
                <div className="text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">25+</div>
                <div className="text-gray-900 font-medium">Happy Clients</div> {/* Changed color, removed dark classes */}
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"> {/* Updated bg, removed dark classes, added border/shadow/hover */}
                <div className="text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">4.9/5</div>
                <div className="text-gray-900 font-medium">Average Rating</div> {/* Changed color, removed dark classes */}
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"> {/* Updated bg, removed dark classes, added border/shadow/hover */}
                <div className="text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">98%</div>
                <div className="text-gray-900 font-medium">Client Retention</div> {/* Changed color, removed dark classes */}
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"> {/* Updated bg, removed dark classes, added border/shadow/hover */}
                <div className="text-3xl font-bold bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent mb-2">100%</div>
                <div className="text-gray-900 font-medium">On-Time Delivery</div> {/* Changed color, removed dark classes */}
              </div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto"> {/* Changed color, removed dark classes */}
              Ready to experience the dotnitron difference? Let's discuss how we can help
              transform your ideas into successful digital solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
