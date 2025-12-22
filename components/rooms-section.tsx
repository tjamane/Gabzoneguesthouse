"use client"

import { useState } from "react"
import RoomCard from "./room-card"
import BookingCalendar from "./booking-calendar"

export default function RoomsSection() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)

  const rooms = [
    {
      id: "single-1",
      name: "Single Room",
      price: 800,
      image: "/images/img-20251108-wa0034-20-281-29.jpg",
      description: "Cozy and comfortable single room with premium amenities and scenic views.",
      amenities: ["King bed", "Private bathroom", "Wi-Fi", "Air conditioning"],
    },
    {
      id: "double-1",
      name: "Double Room",
      price: 1200,
      image: "/images/img-20251108-wa0035.jpg",
      description: "Spacious double room with modern furnishings and scenic views.",
      amenities: ["Queen bed", "Ensuite bathroom", "Wi-Fi", "Air conditioning", "Balcony"],
    },
    {
      id: "single-2",
      name: "Single Room",
      price: 800,
      image: "/images/img-20251108-wa0034-20-281-29.jpg",
      description: "Cozy and comfortable single room with premium amenities and scenic views.",
      amenities: ["King bed", "Private bathroom", "Wi-Fi", "Air conditioning"],
    },
    {
      id: "double-2",
      name: "Double Room",
      price: 1200,
      image: "/images/img-20251108-wa0035.jpg",
      description: "Spacious double room with modern furnishings and scenic views.",
      amenities: ["Queen bed", "Ensuite bathroom", "Wi-Fi", "Air conditioning", "Balcony"],
    },
    {
      id: "single-3",
      name: "Single Room",
      price: 800,
      image: "/images/img-20251108-wa0034-20-281-29.jpg",
      description: "Cozy and comfortable single room with premium amenities and scenic views.",
      amenities: ["King bed", "Private bathroom", "Wi-Fi", "Air conditioning"],
    },
    {
      id: "double-3",
      name: "Double Room",
      price: 1200,
      image: "/images/img-20251108-wa0035.jpg",
      description: "Spacious double room with modern furnishings and scenic views.",
      amenities: ["Queen bed", "Ensuite bathroom", "Wi-Fi", "Air conditioning", "Balcony"],
    },
  ]

  return (
    <section id="rooms" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">Our Rooms</h2>
        <p className="text-muted-foreground text-lg">Choose the perfect room for your stay</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            isSelected={selectedRoom === room.id}
            onSelect={() => setSelectedRoom(room.id)}
          />
        ))}
      </div>

      {/* Booking Calendar */}
      {selectedRoom && <BookingCalendar roomId={selectedRoom} />}
    </section>
  )
}
