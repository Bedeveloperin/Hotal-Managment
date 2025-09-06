import { NavLink } from "react-router-dom";


const AdminSidebar = () => {
  const linkClasses = "flex items-center gap-2 px-4 py-3 rounded-lg transition hover:bg-softpink";
  const activeClasses = "bg-rose text-white shadow-md";

  return (
    <aside className="w-64 bg-lavender text-gray-800 p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-6 text-mauve">Admin Panel</h2>
      <nav className="space-y-2">
        <NavLink to="rooms" className={({ isActive }) => `${linkClasses} ${isActive ? activeClasses : ""}`}>
          <BedDouble size={18} /> Rooms
        </NavLink>
        <NavLink to="services" className={({ isActive }) => `${linkClasses} ${isActive ? activeClasses : ""}`}>
          <ConciergeBell size={18} /> Services
        </NavLink>
        <NavLink to="bookings" className={({ isActive }) => `${linkClasses} ${isActive ? activeClasses : ""}`}>
          <CalendarCheck size={18} /> Bookings
        </NavLink>
        <NavLink to="users" className={({ isActive }) => `${linkClasses} ${isActive ? activeClasses : ""}`}>
          <Users size={18} /> Users
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
