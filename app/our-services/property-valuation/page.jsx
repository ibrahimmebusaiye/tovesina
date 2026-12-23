
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faBuilding,
  faMagnifyingGlassChart,
  faChartLine,
  faFileLines,
  faLocationDot,
  faRulerCombined,
  faScaleBalanced,
  faClipboardCheck,
  faArrowRight,
  faCheck,
  faHandshake,
  faLandmark,
  faCoins,
  faCity,
} from "@fortawesome/free-solid-svg-icons";

const valuationFactors = [
  {
    icon: faLocationDot,
    title: "Property Location",
    description:
      "Considering the property's location and its surrounding environment when assessing its position in the real estate market.",
  },
  {
    icon: faHouse,
    title: "Property Type & Use",
    description:
      "Understanding whether a property is residential, commercial, industrial or intended for a special purpose.",
  },
  {
    icon: faRulerCombined,
    title: "Property Size & Features",
    description:
      "Considering the physical characteristics, available space, layout and relevant features of the property.",
  },
  {
    icon: faBuilding,
    title: "Condition & Development",
    description:
      "Reviewing the property's condition, improvements and development characteristics as part of the assessment.",
  },
  {
    icon: faChartLine,
    title: "Market Considerations",
    description:
      "Considering relevant market information and property-related factors that may influence value.",
  },
  {
    icon: faCoins,
    title: "Investment Potential",
    description:
      "Assessing property-related investment considerations to help clients make more informed decisions.",
  },
];

const valuationProcess = [
  {
    number: "01",
    title: "Understand",
    description:
      "Establish the purpose of the valuation or property assessment and understand the client's requirements.",
  },
  {
    number: "02",
    title: "Gather Information",
    description:
      "Consider relevant property details, characteristics and available supporting information.",
  },
  {
    number: "03",
    title: "Assess",
    description:
      "Review relevant property and market considerations in relation to the assessment objectives.",
  },
  {
    number: "04",
    title: "Evaluate",
    description:
      "Consider the findings and their relevance to the property's value and investment potential.",
  },
  {
    number: "05",
    title: "Present Findings",
    description:
      "Communicate relevant findings and information to support the client's property decisions.",
  },
];

const propertyCategories = [
  {
    icon: faHouse,
    title: "Residential Property",
    description:
      "Property assessment considerations for houses, apartments and other residential developments.",
  },
  {
    icon: faBuilding,
    title: "Commercial Property",
    description:
      "Assessment support for offices, retail spaces and other commercial property interests.",
  },
  {
    icon: faLandmark,
    title: "Industrial & Special-Purpose",
    description:
      "Property considerations for industrial facilities and buildings designed for specific uses.",
  },
];

