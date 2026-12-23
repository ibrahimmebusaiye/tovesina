
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faDraftingCompass,
  faHelmetSafety,
  faRulerCombined,
  faScrewdriverWrench,
  faClipboardCheck,
  faShieldHalved,
  faLayerGroup,
  faMagnifyingGlassChart,
  faArrowRight,
  faHouse,
  faHammer,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

const developmentServices = [
  {
    icon: faMagnifyingGlassChart,
    title: "Property Assessment",
    description:
      "Evaluating property value before purchase and considering its potential as a long-term asset or investment.",
  },
  {
    icon: faDraftingCompass,
    title: "Building Design",
    description:
      "Supporting building design and development with consideration for client requirements and applicable industry standards.",
  },
  {
    icon: faHelmetSafety,
    title: "Construction & Development",
    description:
      "Supporting construction and property development activities from preliminary work through project execution.",
  },
  {
    icon: faShieldHalved,
    title: "Risk Management",
    description:
      "Identifying and evaluating property and construction risks, and considering measures to minimise potential damage and disruption.",
  },
  {
    icon: faScrewdriverWrench,
    title: "Maintenance & Restoration",
    description:
      "Maintaining, refurbishing and restoring properties to support their condition, usefulness and long-term preservation.",
  },
  {
    icon: faBuilding,
    title: "Property Management",
    description:
      "Supporting the management, marketing, rental and resale of developed properties as assets.",
  },
];

const projectStages = [
  {
    number: "01",
    title: "Preliminary Work",
    description:
      "Considering the project requirements, property conditions and relevant factors before construction begins.",
  },
  {
    number: "02",
    title: "Design & Planning",
    description:
      "Developing building design considerations around the client's needs and the intended use of the property.",
  },
  {
    number: "03",
    title: "Construction",
    description:
      "Coordinating construction activities with attention to materials, structural considerations and project requirements.",
  },
  {
    number: "04",
    title: "Supervision & Quality",
    description:
      "Monitoring construction activities, material quality and work standards throughout project implementation.",
  },
  {
    number: "05",
    title: "Maintenance & Preservation",
    description:
      "Supporting ongoing maintenance, refurbishment and restoration to help preserve the property's value and condition.",
  },
];

