import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { useState, useEffect } from "react";
import { Link } from "react-router";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
    <div className="fixed top-0 left-0 w-full z-50 !pt-[2.5rem] flex justify-center">
    <div
  className={`flex justify-between items-center 
    rounded-[38px] !py-[16px] !px-[24px] w-full
    transition-colors duration-300 ease-in-out
    border border-[rgba(255,255,255,0.08)]
    opacity-100
    transform-none
    ${scrolled 
      ? "bg-[rgb(3,34,18)]"         
      : "bg-[rgba(255,255,255,0.18)]"}
  `}
>
        <div className="logo">
          <img src="public/image/logo.svg" alt="Logo" />
        </div>

        <nav>
          <ul className="flex gap-[1.25rem] items-center">
            <li className="font-[500] text-[1.25rem] text-white cursor-pointer">
          <ScrollLink to="home" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Home</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-white cursor-pointer">
            <ScrollLink to="features" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Features</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-white cursor-pointer">
            <ScrollLink to="pricing" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Pricing</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-white cursor-pointer">
            <ScrollLink to="faq" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Faq</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-white cursor-pointer">
            <ScrollLink to="contact" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Contact</ScrollLink>
            </li>
          </ul>
        </nav>

        <div>
          <Link>
            <button className="cursor-pointer text-[.875rem] text-black font-medium bg-[#aedf33] !px-[24px] rounded-[38px] h-[40px] flex items-center justify-center hover:bg-[#9cca2d]">
              Start Now
            </button>
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
