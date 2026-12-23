
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSeedling,
  faTractor,
  faWheatAwn,
  faLeaf,
  faBoxesPacking,
  faGraduationCap,
  faPeopleGroup,
  faChartLine,
  faFlask,
  faGlobe,
  faLightbulb,
  faArrowRight,
  faCheck,
  faHandshake,
  faMagnifyingGlassChart,
} from "@fortawesome/free-solid-svg-icons";

const agricultureServices = [
  {
    icon: faTractor,
    title: "Land Acquisition & Preparation",
    description:
      "Supporting clients with agricultural land acquisition and preparation as part of establishing or expanding farming activities.",
  },
  {
    icon: faSeedling,
    title: "Seed Preparation & Handling",
    description:
      "Supporting appropriate seed preparation and handling practices as part of agricultural production.",
  },
  {
    icon: faWheatAwn,
    title: "Farm Establishment & Management",
    description:
      "Providing support for farm establishment and management, including agronomic packages suited to agricultural activities.",
  },
  {
    icon: faLeaf,
    title: "Harvesting & Processing",
    description:
      "Supporting the harvesting and processing stages to help move agricultural produce towards further use and market opportunities.",
  },
];

const valueAdditionServices = [
  {
    number: "01",
    title: "Product Development",
    description:
      "Exploring ways to improve agricultural products and prepare them for different market needs.",
  },
  {
    number: "02",
    title: "Packaging & Branding",
    description:
      "Supporting the presentation, packaging and branding of farm produce and agricultural products.",
  },
  {
    number: "03",
    title: "Marketing",
    description:
      "Considering suitable marketing approaches for agricultural products and businesses.",
  },
  {
    number: "04",
    title: "Market Creation",
    description:
      "Supporting the development of market opportunities for agricultural businesses and their products.",
  },
];

const supportAreas = [
  "Agricultural production practices",
  "Processing and value addition",
  "Product development",
  "Market promotion",
  "Agribusiness management",
  "Business development and leadership",
];

const audiences = [
  "Farmers and agricultural companies",
  "Agribusinesses and holding companies",
  "Industrial enterprises, traders and exporters",
  "Food producers",
  "Investors and financial institutions",
  "Government agencies and other organisations",
];

