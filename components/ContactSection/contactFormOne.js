"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getNames } from "country-list";

const ContactFormOne = () => {
  // Your actual Formspree key
  const formspreeKey = process.env.NEXT_PUBLIC_FORM_ID;
  const countries = getNames();

  // State to manage form data
  const [formData, setFormData] = useState({
    name: "",
    last_name: "",
    email_address: "",
    country: "",
    contact_number: "",
    what_can_we_help_with_you: "",
    message: "",
    terms_of_service: false,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission

    // Prepare form data
    const form = new FormData();
    Object.keys(formData).forEach((key) => {
      form.append(key, formData[key]);
    });

    try {
      // Send form data to Formspree
      const response = await fetch(`https://formspree.io/f/${formspreeKey}`, {
        method: "POST",
        body: form,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast.success(
          "Thank you! Your message has sparked a new connection. We’ll be in touch soon."
        );
        // Reset form fields
        setFormData({
          name: "",
          last_name: "",
          email_address: "",
          country: "",
          contact_number: "",
          what_can_we_help_with_you: "",
          message: "",
          terms_of_service: false,
        });
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Oops! Something went wrong.");
      }
    } catch (error) {
      toast.error("Oops! Something went wrong.");
    }
  };

  return (
    <section
      className="text-black py-12"
      style={{
        background: "linear-gradient(to bottom, #d9c3b0 50%, white 50%)",
      }}
    >
      {/* Outer container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlighted "Contact Us" Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-black-600">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            We'd love to hear from you! Whether you have a question about our
            services, need assistance, or just want to connect, feel free to
            reach out.
          </p>
        </div>

        {/* Primary section with business description and images */}
        <div className="bg-accent drop-shadow-lg rounded-lg overflow-hidden mb-12">
          <div className="flex flex-col lg:flex-row">
            {/* Left text block */}
            <div className="w-full lg:w-1/2 p-8">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4">
                Find out more about our business
              </h2>
              <p className="mb-6 text-base leading-relaxed">
                Our best-in-class solutions are based around the five key
                pillars of Artificial Intelligence, Consulting, Data, Digital,
                Cloud and DevOps, and Software Engineering.
                <br />
                <br />
                Submit a business inquiry below and we’ll tell you more!
              </p>
              <p className="text-base leading-relaxed">
                <strong>Tailored tech solutions.</strong>
                <br />
                <br />
                We take the time to learn about every aspect of your business,
                to understand your unique needs and your key objectives.
                <br />
                <br />
                <span className="text-2xl font-extrabold text-black-600">
                  Contact us.
                </span>
              </p>
            </div>

            {/* Right image block */}
            <div className="w-full lg:w-1/2 grid grid-rows-2 grid-cols-2 gap-4 h-full">
              {/* First image (top-left corner) */}
              <div className="row-span-2 col-span-1">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  alt="Find out more about our business - one"
                  src="/images/contact-us/cf1-1.webp"
                  loading="lazy"
                />
              </div>

              {/* Second image (top-right) */}
              <div className="row-span-1 col-span-1">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  alt="Find out more about our business - two"
                  src="/images/contact-us/cf1-2.webp"
                  loading="lazy"
                />
              </div>

              {/* Third image (bottom-right) */}
              <div className="row-span-1 col-span-1">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  alt="Find out more about our business - three"
                  src="/images/contact-us/cf1-3.webp"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex justify-center">
          <div className="w-full max-w-3xl p-8 bg-white border border-gray-200 rounded-lg shadow-md">
            <form
              onSubmit={handleSubmit} // Handle form submission via JavaScript
              className="space-y-6"
            >
              {/* First name */}
              <div>
                <label
                  htmlFor="edit-name"
                  className="block text-sm font-medium text-gray-700"
                >
                  First name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="edit-name"
                  name="name"
                  placeholder="First name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                />
              </div>

              {/* Last name */}
              <div>
                <label
                  htmlFor="edit-last-name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Last name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="edit-last-name"
                  name="last_name"
                  placeholder="Last name"
                  required
                  value={formData.last_name}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                />
              </div>

              {/* Email address */}
              <div>
                <label
                  htmlFor="edit-email-address"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email address<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="edit-email-address"
                  name="email_address"
                  placeholder="example@domain.com"
                  required
                  value={formData.email_address}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                />
              </div>

              {/* Country */}
              <div>
                <label
                  htmlFor="edit-country"
                  className="block text-sm font-medium text-gray-700"
                >
                  Country<span className="text-red-500">*</span>
                </label>
                <select
                  id="edit-country"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                >
                  <option value="" disabled>
                    Select country
                  </option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact number */}
              <div>
                <label
                  htmlFor="edit-contact-number"
                  className="block text-sm font-medium text-gray-700"
                >
                  Contact number
                </label>
                <input
                  type="tel"
                  id="edit-contact-number"
                  name="contact_number"
                  placeholder="1234567890"
                  value={formData.contact_number}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                />
              </div>

              {/* What can we help you with */}
              <div>
                <label
                  htmlFor="edit-what-can-we-help-with-you"
                  className="block text-sm font-medium text-gray-700"
                >
                  What can we help you with?
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="edit-what-can-we-help-with-you"
                  name="what_can_we_help_with_you"
                  required
                  value={formData.what_can_we_help_with_you}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                >
                  <option value="" disabled>
                    - Select -
                  </option>
                  <option value="Business Growth">Business Growth</option>
                  <option value="Recruitment">Recruitment</option>
                  <option value="Vendors">Vendors</option>
                  <option value="HR requests">HR requests</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="edit-message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Message<span className="text-red-500">*</span>
                </label>
                <textarea
                  id="edit-message"
                  name="message"
                  rows="5"
                  placeholder="Your message..."
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                ></textarea>
              </div>

              {/* Terms of service */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="edit-terms-of-service"
                  name="terms_of_service"
                  checked={formData.terms_of_service}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  required
                />
                <label
                  htmlFor="edit-terms-of-service"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Yes, I would like to receive marketing communications
                  regarding Dotnitron services and events.
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full border-2 border-black text-black bg-transparent py-2 px-4 rounded-md hover:bg-black hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-black"
              >
                Send message
              </button>
            </form>
          </div>
        </div>

        {/* Toast Container */}
        <ToastContainer />

        {/* Additional contact information */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center">
            You can also reach us here:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
            {/* Business Inquiry */}
            <div className="text-center">
              <h4 className="text-lg font-semibold">Business Inquiry</h4>
              <a
                href="mailto:info@dotnitron.com"
                className="text-blue-600 hover:underline"
              >
                info@dotnitron.com
              </a>
            </div>

            {/* Join Dotnitron */}
            <div className="text-center">
              <h4 className="text-lg font-semibold">Join Dotnitron</h4>
              <a
                href="mailto:careers@dotnitron.com"
                className="text-blue-600 hover:underline"
              >
                careers@dotnitron.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormOne;
