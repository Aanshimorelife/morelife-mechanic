import { Badge } from "@/components/ui/badge"
import { Hash, Youtube, Search } from 'lucide-react'

interface PopularTagsProps {
  seoTags: string[]
  ytTags: string[]
}

export default function PopularTags({ seoTags, ytTags }: PopularTagsProps) {
  return (
    <div className="space-y-6 mt-8">
      {/* SEO Tags Section */}
      <div>
        <div className="flex items-center mb-3">
          <Search className="h-5 w-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-bold text-gray-800">Popular Search Keywords</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {seoTags.map((tag, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="bg-white hover:bg-gray-50 cursor-pointer"
            >
              <Hash className="h-3 w-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* YouTube Tags Section */}
      <div>
        <div className="flex items-center mb-3">
          <Youtube className="h-5 w-5 text-red-600 mr-2" />
          <h3 className="text-lg font-bold text-gray-800">YouTube Video Tags</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {ytTags.map((tag, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 cursor-pointer"
            >
              #{tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Related Services */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3">People Also Search For</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Car Audio System Installation",
            "Premium Car Seat Covers",
            "LED Headlight Upgrade",
            "Car Dashboard Camera",
            "Car Parking Sensors",
            "Car Alloy Wheels",
            "Car Ceramic Coating",
            "Car Window Tinting",
            "Car Roof Rails Installation",
            "Car GPS Navigation System"
          ].map((service, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className="cursor-pointer hover:bg-primary/20"
            >
              {service}
            </Badge>
          ))}
        </div>
      </div>

      {/* Location Tags */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3">Popular Service Locations</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Car Accessories Delhi",
            "Car Accessories Mumbai",
            "Car Accessories Bangalore",
            "Car Accessories Hyderabad",
            "Car Accessories Chennai",
            "Car Accessories Pune",
            "Car Accessories Kolkata",
            "Car Accessories Ahmedabad"
          ].map((location, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer"
            >
              📍 {location}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}