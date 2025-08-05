"use client";
import { useState, FormEvent, ChangeEvent } from "react";
import { Button } from "@/components/ui/button"; // Assuming Button component is available
import { Input } from "@/components/ui/input"; // Assuming Input component is available
import { Textarea } from "@/components/ui/textarea"; // Assuming Textarea component is available
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"; // Assuming Select components are available
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Loader2 } from "lucide-react";
// import { toast } from "sonner"; // Removed sonner toast import

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
};

export const ContactForm = () => { // Changed to default export
  // Replace "YOUR_FORMSPREE_FORM_ID_HERE" with your actual Formspree form ID
  const formspreeKey = process.env.NEXT_PUBLIC_FORM_ID;
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false); // Reset submitted state on new submission
    setSubmissionMessage(null); // Clear previous messages
    setIsError(false); // Clear previous error state

    // Basic validation for Formspree Key
    if (!formspreeKey || formspreeKey === "YOUR_FORMSPREE_FORM_ID_HERE") {
      setSubmissionMessage("Please replace 'YOUR_FORMSPREE_FORM_ID_HERE' with your actual Formspree form ID.");
      setIsError(true);
      setIsSubmitting(false);
      return;
    }

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });

      const response = await fetch(`https://formspree.io/f/${formspreeKey}`, {
        method: "POST",
        body: form,
        headers: {
          "Accept": "application/json",
        },
      });

      const responseData = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubmissionMessage("Thank you! Your message has been sent. We'll be in touch soon.");
        setIsError(false);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          projectType: "",
          budget: "",
          timeline: "",
          message: "",
        });
        setIsSubmitted(true);
      } else {
        const errorMessage = responseData.error || 'Failed to send message';
        setSubmissionMessage(`Failed to send message: ${errorMessage}`);
        setIsError(true);
        throw new Error(errorMessage);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setSubmissionMessage(`Failed to send message: ${errorMessage}`);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    handleChange(name, value);
  };

  return (
    <section id="contact" className="py-10 font-inter"> 
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let's Start Building Your{" "}
            <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">Next Project</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"> {/* Changed text-gray-700 to text-gray-600, removed dark classes */}
            Ready to transform your ideas into reality? Get in touch with our
            team and let's discuss how we can help you achieve your digital
            goals.
          </p>
        </div>

        {/* <div className="group relative p-6 bg-gray-50 rounded-xl text-gray-900 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 mx-auto max-w-lg mt-8 mb-12 overflow-hidden hover:bg-gray-50"> 
          <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
          <h4 className="font-bold text-lg mb-2">Free Consultation</h4>
          <p className="text-sm text-gray-600"> 
            Schedule a free 30-minute consultation to discuss your project
            requirements and get expert advice on the best approach.
          </p>
        </div> */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Get in Touch
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Have a project in mind? We'd love to hear about it. Send us a
                  message and we'll respond within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                <div className="group relative flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div> {/* Removed dark hover bg */}
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-md group-hover:shadow-gray-200 transition-all duration-300"> {/* Updated bg to gray, removed dark classes */}
                    <Mail className="w-6 h-6 text-gray-600" /> {/* Updated icon color, removed dark classes */}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Email Us
                    </h4>
                    <p className="text-gray-600">info@dotnitron.com</p> {/* Updated text color, removed dark classes */}
                    <p className="text-gray-600">careers@dotnitron.com</p> {/* Updated text color, removed dark classes */}
                  </div>
                </div>

                <div className="group relative flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div> {/* Removed dark hover bg */}
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-md group-hover:shadow-gray-200 transition-all duration-300"> {/* Updated bg to gray, removed dark classes */}
                    <MapPin className="w-6 h-6 text-gray-600" /> {/* Updated icon color, removed dark classes */}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Visit Us
                    </h4>
                    <p className="text-gray-600">B-9/16 Ground Floor, B-block, Krishna Nagar, Shahdara,</p> {/* Updated text color, removed dark classes */}
                    <p className="text-gray-600">Delhi, India</p> {/* Updated text color, removed dark classes */}
                  </div>
                </div>

                <div className="group relative flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div> {/* Removed dark hover bg */}
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-md group-hover:shadow-gray-200 transition-all duration-300"> {/* Updated bg to gray, removed dark classes */}
                    <Clock className="w-6 h-6 text-gray-600" /> {/* Updated icon color, removed dark classes */}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Business Hours
                    </h4>
                    <p className="text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM</p> {/* Updated text color, removed dark classes */}
                    <p className="text-gray-600">Sat: 10:00 AM - 4:00 PM</p> {/* Updated text color, removed dark classes */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full bg-white border-gray-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all duration-200"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="w-full bg-white border-gray-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all duration-200"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="w-full bg-white border-gray-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all duration-200"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Company Name
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Enter your company name"
                    className="w-full bg-white border-gray-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all duration-200"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Project Type *
                  </label>
                  <Select
                    value={formData.projectType}
                    onValueChange={(value) => handleChange("projectType", value)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="bg-white hover:bg-gray-50 transition-colors duration-200 border-gray-300 focus:ring-2 focus:ring-[#FF6A00]/30 focus:ring-offset-1 focus:border-[#FF6A00]"> {/* Removed dark classes */}
                      <SelectValue placeholder="Select project type" className="text-gray-900" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden"> {/* Removed dark classes */}
                      <SelectItem
                        value="mobile-app"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Mobile App Development
                      </SelectItem>
                      <SelectItem
                        value="web-app"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Web Application
                      </SelectItem>
                      <SelectItem
                        value="ecommerce"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        E-commerce Platform
                      </SelectItem>
                      <SelectItem
                        value="enterprise"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Enterprise Solution
                      </SelectItem>
                      <SelectItem
                        value="ui-ux"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        UI/UX Design
                      </SelectItem>
                      <SelectItem
                        value="consulting"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Consulting
                      </SelectItem>
                      <SelectItem
                        value="other"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2"> {/* Removed dark classes */}
                    Budget Range
                  </label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) => handleChange("budget", value)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="bg-white hover:bg-gray-50 transition-colors duration-200 border-gray-300 focus:ring-2 focus:ring-[#FF6A00]/30 focus:ring-offset-1 focus:border-[#FF6A00]"> {/* Removed dark classes */}
                      <SelectValue placeholder="Select budget range" className="text-gray-900" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden"> {/* Removed dark classes */}
                      <SelectItem
                        value="under-25k"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Under $25,000
                      </SelectItem>
                      <SelectItem
                        value="25k-50k"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        $25,000 - $50,000
                      </SelectItem>
                      <SelectItem
                        value="50k-100k"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        $50,000 - $100,000
                      </SelectItem>
                      <SelectItem
                        value="100k-250k"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        $100,000 - $250,000
                      </SelectItem>
                      <SelectItem
                        value="over-250k"
                        className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                      >
                        Over $250,000
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Timeline
                </label>
                <Select
                  value={formData.timeline}
                  onValueChange={(value) => handleChange("timeline", value)}
                  disabled={isSubmitting}
                >
                  <SelectTrigger className="bg-white hover:bg-gray-50 transition-colors duration-200 border-gray-300 focus:ring-2 focus:ring-[#FF6A00]/30 focus:ring-offset-1 focus:border-[#FF6A00]"> {/* Removed dark classes */}
                    <SelectValue placeholder="Select timeline" className="text-gray-900" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden"> {/* Removed dark classes */}
                    <SelectItem
                      value="asap"
                      className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                    >
                      ASAP
                    </SelectItem>
                    <SelectItem
                      value="1-3months"
                      className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                    >
                      1-3 months
                    </SelectItem>
                    <SelectItem
                      value="3-6months"
                      className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                    >
                      3-6 months
                    </SelectItem>
                    <SelectItem
                      value="6-12months"
                      className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                    >
                      6-12 months
                    </SelectItem>
                    <SelectItem
                      value="over-12months"
                      className="hover:bg-gray-100 transition-colors duration-150 cursor-pointer focus:bg-gray-100 focus:text-gray-900"
                    >
                      Over 12 months
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Description *
                </label>
                <Textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                  className="w-full h-32 resize-none bg-white border-gray-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all duration-200"
                  disabled={isSubmitting}
                />
              </div>

              <div className="flex items-center space-x-4">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:from-[#FF6A00] hover:to-[#D420FF] text-white px-8 shadow-md hover:shadow-lg hover:shadow-purple-200 transition-all duration-300 transform hover:-translate-y-0.5 focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6A00]/50" // Adjusted shadow, removed dark shadow
                  disabled={isSubmitting || isSubmitted}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle className="mr-2 w-5 h-5" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 w-5 h-5" />
                      Send Message
                    </>
                  )}
                </Button>

                {submissionMessage && (
                  <p className={`text-sm font-medium ${isError ? 'text-red-600' : 'text-[#00C48C]'}`}> {/* Conditional text color */}
                    {submissionMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