export default function AgribusinessPage() {
  return (
    <main className="bg-white text-[#0A192F]">
      {/* HERO */}
      <section
        className="relative flex min-h-[470px] items-center bg-cover bg-center py-24 md:min-h-[560px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5, 25, 35, 0.91) 0%, rgba(5, 25, 35, 0.73) 55%, rgba(5, 25, 35, 0.35) 100%), url('/images/agribusiness/agribusiness-hero.jpg')",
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
              Agribusiness Consulting
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
              Supporting agricultural businesses through farm establishment,
              production practices, value addition, business development and
              capacity building.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-[5px] bg-[#00A6CE] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Needs
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>

              <a
                href="#agriculture-services"
                className="inline-flex items-center rounded-[5px] border border-white/60 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0A192F]"
              >
                Explore Services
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
              Agriculture & Enterprise
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Supporting agriculture from the farm to the marketplace
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Agriculture involves a range of activities that contribute
              to the production, processing and marketing of agricultural
              products. Building a successful agricultural business requires
              attention to both farming practices and the business activities
              surrounding production.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Tovesina provides agribusiness consulting support across
              general agriculture, farm establishment and management,
              harvesting, processing, value addition and business development.
              Our services also include training, mentoring and research
              activities.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-[5px] border border-[#DCE7EF] bg-[#F7FAFC] p-5">
              <FontAwesomeIcon
                icon={faSeedling}
                className="mt-1 text-2xl text-[#00A6CE]"
              />
              <p className="text-sm leading-7 text-gray-700">
                Our approach considers the connection between agricultural
                production, business management and the market opportunities
                available to agricultural enterprises.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[5px]">
              <img
                src="/images/agribusiness/farm-management.jpg"
                alt="Agricultural farm and crop production"
                className="h-[340px] w-full object-cover md:h-[440px]"
              />
            </div>

            <div className="absolute -bottom-6 right-5 max-w-[270px] rounded-[5px] bg-[#0A192F] p-6 text-white shadow-xl md:-right-6">
              <FontAwesomeIcon
                icon={faWheatAwn}
                className="mb-4 text-2xl text-[#55D5F0]"
              />
              <h3 className="text-lg font-bold">
                Agriculture & Business
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Connecting farming activities with processing, product
                development and market opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GENERAL AGRICULTURE */}
      <section
        id="agriculture-services"
        className="bg-[#F4F7F5] py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
              General Agriculture
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Supporting the different stages of agricultural production
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              From preparing farmland to harvesting and processing, we
              provide consulting support across important agricultural
              activities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agricultureServices.map((service, index) => (
              <div
                key={service.title}
                className="rounded-[5px] border border-gray-200 bg-white p-6 transition duration-300 hover:border-[#00B4D8] hover:shadow-lg"
              >
                <span className="text-xs font-bold tracking-widest text-[#00A6CE]">
                  0{index + 1}
                </span>

                <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-[5px] bg-[#E7F3EC]">
                  <FontAwesomeIcon
                    icon={service.icon}
                    className="text-xl text-[#278253]"
                  />
                </div>

                <h3 className="mt-6 text-lg font-bold leading-snug">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FARM TO MARKET */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-[5px]">
              <img
                src="/images/agribusiness/value-addition.jpg"
                alt="Agricultural produce prepared for processing and sale"
                className="h-[350px] w-full object-cover md:h-[470px]"
              />
            </div>

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
                Value Addition
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Creating more value from agricultural produce
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Agricultural products can move beyond their initial form
                through processing, product development, packaging and
                branding. These activities can help businesses present
                their products more effectively and explore additional
                market opportunities.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Tovesina provides value-addition support that considers
                the product itself, its presentation and the market
                opportunities available to the business.
              </p>

              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                {valueAdditionServices.map((service) => (
                  <div
                    key={service.number}
                    className="border-l-[3px] border-[#00B4D8] pl-4"
                  >
                    <span className="text-xs font-bold text-[#00A6CE]">
                      {service.number}
                    </span>
                    <h3 className="mt-1 font-bold">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPACITY BUILDING */}
      <section className="bg-[#0A192F] py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#55D5F0]">
                Knowledge & Development
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Building knowledge, skills and business capacity
              </h2>

              <p className="mt-6 leading-8 text-gray-300">
                Knowledge transfer and capacity building are important
                elements of agribusiness development. Tovesina provides
                training and development support covering agricultural
                production, processing, product development and the
                management of agribusiness activities.
              </p>

              <p className="mt-4 leading-8 text-gray-300">
                This support also extends to coaching, mentoring and
                counselling in areas such as business development,
                management skills, performance, governance, leadership,
                entrepreneurship and innovation.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Training",
                  "Coaching",
                  "Mentoring",
                  "Workshops",
                  "Business Development",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-[5px] border border-white/20 px-4 py-2 text-sm text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[5px] bg-white/[0.06] p-7 md:p-9">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-[5px] bg-[#12334A]">
                <FontAwesomeIcon
                  icon={faGraduationCap}
                  className="text-2xl text-[#55D5F0]"
                />
              </div>

              <h3 className="text-2xl font-bold">
                Areas of Capacity Building
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-300">
                Our training and development support may cover areas
                including:
              </p>

              <div className="mt-7 space-y-4">
                {supportAreas.map((area) => (
                  <div key={area} className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="mt-1 text-sm text-[#55D5F0]"
                    />
                    <p className="text-sm leading-6 text-gray-200">
                      {area}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH AND ENVIRONMENT */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
              Research & Environmental Management
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Informed decisions for agricultural and business development
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Research, surveys and environmental considerations can
              provide useful information for planning, assessment and
              development activities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[5px] border border-gray-200 p-7">
              <FontAwesomeIcon
                icon={faFlask}
                className="text-2xl text-[#00A6CE]"
              />
              <h3 className="mt-5 text-xl font-bold">
                Research & Surveys
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Conducting research and surveys relating to management,
                assessment, strategy, development, governance, marketing
                and perception.
              </p>
            </div>

            <div className="rounded-[5px] border border-gray-200 p-7">
              <FontAwesomeIcon
                icon={faMagnifyingGlassChart}
                className="text-2xl text-[#00A6CE]"
              />
              <h3 className="mt-5 text-xl font-bold">
                Assessment & Strategy
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Supporting assessment and strategic considerations for
                agricultural, organisational and business development.
              </p>
            </div>

            <div className="rounded-[5px] border border-gray-200 p-7">
              <FontAwesomeIcon
                icon={faGlobe}
                className="text-2xl text-[#00A6CE]"
              />
              <h3 className="mt-5 text-xl font-bold">
                Environmental Management
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Conducting environmental impact assessment studies and
                considering environmental management in development
                activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="bg-[#F4F7F5] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A6CE]">
              Who We Support
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Agribusiness support for different organisations and sectors
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Agricultural development involves different participants
              across production, processing, investment, trade and public
              administration. Our consulting services are intended to
              support a range of clients involved in these activities.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {audiences.map((audience) => (
                <div
                  key={audience}
                  className="flex items-start gap-3 rounded-[5px] border border-gray-200 bg-white p-4"
                >
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="mt-1 text-sm text-[#278253]"
                  />
                  <p className="text-sm leading-6 text-gray-700">
                    {audience}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[5px]">
            <img
              src="/images/agribusiness/agricultural-business.jpg"
              alt="Agricultural business and produce"
              className="h-[350px] w-full object-cover md:h-[470px]"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-[5px] bg-[#0A192F] px-6 py-14 text-center md:px-16 md:py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE7EF] ">
            <FontAwesomeIcon
              icon={faSeedling}
              className="text-2xl text-[#0A192F]"
            />
          </div>

          <span className="mt-7 block text-sm font-bold uppercase tracking-[0.18em] text-[#009FC2]">
            Let's Grow Together
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl text-[#DCE7EF] font-bold leading-tight md:text-4xl">
            Looking for Agribusiness Consulting Support?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white">
            Whether you are involved in agricultural production, food
            processing, product development or agribusiness management,
            speak with Tovesina about your requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-[5px] bg-[#009FC2] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
          >
            Contact Our Team
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </div>
      </section>
    </main>
  );
}
