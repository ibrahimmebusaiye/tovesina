
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faBuilding,
  faHotel,
  faKey,
  faFileContract,
  faUsers,
  faMagnifyingGlass,
  faMoneyBillTransfer,
  faScrewdriverWrench,
  faChartLine,
  faClipboardCheck,
  faArrowRight,
  faCheck,
  faHandshake,
  faCity,
  faWarehouse,
} from "@fortawesome/free-solid-svg-icons";

const managementServices = [
  {
    number: "01",
    icon: faMagnifyingGlass,
    title: "Property Acquisition",
    description:
      "Assistance with finding suitable properties and exploring real estate opportunities based on client requirements.",
  },
  {
    number: "02",
    icon: faFileContract,
    title: "Documentation & Paperwork",
    description:
      "Support with property-related paperwork and the administrative processes involved in property transactions.",
  },
  {
    number: "03",
    icon: faUsers,
    title: "Tenant Sourcing & Screening",
    description:
      "Marketing properties, identifying prospective tenants and conducting background checks.",
  },
  {
    number: "04",
    icon: faMoneyBillTransfer,
    title: "Rent Collection",
    description:
      "Supporting property owners with rent collection and the financial administration of managed properties.",
  },
  {
    number: "05",
    icon: faScrewdriverWrench,
    title: "Maintenance & Repairs",
    description:
      "Monitoring property maintenance needs and coordinating and supervising necessary repair work.",
  },
  {
    number: "06",
    icon: faChartLine,
    title: "Expense Management",
    description:
      "Managing operating expenses and budgeting considerations associated with property operations.",
  },
];

const propertyTypes = [
  {
    icon: faHouse,
    title: "Residential Properties",
    description:
      "Property management support for homes and residential buildings, including tenant relationships and maintenance.",
  },
  {
    icon: faBuilding,
    title: "Commercial Properties",
    description:
      "Management support for commercial spaces, with attention to property operations, occupancy and maintenance.",
  },
  {
    icon: faWarehouse,
    title: "Industrial Properties",
    description:
      "Property management considerations for industrial buildings and facilities, including maintenance and operational needs.",
  },
  {
    icon: faCity,
    title: "Special-Purpose Properties",
    description:
      "Management support for properties designed for specific uses and operational requirements.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Find",
    description: "Identify suitable properties and opportunities.",
  },
  {
    number: "02",
    title: "Prepare",
    description: "Handle relevant paperwork and property preparation.",
  },
  {
    number: "03",
    title: "Market",
    description: "Promote properties and identify prospective tenants.",
  },
  {
    number: "04",
    title: "Manage",
    description: "Support tenant screening, rent collection and administration.",
  },
  {
    number: "05",
    title: "Maintain",
    description: "Monitor repairs, maintenance and operating expenses.",
  },
];

