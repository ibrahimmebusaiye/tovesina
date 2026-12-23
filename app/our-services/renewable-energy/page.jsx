
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSolarPanel,
  faScrewdriverWrench,
  faLightbulb,
  faGraduationCap,
  faHouse,
  faHospital,
  faBuilding,
  faLeaf,
  faArrowRight,
  faCheck,
  faPlug,
  faSun,
} from "@fortawesome/free-solid-svg-icons";

const capabilities = [
  {
    icon: faSolarPanel,
    title: "Solar Installation",
    description: "Support for installing solar systems in different settings.",
  },
  {
    icon: faScrewdriverWrench,
    title: "Maintenance",
    description: "Maintenance and technical support for solar systems.",
  },
  {
    icon: faLightbulb,
    title: "Technical Support",
    description: "Technical guidance to support solar-system use and adoption.",
  },
  {
    icon: faGraduationCap,
    title: "Capacity Building",
    description: "Knowledge transfer and capacity development for solar adoption.",
  },
  {
    icon: faPlug,
    title: "Solar Material Supply",
    description: "Facilitating access to solar materials for SMEs and rural homes.",
  },
  {
    icon: faLeaf,
    title: "Green-Economy Support",
    description: "Supporting wider access to renewable energy solutions.",
  },
];

const sectors = [
  {
    number: "01",
    icon: faHospital,
    title: "Healthcare Facilities",
    description:
      "Solar installation and maintenance support for healthcare environments that require electricity for their facilities and equipment.",
  },
  {
    number: "02",
    icon: faGraduationCap,
    title: "Learning Institutions",
    description:
      "Technical support for solar systems serving schools and other educational institutions.",
  },
  {
    number: "03",
    icon: faHouse,
    title: "Residential Properties",
    description:
      "Solar-system support for homes, including rural households seeking access to solar materials and services.",
  },
  {
    number: "04",
    icon: faBuilding,
    title: "Businesses & SMEs",
    description:
      "Solar installation support and access to solar materials for businesses and small and medium-sized enterprises.",
  },
];

