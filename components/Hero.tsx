"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Hero() {
  const router = useRouter()
  const [city, setCity] = useState("")

  const handleSearch = () => {
    if (!city.trim()) return
    router.push(`/city/${city.toLowerCase()}`)
  }

  return (
    <section className="relative z-0 min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white w-full">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
          Find Trusted Car Services for a{" "}
          <span className="text-brandPurple drop-shadow-sm">
            Better, Safer Drive
          </span>
        </h1>

        {/* Search Box */}
        <div
          className="
            mt-8 relative overflow-hidden rounded-xl p-4 max-w-2xl
            bg-white/15
            backdrop-blur-2xl
            border border-white/30
            shadow-xl shadow-black/30
          "
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Service Select */}
            <select className="bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/30">
              <option className="text-black">Car Accessories near me</option>
              <option className="text-black">Car Wash near me</option>
              <option className="text-black">Car Workshop Near me</option>
              <option className="text-black">Puncture shop near me</option>
              <option className="text-black">Car repair near me</option>
              <option className="text-black">Car service near me</option>
              <option className="text-black">Car Ac repair near me</option>
              <option className="text-black">Towing service near me</option>
              <option className="text-black">Automotive shops near me</option>
              <option className="text-black">Car electrician near me</option>
              <option className="text-black">Denting painting near me</option>
              <option className="text-black">Car decors near me</option>
              <option className="text-black">Car mechanic near me</option>
              <option className="text-black">Car garage near me</option>
              <option className="text-black">Wheel alignment near me</option>
              <option className="text-black">Car Spare parts near me</option>
              <option className="text-black">Car Detailing near me</option>
              <option className="text-black">Car Painting near me</option>
              <option className="text-black">Car Modification near me</option>
              <option className="text-black">Car Battery near me</option>
            </select>

            {/* CTA */}
            <button
              onClick={handleSearch}
              className="bg-white text-black hover:bg-gray-100 transition rounded-xl px-6 py-3 font-semibold shadow-lg"
            >
              Search Services
            </button>
          </div>

          {/* Service Tags */}
          <div className="flex flex-wrap gap-3 mt-6">
            {["Car Servicing", "Emergency Assistance"].map((item) => (
              <span
                key={item}
                className="px-4 py-2 text-sm rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/25 transition cursor-pointer"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Helper Text */}
          <p className="mt-4 text-sm text-gray-300">
            Verified mechanics, workshops, and roadside assistance near you.
          </p>
        </div>

        {/* 🔥 MOVING PILLS SECTION (ADDED AFTER SEARCH BOX) */}
        <div className="relative mt-10 overflow-hidden">
          <div className="flex gap-3 w-max flex-nowrap animate-horizontal-scroll">
            {[
              "Car Accessories",
              "Car Repair",
              "Car Servicing",
              "Car Wash",
              "Battery Service",
              "Wheel Alignment",
              "Car Detailing",
              "Towing Service",
            ].map((item, index) => (
              <span
                key={index}
                className="px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm whitespace-nowrap"
              >
                {item}
              </span>
            ))}

            {/* duplicate for smooth infinite scroll */}
            {[
              "Car Accessories",
              "Car Repair",
              "Car Servicing",
              "Car Wash",
              "Battery Service",
              "Wheel Alignment",
              "Car Detailing",
              "Towing Service",
            ].map((item, index) => (
              <span
                key={`dup-${index}`}
                className="px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
