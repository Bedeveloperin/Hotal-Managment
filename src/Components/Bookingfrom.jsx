import { useState } from "react";

const BookingForm = () => {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    roomType: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking submitted: ${JSON.stringify(form)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-6 space-y-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold text-mauve">Book a Room</h2>
      <div>
        <label className="block text-sm">Check-in</label>
        <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm">Check-out</label>
        <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm">Guests</label>
        <input type="number" name="guests" min="1" value={form.guests} onChange={handleChange} className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm">Room Type</label>
        <select name="roomType" value={form.roomType} onChange={handleChange} className="w-full border rounded-lg px-3 py-2">
          <option value="">Select...</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
        </select>
      </div>
      <button type="submit" className="w-full bg-rose text-white py-2 rounded-lg hover:bg-mauve">
        Confirm Booking
      </button>
    </form>
  );
};

export default BookingForm;
