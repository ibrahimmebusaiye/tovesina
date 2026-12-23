
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faBars,
  faXmark,
  faChevronDown,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

// OUR SERVICES
const services = [
  {
    name: "Fund Management",
    href: "/our-services/fund-management",
  },
  {
    name: "Fixed Asset/Inventory Management",
    href: "/our-services/fixed-asset-inventory",
  },
  {
    name: "Advisory Services",
    href: "/our-services/advisory-services",
  },
  {
    name: "Renewable Energy",
    href: "/our-services/renewable-energy",
  },
  {
    name: "Real Estate",
    submenu: [
      {
        name: "Management – Property/Facility",
        href: "/our-services/property-facility-management",
      },
      {
        name: "Property Valuation",
        href: "/our-services/property-valuation",
      },
    ],
  },
  {
    name: "Civil Engineering & Construction",
    href: "/our-services/civil-engineering-construction",
  },
  {
    name: "Agribusiness",
    href: "/our-services/agribusiness",
  },
];

// CONSULTANCY
const consultancy = [
  {
    name: "IT Solutions",
    href: "/consultancy/it-solutions",
  },
  {
    name: "Procurement & Supply",
    href: "/consultancy/procurement-supply",
  },
];

// SHARED STYLES
const linkStyle =
  "text-sm font-medium text-gray-700 transition hover:text-sky-600";

