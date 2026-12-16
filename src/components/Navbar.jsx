import { NavLink } from "react-router-dom";

function Navbar() {
  // NavLink gives us "isActive", so the current page looks different.
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <span className="brand">🍛 My Collection</span>
      <div className="nav-links">
        {/* "end" makes Home active only on exactly "/" */}
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/items" className={linkClass}>Items</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
