import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  CheckCircle,
  Star,
  Shield,
  Zap,
  Users,
  FileCheck,
  Package,
  Truck,
  Wrench,
  Home,
  Store,
  MapPin,
  Car,
  Headphones,
  Settings,
  Clock,
  FileText,
  ChevronRight,
  ShieldCheck,
  Award,
  ThumbsUp,
  HelpCircle
} from 'lucide-react'
import GetInTouchForm from '@/components/Form/GetInTouch';
import ServiceCTA from '@/components/ServicePage/ServiceCTA';
import MetaInfo from '@/components/MetaInfo';
import PopularTags from '@/components/PopularTags';
import RelatedServices from "@/components/RelatedServices";
import { Metadata } from 'next'
import Link from "next/link"

export const metadata: Metadata = {
  title: 'Car Accessories Near Me | Buy & Install Premium Car Accessories Anywhere in India',
  description: 'Buy genuine car accessories with fast delivery & professional installation across India. Seat covers, car audio, mats, GPS, lights & more. Pan-India service available.',
  keywords: 'car accessories near me, buy car accessories online India, car seat covers, car audio systems, car accessories installation, car mats, GPS car accessories, LED headlights, dash cams',
  openGraph: {
    title: 'Car Accessories Near Me | Buy & Install Premium Car Accessories Anywhere in India',
    description: 'Buy genuine car accessories with fast delivery & professional installation across India. Seat covers, car audio, mats, GPS, lights & more.',
    url: 'https://morelifemechanic.com/car-accessories-near-me',
    siteName: 'MoreLife Mechanic',
    images: [
      {
        url: 'https://morelifemechanic.com/images/car-accessories-near-me.jpg',
        width: 1200,
        height: 630,
        alt: 'Car Accessories Near Me - MoreLife Mechanic',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Accessories Near Me | Buy & Install Premium Car Accessories Anywhere in India',
    description: 'Buy genuine car accessories with fast delivery & professional installation across India.',
    images: ['https://morelifemechanic.com/images/car-accessories-near-me.jpg'],
  },
  alternates: {
    canonical: `https://morelifemechanic.com/car-accessories-near-me`,
  }
}

export default function CarAccessoriesNearMe() {

  const serviceName = "Car Accessories Near Me";
  const videoUrl = "https://www.youtube.com/embed/demo-car-accessories";
  const ctaPoints = [
    "Pan-India Delivery & Installation",
    "Genuine Branded Products",
    "Professional Installation Support",
    "Doorstep Service Available"
  ];

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema)
        }}
      />

{/* Hero Section with navbar background */}
<section className="pt-24 pb-8 max-w-7xl mx-auto px-4 relative">
  {/* Dark background strip for navbar area */}
  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 -z-10"></div>
  
  {/* Main white content area */}
  <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 relative">
    <div className="flex flex-col md:flex-row md:space-x-12 items-center justify-center">
      {/* Left Column */}
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold mb-6 leading-tight text-gray-900">
          Car Accessories Near Me — Buy & Install Premium Car Accessories Anywhere in India
        </h1>
      
        <p className="text-lg text-gray-700 mb-4">
          <strong className="text-gray-900">Looking for Car Accessories Near You?</strong> Get genuine products with fast delivery and professional installation anywhere in India.
        </p>
        <p className="text-lg text-gray-700 mb-4">
          Discover high-quality <strong className="text-gray-900">car seat covers, car audio systems, floor mats, GPS devices, lights, cameras, and car care products</strong> with fast delivery and professional installation across major Indian cities.
        </p>
        <div className="bg-purple-50 p-4 rounded-lg mb-4 border border-purple-200">
          <p className="text-lg font-semibold text-purple-700">
            <Shield className="inline mr-2 h-5 w-5" />
            Trusted Automotive Experts & Professional Installers Across India
          </p>
        </div>
        <div className="flex flex-wrap gap-4 mt-6">
          <Link href="#get-in-touch-form">
            <Button className="bg-purple-700 hover:bg-purple-800 hover:cursor-pointer text-white">
               Request a Callback
            </Button>
          </Link>
          <Link href="#get-in-touch-form">
            <Button variant="outline" className="border-gray-300 hover:border-purple-700 hover:text-purple-700 hover:cursor-pointer">
               Book Accessories Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Right Column */}
      <div
        id="get-in-touch-form"
        className="md:w-1/3 mt-10 md:mt-0 flex justify-center"
      >
        <GetInTouchForm />
      </div>
    </div>
  </div>
</section>

<main className="max-w-6xl mx-auto px-4 py-8">


  {/* Pan-India Service Overview */}
  <section id="overview" className="mb-12 scroll-mt-20"> {/* Added scroll-mt-20 */}
    <h2 className="text-3xl font-bold mb-6 text-gray-900">PAN-INDIA SERVICE OVERVIEW & AVAILABILITY</h2>
    <div className="space-y-4 text-lg text-gray-700">
      <p>
        MoreLife Mechanic is a pan-India automotive service platform offering <strong>car accessories near you</strong> with delivery and professional installation support. When you search for <em>"car accessories near me"</em>, our system connects you with the <strong>nearest verified seller or installer</strong> in your city.
      </p>
      <p>
        You can choose <strong>home delivery</strong>, <strong>store visit</strong>, or <strong>doorstep installation</strong> depending on product and location. Our network covers <strong>metro cities, tier-2 cities, and fast-growing urban areas</strong>, ensuring genuine products, correct fitment, and reliable service for Indian car owners.
      </p>
    </div>
  </section>
          {/* Cities We Serve - Horizontal Scroll Layout */}
