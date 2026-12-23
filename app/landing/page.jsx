
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

/* =========================
   HOMEPAGE CONTENT
========================= */

const slides = [
  {
    title: "REAL ESTATE SERVICES",
    description:
      "We develop, manage, appraise, value, sell, lease and rent facilities and properties in Sierra Leone.",
    image: "/images/real-hero.png"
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
    image: "/images/fixd-asses-hero.png",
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

const services = [
  {
    title: "Real Estate",
    description:
      "Property development, management, valuation, sales, leasing and rental services.",
    image: "/images/services/real-estate.jpg",
    link: "/services",
  },
  {
    title: "Fund Management",
    description:
      "Financial management solutions focused on accountability, transparency and value.",
    image: "/images/services/fund-management.jpg",
    link: "/services",
  },
  {
    title: "Fixed Asset & Inventory Management",
    description:
      "Effective asset and inventory management solutions for organisations and businesses.",
    image: "/images/services/asset-management.jpg",
    link: "/services",
  },
  {
    title: "Advisory Services",
    description:
      "Professional advisory support to help organisations make informed decisions.",
    image: "/images/services/advisory.jpg",
    link: "/services",
  },
  {
    title: "Renewable Energy",
    description:
      "Energy efficiency solutions, solar installation, repairs and maintenance.",
    image: "/images/services/renewable-energy.jpg",
    link: "/services",
  },
  {
    title: "Civil Engineering & Construction",
    description:
      "Engineering, surveying, construction management and building solutions.",
    image: "/images/services/construction.jpg",
    link: "/services",
  },
  {
    title: "Agribusiness",
    description:
      "Agricultural support, farm management, product marketing and capacity building.",
    image: "/images/services/agribusiness.jpg",
    link: "/services",
  },
];

const strengths = [
  {
    number: "01",
    title: "Maximising Value",
    description:
      "We focus on maximising the value of assets, investments and business opportunities.",
  },
  {
    number: "02",
    title: "Professional Solutions",
    description:
      "We provide practical services designed around the needs of our clients.",
  },
  {
    number: "03",
    title: "Creating Opportunities",
    description:
      "We support development and growth through our diverse business activities.",
  },
];

const activities = [
  {
    title: "Company Activities",
    image: "/images/activities/company.jpg",
  },
  {
    title: "Agribusiness Activities",
    image: "/images/activities/agribusiness.jpg",
  },
  {
    title: "Solar Installation",
    image: "/images/activities/solar.jpg",
  },
];

/* =========================
   REUSABLE SECTION HEADING
========================= */

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#00A6CE]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-[#0A192F] md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 leading-7 text-gray-600">
          {description}
        </p>
      )}

      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#00B4D8]" />
    </div>
  );
}

/* =========================
   COMPLETE HOMEPAGE
========================= */

