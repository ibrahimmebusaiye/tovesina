
"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLaptopCode,
  faDatabase,
  faChartLine,
  faNetworkWired,
  faLightbulb,
  faBuilding,
  faHouse,
  faSolarPanel,
  faTractor,
  faHardHat,
  faArrowRight,
  faCheck,
  faGears,
  faMagnifyingGlass,
  faShieldHalved,
  faFileLines,
  faCircleNodes,
} from "@fortawesome/free-solid-svg-icons";

const services = [
  {
    icon: faGears,
    number: "01",
    title: "Business Process Digitalisation",
    description:
      "Supporting organisations in improving manual business processes through practical digital tools that make everyday operations easier to coordinate and manage.",
  },
  {
    icon: faDatabase,
    number: "02",
    title: "Asset & Data Management Systems",
    description:
      "Helping businesses organise, record, track and monitor their assets and operational information through structured digital management solutions.",
  },
  {
    icon: faFileLines,
    number: "03",
    title: "Business Information Management",
    description:
      "Supporting the organisation of business records, operational information and reports to make important information easier to access and manage.",
  },
  {
    icon: faChartLine,
    number: "04",
    title: "Digital Reporting & Business Insights",
    description:
      "Helping organisations present operational information in clear reports and useful summaries that support planning, monitoring and decision-making.",
  },
  {
    icon: faLightbulb,
    number: "05",
    title: "Technology Advisory",
    description:
      "Helping organisations identify suitable technology solutions that align with their operational needs, business objectives and available resources.",
  },
];

const sectors = [
  {
    icon: faBuilding,
    title: "Asset & Property Management",
    description:
      "Supporting organised property records, asset information and management activities.",
  },
  {
    icon: faHardHat,
    title: "Engineering & Construction",
    description:
      "Supporting project information, documentation and operational coordination.",
  },
  {
    icon: faSolarPanel,
    title: "Renewable Energy",
    description:
      "Supporting the organisation of technical records, equipment information and service activities.",
  },
  {
    icon: faTractor,
    title: "Agribusiness",
    description:
      "Supporting farm records, production information and agricultural business operations.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the Business",
    description:
      "We begin by understanding the organisation, its activities, operational challenges and technology requirements.",
  },
  {
    number: "02",
    title: "Identify Suitable Solutions",
    description:
      "We consider practical technology options that address the identified needs and fit the organisation's objectives.",
  },
  {
    number: "03",
    title: "Support Implementation",
    description:
      "We support the adoption of appropriate digital solutions and the organisation of relevant business information.",
  },
  {
    number: "04",
    title: "Improve and Adapt",
    description:
      "We encourage ongoing assessment so that technology continues to support changing business requirements.",
  },
];

