import { Badge } from "@/components/ui/badge"
import { Clock, Shield, Truck, Users, CheckCircle } from 'lucide-react'

export default function MetaInfo() {
  const features = [
    {
      icon: <Truck className="h-4 w-4" />,
      text: "Fast Delivery",
      color: "bg-blue-100 text-blue-800"
    },
    {
      icon: <Shield className="h-4 w-4" />,
      text: "Genuine Products",
      color: "bg-green-100 text-green-800"
    },
    {
      icon: <Users className="h-4 w-4" />,
      text: "Expert Installers",
      color: "bg-purple-100 text-purple-800"
    },
    {
      icon: <Clock className="h-4 w-4" />,
      text: "24/7 Support",
      color: "bg-orange-100 text-orange-800"
    }
  ]

  return (
    <div className="space-y-4 mb-6">
      {/* Feature Badges */}
      <div className="flex flex-wrap gap-2">
        {features.map((feature, index) => (
          <Badge key={index} variant="secondary" className={`${feature.color} border-0`}>
            {feature.icon}
            <span className="ml-1">{feature.text}</span>
          </Badge>
        ))}
      </div>

      {/* Trust Indicators */}
      <div className="flex items-center space-x-4 text-sm text-gray-600">
        <div className="flex items-center">
          <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
          <span>5000+ Happy Customers</span>
        </div>
        <div className="flex items-center">
          <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
          <span>50+ Cities</span>
        </div>
        <div className="flex items-center">
          <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
          <span>4.8★ Rating</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">24-48h</div>
          <div className="text-xs text-gray-600">Avg. Installation Time</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">1000+</div>
          <div className="text-xs text-gray-600">Car Models Supported</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">50+</div>
          <div className="text-xs text-gray-600">Verified Brands</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">12M</div>
          <div className="text-xs text-gray-600">Warranty</div>
        </div>
      </div>
    </div>
  )
}