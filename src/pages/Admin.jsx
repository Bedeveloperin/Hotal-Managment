import { Routes, Route } from "react-router-dom";
import AdminSidebar from "../Components/AdminSidebar";

// Dummy pages (you can replace with real components later)
const Rooms = () => <div className="p-6">Manage Rooms</div>;
const Services = () => <div className="p-6">Manage Services</div>;
const Bookings = () => <div className="p-6">Manage Bookings</div>;
const Users = () => <div className="p-6">Manage Users</div>;

export default function Admin() {
  return (
    <div className="flex min-h-screen bg-mint">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 bg-white rounded-l-2xl shadow-xl p-6">
        <Routes>
          <Route path="rooms" element={<Rooms />} />
          <Route path="services" element={<Services />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="users" element={<Users />} />
          {/* Default */}
          <Route path="*" element={<div className="p-6">Select a section</div>} />
        </Routes>
      </div>
    </div>
  );
}