export default function ITSolutionsPage() {
  return (
    <main className="bg-white text-[#0A192F]">
      {/* HERO */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#0A192F]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/it-solutions/it-solutions-hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[#071426]/85" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#00B4D8]" />
              <span className="text-sm font-semibold uppercase tracking-[3px] text-[#00B4D8]">
                Consultancy Services
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              IT Solutions & Digital Transformation
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
              Helping organisations make better use of technology to manage
              business information, improve operational processes and support
              informed decision-making.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-[4px] bg-[#00A6CE] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Needs
                <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
              </Link>

              <a
                href="#it-services"
                className="inline-flex items-center rounded-[4px] border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#00B4D8] hover:text-[#00B4D8]"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-[#00B4D8] md:block" />
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
              Technology for Better Business
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Bringing Technology Closer to Business Operations
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Technology plays an important role in how modern organisations
              manage information, coordinate activities and deliver services.
              At Tovesina, our IT solutions focus on identifying practical
              ways technology can support business operations and improve the
              management of organisational resources.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our approach considers the different sectors in which
              organisations operate, helping them explore suitable digital
              solutions for asset management, business information,
              documentation, reporting and operational coordination.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Technology solutions aligned with business needs",
                "Improved organisation of operational information",
                "Practical support for digital business processes",
                "A focus on efficiency and informed decisions",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E4F7FB] text-[#00A6CE]">
                    <FontAwesomeIcon icon={faCheck} className="text-xs" />
                  </span>
                  <p className="text-sm leading-7 text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[5px] bg-[#EAF1F6]">
              <img
                src="/images/it-solutions/digital-business.jpg"
                alt="Technology supporting business operations"
                className="h-[440px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 hidden max-w-[260px] rounded-[5px] bg-[#0A192F] p-6 text-white shadow-xl sm:block">
              <FontAwesomeIcon
                icon={faLaptopCode}
                className="mb-4 text-3xl text-[#00B4D8]"
              />
              <h3 className="text-lg font-bold">
                Practical Digital Solutions
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Technology that supports the way organisations work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="it-services"
        className="bg-[#F5F8FB] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Our IT Solutions
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We focus on practical technology services that help organisations
              manage information, improve processes and support their business
              objectives.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-[5px] border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#00B4D8] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[5px] bg-[#E7F7FA] text-[#00A6CE] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                    <FontAwesomeIcon
                      icon={service.icon}
                      className="text-2xl"
                    />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-gray-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">{service.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                <div className="mt-6 h-[3px] w-10 bg-[#00B4D8] transition-all group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS SECTORS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
                Across Our Areas of Expertise
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Technology That Supports Different Business Sectors
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Different industries have different operational requirements.
                Our approach to IT solutions considers the nature of each
                organisation and how digital tools can support its activities.
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                By connecting technology with Tovesina's wider areas of
                expertise, we focus on solutions that are relevant to real
                business operations.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-semibold text-[#008EAF] transition hover:gap-5"
              >
                Talk to Our Team
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {sectors.map((sector, index) => (
                <div
                  key={index}
                  className="rounded-[5px] border border-gray-200 p-6 transition hover:border-[#00B4D8] hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[5px] bg-[#0A192F] text-[#00B4D8]">
                    <FontAwesomeIcon
                      icon={sector.icon}
                      className="text-xl"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{sector.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {sector.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#0A192F] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00B4D8]">
              Our Approach
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From Business Needs to Practical Solutions
            </h2>

            <p className="mt-5 leading-8 text-gray-300">
              We consider each organisation's needs before identifying
              technology options that can support its operations.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, index) => (
              <div key={index} className="relative">
                <span className="text-5xl font-bold text-[#00B4D8]/30">
                  {step.number}
                </span>

                <div className="mb-5 mt-5 h-[2px] w-12 bg-[#00B4D8]" />

                <h3 className="text-xl font-bold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE SECTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden rounded-[5px]">
            <img
              src="/images/it-solutions/technology-management.jpg"
              alt="Digital technology and information management"
              className="h-[380px] w-full object-cover"
            />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
              Creating Business Value
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Making Technology Work for Your Organisation
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The value of technology lies in how effectively it addresses
              business needs. Organisations need solutions that are relevant,
              practical and aligned with their operations.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="mt-1 text-xl text-[#00A6CE]"
                />
                <div>
                  <h3 className="font-bold">Better Information Access</h3>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    More organised business information and records.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FontAwesomeIcon
                  icon={faShieldHalved}
                  className="mt-1 text-xl text-[#00A6CE]"
                />
                <div>
                  <h3 className="font-bold">Improved Operational Oversight</h3>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    Better visibility into business activities and resources.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FontAwesomeIcon
                  icon={faCircleNodes}
                  className="mt-1 text-xl text-[#00A6CE]"
                />
                <div>
                  <h3 className="font-bold">Connected Business Processes</h3>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    Technology choices that support coordination across
                    different business functions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[5px] bg-[#DCE7EF] px-6 py-16 text-center sm:px-12 lg:py-20">
          <span className="text-sm font-bold uppercase tracking-[2px] text-[#0089AD]">
            Let's Work Together
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Explore the Right Technology Solutions for Your Business
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-700">
            Whether you want to improve business processes, organise
            operational information or explore digital solutions, our team is
            ready to understand your requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-[4px] bg-[#0A192F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
          >
            Contact Tovesina
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </section>
    </main>
  );
}