export default function CivilEngineeringConstructionPage() {
  return (
    <main className="bg-white text-[#0A192F]">
      {/* HERO */}
      <section
        className="relative flex min-h-[470px] items-center bg-cover bg-center py-24 md:min-h-[560px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5, 20, 39, 0.91) 0%, rgba(5, 20, 39, 0.72) 55%, rgba(5, 20, 39, 0.35) 100%), url('/images/civil-engineering/construction-hero.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#00B4D8]" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#55D5F0]">
                Our Services
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Civil Engineering & Construction
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
              From building design and construction to project supervision,
              property development and maintenance, we support the delivery
              and management of built assets with attention to quality,
              practical requirements and long-term value.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-[5px] bg-[#00A6CE] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss a Project
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>

              <a
                href="#our-services"
                className="inline-flex items-center rounded-[5px] border border-white/60 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0A192F]"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
              Building & Development
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Practical expertise for the built environment
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Engineering services relating to building design, construction
              and maintenance are important parts of Tovesina's operations.
              Our approach brings together preliminary work, design,
              construction management, supervision and maintenance
              considerations.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              We also support property development as an asset-management
              activity, considering the property's intended use, development
              requirements, potential risks and long-term preservation.
            </p>

            <div className="mt-8 flex items-start gap-4 border-l-4 border-[#00B4D8] bg-[#F4F8FA] p-5">
              <FontAwesomeIcon
                icon={faRulerCombined}
                className="mt-1 text-xl text-[#00A6CE]"
              />
              <p className="text-sm leading-7 text-gray-700">
                Our focus extends beyond construction itself to the
                responsible development, supervision and ongoing care of
                properties.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[5px]">
              <img
                src="/images/civil-engineering/building-design.jpg"
                alt="Building design and property development"
                className="h-[340px] w-full object-cover md:h-[440px]"
              />
            </div>

            <div className="absolute -bottom-6 left-5 max-w-[260px] rounded-[5px] bg-[#0A192F] p-6 text-white shadow-xl md:-left-6">
              <FontAwesomeIcon
                icon={faBuilding}
                className="mb-4 text-2xl text-[#00B4D8]"
              />
              <h3 className="text-lg font-bold">
                Development with purpose
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Connecting project requirements with property value and
                long-term asset care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section id="our-services" className="bg-[#F4F7F9] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
              What We Do
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Our Construction & Development Services
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              We support different aspects of property development and
              construction management, from early assessment to ongoing
              property care.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {developmentServices.map((service, index) => (
              <div
                key={service.title}
                className="rounded-[5px] border border-gray-200 bg-white p-7 transition duration-300 hover:border-[#00B4D8] hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[5px] bg-[#E8F7FB]">
                  <FontAwesomeIcon
                    icon={service.icon}
                    className="text-xl text-[#009FC2]"
                  />
                </div>

                <span className="text-xs font-bold tracking-widest text-[#00A6CE]">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT LIFECYCLE */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
                Our Approach
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Supporting projects through their development stages
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Successful property development requires attention to
                different stages of a project. Each stage contributes to
                the overall quality, functionality and long-term performance
                of the property.
              </p>

              <div className="mt-9 overflow-hidden rounded-[5px]">
                <img
                  src="/images/civil-engineering/construction-work.jpg"
                  alt="Building construction work"
                  className="h-[280px] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-0">
              {projectStages.map((stage, index) => (
                <div
                  key={stage.number}
                  className="relative flex gap-6 pb-9 last:pb-0"
                >
                  {index !== projectStages.length - 1 && (
                    <span className="absolute left-[21px] top-12 h-[calc(100%-35px)] w-px bg-[#D9E5EA]" />
                  )}

                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-[5px] bg-[#0A192F] text-sm font-bold text-[#55D5F0]">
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

      {/* CONSTRUCTION MANAGEMENT */}
      <section className="bg-[#0A192F] py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div className="order-2 overflow-hidden rounded-[5px] lg:order-1">
            <img
              src="/images/civil-engineering/project-supervision.jpg"
              alt="Construction project supervision"
              className="h-[330px] w-full object-cover md:h-[420px]"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#55D5F0]">
              Construction Management
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Attention to materials, quality and supervision
            </h2>

            <p className="mt-6 leading-8 text-gray-300">
              The durability and performance of a building depend on
              important construction decisions, including the materials
              selected, the arrangement of supporting structures and the
              quality of supervision throughout the project.
            </p>

            <p className="mt-4 leading-8 text-gray-300">
              Construction activities also involve risks relating to
              workplace safety, material quality, security, weather
              conditions and the responsibilities associated with occupied
              properties. These factors require careful consideration
              during project management.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Consideration of construction materials and quality",
                "Attention to structural and project requirements",
                "Construction supervision and monitoring",
                "Identification and evaluation of project risks",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="mt-1 text-sm text-[#55D5F0]"
                  />
                  <p className="text-sm leading-6 text-gray-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY DEVELOPMENT */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
                Property as an Asset
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Developing properties with long-term value in mind
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Property development involves more than putting up a
                building. It also includes understanding the property's
                value, developing it for its intended purpose, managing
                risks and considering how it will be maintained and used
                over time.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Tovesina's property development approach considers the
                relationship between development requirements, the needs
                of owners and occupiers, and the preservation of the
                property as an asset.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-[5px] border border-gray-200 p-5">
                  <FontAwesomeIcon
                    icon={faLayerGroup}
                    className="text-xl text-[#00A6CE]"
                  />
                  <h3 className="mt-3 font-bold">Asset Preservation</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Maintaining and restoring property over time.
                  </p>
                </div>

                <div className="rounded-[5px] border border-gray-200 p-5">
                  <FontAwesomeIcon
                    icon={faHammer}
                    className="text-xl text-[#00A6CE]"
                  />
                  <h3 className="mt-3 font-bold">Property Development</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Developing property around its purpose and requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[5px]">
              <img
                src="/images/civil-engineering/property-development.jpg"
                alt="Property development project"
                className="h-[350px] w-full object-cover md:h-[470px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-[5px] bg-[#DCE7EF] px-6 py-14 text-center md:px-16 md:py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0A192F]">
            <FontAwesomeIcon
              icon={faBuilding}
              className="text-2xl text-[#55D5F0]"
            />
          </div>

          <span className="mt-7 block text-sm font-bold uppercase tracking-[0.18em] text-[#009FC2]">
            Let's Build With Purpose
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
            Have a Construction or Property Development Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            Speak with Tovesina about your building design, construction,
            project supervision, property development or maintenance
            requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-[5px] bg-[#0A192F] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
          >
            Contact Our Team
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </div>
      </section>
    </main>
  );
}
