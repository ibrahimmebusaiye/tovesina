
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faBed,
  faBath,
  faLocationDot,
  faArrowRight,
  faHouse,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

// Add verified rental listings here.
// The catalogue supports up to 10 properties.

const properties = [
  {
    id: 1,
    title: "Modern One-Bedroom Apartment",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 1,
    bathrooms: 1,
    location: "Location to be updated",
    description: "A comfortable apartment with a practical layout and modern living space.",
    image: "/images/buy-rent/property-1.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Contemporary Two-Bedroom Apartment",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 2,
    bathrooms: 2,
    location: "Location to be updated",
    description: "A spacious two-bedroom apartment suitable for comfortable everyday living.",
    image: "/images/buy-rent/property-2.jpg",
    featured: false,
  },
  {
    id: 3,
    title: "Spacious Three-Bedroom Family Home",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 3,
    bathrooms: 2,
    location: "Location to be updated",
    description: "A family home with generous living areas and comfortable bedrooms.",
    image: "/images/buy-rent/property-3.jpg",
    featured: true,
  },
  {
    id: 4,
    title: "Four-Bedroom Detached Residence",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 4,
    bathrooms: 3,
    location: "Location to be updated",
    description: "A detached residential property offering generous indoor space.",
    image: "/images/buy-rent/property-4.jpg",
    featured: false,
  },
  {
    id: 5,
    title: "Executive Five-Bedroom Residence",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 5,
    bathrooms: 5,
    location: "Location to be updated",
    description: "An executive residence with spacious accommodation and premium living areas.",
    image: "/images/buy-rent/property-5.jpg",
    featured: true,
  },
  {
    id: 6,
    title: "Elegant Two-Bedroom Home",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 2,
    bathrooms: 1,
    location: "Location to be updated",
    description: "A welcoming home with a functional layout and comfortable living space.",
    image: "/images/buy-rent/property-6.jpg",
    featured: false,
  },
  {
    id: 7,
    title: "Family-Friendly Three-Bedroom Apartment",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 3,
    bathrooms: 3,
    location: "Location to be updated",
    description: "A well-arranged apartment with three bedrooms and convenient living areas.",
    image: "/images/buy-rent/property-7.jpg",
    featured: false,
  },
  {
    id: 8,
    title: "Luxury Four-Bedroom Residence",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 4,
    bathrooms: 4,
    location: "Location to be updated",
    description: "A spacious residence designed for households needing additional room.",
    image: "/images/buy-rent/property-8.jpg",
    featured: true,
  },
  {
    id: 9,
    title: "Large Five-Bedroom Family Home",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 5,
    bathrooms: 4,
    location: "Location to be updated",
    description: "A large family home with multiple bedrooms and generous accommodation.",
    image: "/images/buy-rent/property-9.jpg",
    featured: false,
  },
  {
    id: 10,
    title: "Comfortable One-Bedroom Residence",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 1,
    bathrooms: 1,
    location: "Location to be updated",
    description: "A compact residential option for individuals or couples.",
    image: "/images/buy-rent/property-10.jpg",
    featured: false,
  },
  {
    id: 11,
    title: "Premium Six-Bedroom Residence",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 6,
    bathrooms: 5,
    location: "Location to be updated",
    description: "A spacious property offering six bedrooms and extensive living space.",
    image: "/images/buy-rent/property-11.jpg",
    featured: true,
  },
  {
    id: 12,
    title: "Spacious Seven-Bedroom Property",
    status: "For Rent",
    price: "Price on enquiry",
    bedrooms: 7,
    bathrooms: 6,
    location: "Location to be updated",
    description: "A large residential property suited to households requiring extra space.",
    image: "/images/buy-rent/property-12.jpg",
    featured: false,
  },
];


const bedroomOptions = [
  { label: "All", value: "All" },
  { label: "1 Bedroom", value: "1" },
  { label: "2 Bedrooms", value: "2" },
  { label: "3 Bedrooms", value: "3" },
  { label: "4 Bedrooms", value: "4" },
  { label: "5+ Bedrooms", value: "5+" },
];

