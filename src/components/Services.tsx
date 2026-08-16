"use client";

import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Signature Cut",
    description: "Sculptural precision for a look that defines your structure.",
    price: "From £120",
    image: "https://images.pexels.com/photos/14331683/pexels-photo-14331683.jpeg?w=600&h=400&fit=crop",
  },
  {
    title: "Couture Color",
    description: "Bespoke balayage and tone work curated by master colorists.",
    price: "From £250",
    image: "https://images.pexels.com/photos/126658/pexels-photo-126658.jpeg?w=600&h=400&fit=crop",
  },
  {
    title: "Ritual Treatment",
    description: "Reconstructive therapy for architectural strength and shine.",
    price: "From £80",
    image: "https://images.pexels.com/photos/34758/apple-fruit-autumn-apfelernte.jpg?w=600&h=400&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-40 bg-[rgb(12,11,8)] text-white rounded-t-[140px]">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <h2 className="font-[family-name:var(--font-unbounded)] text-5xl lg:text-7xl font-bold uppercase">
            The Menu
          </h2>
          <p className="font-[family-name:var(--font-figtree)] text-lg opacity-60 lg:max-w-md">
            Our services are tailored to the individual. Prices reflect the level of artistry and
            experience of our design team.
          </p>
        </div>

        <div className="space-y-0">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`menu-item-trigger group ${
                i === services.length - 1 ? "border-t border-b" : "border-t"
              } border-white/20 py-12 flex flex-col md:flex-row justify-between items-start md:items-center relative cursor-pointer overflow-hidden transition-all duration-500 hover:px-8`}
            >
              <div className="flex flex-col gap-2 z-10">
                <h3 className="font-[family-name:var(--font-unbounded)] text-3xl lg:text-4xl font-bold uppercase transition-transform duration-500 group-hover:translate-x-4">
                  {service.title}
                </h3>
                <p className="font-[family-name:var(--font-figtree)] text-base opacity-60 group-hover:translate-x-4 transition-transform duration-500">
                  {service.description}
                </p>
              </div>
              <div className="flex items-center gap-10 mt-6 md:mt-0 z-10">
                <span className="font-[family-name:var(--font-unbounded)] text-2xl font-bold uppercase">
                  {service.price}
                </span>
                <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[rgb(12,11,8)] transition-all duration-300">
                  <ArrowUpRight size={20} />
                </div>
              </div>
              {/* Hover Image */}
              <img
                src={service.image}
                alt={`${service.title} Preview`}
                className="menu-item-hover-image absolute right-40 top-1/2 -translate-y-1/2 w-64 h-40 object-cover rounded-[40px] pointer-events-none hidden lg:block opacity-0 group-hover:opacity-100 z-0 scale-90 group-hover:scale-100 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}