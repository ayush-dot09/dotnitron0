"use client"; // Add this at the top of the file

import { useState } from "react";

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full mb-10 drop-shadow-md">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-t-md bg-white flex items-center w-full py-2 pr-5 font-medium text-left text-black outline-none transition-all"
      >
        <div className="flex w-full items-center">
          <h4 className="text-xl lg:text-xl pl-5 align-middle">{question}</h4>
        </div>
        <span className="text-4xl ml-auto">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && (
        <div className="bg-white">
          <div className="mx-auto px-5 pb-2 text-md md:text-md">
            <p>{answer}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const FaqSectionOne = () => {
  const faqs = [
    {
      question: "Where is Dotnitron located?",
      answer:
        "Dotnitron operates as a fully remote organization. While our headquarters are based in New Delhi, India, our entire team works remotely, allowing us to collaborate with talent and clients worldwide.",
    },
    {
      question: "What makes Dotnitron unique compared to other tech firms?",
      answer:
        "Dotnitron stands out due to its deep expertise in AI-driven solutions, paired with a fully remote, agile work model. Our ability to create tailored AI solutions across industries, from healthcare to finance, ensures that we help businesses innovate and grow in a fast-changing digital landscape.",
    },
    {
      question: "What do career paths look like at Dotnitron?",
      answer:
        "At Dotnitron, you will be part of a rapidly growing startup environment where innovation is key. We offer ample opportunities for skill development, leadership, and personal growth, particularly in AI, data analytics, and cloud technologies. With a remote-first approach, you’ll have the flexibility to shape your career on a global scale.",
    },
    {
      question: "Do you offer opportunities for interns and recent graduates?",
      answer:
        "Yes, Dotnitron offers internships and entry-level roles to recent graduates. We believe in cultivating fresh talent and providing them with the platform to grow within the AI and tech space. Our remote work model also opens up opportunities for interns from various geographical locations.",
    },
    {
      question: "How can I find available job opportunities at Dotnitron?",
      answer:
        "At Dotnitron, we focus on finding the right fit. We do not list all job vacancies on our website. If you believe you are a great fit for our team, please reach out to us directly at careers@dotnitron.com. We look forward to hearing from you!",
    },
  ];

  return (
    <section className="bg-white text-black">
      <div className="container px-6 py-16 mx-auto">
        <div className="flex flex-col text-left lg:text-center lg:w-2/3 space-y-5 lg:mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-center">
            Interested in Joining Dotnitron?

          </h2>
          <p className="mx-auto leading-relaxed pb-6 text-lg">
            Explore answers to some of the most common career-related questions we receive:
          </p>
        </div>

        <div className="w-full xl:w-4/6 mx-auto pt-5">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSectionOne;