export default function RenewableEnergyPage() {
  return (
    <main className="overflow-hidden bg-white text-[#0A192F]">
      {/* HERO: FULL-WIDTH SOLAR IMAGE */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#071426] md:min-h-[720px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/renewable-energy/renewable-energy-hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#061426]/95 via-[#061426]/75 to-[#061426]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061426]/65 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 border border-cyan-300/40 bg-[#0A192F]/50 px-5 py-3 backdrop-blur-sm">
              <FontAwesomeIcon icon={faSun} className="text-cyan-300" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">
                Renewable Energy · Sierra Leone
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Powering a more
              <span className="block text-[#00B4D8]">
                sustainable future.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
              Tovesina provides technical and capacity-building services for
              installing and maintaining solar systems in healthcare
              facilities, learning institutions, homes and businesses. We also
              facilitate access to solar materials for SMEs and rural homes.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#00A6CE] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss a Solar Project
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <a
                href="#our-capabilities"
                className="inline-flex items-center gap-3 border border-white/60 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A192F]"
              >
                Explore Our Capabilities
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-32 w-32 border-b-[10px] border-r-[10px] border-[#00B4D8] md:block" />
      </section>

      {/* CAPABILITY STRIP */}
      <section className="relative z-20 -mt-1 bg-[#0A192F] px-6 py-10 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {capabilities.map((item, index) => (
            <div
              key={item.title}
              className={`flex flex-col items-center px-4 text-center ${
                index !== capabilities.length - 1
                  ? "lg:border-r lg:border-white/15"
                  : ""
              }`}
            >
              <FontAwesomeIcon
                icon={item.icon}
                className="text-2xl text-[#00B4D8]"
              />
              <h2 className="mt-4 text-sm font-bold">{item.title}</h2>
              <p className="mt-2 max-w-[180px] text-xs leading-6 text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
              Energy for everyday needs
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Expanding access to practical solar energy solutions.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Access to reliable electricity is important for homes,
              institutions and businesses. Tovesina's renewable energy
              services focus on supporting solar-system installation,
              maintenance and technical capacity development.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Alongside technical services, we facilitate access to solar
              materials to help small and medium-sized enterprises and rural
              homes access solar products and services.
            </p>

            <div className="mt-9 flex items-center gap-4 border-l-4 border-[#00B4D8] bg-[#F3F7FA] p-5">
              <FontAwesomeIcon
                icon={faLeaf}
                className="text-3xl text-[#0089AD]"
              />
              <p className="text-sm font-semibold leading-6 text-[#0A192F]">
                Supporting solar adoption and Sierra Leone's green economy.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[420px] overflow-hidden bg-[#E7EEF2] sm:h-[520px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/renewable-energy/solar-installation.jpg')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/40 to-transparent" />
            </div>

            <div className="absolute -bottom-7 -left-4 max-w-[280px] bg-[#00A6CE] p-7 text-white shadow-xl sm:-left-8">
              <FontAwesomeIcon icon={faSolarPanel} className="text-3xl" />
              <p className="mt-4 text-lg font-bold">
                Solar installation and technical support
              </p>
            </div>

            <div className="absolute -right-3 -top-3 h-24 w-24 border-r-4 border-t-4 border-[#00B4D8] sm:-right-6 sm:-top-6" />
          </div>
        </div>
      </section>

      {/* SOLAR CAPABILITIES */}
      <section
        id="our-capabilities"
        className="bg-[#F3F7FA] px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
                What we do
              </p>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                Our Solar Energy Capabilities
              </h2>
            </div>

            <p className="max-w-lg text-base leading-8 text-slate-600">
              Our services bring together practical technical support,
              maintenance, capacity building and access to solar materials.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="group relative min-h-[240px] overflow-hidden bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="absolute right-6 top-4 text-5xl font-black text-slate-100 transition group-hover:text-cyan-50">
                  0{index + 1}
                </span>

                <div className="relative flex h-14 w-14 items-center justify-center bg-[#E7F7FB] text-2xl text-[#0089AD] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <h3 className="relative mt-7 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="relative mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00B4D8] transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INSTALLATION AND MAINTENANCE */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <div className="relative h-[380px] overflow-hidden bg-[#DCE8EE] sm:h-[480px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('/images/renewable-energy/solar-maintenance.jpg')",
                  }}
                />
              </div>

              <div className="absolute -bottom-6 -right-4 bg-[#0A192F] p-7 text-white sm:-right-7">
                <FontAwesomeIcon
                  icon={faScrewdriverWrench}
                  className="text-3xl text-[#00B4D8]"
                />
                <p className="mt-3 font-bold">Technical support</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
                Solar systems
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Installation, maintenance and technical support.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Tovesina provides technical services supporting the
                installation and maintenance of solar systems across different
                environments, including healthcare facilities, learning
                institutions, residential properties and business premises.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Our renewable energy offering also includes technical support
                and capacity building to help clients develop the knowledge
                and practical capabilities needed for solar-system adoption.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Solar-system installation support",
                  "Maintenance and technical assistance",
                  "Capacity building and knowledge transfer",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E7F7FB] text-xs text-[#0089AD]">
                      <FontAwesomeIcon icon={faCheck} />
                    </span>
                    <p className="text-sm font-medium leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS SERVED */}
      <section className="relative overflow-hidden bg-[#0A192F] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full border-[50px] border-white/[0.03]" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border-[50px] border-white/[0.03]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
              Where our services apply
            </p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              Supporting different energy needs.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300">
              Our renewable energy services are relevant to a range of
              environments where solar systems and access to solar materials
              can support everyday activities.
            </p>
          </div>

          <div className="grid gap-0 md:grid-cols-2">
            {sectors.map((sector) => (
              <article
                key={sector.number}
                className="group flex gap-6 border-b border-white/15 p-7 transition hover:bg-white/[0.04] sm:p-9"
              >
                <div className="shrink-0">
                  <span className="text-xs font-bold tracking-widest text-cyan-300">
                    {sector.number}
                  </span>
                  <div className="mt-5 flex h-14 w-14 items-center justify-center bg-white/10 text-2xl text-[#00B4D8] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                    <FontAwesomeIcon icon={sector.icon} />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold">{sector.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {sector.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOLAR MATERIAL ACCESS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center bg-[#E7F7FB] text-2xl text-[#0089AD]">
              <FontAwesomeIcon icon={faPlug} />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
              Access to solar materials
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Facilitating access to solar products and services.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              In addition to technical services, Tovesina develops and
              facilitates access to solar materials to help small and
              medium-sized enterprises and rural homes access affordable
              solar items and services.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              This forms part of the company's wider contribution towards
              encouraging renewable energy access and supporting Sierra
              Leone's green economy.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#00A6CE] pb-2 text-sm font-bold text-[#0A192F] transition hover:text-[#0089AD]"
            >
              Make an Enquiry
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          <div className="relative min-h-[380px] overflow-hidden bg-[#E7EEF2] sm:min-h-[480px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/renewable-energy/solar-materials.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                Renewable energy access
              </p>
              <h3 className="mt-3 max-w-md text-2xl font-bold sm:text-3xl">
                Supporting SMEs and rural communities.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#00A6CE] px-6 py-20 text-white md:px-10 md:py-24">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
              Let's discuss your energy needs
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Interested in solar installation or technical support?
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/90 md:text-base">
              Contact Tovesina to discuss renewable energy services for your
              home, institution or business.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-[#0A192F] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#071426]"
          >
            Contact Tovesina
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </section>
    </main>
  );
}
