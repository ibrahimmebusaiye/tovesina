
"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faBoxesStacked,
  faClipboardList,
  faFileInvoiceDollar,
  faTruck,
  faHandshake,
  faChartLine,
  faScaleBalanced,
  faCheck,
  faArrowRight,
  faBuilding,
  faStore,
  faGlobe,
  faSackDollar,
  faFileContract,
  faGears,
} from "@fortawesome/free-solid-svg-icons";

const procurementServices = [
  {
    icon: faMagnifyingGlass,
    number: "01",
    title: "Strategic Sourcing",
    description:
      "Identifying suitable sources of goods and services while considering business requirements, supplier capabilities, quality and cost.",
  },
  {
    icon: faHandshake,
    number: "02",
    title: "Supplier & Vendor Selection",
    description:
      "Supporting organisations in identifying and evaluating potential suppliers based on their suitability, reliability, pricing and ability to meet requirements.",
  },
  {
    icon: faBoxesStacked,
    number: "03",
    title: "Procurement Management",
    description:
      "Coordinating purchasing activities to help ensure that required goods and services are sourced in an organised and effective manner.",
  },
  {
    icon: faClipboardList,
    number: "04",
    title: "Purchase Order Management",
    description:
      "Supporting the preparation, organisation and management of purchase orders throughout the procurement process.",
  },
  {
    icon: faFileContract,
    number: "05",
    title: "Contracts & Invoicing",
    description:
      "Supporting procurement documentation, contract administration and invoice management to maintain organised purchasing records.",
  },
  {
    icon: faTruck,
    number: "06",
    title: "Delivery Monitoring",
    description:
      "Monitoring procurement deliveries and following up on the supply of goods and services to support timely fulfilment of requirements.",
  },
];

const procurementStages = [
  {
    number: "01",
    title: "Identify Requirements",
    description:
      "Understand the organisation's needs, specifications, quantities and procurement objectives.",
  },
  {
    number: "02",
    title: "Source & Evaluate",
    description:
      "Identify potential suppliers and assess available options based on quality, suitability and cost.",
  },
  {
    number: "03",
    title: "Manage Purchasing",
    description:
      "Coordinate purchasing activities, purchase orders and relevant procurement documentation.",
  },
  {
    number: "04",
    title: "Monitor Delivery",
    description:
      "Follow up on supply and delivery arrangements to help ensure that requirements are fulfilled.",
  },
];

const procurementBenefits = [
  {
    icon: faScaleBalanced,
    title: "Value for Money",
    description:
      "Considering cost, quality and suitability when evaluating procurement options.",
  },
  {
    icon: faChartLine,
    title: "Cost Awareness",
    description:
      "Using market information and expenditure considerations to support purchasing decisions.",
  },
  {
    icon: faHandshake,
    title: "Supplier Relationships",
    description:
      "Encouraging organised supplier engagement and professional procurement relationships.",
  },
  {
    icon: faClipboardList,
    title: "Better Procurement Control",
    description:
      "Maintaining organised records and oversight throughout procurement activities.",
  },
];

