const ServiceCard = ({  name, description }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 flex items-start gap-4">
      <Icon size={28} className="text-rose" />
      <div>
        <h3 className="text-lg font-semibold text-mauve">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