export default function PropertyFacilityManagementPage() {
  return (
    <main className="overflow-hidden bg-white text-[#0A192F]">

      {/* HERO */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#0A192F] md:min-h-[690px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/property-facility-management/property-hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#071426]/75 to-[#071426]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#00B4D8]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-200">
                Tovesina · Real Estate Services
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              Managing properties.
              <span className="mt-2 block text-[#00B4D8]">
                Protecting value.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
              From property acquisition and tenant management to maintenance
              coordination and operating expenses, Tovesina provides real
              estate management support designed around the needs of property
              owners.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#00A6CE] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Property
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <a
                href="#property-services"
                className="inline-flex items-center gap-3 border border-white/60 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A192F]"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-32 w-32 border-b-[10px] border-r-[10px] border-[#00B4D8] md:block" />
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Property Management
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Your property deserves attentive management.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Managing real estate involves more than owning a building.
              Property owners may need to coordinate tenants, paperwork,
              maintenance, expenses and other day-to-day responsibilities.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Tovesina provides property management services that bring these
              responsibilities together, helping clients manage their
              properties while addressing the practical demands of ownership.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Whether you own multiple properties, live away from your
              property or simply have limited time to manage it, our services
              are designed to provide management support.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#00A6CE] pb-2 text-sm font-bold transition hover:text-[#0089AD]"
            >
              Talk to Our Team
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          <div className="relative">
            <div className="h-[430px] overflow-hidden bg-[#E8EEF2] sm:h-[530px]">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/property-facility-management/property-management.jpg')",
                }}
              />
            </div>

            <div className="absolute -bottom-7 -left-4 max-w-[290px] bg-[#0A192F] p-7 text-white shadow-xl sm:-left-8">
              <FontAwesomeIcon
                icon={faHandshake}
                className="text-3xl text-[#00B4D8]"
              />
              <h3 className="mt-4 text-xl font-bold">
                A practical approach to property ownership.
              </h3>
            </div>

            <div className="absolute -right-3 -top-3 h-24 w-24 border-r-4 border-t-4 border-[#00B4D8] sm:-right-6 sm:-top-6" />
          </div>
        </div>
      </section>

      {/* MANAGEMENT SERVICES */}
      <section
        id="property-services"
        className="bg-[#F3F7FA] px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              What We Handle
            </p>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">
              Property Management Services
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our services cover important aspects of property ownership and
              management, from finding the right property to supporting its
              ongoing operation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {managementServices.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-[#E7F7FB] text-2xl text-[#0089AD] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                    <FontAwesomeIcon icon={service.icon} />
                  </div>

                  <span className="text-3xl font-extrabold text-slate-100">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">{service.title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00B4D8] transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY MANAGEMENT WORKFLOW */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              The Management Journey
            </p>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              From finding a property to managing its operations.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Property management involves several connected responsibilities.
              Our approach considers the different stages involved in
              supporting property owners.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <div key={step.number} className="relative">
                {index !== workflow.length - 1 && (
                  <div className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] bg-slate-200 lg:block" />
                )}

                <div className="relative flex h-14 w-14 items-center justify-center border-2 border-[#00A6CE] bg-white text-sm font-extrabold text-[#0089AD]">
                  {step.number}
                </div>

                <h3 className="mt-6 text-lg font-bold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="bg-[#0A192F] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Property Categories
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                Different properties. Different management needs.
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-slate-300">
              Tovesina's property management approach covers residential,
              commercial, industrial and special-purpose properties, with
              attention to their individual operational requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {propertyTypes.map((property, index) => (
              <article
                key={property.title}
                className="group flex gap-6 border border-white/15 p-7 transition hover:border-[#00B4D8] hover:bg-white/[0.04] sm:p-9"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-white/10 text-2xl text-[#00B4D8] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                  <FontAwesomeIcon icon={property.icon} />
                </div>

                <div>
                  <span className="text-xs font-bold tracking-widest text-cyan-300">
                    PROPERTY TYPE 0{index + 1}
                  </span>

                  <h3 className="mt-3 text-xl font-bold">
                    {property.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {property.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHO BENEFITS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[400px] overflow-hidden bg-[#E8EEF2] sm:min-h-[510px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/property-facility-management/property-owner.jpg')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 to-transparent" />

            <div className="absolute bottom-7 left-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                Property ownership
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                More support. Less management stress.
              </h3>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Who We Support
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Property management for different ownership situations.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Not every property owner has the time, proximity or resources to
              manage their properties personally. Tovesina's services are
              relevant to clients who need assistance with property-related
              responsibilities.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: "Owners with multiple properties",
                  description:
                    "For individuals managing several properties and needing support coordinating their responsibilities.",
                },
                {
                  title: "Owners living away from their properties",
                  description:
                    "For property owners who are not always physically close enough to oversee day-to-day activities.",
                },
                {
                  title: "Busy property owners",
                  description:
                    "For clients who have limited time to manage tenants, maintenance and property administration.",
                },
                {
                  title: "Owners seeking management support",
                  description:
                    "For people who want assistance with the practical responsibilities involved in managing their real estate.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7F7FB] text-xs text-[#0089AD]">
                    <FontAwesomeIcon icon={faCheck} />
                  </div>

                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY SALES AND RENTALS */}
      <section className="bg-[#F3F7FA] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Buying, Selling, Leasing & Renting
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Finding the right property or the right client.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Buying, selling or renting a property can involve considerable
              research, coordination and paperwork. Tovesina provides real
              estate support to help clients explore property opportunities
              and connect with prospective buyers or tenants.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you are looking to acquire a property or need assistance
              marketing one for sale or rent, our team can discuss your
              requirements.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 bg-[#0A192F] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
            >
              Make a Property Enquiry
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          <div className="relative h-[330px] overflow-hidden bg-[#DCE8EE] sm:h-[420px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/property-facility-management/property-sales-rentals.jpg')",
              }}
            />
          </div>
        </div>
      </section>

      {/* CENTRED CTA - ABOUT PAGE INSPIRED */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-[#EAF1F6] px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-24">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-[#0A192F]/[0.04]" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[35px] border-[#0A192F]/[0.04]" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0A192F] text-2xl text-[#00B4D8]">
                <FontAwesomeIcon icon={faHouse} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
                Let's Talk About Your Property
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Need professional support managing your property?
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Whether you need assistance with property management,
                maintenance, tenant sourcing or buying and renting real estate,
                Tovesina is ready to discuss your requirements.
              </p>

              <div className="mt-9 flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-[#0A192F] px-9 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#0089AD]"
                >
                  Get in Touch
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
