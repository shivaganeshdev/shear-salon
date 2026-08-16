"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [charsSettled, setCharsSettled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setCharsSettled(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  const title = "SHEAR";

  return (
    <header className="bg-white w-full flex flex-col items-center justify-center pt-6 lg:pt-10 px-4 lg:px-10 pb-10 lg:pb-20">
      <div className="max-w-[1440px] w-full flex flex-col gap-8 lg:gap-10">
        {/* Navbar */}
        <nav className="relative flex items-center justify-between border border-[rgb(12,11,8)] rounded-[20px] p-4 lg:p-3 h-14 lg:h-12 w-full z-[110] bg-white">
          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between w-full px-4">
            <div className="flex-1 text-left">
              <a href="#services" className="font-[family-name:var(--font-figtree)] text-xl font-normal hover:opacity-70 transition-opacity">
                Services
              </a>
            </div>
            <div className="flex-1 text-center">
              <a href="#booking" className="font-[family-name:var(--font-figtree)] text-xl font-normal hover:opacity-70 transition-opacity">
                Book Appointment
              </a>
            </div>
            <div className="flex gap-5 px-6 items-center">
              <span className="font-[family-name:var(--font-unbounded)] font-bold text-2xl tracking-tighter uppercase cursor-default">
                SHEAR
              </span>
            </div>
            <div className="flex-1 text-center">
              <a href="#philosophy" className="font-[family-name:var(--font-figtree)] text-xl font-normal hover:opacity-70 transition-opacity">
                Philosophy
              </a>
            </div>
            <div className="flex-1 text-right">
              <a href="#contact" className="font-[family-name:var(--font-figtree)] text-xl font-normal hover:opacity-70 transition-opacity">
                Contact
              </a>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="flex lg:hidden items-center justify-between w-full">
            <a href="/" className="font-[family-name:var(--font-unbounded)] font-bold text-xl tracking-tighter uppercase">
              SHEAR
            </a>
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 focus:outline-none text-[rgb(12,11,8)]"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-[200] bg-white transform transition-transform duration-500 ease-in-out lg:hidden flex flex-col p-8 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="font-[family-name:var(--font-unbounded)] font-bold text-2xl tracking-tighter uppercase">
              SHEAR
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 focus:outline-none text-[rgb(12,11,8)]"
              aria-label="Close Menu"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-8 text-center mt-10">
            {["Services", "Book Now", "Philosophy", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item === "Book Now" ? "booking" : item.toLowerCase()}`}
                className="font-[family-name:var(--font-unbounded)] text-3xl font-semibold uppercase tracking-widest hover:opacity-70 transition-opacity"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Main Title */}
        <div className="text-center overflow-hidden py-2 lg:py-4">
          <h1 className="font-[family-name:var(--font-unbounded)] font-bold text-[14vw] leading-[0.85] select-none">
            <div className="inline-block uppercase whitespace-nowrap">
              {title.split("").map((char, i) => (
                <span
                  key={i}
                  className={`char-box ${charsSettled ? "settled" : "dancing"}`}
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  {char}
                </span>
              ))}
            </div>
          </h1>
        </div>

        {/* Subheading */}
        <p className="font-[family-name:var(--font-figtree)] text-lg lg:text-2xl text-center max-w-[1000px] mx-auto opacity-80 px-4 leading-relaxed">
          Where architectural precision meets fluid artistry. London&apos;s premier destination for high-end hair design and sculptural styling.
        </p>
      </div>
    </header>
  );
}