export default function PropertyValuationPage() {
  return (
    <main className="overflow-hidden bg-white text-[#0A192F]">

      {/* HERO */}
      <section className="relative bg-[#F1F5F8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div className="relative z-10">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#00B4D8]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
                Tovesina · Real Estate
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Property Valuation & Appraisal
            </p>

            <h1 className="mt-5 max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Understand the
              <span className="block text-[#00A6CE]">
                value of property.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Make more informed property decisions with valuation,
              appraisal and practical assessment of real estate assets and
              investment opportunities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#0A192F] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss a Property
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <a
                href="#valuation-services"
                className="inline-flex items-center gap-3 border border-[#0A192F]/20 px-8 py-4 text-sm font-bold text-[#0A192F] transition hover:border-[#00A6CE] hover:text-[#0089AD]"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-7">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faMagnifyingGlassChart}
                  className="text-xl text-[#00A6CE]"
                />
                <span className="text-sm font-semibold text-slate-600">
                  Property Assessment
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faChartLine}
                  className="text-xl text-[#00A6CE]"
                />
                <span className="text-sm font-semibold text-slate-600">
                  Investment Insight
                </span>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative h-[430px] overflow-hidden bg-[#DCE6EC] sm:h-[560px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/property-valuation/valuation-hero.jpg')",
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/75 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white sm:bottom-10 sm:left-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                  Property Insight
                </p>
                <h2 className="mt-3 max-w-sm text-3xl font-extrabold leading-tight sm:text-4xl">
                  Every property has a story. Understand its value.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden w-64 bg-[#00A6CE] p-6 text-white shadow-xl sm:block">
              <FontAwesomeIcon icon={faFileLines} className="text-2xl" />
              <p className="mt-3 text-lg font-bold">
                Informed property decisions start with proper assessment.
              </p>
            </div>

            <div className="absolute -right-3 -top-3 h-24 w-24 border-r-4 border-t-4 border-[#00B4D8] sm:-right-6 sm:-top-6" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              About Property Valuation
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Know what you're dealing with before making a property decision.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Property is an important asset, whether it is acquired for
              residential use, commercial activity, development or investment.
              Understanding its value is an important part of making informed
              decisions.
            </p>

            <p>
              Tovesina's property valuation offering includes valuation,
              appraisal and practical assessment of property-related
              investment opportunities.
            </p>

            <p>
              Our focus is to help clients better understand property
              characteristics, relevant considerations and potential
              investment value when evaluating real estate opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="valuation-services"
        className="bg-[#0A192F] px-6 py-20 text-white md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Our Valuation Focus
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                Property insight that supports better decisions.
              </h2>
            </div>

            <p className="text-base leading-8 text-slate-300">
              Our property valuation and appraisal support is designed to
              provide clients with a clearer understanding of real estate
              assets and their investment considerations.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            <article className="bg-[#0A192F] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center bg-[#00A6CE] text-2xl text-white">
                <FontAwesomeIcon icon={faMagnifyingGlassChart} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-widest text-cyan-300">
                01 · Assessment
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Property Valuation
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Considering property characteristics and relevant information
                to help clients understand the value of real estate assets.
              </p>
            </article>

            <article className="bg-[#0A192F] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center bg-[#00A6CE] text-2xl text-white">
                <FontAwesomeIcon icon={faFileLines} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-widest text-cyan-300">
                02 · Appraisal
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Property Appraisal
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Supporting the review and assessment of property assets for
                clients considering acquisition, ownership or other property
                decisions.
              </p>
            </article>

            <article className="bg-[#0A192F] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center bg-[#00A6CE] text-2xl text-white">
                <FontAwesomeIcon icon={faChartLine} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-widest text-cyan-300">
                03 · Investment
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Investment Assessment
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Practical assessment of property-related investment
                opportunities to help clients evaluate their options.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FACTORS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Understanding Property Value
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              Important considerations in property assessment.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Understanding a property requires looking beyond its appearance.
              Different characteristics and market considerations may
              influence how a property is assessed.
            </p>
          </div>

          <div className="grid gap-0 border-l border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {valuationFactors.map((factor, index) => (
              <article
                key={factor.title}
                className="group border-b border-r border-slate-200 p-7 transition hover:bg-[#F3F7FA] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <FontAwesomeIcon
                    icon={factor.icon}
                    className="text-2xl text-[#00A6CE]"
                  />
                  <span className="text-sm font-bold text-slate-300">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">{factor.title}</h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {factor.description}
                </p>

                <div className="mt-6 h-[2px] w-9 bg-[#00B4D8] transition-all group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORIES */}
      <section className="bg-[#F1F5F8] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
                Property Categories
              </p>

              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                Different assets require different considerations.
              </h2>
            </div>

            <p className="text-base leading-8 text-slate-600">
              Property characteristics and intended use are important when
              considering real estate value and investment potential.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {propertyCategories.map((category, index) => (
              <article
                key={category.title}
                className="relative min-h-[290px] overflow-hidden bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute right-6 top-3 text-7xl font-black text-slate-100">
                  0{index + 1}
                </span>

                <div className="relative flex h-14 w-14 items-center justify-center bg-[#0A192F] text-2xl text-[#00B4D8]">
                  <FontAwesomeIcon icon={category.icon} />
                </div>

                <h3 className="relative mt-8 text-xl font-bold">
                  {category.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-slate-600">
                  {category.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALUATION APPROACH */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
                Our Approach
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                A considered process for property assessment.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Every property enquiry has its own purpose. Understanding the
                client's needs helps establish the information and assessment
                considerations relevant to the property.
              </p>

              <div className="mt-9 overflow-hidden bg-[#0A192F] p-8 text-white">
                <FontAwesomeIcon
                  icon={faScaleBalanced}
                  className="text-3xl text-[#00B4D8]"
                />

                <h3 className="mt-5 text-xl font-bold">
                  Informed property decisions
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Our focus is to help clients understand relevant property
                  information and investment considerations before making
                  decisions.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute bottom-4 left-[19px] top-5 w-px bg-slate-200 sm:left-[23px]" />

              <div className="space-y-9">
                {valuationProcess.map((step) => (
                  <div key={step.number} className="relative flex gap-6">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#00A6CE] bg-white text-xs font-extrabold text-[#0089AD] sm:h-12 sm:w-12">
                      {step.number}
                    </div>

                    <div className="pb-2">
                      <h3 className="text-xl font-bold">{step.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY DECISIONS */}
      <section className="bg-[#0A192F] px-6 py-20 text-white md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Why Property Assessment Matters
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Better information for important property decisions.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-300">
              Whether considering a purchase, development or investment
              opportunity, having a clearer understanding of the property can
              help inform the next steps.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-white/15 p-6">
              <FontAwesomeIcon
                icon={faHouse}
                className="text-2xl text-[#00B4D8]"
              />
              <h3 className="mt-5 font-bold">Property Decisions</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Understand the asset before proceeding.
              </p>
            </div>

            <div className="border border-white/15 p-6">
              <FontAwesomeIcon
                icon={faChartLine}
                className="text-2xl text-[#00B4D8]"
              />
              <h3 className="mt-5 font-bold">Investment Insight</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Consider the potential of a property opportunity.
              </p>
            </div>

            <div className="border border-white/15 p-6">
              <FontAwesomeIcon
                icon={faFileLines}
                className="text-2xl text-[#00B4D8]"
              />
              <h3 className="mt-5 font-bold">Property Information</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Review relevant property details.
              </p>
            </div>

            <div className="border border-white/15 p-6">
              <FontAwesomeIcon
                icon={faHandshake}
                className="text-2xl text-[#00B4D8]"
              />
              <h3 className="mt-5 font-bold">Client Support</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Discuss your property assessment needs.
              </p>
            </div>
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
                <FontAwesomeIcon icon={faLandmark} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-[#0089AD]">
                Let's Discuss Your Property
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Looking for property valuation or appraisal support?
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Whether you are exploring a property acquisition, assessing an
                existing asset or considering a real estate investment,
                contact Tovesina to discuss your requirements.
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
