
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faScaleBalanced,
  faMagnifyingGlass,
  faShieldHalved,
  faChartLine,
  faClipboardCheck,
  faBuildingColumns,
  faArrowRight,
  faCheck,
  faLightbulb,
  faGavel,
} from "@fortawesome/free-solid-svg-icons";

const taxServices = [
  {
    number: "01",
    title: "Tax Advisory",
    description:
      "Strategic tax guidance tailored to the needs of individuals and organisations, helping clients understand their tax responsibilities and make informed decisions.",
    icon: faFileInvoiceDollar,
  },
  {
    number: "02",
    title: "Tax Compliance",
    description:
      "Support in understanding applicable tax requirements and maintaining compliance with relevant tax regulations.",
    icon: faScaleBalanced,
  },
  {
    number: "03",
    title: "Tax Planning & Strategies",
    description:
      "Practical tax planning and strategic advice designed around each client's financial objectives and operational needs.",
    icon: faLightbulb,
  },
];

const auditServices = [
  {
    title: "Governance Review",
    description:
      "Reviewing governance arrangements to help organisations evaluate their structures, responsibilities and operational practices.",
    icon: faBuildingColumns,
  },
  {
    title: "Risk Management",
    description:
      "Assessing risk management practices and identifying areas where improvements may help reduce operational exposure.",
    icon: faShieldHalved,
  },
  {
    title: "Internal Controls",
    description:
      "Evaluating internal control systems to identify weaknesses, inefficiencies and opportunities for improvement.",
    icon: faClipboardCheck,
  },
  {
    title: "Audit & Recommendations",
    description:
      "Providing audit findings and actionable recommendations to support stronger operational performance and stakeholder confidence.",
    icon: faMagnifyingGlass,
  },
];

const auditProcess = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding the organisation, its objectives and the specific areas requiring advisory or audit attention.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Relevant financial, governance, risk and internal control practices are evaluated.",
  },
  {
    number: "03",
    title: "Identify",
    description:
      "We identify areas of concern, inefficiencies and opportunities for improvement.",
  },
  {
    number: "04",
    title: "Recommend",
    description:
      "We provide practical recommendations to help clients make informed improvements.",
  },
];

