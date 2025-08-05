"use client";

import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState, useEffect } from "react";

export const Header = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Enhanced scroll calculations
  const maxScroll = 60;
  const scrollProgress = Math.min(scrollY / maxScroll, 1);

  // Enhanced opacity calculations
  const baseOpacity = 0.4;
  const bgOpacity = baseOpacity + scrollProgress * 0.6;

  // Much more subtle backdrop blur
  const getBackdropBlurClass = () => {
    if (scrollY === 0) return "";
    if (scrollProgress <= 0.4) return "backdrop-blur-sm";
    if (scrollProgress <= 0.7) return "backdrop-blur";
    return "backdrop-blur-md";
  };

  const getShadowClass = () => {
    if (scrollProgress <= 0.3) return "";
    if (scrollProgress <= 0.6) return "shadow-sm";
    return "shadow-md";
  };

  const navItems = [
    {
      name: "Services",
      link: "/#services",
    },
    {
      name: "About",
      link: "/#about",
    },
    {
      name: "Portfolio",
      link: "/#success-stories",
    },
    {
      name: "Articles",
      link: "/articles",
    },
    {
      name: "Contact",
      link: "/#contact",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-full pointer-events-none z-40"
        style={{
          height: "80px",
          background: `linear-gradient(to bottom, 
            rgba(255, 255, 255, ${Math.max(0.02, scrollProgress * 0.2)}) 0%,
            rgba(255, 255, 255, ${Math.max(0.01, scrollProgress * 0.15)}) 70%,
            transparent 100%
          )`,
        }}
      />

      {/* Main header */}
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${getBackdropBlurClass()} ${getShadowClass()}`}
        style={{
          backgroundColor: `rgba(255, 255, 255, ${bgOpacity})`,
          borderBottom:
            scrollProgress > 0.2
              ? `1px solid rgba(255, 255, 255, ${Math.max(0, scrollProgress * 0.3)})`
              : "none",
          backdropFilter: `blur(${Math.max(2, Math.min(scrollProgress * 6 + 2, 8))}px) saturate(110%)`,
          WebkitBackdropFilter: `blur(${Math.max(2, Math.min(scrollProgress * 6 + 2, 8))}px) saturate(110%)`,
          boxShadow:
            scrollProgress > 0.1
              ? `0 1px 3px rgba(0, 0, 0, ${Math.max(0, scrollProgress * 0.1)})`
              : "none",
        }}
      >
        {/* Very light overlay */}
        <div
          className="absolute inset-0 bg-white/5"
          style={{ opacity: Math.max(0.05, scrollProgress * 0.15) }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <Navbar>
            {/* Desktop Navigation */}
            <NavBody>
              <NavbarLogo />
              <NavItems items={navItems} />
              <div className="flex items-center gap-4">
                <NavbarButton href="/#contact" variant="primary">
                  Book a call
                </NavbarButton>
              </div>
            </NavBody>

            {/* Mobile Navigation */}
            <MobileNav>
              <MobileNavHeader>
                <NavbarLogo />
                <MobileNavToggle
                  isOpen={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                />
              </MobileNavHeader>
              <MobileNavMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
              >
                {navItems.map((item, idx) => (
                  <a
                    key={`mobile-link-${idx}`}
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                  >
                    <span className="block">{item.name}</span>
                  </a>
                ))}
                <div className="flex w-full flex-col gap-4">
                  <NavbarButton
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    variant="primary"
                    className="w-full"
                  >
                    Book a call
                  </NavbarButton>
                </div>
              </MobileNavMenu>
            </MobileNav>
          </Navbar>
        </div>
      </div>
    </>
  );
};
