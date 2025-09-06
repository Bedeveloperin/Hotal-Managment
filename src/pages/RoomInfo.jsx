import RoomCard from "../Components/RoomCard";

const RoomInfo = () => {
     const rooms = [
    { id: 1, name: "Standard Room", price: 2500, image: "/images/room1.jpg" },
    { id: 2, name: "Deluxe Room", price: 3500, image: "/images/room2.jpg" },
    { id: 3, name: "Suite", price: 6000, image: "/images/room3.jpg" },
  ];
  return (
     <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-mauve mb-6">Available Rooms</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {rooms.map(room => <RoomCard key={room.id} {...room} />)}
      </div>
    </div>
  );
};

export default RoomInfo;