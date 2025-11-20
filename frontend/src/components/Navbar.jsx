import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { pathname } = useLocation();
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/tasks", label: "Tasks" },
    { to: "/calendar", label: "Calendar" }
  ];

  return (
    <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-lavender/40 px-6 py-4 flex items-center justify-between shadow-pastel">
      <span className="text-xl font-semibold text-brandBlue">Homework Tracker</span>
      {token && (
        <div className="flex gap-6 items-center">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm uppercase tracking-wide transition-colors ${
                pathname === link.to ? "text-brandBlue" : "text-midnight/70 hover:text-midnight"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 items-center">
            <span className="text-sm text-midnight/70">{user?.name}</span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="px-4 py-1.5 rounded-full bg-midnight text-white text-sm shadow-pastel"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}