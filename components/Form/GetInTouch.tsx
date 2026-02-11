"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { Phone, Mail, User, MessageSquare, Car, CheckCircle } from 'lucide-react'

interface GetInTouchFormProps {
  formTitle?: string
  showCarDetails?: boolean
}

export default function GetInTouchForm({ 
  formTitle = "Get In Touch With Us", 
  showCarDetails = true 
}: GetInTouchFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    carBrand: "",
    carModel: "",
    city: "",
    requirements: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        carBrand: "",
        carModel: "",
        city: "",
        requirements: ""
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const carBrands = [
    "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Honda", "Toyota",
    "Kia", "Skoda", "Volkswagen", "Renault", "Nissan", "MG Motor",
    "Jeep", "Citroen", "BMW", "Mercedes-Benz", "Audi", "Other"
  ]

  const cities = [
    "Delhi", "Mumbai", "Bengaluru", "Chennai", "Hyderabad", "Pune",
    "Kolkata", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Other"
  ]

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
        <h3 className="text-xl font-bold text-green-700 mb-2">Thank You!</h3>
        <p className="text-green-600 text-sm">We'll contact you within 24 hours.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-900">{formTitle}</h3>
        <p className="text-gray-600 text-sm mt-1">Get a personalized quote in minutes</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700">Full Name *</label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="h-9 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700">Phone *</label>
            <Input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
              className="h-9 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Email Address *</label>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
            className="h-9 text-sm"
          />
        </div>

        {showCarDetails && (
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">Car Brand</label>
              <Select
                value={formData.carBrand}
                onValueChange={(value) => setFormData({ ...formData, carBrand: value })}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="Select Brand" />
                </SelectTrigger>
                <SelectContent>
                  {carBrands.map((brand) => (
                    <SelectItem key={brand} value={brand} className="text-sm">
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">City</label>
              <Select
                value={formData.city}
                onValueChange={(value) => setFormData({ ...formData, city: value })}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="Select City" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city} className="text-sm">
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Requirements</label>
          <Textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            placeholder="Tell us what you need (seat covers, audio, etc.)"
            rows={2}
            className="text-sm min-h-[60px]"
          />
        </div>

        <Button type="submit" className="w-full h-9 bg-purple-700 hover:bg-purple-800 text-white text-sm">
        Contact Now
        </Button>

        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Need help? <a href="tel:+911800123456" className="text-purple-700 hover:underline font-medium">Call: +91 1800 123 456</a>
          </p>
        </div>
      </form>
    </div>
  )
}