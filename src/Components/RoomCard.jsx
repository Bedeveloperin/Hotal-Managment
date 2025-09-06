import { Link } from "react-router-dom";

const RoomCard = ({ id, image, name, price }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
      <img src={image} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-mauve">{name}</h3>
        <p className="text-gray-600">₹{price} / night</p>
        <Link
          to={`/rooms/${id}`}
          className="mt-3 inline-block bg-rose text-white px-4 py-2 rounded-lg hover:bg-mauve"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
