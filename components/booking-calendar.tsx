"use client"

import { useState } from "react"

export default function BookingCalendar({ roomId }: { roomId: string }) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10))
  const [checkIn, setCheckIn] = useState<Date | null>(null)
  const [checkOut, setCheckOut] = useState<Date | null>(null)

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(selectedDate)
      setCheckOut(null)
    } else if (selectedDate > checkIn) {
      setCheckOut(selectedDate)
    } else {
      setCheckIn(selectedDate)
      setCheckOut(null)
    }
  }

  const isDateSelected = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    if (checkIn && checkOut) {
      return date >= checkIn && date <= checkOut
    }
    if (checkIn) {
      return date.toDateString() === checkIn.toDateString()
    }
    return false
  }

  const isDateBetween = (day: number) => {
    if (!checkIn || !checkOut) return false
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return date > checkIn && date < checkOut
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = []

  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  return (
    <div className="bg-white rounded-lg border border-border p-6 md:p-8 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold text-foreground mb-6">Check Availability & Book</h3>

      {/* Calendar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-semibold text-foreground">
            {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h4>
          <div className="flex gap-2">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-muted rounded-lg transition-colors text-lg">
              ←
            </button>
            <button onClick={handleNextMonth} className="p-2 hover:bg-muted rounded-lg transition-colors text-lg">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <button
              key={index}
              onClick={() => day && handleDateClick(day)}
              disabled={!day}
              className={`py-2 px-1 text-sm rounded-lg transition-colors ${
                !day
                  ? "cursor-default"
                  : isDateSelected(day)
                    ? "bg-accent text-white font-semibold"
                    : isDateBetween(day)
                      ? "bg-accent/20 text-foreground"
                      : "hover:bg-muted text-foreground"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Booking Details */}
      <div className="bg-muted p-4 rounded-lg mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Check In</p>
            <p className="text-lg font-semibold text-foreground">
              {checkIn ? checkIn.toLocaleDateString() : "Select date"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Check Out</p>
            <p className="text-lg font-semibold text-foreground">
              {checkOut ? checkOut.toLocaleDateString() : "Select date"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total</p>
            <p className="text-lg font-semibold text-accent">
              {checkIn && checkOut
                ? `N$${Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) * (roomId === "single" ? 800 : 1200)}`
                : "N$0"}
            </p>
          </div>
        </div>
      </div>

      <button
        disabled={!checkIn || !checkOut}
        className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Complete Booking
      </button>
    </div>
  )
}
