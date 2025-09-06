import ServiceCard from "../Components/ServiceCard";
const Services = () => {
      const services = [
    {  name: "Restaurant", description: "Enjoy a wide variety of meals." },
    {  name: "Free Wi-Fi", description: "Stay connected during your stay." },
    {  name: "Parking", description: "Ample parking space available." },
    {  name: "Gym", description: "State-of-the-art fitness equipment." },
    {  name: "Cafe", description: "Relax with coffee and snacks." },
  ];
  return (
  <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-mauve mb-6">Our Services</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => <ServiceCard key={i} {...s} />)}
      </div>
    </div>
  );
};

export default Services;