export default function AdvisoryServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#0A192F]">
      {/* HERO SECTION */}
      <section className="relative bg-[#F3F7FA]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Professional Advisory
            </p>

            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Clarity for better
              <span className="block text-[#00A6CE]">
                business decisions.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              We provide tax advisory and auditing services that help
              individuals and organisations understand their obligations,
              evaluate their internal practices and make informed decisions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#00A6CE] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0089AD]"
              >
                Discuss Your Needs
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>

              <a
                href="#our-services"
                className="inline-flex items-center gap-2 border border-[#0A192F]/20 px-7 py-4 text-sm font-bold text-[#0A192F] transition hover:border-[#00A6CE] hover:text-[#0089AD]"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-[#0A192F]">
                  Tax
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Advisory & compliance
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#0A192F]">
                  Audit
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Governance & controls
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="relative min-h-[420px] overflow-hidden bg-[#0A192F] sm:min-h-[520px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/advisory-services/advisory-hero.jpg')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/20 to-[#071426]/10" />

              <div className="absolute left-6 top-6 border border-white/40 bg-white/10 px-4 py-3 text-white backdrop-blur-sm sm:left-8 sm:top-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
                  Our focus
                </p>
                <p className="mt-1 text-sm font-semibold">
                  Insight. Accountability. Improvement.
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-10">
                <div className="mb-4 h-1 w-14 bg-[#00B4D8]" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                  Advisory & Audit
                </p>
                <h2 className="mt-3 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                  Supporting stronger financial and operational practices.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden h-24 w-24 border-b-4 border-l-4 border-[#00B4D8] sm:block lg:-left-6" />
            <div className="absolute -right-3 -top-3 hidden h-24 w-24 border-r-4 border-t-4 border-[#00B4D8] sm:block lg:-right-6" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              About our advisory practice
            </p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Informed decisions begin with the right insight.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              At Tovesina Limited, we specialise in delivering tax advisory
              and auditing services tailored to the needs of individuals and
              organisations.
            </p>
            <p>
              Our approach focuses on helping clients navigate tax
              requirements, evaluate governance and risk management
              arrangements, and assess the effectiveness of their internal
              control systems.
            </p>
            <p>
              Through practical analysis and recommendations, we aim to help
              clients improve their understanding, strengthen their practices
              and work towards their financial and operational objectives.
            </p>
          </div>
        </div>
      </section>

      {/* TAX ADVISORY */}
      <section id="our-services" className="bg-[#F3F7FA] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
                Service Area 01
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
                Tax Advisory Services
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-slate-600">
              We help clients understand the complexities of the local tax
              system through strategic guidance, detailed analysis and
              practical tax advice.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {taxServices.map((service) => (
              <article
                key={service.number}
                className="group relative border-t-4 border-transparent bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#00B4D8] hover:shadow-xl sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-[#E7F7FB] text-2xl text-[#0089AD] transition group-hover:bg-[#00A6CE] group-hover:text-white">
                    <FontAwesomeIcon icon={service.icon} />
                  </div>
                  <span className="text-sm font-bold tracking-widest text-slate-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-[#0A192F]">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-7 h-[2px] w-10 bg-[#00B4D8] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-8 bg-[#0A192F] p-8 text-white md:grid-cols-[1fr_1fr] md:items-center md:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                A considered approach
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                Tax guidance shaped around your financial and operational needs.
              </h3>
            </div>

            <div className="space-y-4">
              {[
                "Understanding tax responsibilities",
                "Reviewing tax planning considerations",
                "Supporting tax compliance",
                "Providing tailored strategic advice",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="mt-1 text-[#00B4D8]"
                  />
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AUDITING SERVICES */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative min-h-[420px] overflow-hidden bg-[#0A192F]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/advisory-services/auditing-services.jpg')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#071426]/90 via-[#071426]/35 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 text-white sm:bottom-10 sm:left-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/40 bg-white/10 text-2xl text-cyan-300 backdrop-blur-sm">
                  <FontAwesomeIcon icon={faGavel} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                  Service Area 02
                </p>
                <h2 className="mt-3 max-w-sm text-3xl font-extrabold sm:text-4xl">
                  Auditing Services
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-200">
                  Evaluating governance, risk management and internal controls
                  to identify opportunities for improvement.
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
                Review. Evaluate. Improve.
              </p>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                A closer look at how your organisation operates.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600">
                Our auditing services are designed to support clients in
                evaluating and enhancing their governance, risk management and
                internal control systems.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We work with clients to identify inefficiencies, assess
                existing practices and develop actionable recommendations
                aimed at improving operational performance and building trust
                with stakeholders.
              </p>

              <div className="mt-8 border-l-4 border-[#00B4D8] bg-[#F3F7FA] p-6">
                <p className="text-sm font-semibold leading-7 text-[#0A192F]">
                  Our integrated approach connects audit and tax advisory to
                  help clients pursue financial clarity and stronger
                  organisational practices.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {auditServices.map((service) => (
              <article
                key={service.title}
                className="border border-slate-200 p-6 transition duration-300 hover:border-[#00B4D8] hover:shadow-lg"
              >
                <FontAwesomeIcon
                  icon={service.icon}
                  className="text-2xl text-[#00A6CE]"
                />
                <h3 className="mt-5 text-lg font-bold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#0A192F] px-6 py-20 text-white md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              How we approach our work
            </p>
            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              A structured approach to better understanding.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Every engagement begins with understanding the client's needs
              and ends with practical findings and recommendations.
            </p>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {auditProcess.map((step, index) => (
              <div key={step.number} className="relative">
                {index !== auditProcess.length - 1 && (
                  <div className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] bg-white/20 lg:block" />
                )}

                <div className="relative flex h-14 w-14 items-center justify-center border border-cyan-400 text-lg font-extrabold text-cyan-300">
                  {step.number}
                </div>

                <h3 className="mt-7 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE SECTION */}
      <section className="bg-[#F3F7FA] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0089AD]">
              Our intended value
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
              Helping organisations move forward with greater clarity.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Through integrated tax and audit services, Tovesina Limited
              supports clients in understanding their financial position,
              evaluating organisational practices and identifying areas where
              meaningful improvements can be made.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 shadow-sm">
              <FontAwesomeIcon
                icon={faChartLine}
                className="text-2xl text-[#00A6CE]"
              />
              <h3 className="mt-5 font-bold">Financial Clarity</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Better understanding of tax and financial considerations.
              </p>
            </div>

            <div className="mt-8 bg-[#0A192F] p-6 text-white shadow-sm">
              <FontAwesomeIcon
                icon={faShieldHalved}
                className="text-2xl text-cyan-300"
              />
              <h3 className="mt-5 font-bold">Risk Awareness</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Greater insight into risk and internal control practices.
              </p>
            </div>

            <div className="bg-[#0A192F] p-6 text-white shadow-sm">
              <FontAwesomeIcon
                icon={faClipboardCheck}
                className="text-2xl text-cyan-300"
              />
              <h3 className="mt-5 font-bold">Better Controls</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Identifying areas for stronger organisational controls.
              </p>
            </div>

            <div className="mt-8 bg-white p-6 shadow-sm">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="text-2xl text-[#00A6CE]"
              />
              <h3 className="mt-5 font-bold">Practical Insight</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Recommendations informed by review and analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#00A6CE] px-6 py-20 text-white md:px-10 md:py-24">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              Let's work together
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Looking for tax advisory or auditing support?
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/90 md:text-base">
              Speak with Tovesina about your organisation's advisory needs and
              how our services may support your objectives.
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
