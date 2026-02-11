"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white backdrop-blur-lg border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="MoreLife Mechanic"
            width={36}
            height={36}
            priority
          />
          <span
            className={`font-semibold text-lg tracking-wide transition ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            MoreLife
            <span className={scrolled ? "text-black" : "text-brandPurple"}>
              Mechanic
            </span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href="#services"
            className={`transition ${
              scrolled
                ? "text-black hover:text-brandPurple"
                : "text-white/80 hover:text-brandPurple"
            }`}
          >
            Services
          </Link>
          <Link
            href="#how-it-works"
            className={`transition ${
              scrolled
                ? "text-black hover:text-brandPurple"
                : "text-white/80 hover:text-brandPurple"
            }`}
          >
            How It Works
          </Link>
          <Link
            href="#contact"
            className={`transition ${
              scrolled
                ? "text-black hover:text-brandPurple"
                : "text-white/80 hover:text-brandPurple"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* CTA */}
        <Link
          href="#services"
          className={`hidden md:inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold transition shadow-md ${
            scrolled
              ? "bg-black text-white hover:bg-slate-800"
              : "bg-brandPurple text-white hover:bg-brandPurpleDark shadow-brandPurple/30"
          }`}
        >
          Book Service
        </Link>
      </div>
    </header>
  )
}
