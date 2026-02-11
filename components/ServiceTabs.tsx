import { ArrowRight, Info, MessageCircle, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function ServiceTabs() {
  const services = [
    { title: "Car Accessories near me", slug: "car-accessories", desc: "Trending accessories to keep your car running smoothly.", icon: "https://cdn-icons-png.flaticon.com/512/1048/1048966.png" },
    { title: "Car Wash near me", slug: "car-wash", desc: "Interior & exterior cleaning at affordable prices.", icon: "https://cdn-icons-png.flaticon.com/512/2966/2966341.png" },
    { title: "Puncture shop near me", slug: "puncture-shop", desc: "Quick puncture repair and tire service.", icon: "https://cdn-icons-png.flaticon.com/512/10203/10203525.png" },
    { title: "Car Workshop Near me", slug: "car-workshop", desc: "Reliable auto repairs and scheduled servicing.", icon: "https://cdn-icons-png.flaticon.com/512/3067/3067260.png" },
    { title: "Car repair near me", slug: "car-repair", desc: "Comprehensive auto repairs and professional servicing.", icon: "https://cdn-icons-png.flaticon.com/512/4405/4405520.png" },
    { title: "Car service near me", slug: "car-service", desc: "Professional car maintenance and expert mechanical repairs.", icon: "https://cdn-icons-png.flaticon.com/512/3209/3209144.png" },
    { title: "Car Ac repair near me", slug: "car-ac-repair", desc: "Expert cooling system diagnostics and fast AC gas recharging.", icon: "https://cdn-icons-png.flaticon.com/512/911/911477.png" },
    { title: "Towing service near me", slug: "towing-service", desc: "Fast 24/7 roadside recovery and secure vehicle towing.", icon: "https://cdn-icons-png.flaticon.com/512/2618/2618256.png" },
    { title: "Automotive shops near me", slug: "automotive-shops", desc: "Expert repairs and maintenance for all vehicle makes.", icon: "https://cdn-icons-png.flaticon.com/512/2311/2311394.png" },
    { title: "Car electrican near me", slug: "car-electrician", desc: "Expert electrical repairs for car wiring and systems.", icon: "https://cdn-icons-png.flaticon.com/512/2906/2906206.png" },
    { title: "Denting painting near me", slug: "denting-painting", desc: "Scratch removal, dent repair & full body paint.", icon: "https://cdn-icons-png.flaticon.com/512/10046/10046314.png" },
    { title: "Car decors near me", slug: "car-decors", desc: "Seat covers, music systems, lighting & more.", icon: "https://cdn-icons-png.flaticon.com/512/3202/3202926.png" },
    { title: "Car mechanic near me", slug: "car-mechanic", desc: "Expert mechanical repairs for all car types.", icon: "https://cdn-icons-png.flaticon.com/512/3067/3067568.png" },
    { title: "Car garage near me", slug: "car-garage", desc: "Full-service auto repair and maintenance.", icon: "https://cdn-icons-png.flaticon.com/512/2555/2555013.png" },
    { title: "Wheel alignment near me", slug: "wheel-alignment", desc: "Precision wheel alignment & balancing services.", icon: "https://cdn-icons-png.flaticon.com/512/2555/2555122.png" },
    { title: "Car Spare parts Near me", slug: "car-spare-parts", desc: "Quality auto parts for all makes and models.", icon: "https://cdn-icons-png.flaticon.com/512/833/833621.png" },
    { title: "Car Detailing near me", slug: "car-detailing", desc: "Professional deep cleaning and paint protection.", icon: "https://cdn-icons-png.flaticon.com/512/2966/2966333.png" },
    { title: "Car Painting Near me", slug: "car-painting", desc: "Professional car painting and touch-up services.", icon: "https://cdn-icons-png.flaticon.com/512/3012/3012242.png" },
    { title: "Car Modification near me", slug: "car-modification", desc: "Custom car modifications and performance upgrades.", icon: "https://cdn-icons-png.flaticon.com/512/10203/10203504.png" },
    { title: "Car Battery near me", slug: "car-battery", desc: "Battery replacement, jumpstart & diagnostics.", icon: "https://cdn-icons-png.flaticon.com/512/3131/3131804.png" },
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
          Car Services Available Near You
        </h2>
        <p className="text-slate-600 max-w-3xl mb-12">
          Explore trusted mechanics and car care workshops near you with instant booking and support.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-6">
          {services.map((service, index) => {
            const isLastTwo = index >= 18

            return (
              <div
                key={index}
                className={`
                  group flex flex-col justify-between rounded-2xl p-6 border border-slate-200 bg-white 
                  hover:border-purple-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1
                  col-span-1 md:col-span-4 lg:col-span-4
                  ${isLastTwo ? "lg:col-span-6 md:col-span-4" : ""}
                `}
              >
                <div>
                  <div className="w-14 h-14 mb-5 flex items-center justify-center rounded-xl bg-purple-50 group-hover:bg-purple-600 transition-all">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-8 h-8 object-contain transition-all group-hover:brightness-0 group-hover:invert"
                    />
                  </div>

                  <h3 className="text-md font-bold text-slate-900 mb-2 group-hover:text-purple-600">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-100">
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex items-center gap-1 text-[9px] font-bold text-slate-600 hover:text-purple-700 uppercase tracking-tighter transition"
                  >
                    <Info size={12} /> Learn More
                  </Link>

                  <div className="flex items-center gap-2">
                    <a
                      href="https://wa.me/919999999999"
                      target="_blank"
                      className="flex items-center gap-1 text-[9px] font-semibold text-green-600 hover:text-green-700 bg-green-50 px-2 py-1 rounded-full transition whitespace-nowrap"
                    >
                      <MessageCircle size={12} fill="currentColor" />
                      WhatsApp
                    </a>

                    <button className="flex items-center gap-1 text-[9px] font-semibold text-purple-600 hover:text-purple-700 bg-purple-50 px-2 py-1 rounded-full transition whitespace-nowrap">
                      <HelpCircle size={12} />
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
