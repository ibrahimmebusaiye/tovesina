
"use client";

import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
  faArrowRight,
  faPaperPlane,
  faBuilding,
  faMap,
  faCheckCircle,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [formMessage, setFormMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormMessage(
      "Your form is ready. Online message delivery will be activated when the contact form is connected to Tovesina's email or backend service."
    );
  };

  const contactDetails = [
    {
      icon: faLocationDot,
      title: "Office Address",
      detail: "35 Charles Street, Freetown, Sierra Leone.",
      link: "https://www.google.com/maps/search/?api=1&query=35+Charles+Street+Freetown+Sierra+Leone",
      linkText: "Get directions",
    },
    {
      icon: faPhone,
      title: "Phone Number",
      detail: "+232 32746064",
      link: "tel:+23232746064",
      linkText: "Call our office",
    },
    {
      icon: faEnvelope,
      title: "Email Address",
      detail: "info@tovesina.com",
      link: "mailto:info@tovesina.com",
      linkText: "Send us an email",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#0A192F]">

      {/* HERO */}
      <section className="relative bg-[#0A192F] overflow-hidden">
        <div className="absolute -right-24 -top-32 w-[420px] h-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-16 w-[300px] h-[300px] rounded-full border border-white/10" />
        <div className="absolute right-24 top-12 w-[150px] h-[150px] rounded-full border border-white/10" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[#00B4D8] text-xs font-bold uppercase tracking-[3px] mb-5">
              <span className="w-8 h-[2px] bg-[#00B4D8]" />
              Get In Touch
            </p>

            <h1 className="text-4xl md:text-6xl text-white font-bold leading-tight mb-6">
              Let's Start a
              <span className="text-[#00B4D8]"> Conversation.</span>
            </h1>

            <p className="text-gray-300 text-sm md:text-base leading-8 max-w-2xl">
              Have a question about our services or need professional
              assistance with your next project? Reach out to Tovesina.
              We look forward to hearing from you.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="mailto:info@tovesina.com"
                className="inline-flex items-center gap-3 bg-[#00A6CE] hover:bg-[#0089AD] text-white px-6 py-4 rounded-[5px] text-sm font-semibold transition"
              >
                Email Us
                <FontAwesomeIcon icon={faArrowRight} />
              </a>

              <a
                href="tel:+23232746064"
                className="inline-flex items-center gap-3 border border-white/30 hover:bg-white hover:text-[#0A192F] text-white px-6 py-4 rounded-[5px] text-sm font-semibold transition"
              >
                <FontAwesomeIcon icon={faPhone} />
                Call Our Office
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION AND FORM */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">

          {/* LEFT COLUMN */}
          <div>
            <p className="text-[#00A6CE] text-xs font-bold uppercase tracking-[2px] mb-3">
              Contact Information
            </p>

            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-5">
              We're Here to Help
            </h2>

            <p className="text-gray-500 text-sm leading-7 mb-9">
              Whether you need information about our services, have a
              business enquiry or want to discuss a project, our contact
              details are available below.
            </p>

            {/* CONTACT DETAILS */}
            <div className="space-y-7">
              {contactDetails.map((item) => (
                <div key={item.title} className="flex gap-5 items-start">
                  <div className="w-12 h-12 shrink-0 bg-[#EAF5F9] rounded-[5px] flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="text-[#00A6CE] text-lg"
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-base mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mb-2">
                      {item.detail}
                    </p>

                    <a
                      href={item.link}
                      target={
                        item.title === "Office Address"
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.title === "Office Address"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-[#0089AD] text-xs font-semibold hover:text-[#0A192F] transition"
                    >
                      {item.linkText}
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="ml-2"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* BUSINESS HOURS */}
            <div className="mt-10 bg-[#F5F7FA] border border-gray-200 rounded-[6px] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-[#EAF5F9] rounded-[5px] flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-[#00A6CE] text-lg"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Business Hours
                  </h3>
                  <p className="text-xs text-gray-500">
                    Visit or contact us during office hours.
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-3">
                  <span className="text-gray-600">
                    Monday – Friday
                  </span>
                  <span className="font-semibold">
                    9:00 AM – 7:00 PM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-3">
                  <span className="text-gray-600">
                    Saturday
                  </span>
                  <span className="font-semibold">
                    9:00 AM – 7:00 PM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600">
                    Sunday
                  </span>
                  <span className="text-red-500 font-semibold">
                    Closed
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-5">
                All opening hours are in Sierra Leone local time (GMT).
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className="bg-[#F5F7FA] border border-gray-200 rounded-[6px] p-6 md:p-9">
            <div className="mb-8">
              <p className="text-[#00A6CE] text-xs font-bold uppercase tracking-[2px] mb-3">
                Send an Enquiry
              </p>

              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                How Can We Help You?
              </h2>

              <p className="text-gray-500 text-sm leading-7">
                Complete the form below with your details and enquiry.
                Please provide enough information to help us understand
                how we can assist you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME AND EMAIL */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full h-12 px-4 bg-white border border-gray-200 rounded-[5px] outline-none focus:border-[#00A6CE] text-sm transition"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full h-12 px-4 bg-white border border-gray-200 rounded-[5px] outline-none focus:border-[#00A6CE] text-sm transition"
                  />
                </div>
              </div>

              {/* PHONE AND SUBJECT */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full h-12 px-4 bg-white border border-gray-200 rounded-[5px] outline-none focus:border-[#00A6CE] text-sm transition"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-4 bg-white border border-gray-200 rounded-[5px] outline-none focus:border-[#00A6CE] text-sm transition text-gray-600"
                  >
                    <option value="">Select a subject</option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Property Rental">Property Rental</option>
                    <option value="Property Management">Property Management</option>
                    <option value="Fund Management">Fund Management</option>
                    <option value="Fixed Asset Management">Fixed Asset Management</option>
                    <option value="Advisory Services">Advisory Services</option>
                    <option value="Renewable Energy">Renewable Energy</option>
                    <option value="Construction and Engineering">Construction and Engineering</option>
                    <option value="Agribusiness">Agribusiness</option>
                    <option value="Procurement and Supply">Procurement and Supply</option>
                    <option value="IT Solutions">IT Solutions</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Your Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can assist you..."
                  required
                  rows={6}
                  className="w-full px-4 py-4 bg-white border border-gray-200 rounded-[5px] outline-none focus:border-[#00A6CE] text-sm resize-y transition"
                />
              </div>

              {/* FORM STATUS */}
              {formMessage && (
                <div className="bg-[#EAF5F9] border border-[#B7E5EF] text-[#075B70] p-4 rounded-[5px] text-sm leading-6">
                  {formMessage}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#00A6CE] hover:bg-[#0089AD] text-white px-8 py-4 rounded-[5px] text-sm font-semibold transition"
              >
                Send Your Enquiry
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>

              <p className="text-xs text-gray-400 leading-6">
                Your contact information will be used to respond to your
                enquiry. Online form delivery will be enabled during integration.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="bg-[#F5F7FA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div>
              <p className="text-[#00A6CE] text-xs font-bold uppercase tracking-[2px] mb-3">
                Find Our Office
              </p>

              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Visit Tovesina in Freetown
              </h2>

              <p className="text-gray-500 text-sm leading-7">
                35 Charles Street, Freetown, Sierra Leone.
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=35+Charles+Street+Freetown+Sierra+Leone"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#0A192F] hover:bg-[#00A6CE] text-white px-6 py-4 rounded-[5px] text-sm font-semibold transition"
            >
              <FontAwesomeIcon icon={faMap} />
              Open in Google Maps
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>

          <div className="w-full h-[320px] md:h-[430px] rounded-[6px] overflow-hidden border border-gray-200 bg-gray-200">
            <iframe
              title="Tovesina office location - 35 Charles Street, Freetown"
              src="https://www.google.com/maps?q=35%20Charles%20Street%2C%20Freetown%2C%20Sierra%20Leone&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <p className="text-xs text-gray-400 mt-3">
            Map search for Tovesina's supplied office address. Please verify
            the exact office pin before the website goes live.
          </p>
        </div>
      </section>

      {/* FINAL CONTACT STRIP */}
      <section className="bg-[#0A192F]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-[#00B4D8] text-xs font-bold uppercase tracking-[2px] mb-3">
              We're Ready to Connect
            </p>

            <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
              Let's Discuss Your Next Project.
            </h2>

            <p className="text-gray-300 text-sm leading-7">
              Contact Tovesina for enquiries, services and business opportunities.
            </p>
          </div>

          <a
            href="mailto:info@tovesina.com"
            className="inline-flex items-center justify-center gap-3 bg-[#00A6CE] hover:bg-[#0089AD] text-white px-7 py-4 rounded-[5px] text-sm font-semibold transition shrink-0"
          >
            Email Tovesina
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </section>

    </main>
  );
}
