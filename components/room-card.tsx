"use client"

export default function RoomCard({
  room,
  isSelected,
  onSelect,
}: {
  room: any
  isSelected: boolean
  onSelect: () => void
}) {
  return (
    <div
      className={`rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
        isSelected ? "border-accent shadow-lg" : "border-border hover:border-accent/50"
      }`}
    >
      {/* Room Image */}
      <img src={room.image || "/placeholder.svg"} alt={room.name} className="w-full h-64 object-cover" />

      {/* Room Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{room.name}</h3>
            <p className="text-lg text-accent font-semibold">N${room.price}/night</p>
          </div>
        </div>

        <p className="text-muted-foreground mb-4">{room.description}</p>

        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-2">Amenities:</h4>
          <ul className="grid grid-cols-2 gap-2">
            {room.amenities.map((amenity: string) => (
              <li key={amenity} className="text-sm text-muted-foreground flex items-start">
                <span className="text-accent mr-2">✓</span>
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onSelect}
          className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
            isSelected ? "bg-accent text-white" : "bg-muted text-foreground hover:bg-accent/10"
          }`}
        >
          {isSelected ? "Selected - Choose Dates" : "Select Room"}
        </button>
      </div>
    </div>
  )
}
