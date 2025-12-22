"use client"

import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import RoomsSection from "@/components/rooms-section"
import AmenitiesSection from "@/components/amenities-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <RoomsSection />
      <AmenitiesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
