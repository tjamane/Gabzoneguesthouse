"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="#" className="text-2xl font-bold text-foreground">
            Gabzone Guest House
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#rooms" className="text-foreground hover:text-accent transition-colors">
              Rooms
            </Link>
            <Link href="#amenities" className="text-foreground hover:text-accent transition-colors">
              Amenities
            </Link>
            <Link href="#contact" className="text-foreground hover:text-accent transition-colors">
              Contact
            </Link>
            <button className="bg-accent text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity">
              Book Now
            </button>
          </div>

          <button className="md:hidden text-foreground text-xl" onClick={toggleMenu}>
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link href="#rooms" className="block text-foreground hover:text-accent py-2">
              Rooms
            </Link>
            <Link href="#amenities" className="block text-foreground hover:text-accent py-2">
              Amenities
            </Link>
            <Link href="#contact" className="block text-foreground hover:text-accent py-2">
              Contact
            </Link>
            <button className="w-full bg-accent text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity">
              Book Now
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
