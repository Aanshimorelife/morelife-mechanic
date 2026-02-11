import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, PlayCircle, Phone, MessageSquare } from 'lucide-react'
import Link from "next/link"

interface ServiceCTAProps {
  serviceName: string
  videoUrl?: string
  ctaPoints: string[]
  isShort?: boolean
}

export default function ServiceCTA({ 
  serviceName, 
  videoUrl, 
  ctaPoints, 
  isShort = false 
}: ServiceCTAProps) {
  return (
    <section className="py-12 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl mb-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Ready to Upgrade Your Car with {serviceName}?
            </h2>
            
            <div className="space-y-4 mb-6">
              {ctaPoints.map((point, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg">{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <Link href="#get-in-touch-form">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  <Phone className="mr-2 h-5 w-5" /> Get Free Quote
                </Button>
              </Link>
              <Link href="https://wa.me/919876543210">
                <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <MessageSquare className="mr-2 h-5 w-5" /> WhatsApp
                </Button>
              </Link>
            </div>

            {!isShort && (
              <div className="text-sm text-gray-600">
                <p>✅ No hidden charges</p>
                <p>✅ Free consultation</p>
                <p>✅ 24-48 hour response time</p>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div>
            {videoUrl ? (
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl">
                <iframe
                  src={videoUrl}
                  title={`${serviceName} Demo`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <Card className="border-2 border-primary/20 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-center">What You Get</h3>
                  
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-bold text-blue-800 mb-2">For All Packages</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                          Genuine brand accessories
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                          Professional installation
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                          Warranty support
                        </li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-bold text-green-800 mb-2">Additional Benefits</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          Free car inspection
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          Expert recommendations
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          After-sales support
                        </li>
                      </ul>
                    </div>

                    <div className="text-center">
                      <Link href="#get-in-touch-form">
                        <Button className="w-full">
                          Schedule Free Consultation
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}