export default function LandingPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  /* Hero automatic transition */
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 10000); // Change this value to adjust slide duration.

    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <div className="w-full overflow-hidden">
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#0A192F] text-white md:min-h-[690px]">
        <div
          key={activeSlide}
          className="absolute inset-0 animate-[heroZoom_10s_ease-in-out]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(52, 58, 66, 0.94), rgba(46, 48, 51, 0.72), rgba(10,25,47,0.35)), url('${currentSlide.image}')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        {/* Previous slide */}
        <button
        type="button"
        onClick={() =>
            setActiveSlide((current) =>
            (current - 1 + slides.length) % slides.length
            )
        }
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#0A192F]/50 text-white transition hover:bg-[#00A6CE] md:left-8"
        >
        <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        {/* Next slide */}
        <button
        type="button"
        onClick={() =>
            setActiveSlide((current) =>
            (current + 1) % slides.length
            )
        }
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#0A192F]/50 text-white transition hover:bg-[#00A6CE] md:right-8"
        >
        <FontAwesomeIcon icon={faChevronRight} />
        </button>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">

          <div
            key={`hero-content-${activeSlide}`}
            className="max-w-3xl animate-[heroText_0.9s_ease-out]"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-[#00B4D8]">
              Tovesina Asset Management
            </p>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
              {currentSlide.title}
            </h1>

            <div className="my-7 h-1 w-20 rounded-full bg-[#00B4D8]" />

            <p className="max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
              {currentSlide.description}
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
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${slide.title}`}
                aria-current={activeSlide === index}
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

      {/* =========================
          2. COMPANY STRENGTHS
      ========================= */}

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5">
        <div className="grid gap-0 overflow-hidden rounded-lg bg-white shadow-xl md:grid-cols-3">
          {strengths.map((item, index) => (
            <div
              key={item.number}
              className={`p-8 transition hover:bg-sky-50 ${
                index !== 2 ? "border-b md:border-b-0 md:border-r border-gray-100" : ""
              }`}
            >
              <span className="text-3xl font-extrabold text-[#00A6CE]">
                {item.number}
              </span>

              <h3 className="mt-4 text-xl font-bold text-[#0A192F]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================
          3. OUR SERVICES
      ========================= */}

      <section className="bg-white px-5 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="What We Do"
            title="Our Business & Services"
            description="Discover the range of professional services and business solutions provided by Tovesina Asset Management."
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Service image */}
                <div
                  className="relative h-56 overflow-hidden bg-[#0A192F]"
                  style={{
                    backgroundImage: `linear-gradient(rgba(10,25,47,0.12), rgba(10,25,47,0.12)), url('${service.image}')`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                >
                  <span className="absolute left-5 top-5 rounded bg-[#00A6CE] px-3 py-1 text-xs font-bold text-white">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A192F] transition group-hover:text-[#0089AD]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <a
                    href={service.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0089AD] transition hover:gap-4"
                  >
                    Learn More <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* =========================
          4. ABOUT TOVESINA
      ========================= */}

      <section className="bg-[#F4F8FB] px-5 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* Image */}
          <div
            className="relative min-h-[350px] overflow-hidden rounded-lg bg-[#0A192F] md:min-h-[480px]"
            style={{
              backgroundImage:
                "url('/images/about/company.jpg')",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <div className="absolute bottom-0 left-0 bg-[#00A6CE] px-8 py-6 text-white">
              <p className="text-2xl font-extrabold">
                TOVESINA
              </p>
              <p className="text-xs font-semibold tracking-[3px]">
                ASSET MANAGEMENT
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#00A6CE]">
              Get To Know Us
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#0A192F] md:text-4xl">
              Who Are We?
            </h2>

            <div className="my-6 h-1 w-16 rounded-full bg-[#00B4D8]" />

            <p className="leading-8 text-gray-600">
              Tovesina Asset Management provides professional services
              across asset management, real estate, fund management,
              engineering, renewable energy and agribusiness.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              We focus on providing practical solutions that support
              our clients, improve value and create opportunities
              across our areas of operation.
            </p>

            <a
              href="/about-us"
              className="mt-8 inline-block rounded-md bg-[#00A6CE] px-7 py-4 font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>

      {/* =========================
          5. WHY CHOOSE US
      ========================= */}

      <section className="bg-white px-5 py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Why Tovesina"
            title="Why Choose Our Services?"
            description="Our approach is centred on delivering professional service and practical solutions to our clients."
          />

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Satisfaction",
                description:
                  "We aim to understand our clients' needs and provide services that address their requirements.",
              },
              {
                number: "02",
                title: "Solutions",
                description:
                  "We focus on practical approaches to the different challenges faced by businesses and organisations.",
              },
              {
                number: "03",
                title: "Professionalism",
                description:
                  "We value professional conduct, accountability and quality in the services we provide.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-lg border border-gray-100 bg-white p-9 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-xl font-extrabold text-[#00A6CE]">
                  {item.number}
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#0A192F]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          6. OUR CLIENTS
      ========================= */}

      <section className="bg-[#F4F8FB] px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Network"
            title="Our Clients & Partners"
            description="We value the relationships and partnerships that support our work."
          />

          <div className="grid grid-cols-2 items-center gap-6 md:grid-cols-4">
            {[
              "BRAC Sierra Leone",
              "Government of Sierra Leone",
            ].map((client) => (
              <div
                key={client}
                className="flex min-h-32 items-center justify-center rounded-lg border border-gray-100 bg-white p-6 text-center shadow-sm"
              >
                <p className="font-bold text-[#0A192F]">
                  {client}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================
          7. TESTIMONIALS
      ========================= */}

      <section className="bg-white px-5 py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Client Experiences"
            title="What People Say About Us"
            description="Feedback and experiences shared by people we have worked with."
          />

          <div className="grid gap-8 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-gray-100 bg-[#F8FAFC] p-8 shadow-sm"
              >
                <span className="text-5xl font-bold text-[#00A6CE]">
                  “
                </span>

                <p className="mt-3 text-gray-600">
                  Original customer testimonial {item} will be placed
                  here from the existing Tovesina website.
                </p>

                <div className="mt-7 border-t border-gray-200 pt-5">
                  <p className="font-bold text-[#0A192F]">
                    Customer name
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Client testimonial
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================
          8. OUR ACTIVITIES
      ========================= */}

      <section className="bg-[#F4F8FB] px-5 py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Work"
            title="Some Of Our Activities"
            description="A look at some of the activities and work carried out across our business areas."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {activities.map((activity, index) => (
              <div
                key={activity.title}
                className="group relative h-72 overflow-hidden rounded-lg bg-[#0A192F] shadow-md"
                style={{
                  backgroundImage: `url('${activity.image}')`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-transparent transition duration-300 group-hover:from-[#0089AD]/90" />

                <div className="absolute bottom-0 left-0 p-7 text-white">
                  <span className="text-sm font-semibold text-[#00B4D8]">
                    ACTIVITY 0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    {activity.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================
          9. FINAL CONTACT SECTION
      ========================= */}

      <section className="relative overflow-hidden bg-[#0A192F] px-5 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#00B4D8]">
            Let's Work Together
          </p>

          <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Looking For Professional Business Solutions?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
            Get in touch with Tovesina Asset Management to discuss
            your requirements and explore how we can assist you.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-md bg-[#00A6CE] px-8 py-4 font-bold text-white transition hover:bg-[#0089AD]"
          >
            Contact Us Today
          </a>
        </div>
      </section>

    </div>
  );
}
