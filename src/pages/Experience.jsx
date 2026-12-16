import React, { useState } from "react";

const experiences = [
  {
    id: 1,
    badge: "Relaxation",
    title: "Rooftop Pool & Sunset Lounge",
    description:
      "Unwind after a long day with panoramic views, comfortable loungers, and a calm evening atmosphere.",
    tag: "Daily Access",
    duration: "08:00 AM – 10:00 PM",
    highlights: ["Panoramic view", "Loungers & towels", "Evening ambiance"],
  },
  {
    id: 2,
    badge: "Dining",
    title: "Signature Breakfast & Local Flavors",
    description:
      "Start your morning with fresh pastries, hot beverages, and a curated selection of regional specialties.",
    tag: "07:00 AM – 11:00 AM",
    duration: "Morning Buffet",
    highlights: ["Fresh bakery", "Specialty coffee", "Local dishes"],
  },
  {
    id: 3,
    badge: "Convenience",
    title: "Seamless Check-In & Airport Transfers",
    description:
      "Smooth arrival arrangements and round-the-clock guest assistance so your stay feels effortless from minute one.",
    tag: "24/7 Support",
    duration: "On-Request",
    highlights: ["Fast check-in", "Airport pickup", "Concierge desk"],
  },
  {
    id: 4,
    badge: "Work & Stay",
    title: "High-Speed Fiber & Quiet Workspaces",
    description:
      "Reliable connectivity and bright corners suited for quick calls, remote work, or planning your next trip.",
    tag: "Complimentary",
    duration: "24/7 Access",
    highlights: ["High-speed Wi-Fi", "Power outlets", "Quiet seating"],
  },
  {
    id: 5,
    badge: "Relaxation",
    title: "Spa & Steam Recovery Session",
    description:
      "Recharge tired muscles with soothing steam rooms and calm wellness spaces built for post-travel rest.",
    tag: "By Reservation",
    duration: "45–60 Mins",
    highlights: ["Steam room", "Calm lounge", "Wellness focus"],
  },
  {
    id: 6,
    badge: "Dining",
    title: "Lobby Cafe & Evening Refreshments",
    description:
      "Enjoy light bites, freshly brewed drinks, and a relaxed spot to meet friends or unwind after exploring.",
    tag: "Open Until 12 AM",
    duration: "All Day",
    highlights: ["Light snacks", "Cold & hot drinks", "Cozy seating"],
  },
];

const categories = ["All", "Relaxation", "Dining", "Convenience", "Work & Stay"];

export default function Experience() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredExperiences =
    selectedCategory === "All"
      ? experiences
      : experiences.filter((item) => item.badge === selectedCategory);

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 mt-60">
      {/* Header + Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-800">
            Guest Experiences
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mt-3">
            Curated Moments During Your Stay
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Thoughtful details and everyday comforts designed to make every booking feel welcoming and stress-free.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? "bg-[#e89755] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Experiences Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperiences.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                  {item.badge}
                </span>
                <span className="text-xs text-gray-400">{item.tag}</span>
              </div>

              <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#e89755] transition">
                {item.title}
              </h2>

              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {item.description}
              </p>

              <ul className="mt-4 space-y-1.5">
                {item.highlights.map((point, index) => (
                  <li key={index} className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e89755]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-gray-500">
              <span>{item.duration}</span>
              <span className="main-text font-semibold">Included Experience →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Summary Banner */}
      <div className="mt-12 rounded-2xl border border-amber-200/70 bg-amber-50/60 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Planning a longer stay or group booking?
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Most listed experiences are available to guests throughout their stay, with flexible timings to match your schedule.
          </p>
        </div>

        <span className="inline-flex items-center px-4 py-2 rounded-xl bg-[#e89755] text-white text-sm font-medium shrink-0">
          Ready for Guests
        </span>
      </div>
    </section>
  );
}