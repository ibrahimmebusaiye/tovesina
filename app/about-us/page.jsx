
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowLeft,
  faArrowRightLong,
  faBullseye,
  faEye,
  faHandshake,
  faShieldHalved,
  faUsers,
  faChartLine,
  faBuilding,
  faSolarPanel,
  faLeaf,
  faCheckCircle,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const teamMembers = [
  {
    name: "Engr. Patrick Trye",
    role: "Engineering & Construction",
    description:
      "Oversees engineering and construction services, including the development of Bills of Quantities (BOQs), quantity surveying and the preparation of building plans and 3D designs based on clients' requirements.",
  },
  {
    name: "Aminata Fullah",
    role: "Marketing & Communication",
    description:
      "Focuses on identifying, engaging and building relationships with existing and prospective customers, supporting business growth and developing effective sales and communication strategies.",
  },
  {
    name: "Fatorma Kromah",
    role: "Asset Management",
    description:
      "Supports the planning, implementation and monitoring of physical asset lifecycles, including the supervision of asset enumeration, electronic mapping and asset identification exercises.",
  },
  {
    name: "Veronica Williams",
    role: "Admin & Finance",
    description:
      "Supports office administration, finance and operational activities, helping to strengthen organisational efficiency, revenue management and customer satisfaction.",
  },
  {
    name: "Mary Yomeni, Ph.D.",
    role: "Agribusiness",
    description:
      "Provides support across agricultural business operations, including supply-chain activities, value addition and market analysis for clients in Sierra Leone and beyond.",
  },
  {
    name: "Mohamed Bah",
    role: "Business Development",
    description:
      "Works to identify business opportunities, assess potential markets and collaborate with the team on developing services, products and strategies for organisational growth.",
  },
  {
    name: "Engr. John Sesay",
    role: "Quantity Survey & Valuation",
    description:
      "Focuses on managing construction costs and risks, promoting value for money while maintaining required standards and quality from the design stage through project completion.",
  },
  {
    name: "Joseph Karimu",
    role: "Managing Director",
    description:
      "An experienced finance professional with over 15 years of experience. His background includes work with KPMG (IDAS) as a Fund Manager and EDSA as Chief Finance Officer. He is ACCA certified.",
  },
  {
    name: "Engr. David Kpakiwa",
    role: "Solar Engineering",
    description:
      "Works on the design, development and implementation of solar energy systems, including improving existing networks and supporting solar power projects in Sierra Leone.",
  },
];

const coreValues = [
  {
    title: "Transparency",
    description:
      "We communicate openly and clearly with our clients, building relationships based on trust, honesty and mutual understanding.",
    icon: faEye,
  },
  {
    title: "Accountability",
    description:
      "We take responsibility for our commitments and work to see assignments through to completion as a dependable partner.",
    icon: faShieldHalved,
  },
  {
    title: "Customer Service",
    description:
      "Our clients' interests guide our decisions. We place importance on understanding their needs and delivering meaningful solutions.",
    icon: faHandshake,
  },
  {
    title: "Empowerment",
    description:
      "We value individual excellence and continuous development, equipping our people to deliver quality services and better outcomes.",
    icon: faUsers,
  },
  {
    title: "Long-Term Focus",
    description:
      "We consider the lasting impact of our decisions, prioritising sustainable value, responsible management and business continuity.",
    icon: faChartLine,
  },
];

const expertise = [
  {
    title: "Real Estate",
    description:
      "Property-related services covering acquisition, sales, leasing, rental and property management.",
    icon: faBuilding,
    href: "/real-estate",
  },
  {
    title: "Fund Management",
    description:
      "Financial and investment management support focused on asset value, planning and returns.",
    icon: faChartLine,
    href: "/fund-management",
  },
  {
    title: "Fixed Asset & Inventory",
    description:
      "Asset identification, monitoring, evaluation and lifecycle management.",
    icon: faShieldHalved,
    href: "/fixed-asset-inventory",
  },
  {
    title: "Construction & Engineering",
    description:
      "Engineering, construction, project supervision and property development services.",
    icon: faBuilding,
    href: "/construction-engineering",
  },
  {
    title: "Renewable Energy",
    description:
      "Solar energy solutions, installation support and technical capacity development.",
    icon: faSolarPanel,
    href: "/renewable-energy",
  },
  {
    title: "Agribusiness",
    description:
      "Agricultural business support, farm development, value addition and market-related services.",
    icon: faLeaf,
    href: "/agribusiness",
  },
];

