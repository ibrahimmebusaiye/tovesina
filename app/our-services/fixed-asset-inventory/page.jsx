
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faBarcode,
  faChartLine,
  faScrewdriverWrench,
  faShieldHalved,
  faWarehouse,
  faClipboardCheck,
  faTruck,
  faArrowRight,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

const assetBenefits = [
  "Tracking assets across different locations and operational sites.",
  "Monitoring asset performance and utilisation.",
  "Increasing production efficiency and operational output.",
  "Extending the useful life of assets through proper maintenance.",
  "Reducing unplanned downtime and maintenance costs.",
  "Supporting better asset disposal and replacement decisions.",
];

const assetServices = [
  {
    icon: faBarcode,
    title: "Asset Tracking and Identification",
    description:
      "Organising and identifying business assets through appropriate asset tagging and tracking methods, making it easier to locate and monitor company-owned equipment.",
  },
  {
    icon: faChartLine,
    title: "Asset Monitoring and Evaluation",
    description:
      "Monitoring asset condition, performance and utilisation to help businesses understand how effectively their resources are being used.",
  },
  {
    icon: faScrewdriverWrench,
    title: "Maintenance Management",
    description:
      "Supporting proper asset care and maintenance planning to preserve equipment, reduce avoidable breakdowns and improve operational continuity.",
  },
  {
    icon: faShieldHalved,
    title: "Asset Risk Management",
    description:
      "Identifying potential risks associated with physical assets and considering appropriate measures, including evaluation and insurance requirements.",
  },
  {
    icon: faClipboardCheck,
    title: "Depreciation and Asset Evaluation",
    description:
      "Considering asset value, depreciation and useful life to support better financial records and informed asset management decisions.",
  },
  {
    icon: faBoxesStacked,
    title: "Inventory Management",
    description:
      "Helping businesses maintain better oversight of inventory and physical resources, including their location, condition and utilisation.",
  },
];

const suitableFor = [
  "Businesses operating across multiple locations.",
  "Organisations managing large inventories and equipment.",
  "Companies with vehicles, construction machinery and heavy equipment.",
  "Businesses seeking to improve asset utilisation and productivity.",
];

const assetTypes = [
  {
    icon: faWarehouse,
    title: "Buildings & Property",
    description:
      "Land, buildings and other physical property owned or used by organisations.",
  },
  {
    icon: faScrewdriverWrench,
    title: "Machinery & Equipment",
    description:
      "Construction machinery, factory equipment and other operational tools.",
  },
  {
    icon: faTruck,
    title: "Vehicles & Transport",
    description:
      "Company vehicles and transport assets used in business operations.",
  },
  {
    icon: faBoxesStacked,
    title: "Furniture & Inventory",
    description:
      "Office furniture, stock, inventory and other business-owned resources.",
  },
];

export default function FixedAssetInventoryPage() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[430px] items-center bg-cover bg-center md:min-h-[520px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(10,25,47,0.88), rgba(10,25,47,0.48)), url('/images/fixed-asset-inventory/fixed-asset-hero.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#00B4D8]">
              Our Services
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
              Fixed Asset & Inventory Management
            </h1>

            <p className="max-w-2xl text-base leading-8 text-gray-100 md:text-lg">
              Helping organisations track, monitor and manage their
              physical assets and inventory to improve operational
              efficiency, protect investments and maximise asset value.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#00A6CE] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Discuss Your Requirements
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
            Understanding Your Assets
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0A192F] md:text-4xl">
            Effective Management of Your Business Assets
          </h2>

          <p className="mb-5 leading-8 text-gray-600">
            Property, Plant and Equipment (PP&E) are important physical
            resources recorded as assets within an organisation. They
            include construction machinery, factory equipment, land,
            buildings, furniture and vehicles that support business
            operations and revenue generation.
          </p>

          <p className="mb-5 leading-8 text-gray-600">
            These assets often represent significant investments and
            require proper evaluation, monitoring, risk management and
            maintenance throughout their useful life.
          </p>

          <p className="leading-8 text-gray-600">
            Tovesina focuses on helping businesses improve the way they
            track, monitor and manage these resources, especially where
            assets are spread across multiple operational locations.
          </p>
        </div>

        <div
          className="min-h-[330px] bg-cover bg-center shadow-xl md:min-h-[430px]"
          style={{
            backgroundImage:
              "url('/images/fixed-asset-inventory/asset-management-overview.jpg')",
          }}
          role="img"
          aria-label="Business equipment and physical asset management"
        />
      </section>

      {/* TYPES OF ASSETS */}
      <section className="bg-[#F4F8FB] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
              What We Help Manage
            </p>

            <h2 className="mb-5 text-3xl font-bold text-[#0A192F] md:text-4xl">
              Managing Different Types of Physical Assets
            </h2>

            <p className="leading-8 text-gray-600">
              Business assets come in different forms. Each requires
              appropriate monitoring and management to maintain its value
              and contribution to business operations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {assetTypes.map((item) => (
              <div
                key={item.title}
                className="bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#E5F7FB] text-2xl text-[#009FC5]">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#0A192F]">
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

      {/* CORE SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
            Our Capabilities
          </p>

          <h2 className="mb-5 text-3xl font-bold text-[#0A192F] md:text-4xl">
            Our Fixed Asset & Inventory Services
          </h2>

          <p className="leading-8 text-gray-600">
            We recognise the importance of having accurate information
            about business assets. Our services focus on improving asset
            visibility, control, maintenance and overall utilisation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {assetServices.map((item) => (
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
      </section>

      {/* BENEFITS */}
      <section className="bg-[#0A192F] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#00B4D8]">
              The Value of Proper Asset Management
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
              Get More Value From Your Assets
            </h2>

            <p className="mb-8 leading-8 text-gray-300">
              Your business assets and inventory contribute directly to
              your operations and revenue generation. Proper management
              makes it easier to understand where assets are, how they are
              performing and when they require attention.
            </p>

            <ul className="space-y-5">
              {assetBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-gray-200"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00A6CE] text-xs text-white">
                    <FontAwesomeIcon icon={faCheck} />
                  </span>

                  <span className="leading-7">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="min-h-[330px] bg-cover bg-center md:min-h-[450px]"
            style={{
              backgroundImage:
                "url('/images/fixed-asset-inventory/asset-tracking.jpg')",
            }}
            role="img"
            aria-label="Asset tracking and monitoring"
          />
        </div>
      </section>

      {/* WHO NEEDS THE SERVICE */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
        <div
          className="min-h-[330px] bg-cover bg-center shadow-xl md:min-h-[430px]"
          style={{
            backgroundImage:
              "url('/images/fixed-asset-inventory/business-assets.jpg')",
          }}
          role="img"
          aria-label="Business assets and equipment"
        />

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#009FC5]">
            Who Can Benefit
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0A192F] md:text-4xl">
            Supporting Businesses With Valuable Physical Assets
          </h2>

          <p className="mb-6 leading-8 text-gray-600">
            Fixed asset and inventory management is particularly important
            for organisations with substantial physical resources or
            assets operating across different locations.
          </p>

          <ul className="space-y-4">
            {suitableFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5F7FB] text-xs text-[#009FC5]">
                  <FontAwesomeIcon icon={faCheck} />
                </span>

                <span className="leading-7">{item}</span>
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
            Take Better Control of Your Business Assets
          </h2>

          <p className="mb-8 leading-8 text-gray-600">
            Whether you manage equipment, property, vehicles or inventory,
            Tovesina can help you explore better ways to monitor and manage
            your physical assets.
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
  );
}
