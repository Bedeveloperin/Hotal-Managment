import { useState } from "react";
import { Link } from "react-router-dom";
import { MdMenu } from "react-icons/md";
import { RiCloseLargeLine } from "react-icons/ri";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const commonLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/services", label: "Services" },
    { path: "/rooms", label: "Rooms" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-mint shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-mauve">HotelMgmt</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {commonLinks.map(link => (
            <Link key={link.path} to={link.path} className="hover:text-rose">
              {link.label}
            </Link>
          ))}
          {user?.role === "admin" && (
            <Link to="/admin" className="hover:text-rose">Admin</Link>
          )}
          {user ? (
            <button onClick={logout} className="hover:text-rose">Logout</button>
          ) : (
            <Link to="/login" className="hover:text-rose">Login</Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <RiCloseLargeLine /> : <MdMenuMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-4 py-3 space-y-2">
          {commonLinks.map(link => (
            <Link key={link.path} to={link.path} className="block hover:text-rose">
              {link.label}
            </Link>
          ))}
          {user?.role === "admin" && (
            <Link to="/admin" className="block hover:text-rose">Admin</Link>
          )}
          {user ? (
            <button onClick={logout} className="block hover:text-rose">Logout</button>
          ) : (
            <Link to="/login" className="block hover:text-rose">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
