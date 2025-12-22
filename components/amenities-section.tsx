"use client"

const amenities = [
  {
    name: "High-Speed Wi-Fi",
    description: "Fast and reliable internet throughout the property",
  },
  {
    name: "Daily Breakfast",
    description: "Complimentary breakfast served each morning",
  },
  {
    name: "Free Parking",
    description: "Secure parking available for all guests",
  },
  {
    name: "Tour Arrangements",
    description: "We can arrange local tours and activities",
  },
  {
    name: "Restaurant Service",
    description: "Dining options available on-site",
  },
  {
    name: "Entertainment",
    description: "Smart TV with streaming services",
  },
  {
    name: "24/7 Electricity",
    description: "Uninterrupted power supply",
  },
  {
    name: "Concierge Service",
    description: "Dedicated support for your needs",
  },
]

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-muted py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">Premium Amenities</h2>
          <p className="text-muted-foreground text-lg">Everything you need for a perfect stay</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity) => (
            <div key={amenity.name} className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="w-8 h-8 text-accent mb-4 text-xl font-bold">✓</div>
              <h3 className="font-bold text-foreground mb-2">{amenity.name}</h3>
              <p className="text-sm text-muted-foreground">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
