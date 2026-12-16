import React from "react";

const stats = [
  { id: 1, value: "50+", label: "Partner Hotels" },
  { id: 2, value: "12K+", label: "Happy Guests" },
  { id: 3, value: "4.8/5", label: "Average Rating" },
  { id: 4, value: "24/7", label: "Guest Support" },
];

const values = [
  {
    id: 1,
    step: "01",
    title: "Curated Stays",
    description:
      "Every property and room type is reviewed for comfort, cleanliness, and accurate details before appearing on our platform.",
  },
  {
    id: 2,
    step: "02",
    title: "Transparent Pricing",
    description:
      "Clear nightly rates and straightforward amenities with no hidden surprises when you confirm your reservation.",
  },
  {
    id: 3,
    step: "03",
    title: "Fast & Simple Booking",
    description:
      "Browse rooms, compare options, and complete your stay request in just a few clicks from any device.",
  },
];

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 mt-60">
      {/* Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-800">
            About Us
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
            Making Hotel Discovery & Room Booking Effortless
          </h1>
          <p className="text-gray-600 mt-4 leading-relaxed">
            We built this platform to connect travelers with comfortable, well-equipped hotels across key destinations. Whether you are planning a quick business trip, a weekend getaway, or an extended family stay, our goal is to help you find the right room at the right price.
          </p>
          <p className="text-gray-600 mt-3 leading-relaxed">
            From clear room specifications and honest amenities lists to smooth reservation management, everything is designed around simplicity and trust.
          </p>
        </div>

        {/* Highlight Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider main-text">
              Our Mission
            </p>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              Comfort, Clarity, and Peace of Mind in Every Stay
            </h2>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Travelers shouldn&apos;t have to guess what a room includes. We focus on clear photos, verified room types, and responsive support before, during, and after check-in.
            </p>

            <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Verified Stays</span>
              <span className="font-semibold text-gray-800">Since 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm"
          >
            <p className="text-2xl md:text-3xl font-bold text-[#e89755]">
              {stat.value}
            </p>
            <p className="text-xs md:text-sm text-gray-600 mt-1 font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Core Values / Why Choose Us */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Why Book With Us</h2>
          <p className="text-sm text-gray-600 mt-1">
            Three simple principles behind every hotel and room listed on the site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition"
            >
              <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-amber-50 text-[#e89755]">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mt-4">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}