const dropdownLinkStyle =
  "block cursor-pointer px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-sky-50 hover:text-[#0089AD]";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [consultancyOpen, setConsultancyOpen] = useState(false);
  const [realEstateOpen, setRealEstateOpen] = useState(false);

  // CLOSE MOBILE MENU AND ALL SUBMENUS
  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setConsultancyOpen(false);
    setRealEstateOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* TOP CONTACT BAR */}
      <div className="hidden bg-[#0A192F] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-sm">
          <div className="flex items-center gap-2.5">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-[#00B4D8]"
            />
            <span>
              35 Charles Street, Freetown, Sierra Leone
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="tel:+23232746064"
              className="flex cursor-pointer items-center gap-2 transition hover:text-sky-300"
            >
              <FontAwesomeIcon
                icon={faPhone}
                className="text-[#00B4D8]"
              />
              +232 32746064
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-6">

          {/* BRAND / LOGO */}
          <a
            href="/"
            className="flex shrink-0 cursor-pointer flex-col leading-tight"
          >
            <span className="text-2xl font-extrabold tracking-wide text-[#0A192F]">
              TOVESINA
            </span>

            <span className="text-[10px] font-semibold tracking-[3px] text-[#00A6CE]">
              ASSET MANAGEMENT
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex">

            <a
              href="/"
              className="cursor-pointer text-sm font-medium text-gray-700 transition hover:text-sky-600"
            >
              Home
            </a>

            <a
              href="/about-us"
              className="cursor-pointer text-sm font-medium text-gray-700 transition hover:text-sky-600"
            >
              About Us
            </a>

            {/* OUR SERVICES DROPDOWN */}
            <div className="group relative">
              <button
                type="button"
                className={`${linkStyle} flex cursor-pointer items-center gap-2 py-3`}
              >
                Our Services

                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="text-[10px] transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 rounded-md border border-gray-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                {services.map((service) =>
                  service.submenu ? (
                    // REAL ESTATE NESTED DROPDOWN
                    <div
                      key={service.name}
                      className="group/real relative"
                    >
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between px-5 py-3 text-left text-sm text-gray-700 transition-colors hover:bg-sky-50 hover:text-[#0089AD]"
                      >
                        {service.name}

                        <FontAwesomeIcon
                          icon={faChevronRight}
                          className="text-[10px]"
                        />
                      </button>

                      <div className="invisible absolute left-full top-0 w-64 rounded-md border border-gray-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover/real:visible group-hover/real:opacity-100 group-focus-within/real:visible group-focus-within/real:opacity-100">

                        {service.submenu.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            className={dropdownLinkStyle}
                          >
                            {item.name}
                          </a>
                        ))}

                      </div>
                    </div>
                  ) : (
                    <a
                      key={service.name}
                      href={service.href}
                      className={dropdownLinkStyle}
                    >
                      {service.name}
                    </a>
                  )
                )}

              </div>
            </div>

            {/* CONSULTANCY DROPDOWN */}
            <div className="group relative">
              <button
                type="button"
                className={`${linkStyle} flex cursor-pointer items-center gap-2 py-3`}
              >
                Consultancy

                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="text-[10px] transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-md border border-gray-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                {consultancy.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={dropdownLinkStyle}
                  >
                    {item.name}
                  </a>
                ))}

              </div>
            </div>

            <a
              href="/buy-rent"
              className="cursor-pointer text-sm font-medium text-gray-700 transition hover:text-sky-600"
            >
              Buy/Rent
            </a>

            <a
              href="/contact"
              className="cursor-pointer text-sm font-medium text-gray-700 transition hover:text-sky-600"
            >
              Contact Us
            </a>

            <a
              href="/contact"
              className="cursor-pointer rounded-md bg-[#00A6CE] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Enquire Now
            </a>

          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-gray-200 text-xl text-[#0A192F] transition hover:border-[#00B4D8] hover:text-[#00A6CE] lg:hidden"
          >
            <FontAwesomeIcon
              icon={mobileOpen ? faXmark : faBars}
            />
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-gray-100 bg-white px-5 py-4 shadow-lg lg:hidden">

          <a
            href="/"
            onClick={closeMobile}
            className="block cursor-pointer border-b border-gray-100 py-3 font-medium text-gray-700"
          >
            Home
          </a>

          <a
            href="/about-us"
            onClick={closeMobile}
            className="block cursor-pointer border-b border-gray-100 py-3 font-medium text-gray-700"
          >
            About Us
          </a>

          {/* MOBILE OUR SERVICES */}
          <div className="border-b border-gray-100">

            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex w-full cursor-pointer items-center justify-between py-3 font-medium text-gray-700"
            >
              Our Services
              <span>{servicesOpen ? "−" : "+"}</span>
            </button>

            {servicesOpen && (
              <div className="pb-3 pl-4">

                {services.map((service) =>
                  service.submenu ? (
                    <div key={service.name}>

                      {/* MOBILE REAL ESTATE */}
                      <button
                        type="button"
                        onClick={() =>
                          setRealEstateOpen(!realEstateOpen)
                        }
                        className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-sm text-gray-600"
                      >
                        {service.name}
                        <span>
                          {realEstateOpen ? "−" : "+"}
                        </span>
                      </button>

                      {realEstateOpen && (
                        <div className="border-l-2 border-sky-200 pl-4">

                          {service.submenu.map((item) => (
                            <a
                              key={item.name}
                              href={item.href}
                              onClick={closeMobile}
                              className="block cursor-pointer py-2 text-sm text-gray-500"
                            >
                              {item.name}
                            </a>
                          ))}

                        </div>
                      )}

                    </div>
                  ) : (
                    <a
                      key={service.name}
                      href={service.href}
                      onClick={closeMobile}
                      className="block cursor-pointer py-2 text-sm text-gray-600"
                    >
                      {service.name}
                    </a>
                  )
                )}

              </div>
            )}

          </div>

          {/* MOBILE CONSULTANCY */}
          <div className="border-b border-gray-100">

            <button
              type="button"
              onClick={() =>
                setConsultancyOpen(!consultancyOpen)
              }
              className="flex w-full cursor-pointer items-center justify-between py-3 font-medium text-gray-700"
            >
              Consultancy
              <span>{consultancyOpen ? "−" : "+"}</span>
            </button>

            {consultancyOpen && (
              <div className="pb-3 pl-4">

                {consultancy.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={closeMobile}
                    className="block cursor-pointer py-2 text-sm text-gray-600"
                  >
                    {item.name}
                  </a>
                ))}

              </div>
            )}

          </div>

          <a
            href="/buy-rent"
            onClick={closeMobile}
            className="block cursor-pointer border-b border-gray-100 py-3 font-medium text-gray-700"
          >
            Buy/Rent
          </a>

          <a
            href="/contact"
            onClick={closeMobile}
            className="block cursor-pointer border-b border-gray-100 py-3 font-medium text-gray-700"
          >
            Contact Us
          </a>

          {/* MOBILE CONTACT INFORMATION */}
          <div className="mt-5 rounded-md bg-gray-50 p-4 text-sm text-gray-600">

            <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-[#00A6CE]"
              />

              <p>
                35 Charles Street, Freetown, Sierra Leone
              </p>
            </div>

            <a
              href="tel:+23232746064"
              className="mt-3 flex cursor-pointer items-center gap-2 text-[#0089AD]"
            >
              <FontAwesomeIcon icon={faPhone} />
              +232 32746064
            </a>

          </div>

          {/* MOBILE ENQUIRE BUTTON */}
          <a
            href="/contact"
            onClick={closeMobile}
            className="mt-4 block cursor-pointer rounded-md bg-[#00A6CE] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#0089AD]"
          >
            Enquire Now
          </a>

        </nav>
      )}

    </header>
  );
}