export default function ProcurementSupplyPage() {
  return (
    <main className="bg-white text-[#0A192F]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#0A192F]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/procurement/procurement-hero.jpg')",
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
              Procurement & Supply Services
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
              Supporting organisations with strategic sourcing, supplier
              selection and procurement management to help them obtain the
              goods and services they need with greater efficiency and value.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-[4px] bg-[#00A6CE] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Requirements
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <a
                href="#procurement-services"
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
              Procurement Solutions
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Making Procurement More Organised and Effective
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Procurement plays an important role in the effective operation
              of every organisation. From identifying suppliers to purchasing
              goods and monitoring deliveries, each stage requires careful
              coordination and attention to business requirements.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Tovesina's procurement services focus on helping organisations
              approach these activities strategically. We consider supplier
              suitability, market information, product quality and cost to
              support informed purchasing decisions.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Strategic sourcing and supplier identification",
                "Procurement coordination and documentation",
                "Cost and quality considerations",
                "Purchase and delivery monitoring",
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
                src="/images/procurement/procurement-management.jpg"
                alt="Procurement planning and supply management"
                className="h-[440px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 hidden max-w-[260px] rounded-[5px] bg-[#0A192F] p-6 text-white shadow-xl sm:block">
              <FontAwesomeIcon
                icon={faBoxesStacked}
                className="mb-4 text-3xl text-[#00B4D8]"
              />
              <h3 className="text-lg font-bold">
                Organised Supply Management
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Coordinating procurement activities from sourcing to delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCUREMENT SERVICES */}
      <section
        id="procurement-services"
        className="bg-[#F5F8FB] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
              Our Services
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Procurement Services We Provide
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Our procurement activities cover key stages of the purchasing
              process, helping organisations manage their sourcing and supply
              requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {procurementServices.map((service) => (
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

      {/* PROCUREMENT PROCESS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
                How It Works
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                A Structured Approach to Procurement
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Effective procurement involves more than purchasing goods. It
                requires understanding requirements, evaluating available
                options, managing documentation and monitoring supply.
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                Our approach considers these stages to help organisations
                maintain better coordination and oversight of their
                procurement activities.
              </p>

              <div className="mt-8 overflow-hidden rounded-[5px]">
                <img
                  src="/images/procurement/supply-chain.jpg"
                  alt="Supply chain and procurement operations"
                  className="h-[260px] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-0">
              {procurementStages.map((stage, index) => (
                <div key={stage.number} className="relative flex gap-6 pb-10">
                  {index !== procurementStages.length - 1 && (
                    <div className="absolute left-[23px] top-12 h-full w-[2px] bg-[#DCE7EF]" />
                  )}

                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0A192F] text-sm font-bold text-[#00B4D8]">
                    {stage.number}
                  </div>

                  <div className="pt-1">
                    <h3 className="text-xl font-bold">{stage.title}</h3>
                    <p className="mt-3 leading-7 text-gray-600">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC SOURCING SECTION */}
      <section className="overflow-hidden bg-[#0A192F] text-white">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="flex items-center px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
            <div className="max-w-xl">
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#00B4D8]">
                Strategic Procurement
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Balancing Quality, Cost and Supplier Suitability
              </h2>

              <p className="mt-6 leading-8 text-gray-300">
                Choosing the right supplier is an important part of successful
                procurement. Organisations need to consider more than the
                initial purchase price when making sourcing decisions.
              </p>

              <p className="mt-5 leading-8 text-gray-300">
                Tovesina's procurement approach considers market information,
                supplier suitability, product quality and cost to help clients
                evaluate available options and make informed decisions.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Supplier identification and evaluation",
                  "Market and price considerations",
                  "Product and service quality",
                  "Procurement cost awareness",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="text-[#00B4D8]"
                    />
                    <span className="text-sm text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-h-[420px] lg:min-h-full">
            <img
              src="/images/procurement/strategic-sourcing.jpg"
              alt="Supplier sourcing and procurement planning"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* PROCUREMENT VALUE */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
              Our Focus
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Creating Value Through Better Procurement
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              A well-coordinated procurement process can help organisations
              make informed purchasing decisions and maintain better control
              over their supply activities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {procurementBenefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-[5px] border border-gray-200 p-7 transition hover:border-[#00B4D8] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[5px] bg-[#E7F7FA] text-[#00A6CE]">
                  <FontAwesomeIcon icon={benefit.icon} className="text-xl" />
                </div>

                <h3 className="mt-5 text-lg font-bold">{benefit.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORGANISATIONS WE SUPPORT */}
      <section className="bg-[#F5F8FB] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#00A6CE]">
                Procurement Support
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Supporting Organisational Supply Requirements
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Procurement requirements vary across industries. Whether an
                organisation needs equipment, materials, supplies or
                professional services, an organised sourcing and purchasing
                process is important.
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                Tovesina's procurement services are intended to support
                organisations with different purchasing and supply
                requirements through a structured and considered approach.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[5px] border border-gray-200 bg-white p-7">
                <FontAwesomeIcon
                  icon={faBuilding}
                  className="text-3xl text-[#00A6CE]"
                />
                <h3 className="mt-5 text-lg font-bold">
                  Businesses & Institutions
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Supporting organisational purchasing and supply
                  requirements.
                </p>
              </div>

              <div className="rounded-[5px] border border-gray-200 bg-white p-7">
                <FontAwesomeIcon
                  icon={faStore}
                  className="text-3xl text-[#00A6CE]"
                />
                <h3 className="mt-5 text-lg font-bold">
                  Small & Growing Businesses
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Supporting sourcing and procurement needs as businesses
                  develop.
                </p>
              </div>

              <div className="rounded-[5px] border border-gray-200 bg-white p-7 sm:col-span-2">
                <FontAwesomeIcon
                  icon={faGlobe}
                  className="text-3xl text-[#00A6CE]"
                />
                <h3 className="mt-5 text-lg font-bold">
                  Different Sectors & Industries
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Considering the different products, materials, services and
                  operational resources required across various industries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[5px] bg-[#DCE7EF] px-6 py-16 text-center sm:px-12 lg:py-20">
          <span className="text-sm font-bold uppercase tracking-[2px] text-[#0089AD]">
            Work With Tovesina
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Looking for a More Organised Procurement Approach?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-700">
            Let us understand your sourcing and supply requirements and
            explore how our procurement services can support your
            organisation.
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
