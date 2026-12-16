import React from "react";
import testimonial_1 from "../assets/testimonial_1.jpg";
import testimonial_2 from "../assets/testimonial_2.png";
import testimonial_3 from "../assets/testimonial_3.jpg";
import { FaStar } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Emma Rodriguez",
      address: "Barcelona, Spain",
      image: testimonial_1,
      rating: 5,
      review:
        "I've tried different hotel apps, but none matched the personal touch and attention to detail this service offers. Their handpicked hotel list is truly exceptional.",
    },
    {
      id: 2,
      name: "Liam Carter",
      address: "London, UK",
      image: testimonial_2,
      rating: 5,
      review:
        "Booking a last-minute business trip used to be stressful, but everything here was fast, transparent, and seamless. The hotel recommendations fit my schedule and budget perfectly.",
    },
    {
      id: 3,
      name: "Nadia Mansour",
      address: "Cairo, Egypt",
      image: testimonial_3,
      rating: 4,
      review:
        "Great customer support and clear pricing with no surprise fees at check-in. We had a comfortable stay and will definitely use this platform for future trips.",
    },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="main-text font-bold text-3xl">What Our Guests Say</h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto mt-2">
          Real experiences from real travelers. Discover why people love booking
          with us.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white p-6 rounded-xl shadow-md text-left hover:shadow-lg transition"
            >
              {/* الصورة على الشمال وجنبها الاسم وتحته العنوان */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                  src={test.image}
                  alt={test.name}
                />

                <div>
                  <h4 className="main-text font-semibold">{test.name}</h4>
                  <p className="text-gray-500 text-sm">{test.address}</p>
                </div>
              </div>

              {/* التقييم من الشمال */}
              <div className="flex items-center text-yellow-400 mb-3 gap-1">
                {Array.from({ length: test.rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* الريفيو يبدأ من الشمال */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {test.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}