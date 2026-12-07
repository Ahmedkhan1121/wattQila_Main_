"use client";

import React, { useState } from "react";
import Link from "next/link";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const card = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

const faqs = [
  {
    q: "Which power station should I buy?",
    a: "It depends on which appliances you want to run and how long you need backup. Use our Power Calculator or contact our team for help.",
  },
  {
    q: "Can a power station run my refrigerator?",
    a: "Some models can run refrigerators, but it depends on the refrigerator's power needs and the power station's capacity. Check the product details or ask our team.",
  },
  {
    q: "Can I charge a power station using solar panels?",
    a: "Yes, compatible power stations can be charged using suitable solar panels. Check the product details for compatibility.",
  },
  {
    q: "How can I place an order?",
    a: "Explore our power stations, choose a product, and follow the order steps. You can also contact our team for help.",
  },
  {
    q: "How can I ask about warranty and delivery?",
    a: "Contact our team for the latest information about warranty and delivery.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Karachi",
    inquiryType: "Technical Sizing & Advice",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmittedMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry");
      }

      setSubmittedMessage(data.message);
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "Karachi",
        inquiryType: "Technical Sizing & Advice",
        message: "",
      });
    } catch (err) {
      setErrorMessage((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-3 text-[15px] leading-6 text-[#191c1b] focus:border-[#17191b] focus:outline-none";

  return (
    <main className="w-full bg-[#f9faf7] pb-24">
      {/* Breadcrumb */}
      <section className="w-full border-b border-[#c5c6ca]/20 bg-[#f3f4f1]/60">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile py-3 md:px-margin">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#6b6e70]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#191c1b]">
              <span className="material-symbols-outlined wq-compact text-[16px]">home</span>
              Home
            </Link>
            <span className="material-symbols-outlined wq-compact text-[14px]">chevron_right</span>
            <span className="font-semibold text-[#191c1b]">Contact Us</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section data-motion-reveal className="w-full bg-[#f9faf7]">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile pt-space-md pb-space-xl md:px-margin">
          <span className={`${eyebrow} inline-flex items-center gap-2 rounded-full bg-[#edeeeb] px-3 py-1 text-[#4d6700]`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
            Contact WATTQILA
          </span>
          <h1 className="mt-space-md text-[40px] font-bold leading-[48px] tracking-[-0.025em] text-[#000000] md:text-[64px] md:leading-[72px] md:tracking-[-0.03em]">
            We&apos;re Here to Help.
          </h1>
          <p className="mt-space-md max-w-2xl text-[15px] leading-6 text-[#44474a] md:text-[18px] md:leading-7">
            Have a question about a power station? Need help choosing the right one? Talk to our team. We&apos;ll be happy to help.
          </p>
          <div className="mt-space-lg flex flex-wrap gap-space-sm">
            <a
              href="https://wa.me/923138869009"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-[#b9f208] hover:text-[#151f00]"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">chat</span>
              Chat With Us on WhatsApp
            </a>
            <Link
              href="/power-stations"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-lg py-2.5 text-[14px] font-semibold text-[#191c1b] hover:bg-[#f3f4f1]"
            >
              Explore Power Stations
              <span className="material-symbols-outlined wq-compact text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <p className="mt-space-md text-[13px] text-[#6b6e70]">
            Direct connection with our Karachi support team • Quick response times during business hours
          </p>
        </div>
      </section>

      {/* Get in Touch */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="mb-space-lg flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
            <div>
              <span className={`${eyebrow} text-[#4d6700]`}>Get in Touch</span>
              <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b]">
                Choose the easiest way to reach us.
              </h2>
            </div>
          </div>
          <div data-motion-stagger className="grid grid-cols-1 gap-space-md md:grid-cols-3">
            {[
              {
                icon: "chat",
                label: "Fastest Response",
                title: "WhatsApp",
                copy: "Have a question? Send us a message and our team will help you.",
                detail: "03138869009",
                action: "Message Us",
                href: "https://wa.me/923138869009",
                target: "_blank",
              },
              {
                icon: "call",
                label: "Direct Line",
                title: "Call Us",
                copy: "Prefer talking? Give us a call for product information and assistance.",
                detail: "+92 21 3456 7890",
                action: "Call WATTQILA",
                href: "tel:+922134567890",
              },
              {
                icon: "location_on",
                label: "Karachi Hub",
                title: "Visit Us",
                copy: "Speak with our team at the Shahrah-e-Faisal / Clifton center.",
                detail: "Mon–Sat, 9am–7pm",
                action: "Get Directions",
                href: "/contact",
              },
            ].map((item) => {
              const external = item.target === "_blank";
              return (
                <article key={item.title} className={card}>
                  <div className="mb-space-md flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#17191b] text-[#bcf511]">
                      <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                    </span>
                    <span className={`${eyebrow} rounded-full bg-[#edeeeb] px-2.5 py-1 text-[#6b6e70]`}>
                      {item.label}
                    </span>
                  </div>
                  <h3 className="text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">{item.title}</h3>
                  <p className="mt-space-sm text-[13px] leading-5 text-[#44474a]">{item.copy}</p>
                  <p className="mt-space-md text-[15px] font-semibold text-[#151f00]">{item.detail}</p>
                  <a
                    href={item.href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="mt-space-md inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#4d6700] hover:underline"
                  >
                    {item.action}
                    <span className="material-symbols-outlined wq-compact text-[16px]">arrow_forward</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sizing CTA */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] px-margin-mobile py-space-xl md:px-margin">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-space-lg rounded-xl bg-[#17191b] p-space-lg text-white shadow-xl md:flex-row md:items-center md:p-12">
          <div>
            <span className={`${eyebrow} inline-flex items-center gap-2 text-[#bcf511]`}>
              <span className="material-symbols-outlined wq-compact text-[16px]">bolt</span>
              Free Energy Sizing
            </span>
            <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] md:text-[44px] md:leading-[52px]">
              Not Sure Which Power Station Is Right for You?
            </h2>
            <p className="mt-space-sm max-w-2xl text-[15px] leading-6 text-[#d9dad7]">
              Tell us which appliances you want to run and how long you need backup. We&apos;ll help you understand which options may suit your needs.
            </p>
          </div>
          <Link
            href="/calculator"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-2.5 text-[14px] font-semibold text-[#151f00]"
          >
            <span className="material-symbols-outlined wq-compact text-[18px]">calculate</span>
            Find My Power Station
          </Link>
        </div>
      </section>

      {/* Form + Visit */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] pb-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-start">
            <div className={`${card} lg:col-span-7`}>
              <span className={`${eyebrow} text-[#4d6700]`}>Send Us a Message</span>
              <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b]">
                How Can We Help?
              </h2>
              <p className="mt-space-sm text-[13px] text-[#6b6e70]">
                Send us your question. Our team will be happy to assist. We typically respond within 2 business hours.
              </p>

              {submittedMessage && (
                <div className="mt-space-md flex items-start gap-2 rounded-lg border border-[#b9f208]/40 bg-[#b9f208]/20 p-space-sm text-[13px] font-semibold text-[#151f00]">
                  <span className="material-symbols-outlined wq-compact text-[20px] text-[#4d6700]">check_circle</span>
                  <span>{submittedMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="mt-space-md flex items-start gap-2 rounded-lg bg-[#ffdad6] p-space-sm text-[13px] font-semibold text-[#93000a]">
                  <span className="material-symbols-outlined wq-compact text-[20px]">error</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-space-lg space-y-space-md">
                <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
                  <div>
                    <label className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Asad Farooq"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="asad@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0321-1234567"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>
                      City
                    </label>
                    <select
                      id="contact-city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Multan">Multan</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-inquiry" className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>
                    Subject
                  </label>
                  <select
                    id="contact-inquiry"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="Technical Sizing & Advice">Technical Sizing &amp; Load Advice</option>
                    <option value="Corporate / Fleet Bulk Orders">Corporate / Office Bulk Orders</option>
                    <option value="Warranty & Service Diagnostic">Warranty &amp; Service Diagnostics</option>
                    <option value="Dealership & Distribution">Dealership &amp; Distribution Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className={`${eyebrow} mb-1.5 block text-[#191c1b]`}>Your Message / Appliance List *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your appliances (e.g. 1 inverter fridge, 2 ceiling fans, 1 laptop) or your inquiry details..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#bcf511] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <span className="material-symbols-outlined wq-compact text-[18px]">send</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="space-y-space-md lg:col-span-5">
              <div className={card}>
                <span className={`${eyebrow} text-[#4d6700]`}>Find WATTQILA</span>
                <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b]">
                  We&apos;d be happy to help you with your power needs.
                </h2>
                <div className="mt-space-lg space-y-space-md">
                  <div className="flex items-start gap-space-sm rounded-lg bg-[#f3f4f1] p-space-md">
                    <span className="material-symbols-outlined text-[20px] text-[#4d6700]">store</span>
                    <div>
                      <p className="text-[13px] font-semibold text-[#191c1b]">Flagship Presence</p>
                      <p className="mt-1 text-[13px] leading-5 text-[#44474a]">
                        Shahrah-e-Faisal / Clifton Center, Suite 402, Business Avenue, Main Shahrah-e-Faisal, Karachi.
                      </p>
                      <p className="mt-1 text-[12px] font-semibold text-[#151f00]">+92 21 3456 7890 • Mon–Sat, 9am–7pm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-sm rounded-lg bg-[#f3f4f1] p-space-md">
                    <span className="material-symbols-outlined text-[20px] text-[#4d6700]">precision_manufacturing</span>
                    <div>
                      <p className="text-[13px] font-semibold text-[#191c1b]">Lahore Service Hub</p>
                      <p className="mt-1 text-[13px] leading-5 text-[#44474a]">
                        Gulberg III / MM Alam Road, Plaza 14-B, Near Mini Market, Gulberg III, Lahore.
                      </p>
                      <p className="mt-1 text-[12px] font-semibold text-[#151f00]">+92 42 3578 9012 • Mon–Sat, 9am–7pm</p>
                    </div>
                  </div>
                </div>
                <p className="mt-space-md inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
                  <span className="material-symbols-outlined wq-compact text-[16px]">local_shipping</span>
                  Same-Day Dispatch &amp; Pickup in Karachi
                </p>
              </div>

              <div className="rounded-xl border border-[#c5c6ca]/30 bg-[#edeeeb] p-space-lg">
                <p className={`${eyebrow} text-[#6b6e70]`}>Operational Schedule</p>
                <p className="mt-space-xs text-[15px] font-semibold text-[#191c1b]">Monday to Saturday: 9:00 AM – 7:00 PM PKT</p>
                <p className="mt-1 text-[13px] text-[#44474a]">Closed on Sundays for system recalibration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick help */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <span className={`${eyebrow} text-[#4d6700]`}>Quick Help</span>
          <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
            Before You Contact Us
          </h2>
          <p className="mt-space-sm text-[15px] leading-6 text-[#44474a]">
            Quick answers to common questions about power stations and orders.
          </p>
          <div className="mt-space-lg grid grid-cols-1 gap-space-sm md:grid-cols-2">
            {faqs.map((faq, index) => (
              <details key={faq.q} className="group rounded-xl border border-[#c5c6ca]/30 bg-white p-space-md">
                <summary className="flex cursor-pointer list-none items-start gap-space-sm text-[15px] font-semibold text-[#191c1b]">
                  <span className="text-[11px] font-bold text-[#4d6700]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{faq.q}</span>
                  <span className="material-symbols-outlined wq-compact text-[20px] text-[#6b6e70] transition-transform group-open:rotate-180">
                    expand_more
                  </span>
                </summary>
                <p className="mt-space-sm pl-7 text-[13px] leading-5 text-[#44474a]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] px-margin-mobile py-space-xl md:px-margin">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-space-lg rounded-xl bg-[#17191b] p-space-lg text-white shadow-xl md:flex-row md:items-center md:p-12">
          <div>
            <span className={`${eyebrow} text-[#bcf511]`}>Let&apos;s Find the Right Power for You</span>
            <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] md:text-[44px] md:leading-[52px]">
              Tell us what you need to keep running.
            </h2>
            <p className="mt-space-sm max-w-xl text-[15px] leading-6 text-[#d9dad7]">
              We&apos;ll help you explore your options.
            </p>
          </div>
          <a
            href="https://wa.me/923138869009"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-2.5 text-[14px] font-semibold text-[#151f00]"
          >
            <span className="material-symbols-outlined wq-compact text-[18px]">chat</span>
            Talk to Our Team on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
