import localFont from "next/font/local";
import "./index.css"; // Import your CSS here
import { Analytics } from "@vercel/analytics/react";
import { Header } from "@/components/Header/header";
import { Footer } from "@/components/Footer";
const geistSans = localFont({
  src: "../../Fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../../Fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Trusted AI & Custom Software Solutions | Dotnitron",
  description:
    "Ready to innovate? Dotnitron is your trusted partner for transformative AI, data, and custom software solutions. We help startups and enterprises in the USA, Europe, UAE, and beyond unlock their full potential. Let's build what's next, together.",
  keywords: [
    "AI innovation",
    "business growth",
    "Dotnitron",
    "AI solutions",
    "AI technology",
    "data engineering",
    "product engineering",
    "cloud devops",
    "custom software",
    "ML services",
    "global tech partner",
  ],
  authors: [
    { name: "Dotnitron Technologies", url: "https://www.dotnitron.com" },
  ],
  metadataBase: new URL("https://www.dotnitron.com"),
  alternates: {
    canonical: "https://www.dotnitron.com",
  },
  openGraph: {
    title: "Trusted AI & Custom Software Solutions | Dotnitron",
    description:
      "Dotnitron provides cutting-edge AI, data engineering, and custom product development services to global clients across the US, Europe, UAE, and Australia.",
    url: "https://www.dotnitron.com",
    siteName: "Dotnitron",
    images: [
      {
        url: "https://www.dotnitron.com/images/logo.svg",
        width: 800,
        height: 600,
        alt: "Dotnitron Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon/favicon.ico",
    shortcut: "/icon/favicon-32x32.png",
    apple: "/icon/apple-touch-icon.png",
  },
  charset: "utf-8",
  other: {
    "Content-Type": "text/html; charset=UTF-8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Dotnitron",
              url: "https://www.dotnitron.com/",
              logo: "https://www.dotnitron.com/images/logo.svg",
              image: "https://www.dotnitron.com/images/logo.svg",
              description:
                "Dotnitron is a global AI/ML and data engineering firm based in India, providing expert solutions for clients in the USA, Europe, UAE, Saudi Arabia, and Australia.",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+911244283418",
                contactType: "sales",
                areaServed: ["US", "SA", "AE", "AU", "GB", "DE", "FR"],
                availableLanguage: ["English"],
              },
              areaServed: [
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "Saudi Arabia" },
                { "@type": "Country", name: "United Arab Emirates" },
                { "@type": "Country", name: "Australia" },
                { "@type": "Continent", name: "Europe" },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Global AI, Data & Product Engineering Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "AI/ML Solutions",
                      url: "https://www.dotnitron.com/#services",
                      description:
                        "Leverage the power of Artificial Intelligence and Machine Learning to build intelligent applications and derive business insights for a global market.",
                    },
                    areaServed: ["US", "SA", "AE", "AU", "EU"],
                    priceCurrency: "USD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Data Engineering",
                      url: "https://www.dotnitron.com/#services",
                      description:
                        "Building robust, scalable data pipelines and infrastructure to power your analytics and AI/ML applications.",
                    },
                    areaServed: ["US", "SA", "AE", "AU", "EU"],
                    priceCurrency: "USD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Product Engineering",
                      url: "https://www.dotnitron.com/#services",
                      description:
                        "End-to-end software product engineering for global clients, from ideation and UI/UX design to development, deployment, and scaling.",
                    },
                    areaServed: ["US", "SA", "AE", "AU", "EU"],
                    priceCurrency: "USD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cloud & DevOps",
                      url: "https://www.dotnitron.com/#services",
                      description:
                        "Expert cloud and DevOps services to automate infrastructure, streamline workflows, and accelerate time-to-market for businesses worldwide.",
                    },
                    areaServed: ["US", "SA", "AE", "AU", "EU"],
                    priceCurrency: "USD",
                  },
                ],
              },
            }),
          }}
        />

        {/* FAQPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Why should I outsource my AI/ML or data engineering project to Dotnitron?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Outsourcing to Dotnitron gives you access to top-tier AI, ML, and data engineering talent at a competitive cost. As a startup specialist, we are agile and dedicated to building intelligent, data-driven products with speed and precision.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What countries and regions do you serve?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We are based in India and serve clients globally, with a primary focus on the USA, Europe (including the UK, Germany, and France), the Middle East (UAE, Saudi Arabia), and Australia.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do you manage time zone differences with international clients?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We establish a significant overlap in working hours with all our clients. Our project managers and team leads are available for real-time collaboration during your business hours to ensure seamless communication and project flow.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do you ensure the security of my intellectual property (IP)?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Your intellectual property is your most valuable asset. We ensure its protection through comprehensive Non-Disclosure Agreements (NDAs), secure development environments, and strict internal access controls. Your IP is 100% yours, always.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What engagement models do you offer for startups?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We offer flexible engagement models tailored for startups, including dedicated teams, staff augmentation, and project-based pricing. Our goal is to provide the right solution that fits your budget and roadmap, allowing you to scale your team as you grow.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can you provide case studies or examples of your AI/ML projects?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Absolutely. We have a portfolio of successful AI/ML and data engineering projects across various industries. Please visit our portfolio page or contact us directly, and we'll be happy to share case studies relevant to your specific needs.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is your development process like?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We follow an Agile development methodology, working in iterative sprints. This process includes discovery, design, development, testing, and deployment, ensuring transparency and continuous feedback throughout the project lifecycle.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do you handle project management and communication?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Each project has a dedicated project manager who serves as your single point of contact. We use tools like Jira, Slack, and regular video calls to ensure clear, consistent communication and keep you updated on progress.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What makes Dotnitron different from other AI/ML development companies?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Our key differentiator is our startup-centric focus combined with deep expertise in AI/ML and data engineering. We don't just write code; we act as a strategic partner, helping you build a scalable, market-ready product from the ground up.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