<section id="cities" className="mb-12">
  <h2 className="text-3xl font-bold mb-6 text-gray-900">CITIES WE CURRENTLY SERVE</h2>
  
  <div className="space-y-4">
    {citiesData.map((region, index) => (
      <div key={index} className="border border-gray-200 rounded-lg shadow-sm p-4">
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg flex items-center justify-center mr-3">
            <MapPin className="h-5 w-5 text-purple-700" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{region.region}</h3>
            <p className="text-sm text-gray-500">{region.cities.length} cities</p>
          </div>
        </div>
        
        <div className="overflow-x-auto pb-2">
          <div className="flex space-x-2 min-w-max">
            {region.cities.map((city, idx) => (
              <div 
                key={idx}
                className="inline-flex items-center whitespace-nowrap px-3 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                <MapPin className="h-3 w-3 mr-2 text-purple-600" />
                {city}
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
  
  <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
    <p className="text-lg text-gray-700">
      Services are available in these cities and nearby areas, and coverage is expanding regularly.
    </p>
  </div>
</section>

        {/* Why Car Accessories Are Essential */}
        <section id="why-essential" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">WHY CAR ACCESSORIES ARE ESSENTIAL</h2>
          <p className="text-lg text-gray-700 mb-6">
            Car accessories improve <strong>comfort, safety, protection, and personalization</strong>. Quality accessories enhance <strong>driving convenience</strong>, support <strong>road safety</strong>, protect your vehicle's <strong>interior and exterior</strong>, improve <strong>appearance</strong>, and help maintain <strong>resale value</strong>.
          </p>
          <div className="bg-gray-50 border border-gray-300 p-6 rounded-lg">
            <p className="text-lg font-semibold text-gray-900">
              ⚠️ Cheap, low-quality accessories often cause <strong>poor fitment, electrical issues, damage, and safety risks</strong>, which is why verified products and professional installation matter.
            </p>
          </div>
        </section>

        {/* Types of Car Accessories */}
<section id="types" className="mb-12">
  <h2 className="text-3xl font-bold mb-6 text-gray-900">TYPES OF CAR ACCESSORIES WE OFFER</h2>
  
  <p className="text-lg text-gray-700 mb-8">
    We provide a wide range of <em>car accessories</em>, carefully selected to meet diverse vehicle needs and enhance your driving experience.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {accessoryCategories.map((category, index) => (
      <div key={index} className="border border-gray-200 rounded-lg p-5 shadow-sm h-full flex flex-col">
        {/* Card Header */}
        <div className="mb-4 pb-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
          <p className="text-gray-600 text-sm">
            {index === 0 && "Ideal for interior customization and comfort enhancement for daily use."}
            {index === 1 && "Suitable for enhancing exterior appearance, protection, and visibility."}
            {index === 2 && "Designed for entertainment, navigation, and modern technology integration."}
            {index === 3 && "Perfect for emergency situations and maintaining vehicle condition."}
            {index === 4 && "Essential for preserving your car's appearance and protecting investment."}
          </p>
        </div>
        
        {/* Card Content */}
        <div className="flex-grow">
          <ul className="space-y-2">
            {category.items.map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-700">
                <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </div>
</section>

        {/* Popular Car Accessories */}
        <section id="popular" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">POPULAR CAR ACCESSORIES AVAILABLE</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularAccessories.map((category, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{category.category}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-700">{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-50 border border-gray-300 rounded-lg">
            <p className="text-lg text-gray-700">
              <strong>Note:</strong> This is a representative list. Availability depends on car model, variant, and city. You are connected to the nearest seller or installer for correct fitment.
            </p>
          </div>
        </section>

        {/* Top Brands */}
        <section id="brands" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">TOP CAR ACCESSORY BRANDS WE OFFER</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandsData.map((brandCategory, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{brandCategory.category}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2">
                    {brandCategory.brands.map((brand, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <Award className="h-4 w-4 text-purple-700 mr-2 flex-shrink-0 mt-1" />
                        <span>{brand}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg font-semibold text-gray-900">
              <ShieldCheck className="inline mr-2 h-5 w-5 text-purple-700" />
              We work only with established brands and authorized suppliers to ensure genuine products, reliable performance, and professional installation support across India.
            </p>
          </div>
        </section>

        {/* Why Choose MoreLife Mechanic */}
        <section id="why-choose" className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">WHY CHOOSE MORELIFE MECHANIC?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoosePoints.map((point, index) => (
              <Card key={index} className="h-full border border-gray-200 shadow-sm">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {point.icon}
                  </div>
                  <CardTitle className="text-xl mb-3 text-center text-gray-900">{point.title}</CardTitle>
                  <CardDescription className="text-center text-gray-700">{point.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Car Brands We Support */}
        <section id="car-brands" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">CAR BRANDS & MODELS WE SUPPORT</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {carBrands.map((brand, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{brand.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {brand.models.map((model, idx) => (
                      <Badge key={idx} variant="secondary" className="mb-1 bg-gray-100 text-gray-800 hover:bg-gray-200">
                        {model}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg text-gray-700">
              We support <strong>1000+ car variants across India</strong>. Accessories are selected based on <strong>model, variant, and year</strong> for correct fitment, safety, performance, and resale value.
            </p>
          </div>
        </section>

        {/* Comparison Section */}
        <section id="comparison" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">MoreLife Mechanic vs Local Shops & Online Marketplaces</h2>
          <Card className="border border-gray-200 shadow-sm">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-[250px] text-gray-900">Feature</TableHead>
                    <TableHead className="text-gray-900">MoreLife Mechanic</TableHead>
                    <TableHead className="text-gray-900">Local Shops & Marketplaces</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((row, index) => (
                    <TableRow key={index} className={index % 2 === 0 ? "bg-gray-50/50" : ""}>
                      <TableCell className="font-medium text-gray-900">{row.feature}</TableCell>
                      <TableCell>
                        <div className="flex items-center text-green-700">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          {row.ourService}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-gray-700">
                          <HelpCircle className="h-4 w-4 mr-2" />
                          {row.theirService}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* What You Get */}
        <section id="what-you-get" className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">What You Get with MoreLife Mechanic</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  {benefit.icon}
                </div>
                <p className="font-semibold text-gray-900">{benefit.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing & Packages */}
        <section id="pricing" className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Pricing & Package Options for Car Accessories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packageOptions.map((pkg, index) => (
              <Card key={index} className={`border border-gray-200 shadow-sm ${pkg.bestFor.includes('Best') ? 'border-2 border-purple-700' : ''}`}>
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-xl text-gray-900">{pkg.name}</CardTitle>
                  <CardDescription className="text-gray-700"><strong>{pkg.bestFor}</strong></CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2 mb-4">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="#get-in-touch-form">
                    <Button className="w-full bg-purple-700 hover:bg-purple-800 hover:cursor-pointer text-white">
                      Get Quote
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-xl font-bold mb-2 text-gray-900">Important Notes:</h3>
            <ul className="space-y-2">
              <li className="flex items-start text-gray-700">
                <ChevronRight className="h-4 w-4 text-purple-700 mr-2 flex-shrink-0 mt-1" />
                Package contents may vary based on your <strong>car model, variant, and city</strong>.
              </li>
              <li className="flex items-start text-gray-700">
                <ChevronRight className="h-4 w-4 text-purple-700 mr-2 flex-shrink-0 mt-1" />
                Final pricing depends on <strong>brand selection, accessory type, and installation requirements</strong>.
              </li>
              <li className="flex items-start text-gray-700">
                <ChevronRight className="h-4 w-4 text-purple-700 mr-2 flex-shrink-0 mt-1" />
                You can also <strong>mix and match accessories</strong> to create a fully custom package.
              </li>
              <li className="flex items-start text-gray-700">
                <ChevronRight className="h-4 w-4 text-purple-700 mr-2 flex-shrink-0 mt-1" />
                Our experts help you choose the <strong>best-value package</strong> for your car and budget.
              </li>
            </ul>
          </div>
        </section>

        {/* Custom Accessories */}
        <section id="custom" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Custom Accessories & Bespoke Installations</h2>
          <div className="space-y-4 text-lg text-gray-700">
            <p>
              At MoreLife Mechanic, we go beyond standard accessory packages by offering fully customized solutions tailored to your car, your driving needs, and your personal style. Whether you want a subtle upgrade or a complete transformation, our experts help you design the perfect setup with the right products and professional installation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {customSolutions.map((solution, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-start mb-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Settings className="h-5 w-5 text-gray-700" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900">{solution.title}</CardTitle>
                      <CardDescription className="mt-2 text-gray-700">{solution.description}</CardDescription>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg font-semibold text-gray-900">
              Every custom installation is planned for <strong>perfect fit, safety, and long-term reliability</strong>, with genuine products and trained installers across India.
            </p>
          </div>
        </section>

        {/* Warranty & Support */}
        <section id="warranty" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Warranty, Returns & After-Sales Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {warrantyPoints.map((point, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{point.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardDescription className="text-gray-700">{point.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-6 bg-gray-50 border border-gray-300 rounded-lg">
            <p className="text-lg font-semibold text-gray-900">
              Our goal is to make sure your car accessories experience is <strong>hassle-free, transparent, and fully supported across India</strong>.
            </p>
          </div>
        </section>

        {/* 4-Step Experience */}
        <section id="process" className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">From Selection to Installation: The Complete 4-Step Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full border border-gray-200 shadow-sm">
                  <CardContent className="pt-8">
                    <div className="absolute -top-4 left-6 w-8 h-8 bg-purple-700 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <CardTitle className="text-xl mb-4 text-gray-900">{step.title}</CardTitle>
                    <CardDescription className="text-gray-700">{step.description}</CardDescription>
                  </CardContent>
                </Card>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-12 -right-3">
                    <ChevronRight className="h-6 w-6 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Installation Options */}
        <section id="installation" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">In-Store vs Doorstep Installation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="bg-gray-50">
                <CardTitle className="flex items-center text-gray-900">
                  <Store className="mr-2 h-5 w-5" />
                  In-Store Installation
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="mb-4 text-gray-700">Visit a nearby partner workshop for professional installation using proper tools and equipment.</p>
                <p className="font-semibold text-purple-700">Ideal for:</p>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Complex fittings like audio systems
                  </li>
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Lighting upgrades
                  </li>
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Interior modifications where precision and testing are important
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="bg-gray-50">
                <CardTitle className="flex items-center text-gray-900">
                  <Home className="mr-2 h-5 w-5" />
                  Doorstep Installation
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="mb-4 text-gray-700">Get selected accessories installed at your home or office by trained technicians.</p>
                <p className="font-semibold text-purple-700">Ideal for:</p>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Simpler upgrades like seat covers
                  </li>
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Mats and dash cameras
                  </li>
                  <li className="flex items-start text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-2 flex-shrink-0 mt-1" />
                    Chargers and other quick-fit accessories
                  </li>
                </ul>
                <p className="mt-4 font-semibold text-gray-900">Saving you time and travel</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg text-gray-700">
              Our team helps you choose the <strong>right installation method</strong> to ensure safety, performance, and a perfect finish every time.
            </p>
          </div>
        </section>

        {/* Installation Cost Factors */}
        <section id="cost-factors" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">What Determines the Installation Cost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {costFactors.map((factor, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{factor.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardDescription className="text-gray-700">{factor.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg font-semibold text-gray-900">
              We always aim for <strong>transparent pricing</strong> and recommend the most cost-effective and safe installation option for your car.
            </p>
          </div>
        </section>

        {/* Information Needed */}
        <section id="information" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Information We Need to Get You Started</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {informationNeeded.map((info, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="flex items-center text-lg text-gray-900">
                    {info.icon}
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardDescription className="text-gray-700">{info.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg font-semibold text-gray-900">
              This information helps us deliver <strong>accurate recommendations, faster service, and a hassle-free experience</strong>.
            </p>
          </div>
        </section>

        {/* Customer Reviews */}
        <section id="reviews" className="bg-gray-50 py-12 px-4 rounded-lg mb-12 border border-gray-200">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">CUSTOMER REVIEWS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <CardDescription className="text-base italic mb-4 text-gray-700">
                    "{review.quote}"
                  </CardDescription>
                  <CardDescription className="font-semibold text-gray-900">
                    {review.location}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">The MoreLife Mechanic Advantage</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {advantages.map((advantage, index) => (
                <Badge key={index} variant="secondary" className="text-lg py-2 px-4 bg-gray-100 text-gray-800 hover:bg-gray-200">
                  {advantage}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Database Section */}
        <section id="database" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Extensive Car & Accessories Database</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {databasePoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-purple-700 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-lg text-gray-900">{point.title}</h4>
                  <p className="text-gray-700">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-lg font-semibold text-gray-900">
              This ensures <strong>better fitment, fewer mistakes, and a smoother installation experience</strong> across India.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Frequently Asked Questions About Car Accessories, Delivery & Installation</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 mb-2 rounded-lg">
                <AccordionTrigger className="text-left font-medium px-4 hover:text-purple-700 text-gray-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-gray-700">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Guides Section */}
        <section id="guides" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">Helpful Guides & Expert Tips for Car Owners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-lg text-gray-900">{guide.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardDescription className="text-gray-700">{guide.description}</CardDescription>
                  <Button variant="link" className="p-0 h-auto font-bold mt-4 text-purple-700 hover:text-purple-800">
                    Read Guide →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-lg text-gray-700">
              These guides are written by automotive experts to help you get <strong>better value, better performance, and a better ownership experience</strong>.
            </p>
          </div>
        </section>

        {/* We Serve You Anywhere */}
        <section id="serve" className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">We Serve You Anywhere in India</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-6">
              MoreLife Mechanic connects you with trusted car accessories sellers and installers across <strong>Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Pune</strong>, and many other cities and growing urban areas. Whether you're in a metro, a tier-2 city, or a nearby suburb, you can find the right car accessories <strong>near you</strong> with ease.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              We offer <strong>fast delivery</strong>, <strong>local installation support</strong>, and <strong>verified service partners</strong> to ensure a smooth and reliable experience no matter where you're located. As our network keeps expanding, we continue to bring genuine products and professional installation closer to car owners across India—so you always get the right accessories, at the right place, at the right time.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section id="final-cta" className="mb-12 text-center bg-gray-50 p-8 rounded-lg border border-gray-200">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Buy Car Accessories Near You With Confidence</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {finalCTAPoints.map((point, index) => (
              <Badge key={index} variant="secondary" className="text-lg py-2 px-4 bg-gray-100 text-gray-800 hover:bg-gray-200">
                {point}
              </Badge>
            ))}
          </div>
          <Link href="#get-in-touch-form">
            <Button size="lg" className="px-8 bg-purple-700 hover:bg-purple-800 hover:cursor-pointer text-white">
              📞 Talk to a Car Accessories Expert Now
            </Button>
          </Link>
        </section>

        {/* Related Services & Tags */}
        <section className="mb-12">
          <ServiceCTA
            serviceName={serviceName}
            videoUrl={videoUrl}
            ctaPoints={ctaPoints}
            isShort
          />
          <RelatedServices />
          <PopularTags seoTags={seoTags} ytTags={ytTags} />
        </section>

      </main>
    </>
  )
}

// Data arrays (remain unchanged)
const citiesData = [
  {
    region: "North India",
    cities: ["Delhi", "Noida", "Gurugram", "Faridabad", "Ghaziabad", "Chandigarh", "Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Dehradun", "Haridwar", "Rishikesh", "Lucknow", "Kanpur", "Varanasi", "Prayagraj"]
  },
  {
    region: "West India",
    cities: ["Mumbai", "Thane", "Navi Mumbai", "Pune", "Nashik", "Nagpur", "Aurangabad", "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Indore", "Bhopal"]
  },
  {
    region: "South India",
    cities: ["Bengaluru", "Chennai", "Hyderabad", "Coimbatore", "Madurai", "Trichy", "Salem", "Kochi", "Trivandrum", "Kozhikode", "Vijayawada", "Visakhapatnam", "Guntur", "Tirupati"]
  },
  {
    region: "East & Central India",
    cities: ["Kolkata", "Ranchi", "Patna", "Bhubaneswar", "Jaipur"]
  }
];

const accessoryCategories = [
  {
    title: "Interior Accessories",
    items: ["Seat covers", "Steering wheel covers", "7D/5D/3D mats", "Sunshades", "Window curtains", "Dashboard covers", "Organizers", "Armrests", "Cushions", "Neck rests", "Boot mats"]
  },
  {
    title: "Exterior Accessories",
    items: ["Alloy wheels", "LED headlights", "Fog lamps", "DRLs", "Body kits", "Chrome kits", "Spoilers", "Roof rails", "Roof carriers", "Door visors", "Mud flaps", "Styling kits", "PPF and wraps"]
  },
  {
    title: "Electronics & Gadgets",
    items: ["Android music systems", "Apple CarPlay head units", "Speakers", "Amplifiers", "Subwoofers", "Dash cams", "Reverse cameras", "360° cameras", "Parking sensors", "GPS", "TPMS", "Chargers", "Mobile holders", "HUD displays"]
  },
  {
    title: "Safety & Utility",
    items: ["Tyre inflators", "Puncture repair kits", "Jump starters", "Jumper cables", "Fire extinguishers", "First-aid kits", "Anti-skid mats", "Car vacuum cleaners", "Emergency tools", "OBD scanners"]
  },
  {
    title: "Car Care & Maintenance",
    items: ["Car shampoo", "Foam wash", "Wax", "Polish", "Ceramic coating", "Scratch removers", "Microfiber cloths", "Interior cleaners", "Upholstery cleaners", "Glass cleaners", "Detailing tools"]
  }
];

const popularAccessories = [
  {
    category: "Interior",
    items: ["7D / 5D / 3D Floor Mats", "PU & Fabric Seat Covers", "Custom-Fit Seat Covers", "Steering Covers", "Armrests", "Neck Pillows", "Seat Cushions", "Sunshades", "Window Curtains", "Dashboard Covers", "Ambient Lights", "Organizers", "Boot Mats"]
  },
  {
    category: "Electronics",
    items: ["Android Touchscreen Systems", "Apple CarPlay Units", "Car Speakers", "Component Speakers", "Subwoofers", "Amplifiers", "Front & Dual Dash Cams", "Reverse Cameras", "360° Cameras", "Parking Sensors", "GPS", "TPMS", "Fast Chargers", "Wireless Chargers", "Mobile Holders"]
  },
  {
    category: "Exterior",
    items: ["LED & Projector Headlights", "Fog Lamps", "DRLs", "Chrome Kits", "Body Mouldings", "Door Visors", "Roof Rails", "Spoilers", "Alloy Wheels", "Wheel Covers", "Mud Flaps", "Shark Fin Antenna", "PPF", "Car Wraps"]
  },
  {
    category: "Safety & Utility",
    items: ["Tyre Inflators", "Puncture Kits", "Jump Starters", "Fire Extinguishers", "First-Aid Kits", "Anti-Skid Mats", "Vacuum Cleaners", "Emergency Kits", "Tool Sets"]
  },
  {
    category: "Car Care",
    items: ["Car Shampoo", "Foam Wash", "Wax", "Polish", "Ceramic Coating", "Scratch Removers", "Microfiber Cloths", "Interior & Upholstery Cleaners", "Glass Cleaners"]
  }
];

const brandsData = [
  {
    category: "Car Audio & Electronics",
    brands: ["Sony", "Pioneer", "JBL", "Kenwood", "Blaupunkt", "Alpine", "Infinity", "Hertz", "Rockford Fosgate", "Garmin", "70mai", "Qubo"]
  },
  {
    category: "Lighting & Visibility",
    brands: ["Philips", "Osram", "Hella", "Roots", "UNO Minda", "Bosch", "Autogold", "IPHCAR"]
  },
  {
    category: "Car Care & Maintenance",
    brands: ["3M", "Meguiar's", "Turtle Wax", "Wurth", "Motomax", "Formula 1", "Liqui Moly", "Sonax"]
  },
  {
    category: "Interior Comfort & Styling",
    brands: ["Autoform", "Galio", "Kozdiko", "Pegasus", "Autofurnish", "Oshotto", "KVD", "Auto Pearl"]
  }
];

const whyChoosePoints = [
  {
    title: "Pan-India Partner Network",
    description: "Operates through a strong network of verified automotive partners across major cities and growing urban areas in India.",
    icon: <MapPin className="h-8 w-8 text-gray-700" />
  },
  {
    title: "Genuine & Verified Products",
    description: "Only original, brand-authorized car accessories sourced from trusted manufacturers and suppliers.",
    icon: <ShieldCheck className="h-8 w-8 text-gray-700" />
  },
  {
    title: "Professional Installation Support",
    description: "Installed by trained and experienced technicians who understand different car models, variants, and electrical systems.",
    icon: <Wrench className="h-8 w-8 text-gray-700" />
  },
  {
    title: "Doorstep Service in Many Cities",
    description: "Get doorstep delivery and installation in many cities across India. Upgrade without visiting multiple shops.",
    icon: <Truck className="h-8 w-8 text-gray-700" />
  },
  {
    title: "Transparent Pricing & Support",
    description: "Clear and upfront pricing with no hidden charges. Support team available to help choose the right accessory.",
    icon: <FileCheck className="h-8 w-8 text-gray-700" />
  }
];

const carBrands = [
  {
    name: "Maruti Suzuki",
    models: ["Alto", "Alto K10", "S-Presso", "Celerio", "WagonR", "Swift", "Dzire", "Baleno", "Ignis", "Brezza", "Ertiga", "XL6", "Eeco", "Jimny", "Fronx", "Grand Vitara"]
  },
  {
    name: "Hyundai",
    models: ["Santro", "i10 Nios", "i20", "Aura", "Verna", "Venue", "Creta", "Alcazar", "Exter", "Tucson"]
  },
  {
    name: "Tata",
    models: ["Tiago", "Tigor", "Altroz", "Punch", "Nexon", "Nexon EV", "Curvv", "Harrier", "Safari"]
  },
  {
    name: "Mahindra",
    models: ["Bolero", "Bolero Neo", "Thar", "XUV300", "XUV400", "XUV700", "Scorpio", "Scorpio-N", "Marazzo"]
  },
  {
    name: "Honda",
    models: ["Amaze", "City", "City Hybrid", "WR-V", "Elevate", "Jazz"]
  },
  {
    name: "Toyota",
    models: ["Glanza", "Urban Cruiser Taisor", "Hyryder", "Innova Crysta", "Innova Hycross", "Fortuner", "Hilux", "Camry", "Vellfire"]
  },
  {
    name: "Kia",
    models: ["Sonet", "Seltos", "Carens", "Carnival", "EV6"]
  },
  {
    name: "Luxury Brands",
    models: ["BMW", "Mercedes-Benz", "Audi", "Volvo", "Jaguar", "Land Rover"]
  }
];

const comparisonData = [
  {
    feature: "Product Authenticity",
    ourService: "100% genuine, brand-verified car accessories",
    theirService: "Often carry duplicate or low-quality products"
  },
  {
    feature: "Installation",
    ourService: "Professional installation by trained technicians",
    theirService: "DIY fitting or hassle of finding local installer"
  },
  {
  feature: "Platform Convenience",
    ourService: "Single, reliable platform for everything",
    theirService: "Need to visit multiple shops or websites"
  },
  {
    feature: "Warranty Handling",
    ourService: "Help with brand warranty and installation support",
    theirService: "Warranty claims become unclear, delayed, or difficult"
  },
  {
    feature: "Pricing",
    ourService: "Clear, upfront, and honest pricing",
    theirService: "Hidden charges or low product prices without installation"
  },
  {
    feature: "After-Sales Support",
    ourService: "Dedicated support even after installation",
    theirService: "Support often ends after the sale"
  }
];

const benefits = [
  { title: "Quality Products", icon: <Award className="h-6 w-6 text-gray-700" /> },
  { title: "Affordable Pricing", icon: <FileCheck className="h-6 w-6 text-gray-700" /> },
  { title: "Fast Delivery", icon: <Truck className="h-6 w-6 text-gray-700" /> },
  { title: "Professional Installation", icon: <Wrench className="h-6 w-6 text-gray-700" /> },
  { title: "Wide Product Range", icon: <Package className="h-6 w-6 text-gray-700" /> },
  { title: "Pan-India Support", icon: <MapPin className="h-6 w-6 text-gray-700" /> }
];

const packageOptions = [
  {
    name: "Basic Essentials Package",
    bestFor: "New car owners or basic upgrades",
    includes: [
      "Premium 3D / 5D / 7D floor mats",
      "Steering wheel cover or basic interior accessory",
      "Car care starter kit (microfiber cloth / basic cleaner)",
      "Basic installation support"
    ]
  },
  {
    name: "Standard Comfort Package",
    bestFor: "Interior comfort & daily use improvements",
    includes: [
      "Premium seat covers (fabric or leatherette options)",
      "High-quality floor mats",
      "Interior cleaning & protection products",
      "Steering or dashboard accessory (as applicable)",
      "Professional installation"
    ]
  },
  {
    name: "Comprehensive Tech & Comfort Package",
    bestFor: "Entertainment + safety + comfort upgrades",
    includes: [
      "Android touchscreen music system or upgraded audio setup",
      "Reverse parking camera and/or sensors",
      "Premium floor mats",
      "Selected interior accessories (seat covers or cushions, based on car)",
      "Complete professional installation and testing"
    ]
  },
  {
    name: "Ultimate Custom Upgrade Package",
    bestFor: "Full interior + exterior transformation (Best Value)",
    includes: [
      "Custom-fit seat covers or full interior upgrade",
      "Premium audio system with speakers / amplifier (if applicable)",
      "Lighting upgrades (headlights, DRLs, or ambient lighting)",
      "Exterior styling accessories (as per car model)",
      "Floor mats, car care kit, and utility accessories",
      "End-to-end professional installation and quality checks"
    ]
  }
];

const customSolutions = [
  {
    title: "Custom-fit seat covers & interior upgrades",
    description: "Choose from premium materials, colors, and stitching patterns for a factory-finish look."
  },
  {
    title: "Personalized audio setups",
    description: "Custom speaker, amplifier, and subwoofer configurations tuned for your car's cabin and your listening preferences."
  },
  {
    title: "Lighting upgrades",
    description: "Headlight upgrades, DRLs, ambient interior lighting, and exterior styling lights installed safely and professionally."
  },
  {
    title: "Exterior styling & detailing",
    description: "Body kits, chrome accents, spoilers, alloy wheels, and paint protection or detailing solutions."
  },
  {
    title: "Expert recommendations",
    description: "Our specialists suggest the best accessories based on your car model, usage, budget, and city availability."
  }
];

const warrantyPoints = [
  {
    title: "Brand Warranty on Products",
    description: "All accessories are sourced from trusted brands and authorized suppliers, so you receive applicable manufacturer warranty on eligible products."
  },
  {
    title: "Installation Workmanship Support",
    description: "Our partner installers follow proper fitting standards, and we provide support for installation-related issues to ensure safety and performance."
  },
  {
    title: "Easy Return & Replacement Policy",
    description: "If a product arrives damaged, defective, or incorrect, our support team helps coordinate return or replacement as per applicable terms."
  },
  {
    title: "Pan-India After-Sales Support",
    description: "No matter which city you're in, our support network helps you with warranty coordination, service queries, and post-installation assistance."
  }
];

const processSteps = [
  {
    title: "Share Your Car Details & Requirements",
    description: "Tell us your car's make, model, variant, and the accessories you're looking for. Our team understands your usage needs—daily commute, family car, taxi, or enthusiast upgrades."
  },
  {
    title: "Get Matched with the Nearest Expert",
    description: "Based on your location, we connect you with the closest verified seller or professional installer to ensure faster service and better local support."
  },
  {
    title: "Choose Products & Confirm Installation",
    description: "Select from genuine, compatible accessories recommended for your car. We coordinate the purchase, schedule installation, and confirm timelines with you."
  },
  {
    title: "Installation, Delivery & Final Handover",
    description: "Get your accessories installed at the store or at your doorstep. We ensure proper fitting, quality checks, and a smooth handover so your car is ready to go."
  }
];

const costFactors = [
  {
    title: "Car Model & Variant",
    description: "Different cars require different fitting methods, wiring, and customization levels, which can affect installation time and cost."
  },
  {
    title: "Type of Accessory",
    description: "Simple accessories like mats or chargers cost less to install, while audio systems, cameras, lighting, or custom interiors require more skill and time."
  },
  {
    title: "Standard vs Custom Work",
    description: "Basic plug-and-play installations are more affordable, while custom fabrication, wiring, or modifications increase the cost."
  },
  {
    title: "Your City & Local Labor Rates",
    description: "Installation charges can vary by city depending on local workshop rates and availability of specialists."
  },
  {
    title: "In-Store vs Doorstep Installation",
    description: "Workshop installations may cost less for complex jobs, while doorstep service adds convenience and travel support, which can affect pricing."
  }
];

const informationNeeded = [
  {
    title: "Car Registration Number",
    description: "Helps verify exact vehicle details and compatibility.",
    icon: <FileText className="mr-2 h-5 w-5 inline text-gray-700" />
  },
  {
    title: "Car Make, Model & Year",
    description: "Ensures accessories fit your specific vehicle correctly.",
    icon: <Car className="mr-2 h-5 w-5 inline text-gray-700" />
  },
  {
    title: "Variant Details",
    description: "Different variants may need different fittings or wiring.",
    icon: <Settings className="mr-2 h-5 w-5 inline text-gray-700" />
  },
  {
    title: "Installation Address",
    description: "For scheduling in-store or doorstep service.",
    icon: <MapPin className="mr-2 h-5 w-5 inline text-gray-700" />
  },
  {
    title: "Contact Details",
    description: "So our team can confirm your order, timing, and support you smoothly.",
    icon: <Headphones className="mr-2 h-5 w-5 inline text-gray-700" />
  }
];

const reviews = [
  {
    quote: "Great service in Delhi, installed seat covers and music system perfectly.",
    location: "Delhi Customer"
  },
  {
    quote: "Fast delivery and clean installation in Pune.",
    location: "Pune Customer"
  },
  {
    quote: "Genuine products and helpful team in Bengaluru.",
    location: "Bengaluru Customer"
  },
  {
    quote: "Booked doorstep installation in Hyderabad, smooth experience.",
    location: "Hyderabad Customer"
  },
  {
    quote: "Good pricing and original brands in Mumbai.",
    location: "Mumbai Customer"
  }
];

const advantages = [
  "Trusted experts",
  "Genuine products",
  "Pan-India reach",
  "Professional installation",
  "No hidden costs"
];

const databasePoints = [
  {
    title: "Covers 1000+ Car Models & Variants",
    description: "From hatchbacks to SUVs, luxury cars, and EVs."
  },
  {
    title: "Includes All Major Accessory Categories",
    description: "Interior, exterior, electronics, safety, and car care products."
  },
  {
    title: "Continuously Updated",
    description: "New car models and latest accessories are added regularly."
  },
  {
    title: "Expert-Assisted Selection",
    description: "Our specialists help you choose accessories that perfectly match your car and usage needs."
  }
];

const guides = [
  {
    title: "Top Car Accessories Every Indian Car Owner Should Have",
    description: "A practical checklist of must-have upgrades for comfort, safety, and convenience."
  },
  {
    title: "How to Choose the Right Car Audio System",
    description: "Understand speakers, head units, amplifiers, and what fits your car and budget best."
  },
  {
    title: "Essential Car Care Tips for Indian Road Conditions",
    description: "Simple maintenance and cleaning tips to keep your car looking new and running better for longer."
  },
  {
    title: "Interior vs Exterior Upgrades: What Should You Prioritize?",
    description: "A clear comparison to help you decide where to invest first based on usage and needs."
  },
  {
    title: "Common Mistakes to Avoid When Buying Car Accessories",
    description: "Learn how to avoid poor-quality products, wrong fitment, and unnecessary expenses."
  }
];

const finalCTAPoints = [
  "Verified partners",
  "Genuine brands",
  "Warranty support",
  "Pan-India network"
];

const seoTags = [
  "car accessories near me",
  "buy car accessories online India",
  "car seat covers",
  "car audio systems",
  "car accessories installation",
  "car mats",
  "GPS car accessories",
  "LED headlights",
  "dash cams",
  "car camera installation",
  "premium car accessories India",
  "genuine car accessories",
  "car accessories delivery India",
  "car accessories installation service",
  "MoreLife Mechanic"
];

const ytTags = [
  "Car Accessories Near Me",
  "Buy Car Accessories Online India",
  "Car Accessories Installation",
  "Premium Car Accessories",
  "Car Audio System Installation",
  "LED Headlights Installation",
  "Dash Cam Installation India",
  "Car Seat Covers Installation",
  "Professional Car Accessories",
  "Genuine Car Accessories India",
  "MoreLife Mechanic Review",
  "Car Accessories Delivery",
  "Doorstep Car Accessories Installation",
  "Best Car Accessories Brands India",
  "Car Accessories Guide"
];

const faqs = [
  {
    question: "Do you provide car accessories near my location?",
    answer: "Yes, MoreLife Mechanic provides car accessories across India through a wide network of verified partners and installers. When you search for 'car accessories near me,' our system connects you with the nearest available seller or installation partner in your city. You can choose between home delivery, visiting a nearby store, or opting for doorstep installation, depending on the product and your location. Our goal is to make buying and installing car accessories simple, fast, and reliable anywhere in India."
  },
  {
    question: "Is installation available in my city?",
    answer: "Installation is available in most major cities, tier-2 cities, and many growing urban areas across India. We work with professional installers and service partners to ensure proper fitment and safe installation of your accessories. Depending on your location and the product type, you can choose in-store installation or doorstep installation. Even if your city is not listed, you can contact us, and we will check availability or arrange the nearest possible installation support for you."
  },
  {
    question: "Do you deliver car accessories across India?",
    answer: "Yes, we offer pan-India delivery for a wide range of car accessories, including seat covers, mats, audio systems, lights, car care products, and more. Delivery timelines may vary based on your city, product availability, and brand. In many locations, we also combine delivery with professional installation for a hassle-free experience. Our logistics network ensures that genuine products reach you safely and quickly, no matter where you are located in India."
  },
  {
    question: "Are the car accessories genuine and under warranty?",
    answer: "Absolutely. We only work with trusted brands, authorized distributors, and verified sellers to ensure that all products are genuine and reliable. Most branded accessories come with a manufacturer's warranty, and we also provide support for installation workmanship where applicable. Warranty terms may vary by product and brand, but our team will clearly inform you before purchase. This way, you get peace of mind along with quality and long-term reliability."
  },
  {
    question: "How much does car accessories installation cost?",
    answer: "Installation cost depends on several factors such as your car model and variant, the type of accessory being installed, and whether the installation is basic or custom. Prices may also vary based on your city and whether you choose in-store or doorstep installation. Simple items like mats or chargers usually cost less to install, while audio systems, cameras, or lighting upgrades may cost more due to wiring and fitment work."
  },
  {
    question: "How do you find the nearest installer for me?",
    answer: "When you place a request or search for 'car accessories near me,' our system checks your location and matches you with the nearest available service partner or installer. We consider factors like city coverage, product type, and installer expertise to ensure you get the right professional for the job. This saves you time and avoids the hassle of searching multiple local shops. You get one trusted platform and a smooth, guided experience."
  },
  {
    question: "Can I choose between in-store and doorstep installation?",
    answer: "Yes, in most cities you can choose between visiting a partner workshop or opting for doorstep installation at your home or office. In-store installation is ideal for complex upgrades like audio systems or lighting, while doorstep installation works well for simpler accessories such as mats, seat covers, or cameras. The availability of doorstep service depends on your location and the product type, and our team will guide you to the best option."
  },
  {
    question: "Do you support all car brands and models?",
    answer: "We support a wide range of car brands including Maruti Suzuki, Hyundai, Tata, Honda, Toyota, Kia, Mahindra, Skoda, Volkswagen, and many more. Our database covers 1000+ car models and variants across hatchbacks, sedans, SUVs, luxury cars, and EVs. Accessories are selected based on your exact model, variant, and usage requirements. Even if your car is not listed, you can contact us and we will check compatibility for you."
  },
  {
    question: "Can I get custom accessories or personalized installations?",
    answer: "Yes, we offer custom and bespoke solutions such as custom seat covers, upgraded audio setups, ambient lighting, exterior styling, and interior detailing. Our experts first understand your car, budget, and preferences before recommending suitable options. Custom installations may take more time and cost more than standard fitments, but they deliver a more personalized and premium result. This service is available in selected cities with experienced installation partners."
  },
  {
    question: "How long does delivery and installation usually take?",
    answer: "Delivery and installation timelines depend on your location, product availability, and the type of accessory you choose. Small accessories and common products are usually delivered quickly, while custom or high-end items may take longer. Installation can take anywhere from 30 minutes for simple items to several hours for complex upgrades like audio systems or cameras. Our team will give you a clear estimate before confirming your order or booking."
  },
  {
    question: "What if I receive the wrong product or face an issue after installation?",
    answer: "If you receive the wrong product, a damaged item, or face any issue after installation, you can contact our support team for assistance. We follow the return or replacement policy applicable to the specific product and brand. For installation-related concerns, we also coordinate with the installer to resolve the issue. Our goal is to ensure you are satisfied with both the product and the service, without unnecessary delays or confusion."
  },
  {
    question: "Are your prices transparent compared to local shops?",
    answer: "Yes, we focus on transparent pricing with clear information about product costs and installation charges wherever possible. Unlike many local shops where pricing can be inconsistent, our platform gives you a more structured and reliable experience. While prices may vary by city and product, you always know what you are paying for. You also get the added benefit of genuine products, warranty support, and professional installation under one platform."
  },
  {
    question: "Can I buy accessories first and install them later?",
    answer: "Yes, you can choose to buy accessories and schedule installation at a later time, depending on product availability and your convenience. This is useful if you want to plan an upgrade in phases or wait for a specific date. However, for certain products, we recommend professional installation as soon as possible to avoid damage or incorrect fitment. Our team can help you plan both purchase and installation in a flexible way."
  },
  {
    question: "Do you offer accessories for both new and old cars?",
    answer: "Yes, we offer accessories for both new and older cars, as long as compatible products are available for your model and variant. Many accessories like mats, seat covers, audio systems, cameras, and car care products can significantly improve the comfort, safety, and appearance of older vehicles. Our experts help you choose the right upgrades based on your car's condition, usage, and budget, so you get the best value from your investment."
  },
  {
    question: "Why should I choose MoreLife Mechanic instead of local shops or marketplaces?",
    answer: "MoreLife Mechanic gives you the advantage of a single trusted platform with pan-India reach, verified partners, genuine products, and professional installation support. Unlike random local shops or online marketplaces, we help you choose the right accessory for your exact car and arrange proper fitment. You also get better transparency, warranty support, and after-sales assistance. This reduces risk, saves time, and ensures a smoother, more reliable overall experience."
  }
];

// Schema data (remain unchanged)
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://morelifemechanic.com/#organization",
  "name": "MoreLife Mechanic",
  "url": "https://morelifemechanic.com/",
  "logo": "https://morelifemechanic.com/logo.png",
  "sameAs": [
    "https://www.facebook.com/morelifemechanic",
    "https://twitter.com/morelifemechanic",
    "https://www.instagram.com/morelifemechanic"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-XXXXXXXXXX",
    "contactType": "customer service",
    "areaServed": "IN"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Auto Street",
    "addressLocality": "Delhi",
    "postalCode": "110001",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "20:00"
  }
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://morelifemechanic.com/car-accessories-near-me/#service",
  "name": "Car Accessories Near Me",
  "description": "Buy genuine car accessories with fast delivery & professional installation across India. Seat covers, car audio, mats, GPS, lights & more.",
  "provider": {
    "@id": "https://morelifemechanic.com/#organization"
  },
  "brand": {
    "@type": "Brand",
    "name": "MoreLife Mechanic"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "serviceType": "Car Accessories Sales & Installation",
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": "999",
    "highPrice": "49999",
    "priceCurrency": "INR",
    "offerCount": "4"
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Car Accessories Installation Service",
  "description": "Professional car accessories installation service with genuine products across India",
  "brand": {
    "@type": "Brand",
    "name": "MoreLife Mechanic"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "5",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": reviews.map(review => ({
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": review.location
    },
    "reviewBody": review.quote,
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5",
      "bestRating": "5",
      "worstRating": "1"
    }
  }))
};