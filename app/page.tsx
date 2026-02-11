import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import ServiceTabs from "@/components/ServiceTabs"
import StickySearch from "@/components/StickySearch"
import HowItWorks from "@/components/HowItWorks"
import WhyChooseUs from "@/components/WhyChooseUs"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Page Content */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* LEFT: Services */}
            <div className="lg:col-span-8">
              <ServiceTabs />
              <HowItWorks />
              <WhyChooseUs/>
            </div>

            {/* RIGHT: Sticky Search */}
            <div className="lg:col-span-4">
              <StickySearch />
              
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