export default function AboutUsPage() {
  const teamSliderRef = useRef(null);

  const moveTeam = (direction) => {
    if (!teamSliderRef.current) return;

    const slider = teamSliderRef.current;
    const card = slider.querySelector(".team-card");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width + 24;

    slider.scrollBy({
      left: direction * cardWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const slider = teamSliderRef.current;

    if (!slider) return;

    const interval = setInterval(() => {
      const card = slider.querySelector(".team-card");

      if (!card) return;

      const cardWidth = card.getBoundingClientRect().width + 24;
      const atEnd =
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10;

      if (atEnd) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: cardWidth,
          behavior: "smooth",
        });
      }
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="overflow-hidden bg-white text-[#0A192F]">

      {/* ABOUT HERO */}
      <section className="relative flex min-h-[380px] items-center bg-[#0A192F] px-5 py-24 md:min-h-[460px] md:px-12">
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#0A192F]/95 to-[#0A192F]/65" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#00B4D8]">
            Discover Tovesina
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
            About Tovesina Asset Management
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
            Professional asset management, investment support and
            integrated solutions designed to help individuals,
            businesses and institutions protect and maximise the
            value of their assets.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-gray-300">
            <Link href="/" className="transition hover:text-[#00B4D8]">
              Home
            </Link>
            <FontAwesomeIcon icon={faArrowRight} className="text-xs text-[#00B4D8]" />
            <span className="text-white">About Us</span>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#00A6CE]">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              Managing Assets. Creating Value. Building Confidence.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-8 text-gray-600">
              <p>
                Tovesina is an asset management company situated
                at 35 Charles Street, Freetown, Sierra Leone.
                The company provides comprehensive asset management
                solutions throughout the asset lifecycle, from
                planning and acquisition to administration,
                maintenance and eventual disposal.
              </p>

              <p>
                The company works with clients to maximise returns
                on their investments while striving to meet and
                exceed their expectations. Its approach focuses
                on enhancing asset value and providing clients
                with the information they need to make informed
                decisions about the financial potential of their
                assets.
              </p>

              <p>
                Through its range of services, Tovesina addresses
                different asset management needs across property,
                finance, infrastructure, inventory, engineering
                and other areas of business.
              </p>
            </div>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#00A6CE] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Explore Our Services
              <FontAwesomeIcon icon={faArrowRightLong} />
            </Link>
          </div>

          <div className="relative">
            <div className="flex min-h-[360px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#123C59] p-10 md:min-h-[470px]">
              <div className="max-w-sm text-center">
                <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-[#00B4D8]/15 text-[#00B4D8]">
                  <FontAwesomeIcon icon={faChartLine} className="text-4xl" />
                </div>

                <p className="text-2xl font-bold text-white md:text-3xl">
                  A Complete Approach to Asset Management
                </p>

                <p className="mt-5 leading-8 text-gray-300">
                  From planning and acquisition to administration
                  and disposal, we focus on the effective management
                  and long-term value of assets.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden h-24 w-24 rounded-xl border-4 border-white bg-[#00B4D8] md:block" />
          </div>

        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-gray-50 px-5 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#00A6CE]">
              Our Approach
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Managing the Entire Asset Lifecycle
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Effective asset management involves more than
              acquisition. It requires planning, responsible
              administration, continuous monitoring and informed
              decisions throughout an asset's useful life.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Planning",
                text: "Understanding asset requirements and establishing a suitable management direction.",
              },
              {
                number: "02",
                title: "Acquisition",
                text: "Supporting the process of acquiring assets and making informed investment decisions.",
              },
              {
                number: "03",
                title: "Management",
                text: "Monitoring, administering and maintaining assets to support their performance and value.",
              },
              {
                number: "04",
                title: "Disposal",
                text: "Considering appropriate end-of-life decisions and the disposal of assets.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <span className="text-3xl font-bold text-[#00B4D8]">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-2">

          <div className="rounded-2xl bg-[#0A192F] p-8 text-white md:p-12">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#00B4D8]/15 text-[#00B4D8]">
              <FontAwesomeIcon icon={faEye} className="text-2xl" />
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#00B4D8]">
              Our Vision
            </p>

            <h2 className="mt-5 text-2xl font-bold leading-relaxed md:text-3xl">
              To be the most trusted asset management company
              with the highest professional standards in service
              delivery, thereby creating lasting relationships
              with our clients.
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 md:p-12">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#00B4D8]/10 text-[#0089AD]">
              <FontAwesomeIcon icon={faBullseye} className="text-2xl" />
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Our Mission
            </p>

            <h2 className="mt-5 text-2xl font-bold md:text-3xl">
              Serving clients through quality solutions and
              long-term value.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600">
              <p className="flex gap-3">
                <FontAwesomeIcon icon={faCheckCircle} className="mt-1 text-[#00A6CE]" />
                Aligning vital resources to deliver high-quality
                asset management solutions with a focus on
                long-term returns.
              </p>

              <p className="flex gap-3">
                <FontAwesomeIcon icon={faCheckCircle} className="mt-1 text-[#00A6CE]" />
                Providing diverse services that help clients
                build stronger investment portfolios and turn
                their aspirations into reality.
              </p>

              <p className="flex gap-3">
                <FontAwesomeIcon icon={faCheckCircle} className="mt-1 text-[#00A6CE]" />
                Creating an inclusive and conducive work
                environment where employees feel empowered
                and proud to contribute.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-[#F5F8FA] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#00A6CE]">
              What Guides Us
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Our Core Values
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Our values shape how we work, how we serve our
              clients and how we build lasting professional
              relationships.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#00B4D8]/10 text-[#0089AD]">
                  <FontAwesomeIcon icon={value.icon} className="text-2xl" />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#00A6CE]">
                What We Do
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Our Areas of Expertise
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Our services cover different aspects of asset
                management and business support, allowing us
                to address a range of client requirements.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-3 font-semibold text-[#0089AD] transition hover:gap-5"
            >
              View All Services
              <FontAwesomeIcon icon={faArrowRightLong} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <Link
                href={item.href}
                key={item.title}
                className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#00B4D8] hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0A192F] text-[#00B4D8] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                  <FontAwesomeIcon icon={item.icon} className="text-2xl" />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0089AD]">
                  Explore Service
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR TEAM */}
      <section className="bg-[#0A192F] px-5 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#00B4D8]">
                The People Behind Our Work
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Meet Our Team
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Our team brings together different areas of
                professional knowledge and experience to support
                the company's asset management and business
                activities.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => moveTeam(-1)}
                aria-label="Previous team members"
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#00B4D8] hover:bg-[#00A6CE]"
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>

              <button
                type="button"
                onClick={() => moveTeam(1)}
                aria-label="Next team members"
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#00B4D8] hover:bg-[#00A6CE]"
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          </div>

          <div
            ref={teamSliderRef}
            className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="team-card w-full min-w-full shrink-0 snap-start overflow-hidden rounded-xl bg-white text-[#0A192F] sm:min-w-[calc(50%-12px)] sm:w-[calc(50%-12px)] sm:flex-none lg:min-w-[calc(25%-18px)] lg:w-[calc(25%-18px)]"
              >
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#DCECF2] to-[#B8DCE8]">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#0A192F] text-3xl font-bold text-[#00B4D8]">
                    {member.name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#0089AD]">
                    {member.role}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-gray-400">
            Use the arrows to explore our team.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-2xl bg-[#EAF7FA] p-9 text-center md:flex-row md:p-14 md:text-left">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Let's Work Together
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Let's Discuss Your Asset Management Needs
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you require property-related support,
              asset management, investment guidance or other
              professional services, get in touch with our team
              to discuss your requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#00A6CE] px-8 py-4 font-semibold text-white transition hover:bg-[#0089AD]"
          >
            Contact Us
            <FontAwesomeIcon icon={faArrowRightLong} />
          </Link>
        </div>
      </section>

    </main>
  );
}
