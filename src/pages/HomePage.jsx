import RoomCard from "../Components/RoomCard";
import ServiceCard from "../Components/ServiceCard";
import BookingForm from "../Components/Bookingfrom";
import { CiWifiOn } from "react-icons/ci";
const HomePage = () => {
const rooms = [
    { id: 1, name: "Deluxe Room", price: 3500, image: "/images/room1.jpg" },
    { id: 2, name: "Suite", price: 6000, image: "/images/room2.jpg" },
  ];

  const services = [
    {name: "Restaurant", description: "Delicious meals served daily.", icon: " "},
    {name: "Free Wi-Fi", description: "High-speed internet access.", icon: " <CiWifiOn />" },
    {name: "Parking", description: "Safe parking for all guests.",icon: " " },
  ];

    
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="bg-sky py-16 text-center">
        <h1 className="text-4xl font-bold text-mauve">Welcome to Our Hotel</h1>
        <p className="mt-4 text-gray-700">Luxury, comfort, and unforgettable experiences.</p>
      </section>

      {/* Featured Rooms */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-mauve mb-6">Featured Rooms</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {rooms.map(room => <RoomCard key={room.id} {...room} />)}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-mauve mb-6">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={i} {...s} />)}
        </div>
      </section>

      {/* Booking Form */}
      <section className="max-w-6xl mx-auto px-4">
        <BookingForm />
      </section>
    </div>
  )
}

export default HomePage
