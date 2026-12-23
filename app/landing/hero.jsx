
"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "REAL ESTATE SERVICES",
    description:
      "We develop, manage, appraise, value, sell, lease and rent facilities and properties in Sierra Leone.",
    image: "/images/hero/real-estate.jpg",
  },
  {
    title: "FUND MANAGEMENT",
    description:
      "We provide holistic fund management services to enhance accountability, transparency and value for money in development projects.",
    image: "/images/hero/fund-management.jpg",
  },
  {
    title: "FIXED ASSET & INVENTORY MANAGEMENT",
    description:
      "We provide automated solutions for managing assets and inventory to maximise the value of your investments.",
    image: "/images/hero/asset-management.jpg",
  },
  {
    title: "CIVIL ENGINEERING & CONSTRUCTION",
    description:
      "We provide structural designs, bills of quantities, building services, land surveying and construction management.",
    image: "/images/hero/construction.jpg",
  },
  {
    title: "RENEWABLE ENERGY",
    description:
      "We provide energy efficiency research, solar panel installation, repairs and maintenance.",
    image: "/images/hero/renewable-energy.jpg",
  },
  {
    title: "AGRIBUSINESS",
    description:
      "We provide value addition, product marketing, pest control, plant health, capacity building and farm management.",
    image: "/images/hero/agribusiness.jpg",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#0A192F] text-white md:min-h-[680px]">

      {/* Background image */}
      <div
        key={activeSlide}
        className="absolute inset-0 animate-[heroZoom_6s_ease-in-out]"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(10,25,47,0.94), rgba(10,25,47,0.65), rgba(10,25,47,0.3)), url('${slide.image}')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <div
          key={`text-${activeSlide}`}
          className="max-w-3xl animate-[heroText_0.8s_ease-out]"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-[#00B4D8]">
            Tovesina Asset Management
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
            {slide.title}
          </h1>

          <div className="my-7 h-1 w-20 rounded-full bg-[#00B4D8]" />

          <p className="max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
            {slide.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/services"
              className="rounded-md bg-[#00A6CE] px-7 py-4 font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Explore Our Services
            </a>

            <a
              href="/contact"
              className="rounded-md border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0A192F]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="mt-14 flex items-center gap-3">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.title}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-10 bg-[#00B4D8]"
                  : "w-3 bg-white/50 hover:bg-white"
              }`}
            />
          ))}

          <span className="ml-3 text-sm text-white/70">
            {String(activeSlide + 1).padStart(2, "0")} / 06
          </span>
        </div>
      </div>
    </section>
  );
}
