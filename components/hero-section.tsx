"use client"

export default function HeroSection() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-muted">
      {/* Hero Image */}
      <img
        src="/images/img-20251108-wa0030-20-281-29.jpg"
        alt="Gabzone Guest House view"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white max-w-2xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pretty">Welcome to Gabzone Guest House</h1>
          <p className="text-lg md:text-xl mb-8 text-balance opacity-90">
            Experience comfort, elegance, and warm hospitality in Rundu, Namibia
          </p>
          <button className="bg-accent hover:opacity-90 text-white font-semibold px-8 py-3 rounded-lg transition-opacity">
            Book Your Stay
          </button>
        </div>
      </div>
    </section>
  )
}
