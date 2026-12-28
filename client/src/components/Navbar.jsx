import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/?search=${encodeURIComponent(q)}` : "/");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">🛍️</span> Shopora
        </Link>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for products..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <nav className="nav-links">
          <Link to="/">Home</Link>

          {isAdmin && <Link to="/admin" className="admin-link">⚙️ Admin</Link>}

          <Link to="/" className="cart-btn">
            🛒 <span>Cart</span>
            <span className="cart-count">0</span>
          </Link>

          {user ? (
            <>
              <span className="nav-user">👤 {user.name.split(" ")[0]}</span>
              <button className="nav-logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="nav-register">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
