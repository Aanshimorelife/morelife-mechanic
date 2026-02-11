import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Car, Settings, Shield, Wrench, Sparkles, Battery } from 'lucide-react'

const relatedServices = [
  {
    title: "Car Audio System Installation",
    description: "Premium car audio systems with professional installation and tuning",
    icon: <Settings className="h-8 w-8 text-primary" />,
    features: ["JBL, Sony, Pioneer", "Expert Tuning", "Warranty Included"],
    link: "/car-audio-installation"
  },
  {
    title: "Car Detailing & Ceramic Coating",
    description: "Professional car cleaning, polishing, and ceramic coating services",
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    features: ["Paint Protection", "Interior Deep Clean", "Ceramic Coating"],
    link: "/car-detailing-ceramic-coating"
  },
  {
    title: "Car AC Service & Repair",
    description: "Complete car AC maintenance, gas refill, and repair services",
    icon: <Car className="h-8 w-8 text-primary" />,
    features: ["AC Gas Refill", "Compressor Repair", "Full System Check"],
    link: "/car-ac-service-repair"
  },
  {
    title: "Car Battery Replacement",
    description: "Genuine car batteries with doorstep installation and warranty",
    icon: <Battery className="h-8 w-8 text-primary" />,
    features: ["Doorstep Service", "Warranty Included", "Old Battery Pickup"],
    link: "/car-battery-replacement"
  },
  {
    title: "Car Insurance & Claims",
    description: "Best car insurance plans and claim assistance services",
    icon: <Shield className="h-8 w-8 text-primary" />,
    features: ["Instant Quotes", "Claim Support", "Cashless Garages"],
    link: "/car-insurance-claims"
  },
  {
    title: "Car Periodic Service",
    description: "Complete car servicing with genuine parts and expert mechanics",
    icon: <Wrench className="h-8 w-8 text-primary" />,
    features: ["Genuine Parts", "Expert Mechanics", "Service Warranty"],
    link: "/car-periodic-service"
  }
]

export default function RelatedServices() {
  return (
    <section className="py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">Related Automotive Services</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore our comprehensive range of automotive services designed to keep your car in perfect condition
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedServices.map((service, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <Link href={service.link}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
                <Link href="#get-in-touch-form">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Book Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center mt-10">
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-4">Need Help Choosing the Right Service?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our automotive experts can help you select the perfect service based on your car's needs and your budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#get-in-touch-form">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Consult Our Experts
              </Button>
            </Link>
            <Link href="tel:+911800123456">
              <Button size="lg" variant="outline">
                Call Now: +91 1800 123 456
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}