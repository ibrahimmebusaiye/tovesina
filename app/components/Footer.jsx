import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faWhatsapp,
  faInstagram,
  faXTwitter,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Services", href: "/services" },
  { label: "Our Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];

const services = [
  "Real Estate",
  "Fund Management",
  "Fixed Asset/Inventory Management",
  "Advisory Services",
  "Renewable Energy",
  "Civil Engineering & Construction",
  "Agribusiness",
];

export default function Footer() {
  return (
    <footer className="bg-[#0A192F] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Main footer columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Company information */}
          <div>
            <a href="/" className="inline-block">
              <h2 className="text-3xl font-extrabold tracking-wide">
                TOVESINA
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-[3px] text-[#00B4D8]">
                ASSET MANAGEMENT
              </p>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-300">
              We provide comprehensive asset management solutions throughout
              the asset life cycle, helping clients maximise the value and
              financial potential of their assets.
            </p>

            <a
              href="/about-us"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#00B4D8] transition hover:text-white"
            >
              Learn More <span>→</span>
            </a>
            <div className="mt-6">
                <p className="mb-4 text-sm font-semibold text-white">
                    Follow Us
                </p>

                <div className="flex items-center gap-5">
                    <a
                    href="#"
                    aria-label="Facebook"
                    className="cursor-pointer text-gray-300 transition-all duration-300 hover:scale-125 hover:text-[#00B4D8]"
                    >
                    <FontAwesomeIcon icon={faFacebookF} className="h-5 w-5" />
                    </a>

                    <a
                    href="#"
                    aria-label="WhatsApp"
                    className="cursor-pointer text-gray-300 transition-all duration-300 hover:scale-125 hover:text-[#00B4D8]"
                    >
                    <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
                    </a>

                    <a
                    href="#"
                    aria-label="Instagram"
                    className="cursor-pointer text-gray-300 transition-all duration-300 hover:scale-125 hover:text-[#00B4D8]"
                    >
                    <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" />
                    </a>

                    <a
                    href="#"
                    aria-label="X"
                    className="cursor-pointer text-gray-300 transition-all duration-300 hover:scale-125 hover:text-[#00B4D8]"
                    >
                    <FontAwesomeIcon icon={faXTwitter} className="h-5 w-5" />
                    </a>

                    <a
                    href="#"
                    aria-label="LinkedIn"
                    className="cursor-pointer text-gray-300 transition-all duration-300 hover:scale-125 hover:text-[#00B4D8]"
                    >
                    <FontAwesomeIcon icon={faLinkedinIn} className="h-5 w-5" />
                    </a>
                </div>
                </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Quick Links
              <span className="mt-3 block h-1 w-10 rounded bg-[#00B4D8]" />
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 transition hover:translate-x-1 hover:text-[#00B4D8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Our Services
              <span className="mt-3 block h-1 w-10 rounded bg-[#00B4D8]" />
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    className="text-sm leading-6 text-gray-300 transition hover:text-[#00B4D8]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Contact Information
              <span className="mt-3 block h-1 w-10 rounded bg-[#00B4D8]" />
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-3">
                <span className="text-lg text-[#00B4D8]">⌖</span>
                <div>
                  <p className="mb-1 text-sm font-semibold">Our Address</p>
                  <p className="text-sm leading-6 text-gray-300">
                    35 Charles Street,
                    <br />
                    Freetown, Sierra Leone.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-lg text-[#00B4D8]">☎</span>
                <div>
                  <p className="mb-1 text-sm font-semibold">Phone Number</p>
                  <a
                    href="tel:+23232746064"
                    className="text-sm text-gray-300 transition hover:text-[#00B4D8]"
                  >
                    +232 32746064
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-lg text-[#00B4D8]">✉</span>
                <div>
                  <p className="mb-1 text-sm font-semibold">Email</p>
                  <p className="text-sm text-gray-400">
                    Email address to be confirmed
                  </p>
                </div>
              </div>

            </div>

            <a
              href="/contact"
              className="mt-7 inline-block rounded-md bg-[#00A6CE] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0089AD]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-14 border-t border-white/15 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-gray-400">
              © 2026 Tovesina Asset Management.
              All Rights Reserved.
            </p>

            <p className="text-xs text-gray-500">
              Professional Asset Management & Business Solutions
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
