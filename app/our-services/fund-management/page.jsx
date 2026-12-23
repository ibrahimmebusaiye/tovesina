
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faScaleBalanced,
  faMagnifyingGlassChart,
  faBriefcase,
  faBuildingColumns,
  faShieldHalved,
  faArrowRight,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

const investmentPrinciples = [
  "Industries we understand and have experience in.",
  "Businesses with demonstrated stability.",
  "Assets with research-based potential for financial growth.",
];

const capabilities = [
  {
    icon: faChartLine,
    title: "Investment Assessment",
    description:
      "Assessing the value, liquidity and potential performance of assets to support informed investment decisions.",
  },
  {
    icon: faScaleBalanced,
    title: "Risk Assessment",
    description:
      "Considering financial and operational risks alongside potential returns when evaluating investment opportunities.",
  },
  {
    icon: faMagnifyingGlassChart,
    title: "Investment Research",
    description:
      "Using market research and analysis to identify opportunities and evaluate their suitability.",
  },
  {
    icon: faBriefcase,
    title: "Portfolio Management",
    description:
      "Applying a systematic approach to managing investment portfolios in line with defined objectives.",
  },
  {
    icon: faBuildingColumns,
    title: "Public Financial Management",
    description:
      "Supporting public-sector organisations with budgeting, resource management and financial oversight.",
  },
  {
    icon: faShieldHalved,
    title: "Financial Accountability",
    description:
      "Promoting responsible resource utilisation, transparency and effective financial controls.",
  },
];

export default function FundManagementPage() {
  return (
    <>
      <main className="bg-white">
        {/* HERO SECTION */}
        <section
          className="relative flex min-h-[430px] items-center bg-cover bg-center md:min-h-[520px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(10,25,47,0.88), rgba(10,25,47,0.48)), url('/images/fund-management/fund-management-hero.jpg')",
          }}
        >
          <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#00B4D8]">
                Our Services
              </p>

              <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
                Fund Management
              </h1>

              <p className="max-w-2xl text-base leading-8 text-gray-100 md:text-lg">
                Financial and investment management solutions designed to
                support informed decisions, responsible resource allocation
                and the effective management of financial assets.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 bg-[#00A6CE] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Needs
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
              Financial & Investment Solutions
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0A192F] md:text-4xl">
              Making Informed Financial Decisions
            </h2>

            <p className="mb-5 leading-8 text-gray-600">
              Tovesina provides financial and investment management services
              for clients in the banking and corporate sectors, as well as
              individual investors.
            </p>

            <p className="leading-8 text-gray-600">
              Effective fund management involves understanding the value and
              liquidity of assets, evaluating potential returns and carefully
              assessing associated risks. We take a systematic approach to
              investment decisions, with attention to research, financial
              performance and the objectives of each investment.
            </p>
          </div>

          <div
            className="min-h-[330px] bg-cover bg-center shadow-xl md:min-h-[430px]"
            style={{
              backgroundImage:
                "url('/images/fund-management/fund-management-overview.jpg')",
            }}
            role="img"
            aria-label="Financial and investment management"
          />
        </section>

        {/* CORE CAPABILITIES */}
        <section className="bg-[#F4F8FB] px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
                What We Do
              </p>

              <h2 className="mb-5 text-3xl font-bold text-[#0A192F] md:text-4xl">
                Our Fund Management Capabilities
              </h2>

              <p className="leading-8 text-gray-600">
                Our approach brings together financial assessment, research
                and risk awareness to support effective investment and
                financial management.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="group border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center bg-[#E5F7FB] text-2xl text-[#009FC5] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#0A192F]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INVESTMENT APPROACH */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
          <div
            className="min-h-[330px] bg-cover bg-center shadow-xl md:min-h-[430px]"
            style={{
              backgroundImage:
                "url('/images/fund-management/investment-management.jpg')",
            }}
            role="img"
            aria-label="Investment research and analysis"
          />

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
              Investment Strategy
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0A192F] md:text-4xl">
              A Research-Based Approach to Investment
            </h2>

            <p className="mb-5 leading-8 text-gray-600">
              We believe that sound investment decisions should be supported
              by industry knowledge, careful research and a clear
              understanding of the risks involved.
            </p>

            <p className="mb-6 leading-8 text-gray-600">
              Our investment approach gives consideration to:
            </p>

            <ul className="space-y-4">
              {investmentPrinciples.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 text-gray-700"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5F7FB] text-xs text-[#009FC5]">
                    <FontAwesomeIcon icon={faCheck} />
                  </span>
                  <span className="leading-7">{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* INVESTMENTS */}
        <section className="bg-[#0A192F] px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#00B4D8]">
                Investment Opportunities
              </p>

              <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
                Investments
              </h2>

              <p className="mb-5 leading-8 text-gray-300">
                Investment markets are constantly changing. Understanding
                market conditions, industry developments and emerging
                opportunities is important when evaluating potential
                investments.
              </p>

              <p className="mb-5 leading-8 text-gray-300">
                Tovesina's original service offering describes the use of
                market research, data analysis and portfolio management to
                identify opportunities across different industries, including
                supply chain, construction and textiles.
              </p>

              <p className="leading-8 text-gray-300">
                Our approach places emphasis on evaluating potential returns
                alongside risk considerations, with the aim of supporting
                more informed and sustainable investment decisions.
              </p>
            </div>

            <div
              className="min-h-[330px] bg-cover bg-center md:min-h-[430px]"
              style={{
                backgroundImage:
                  "url('/images/fund-management/investments.jpg')",
              }}
              role="img"
              aria-label="Investment opportunities"
            />
          </div>
        </section>

        {/* PUBLIC FINANCIAL MANAGEMENT */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
          <div
            className="min-h-[330px] bg-cover bg-center shadow-xl md:min-h-[430px]"
            style={{
              backgroundImage:
                "url('/images/fund-management/public-financial-management.jpg')",
            }}
            role="img"
            aria-label="Public financial management"
          />

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
              Public Sector Solutions
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0A192F] md:text-4xl">
              Public Financial Management (PFM)
            </h2>

            <p className="mb-5 leading-8 text-gray-600">
              Public Financial Management involves the responsible planning,
              allocation and utilisation of public resources. Effective
              financial systems help public institutions strengthen
              accountability, improve transparency and maintain appropriate
              oversight of their budgets.
            </p>

            <p className="mb-5 leading-8 text-gray-600">
              Tovesina provides public financial management support to help
              public-sector organisations improve financial processes,
              resource management and budgetary oversight.
            </p>

            <p className="mb-6 leading-8 text-gray-600">
              Our service areas include:
            </p>

            <ul className="space-y-3">
              {[
                "Budget planning and oversight",
                "Revenue and expenditure management",
                "Resource allocation and utilisation",
                "Financial risk assessment and management",
                "Transparency and accountability",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-gray-700"
                >
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="mt-1 text-[#00A6CE]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#EAF7FA] px-6 py-20 text-center md:px-10">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
              Work With Tovesina
            </p>

            <h2 className="mb-5 text-3xl font-bold text-[#0A192F] md:text-4xl">
              Let's Discuss Your Financial Management Needs
            </h2>

            <p className="mb-8 leading-8 text-gray-600">
              Contact our team to discuss your organisation's financial
              management, investment or public financial management
              requirements.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#00A6CE] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Contact Us
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
