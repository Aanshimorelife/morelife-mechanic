import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            MoreLife <span className="text-brandPurple">Mechanic</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Trusted platform to find verified car mechanics, workshops,
            roadside assistance, and car care services near you.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#services" className="hover:text-white">Car Service</Link></li>
            <li><Link href="#services" className="hover:text-white">Car Repair</Link></li>
            <li><Link href="#services" className="hover:text-white">Car Wash</Link></li>
            <li><Link href="#services" className="hover:text-white">AC Repair</Link></li>
            <li><Link href="#services" className="hover:text-white">Towing Service</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white">About Us</Link></li>
            <li><Link href="#" className="hover:text-white">How It Works</Link></li>
            <li><Link href="#" className="hover:text-white">Careers</Link></li>
            <li><Link href="#" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="text-sm mb-2">Email: support@morelifemechanic.com</p>
          <p className="text-sm mb-2">Phone: +91 99999 99999</p>
          <p className="text-sm">Available 24/7 for assistance</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-slate-400 flex flex-col md:flex-row justify-between items-center gap-2">
          <span>© {new Date().getFullYear()} MoreLife Mechanic. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