export default function BuyRentPage() {
  const [search, setSearch] = useState("");
  const [bedrooms, setBedrooms] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = useMemo(() => {
    return properties.slice(0, 10).filter((property) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        property.title.toLowerCase().includes(searchText) ||
        property.description.toLowerCase().includes(searchText) ||
        property.location.toLowerCase().includes(searchText);

      let matchesBedrooms = true;

      if (bedrooms !== "All") {
        if (property.bedrooms === null) {
          matchesBedrooms = false;
        } else if (bedrooms === "5+") {
          matchesBedrooms = property.bedrooms >= 5;
        } else {
          matchesBedrooms = property.bedrooms === Number(bedrooms);
        }
      }

      return matchesSearch && matchesBedrooms;
    });
  }, [search, bedrooms]);

  const resetFilters = () => {
    setSearch("");
    setBedrooms("All");
  };

  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0A192F]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0A192F]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-20 -top-32 w-[420px] h-[420px] rounded-full border border-[#00B4D8]" />
          <div className="absolute -right-5 -top-16 w-[300px] h-[300px] rounded-full border border-[#00B4D8]" />
          <div className="absolute right-20 top-10 w-[180px] h-[180px] rounded-full border border-[#00B4D8]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#00B4D8] text-xs font-bold uppercase tracking-[3px] mb-6">
              <span className="w-7 h-[2px] bg-[#00B4D8]" />
              Tovesina Real Estate
            </div>

            <h1 className="text-white text-4xl md:text-6xl font-bold leading-[1.12] mb-6">
              Find a Place
              <br />
              <span className="text-[#00B4D8]">To Call Home.</span>
            </h1>

            <p className="text-gray-300 text-sm md:text-base leading-7 max-w-xl">
              Discover rental properties that match your lifestyle and
              space requirements. Explore available homes and contact
              our team to arrange your enquiry.
            </p>

            <div className="flex items-center gap-3 mt-8 text-sm text-gray-300">
              <FontAwesomeIcon icon={faHouse} className="text-[#00B4D8]" />
              <span>Properties available for rent</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH PANEL */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 -mt-10">
        <div className="bg-white rounded-[6px] shadow-xl border border-gray-100 p-4 md:p-6">
          <div className="grid md:grid-cols-[1fr_auto] gap-3">
            <div className="relative">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by property name or location..."
                className="w-full h-14 pl-12 pr-4 rounded-[5px] bg-[#F5F7FA] border border-transparent focus:border-[#00B4D8] outline-none text-sm text-[#0A192F]"
              />
            </div>

            <button
              onClick={resetFilters}
              className="h-14 px-7 rounded-[5px] bg-[#00A6CE] hover:bg-[#0089AD] text-white text-sm font-semibold transition"
            >
              Reset Search
            </button>
          </div>
        </div>
      </section>

      {/* PROPERTY LISTINGS */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-20">

        {/* HEADING */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9">
          <div>
            <p className="text-[#00A6CE] text-xs font-bold uppercase tracking-[2px] mb-3">
              Find Your Next Home
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Available Rental Properties
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Browse properties and choose the space that suits you.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FontAwesomeIcon icon={faHouse} className="text-[#00A6CE]" />
            <span>
              {filteredProperties.length}{" "}
              {filteredProperties.length === 1 ? "property" : "properties"} found
            </span>
          </div>
        </div>

        {/* BEDROOM FILTERS */}
        <div className="bg-white border border-gray-200 rounded-[6px] p-5 md:p-6 mb-9">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faSliders}
                className="text-[#00A6CE]"
              />
              <h3 className="font-bold text-sm">Choose by bedrooms</h3>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="text-xs text-[#0089AD] font-semibold sm:hidden"
            >
              {showFilters ? "Hide options" : "Show options"}
            </button>
          </div>

          <div className={`${showFilters ? "flex" : "hidden"} sm:flex flex-wrap gap-2`}>
            {bedroomOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setBedrooms(option.value)}
                className={`px-5 py-3 rounded-[5px] border text-xs md:text-sm font-medium transition ${
                  bedrooms === option.value
                    ? "bg-[#0A192F] text-white border-[#0A192F]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#00A6CE] hover:text-[#0089AD]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* PROPERTY CARDS */}
        {filteredProperties.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="group bg-white rounded-[6px] overflow-hidden border border-gray-200 hover:shadow-xl transition duration-300"
              >
                {/* IMAGE */}
                <div className="relative h-[250px] bg-gray-200 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />

                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center bg-[#00A6CE] text-white px-3 py-2 rounded-[4px] text-[11px] font-bold uppercase tracking-wide">
                      For Rent
                    </span>
                  </div>

                  {property.featured && (
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/95 text-[#0A192F] px-3 py-2 rounded-[4px] text-[11px] font-bold">
                        Featured Property
                      </span>
                    </div>
                  )}
                </div>

                {/* DETAILS */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-lg font-bold leading-snug group-hover:text-[#0089AD] transition">
                      {property.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="text-[#00A6CE]"
                    />
                    {property.location}
                  </div>

                  <div className="flex items-center gap-5 py-4 border-y border-gray-100 mb-4">
                    {property.bedrooms !== null && (
                      <div className="flex items-center gap-2 text-gray-600 text-xs">
                        <FontAwesomeIcon
                          icon={faBed}
                          className="text-[#00A6CE]"
                        />
                        <span>{property.bedrooms} Bedrooms</span>
                      </div>
                    )}

                    {property.bathrooms !== null && (
                      <div className="flex items-center gap-2 text-gray-600 text-xs">
                        <FontAwesomeIcon
                          icon={faBath}
                          className="text-[#00A6CE]"
                        />
                        <span>{property.bathrooms} Bathrooms</span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-500 text-sm leading-6 mb-5">
                    {property.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">
                        Rental price
                      </p>
                      <p className="text-sm font-bold text-[#0A192F]">
                        {property.price}
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-[#0A192F] hover:bg-[#00A6CE] text-white px-4 py-3 rounded-[5px] text-xs font-semibold transition"
                    >
                      Enquire
                      <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-[6px] text-center py-16 px-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF5F9] flex items-center justify-center mb-5">
              <FontAwesomeIcon
                icon={faHouse}
                className="text-[#00A6CE] text-xl"
              />
            </div>

            <h3 className="text-xl font-bold mb-2">
              No Matching Properties
            </h3>

            <p className="text-gray-500 text-sm mb-5">
              We couldn't find a rental property matching your selection.
              Try another bedroom category or search.
            </p>

            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-[#0089AD] font-bold text-sm"
            >
              <FontAwesomeIcon icon={faXmark} />
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* CONTACT STRIP */}
      <section className="bg-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Looking for a particular type of home?
            </h2>

            <p className="text-gray-600 text-sm leading-6">
              Tell Tovesina what you need and let our team assist with your enquiry.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#00A6CE] hover:bg-[#0089AD] text-white px-7 py-4 rounded-[5px] text-sm font-semibold transition"
          >
            Contact Our Team
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </section>

    </main>
  );
}
