
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../app/context/AuthContext";

function Navbar() {
  const { user, logout, isSeller } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
  <img
    src="/models/Apanikah.webp"
    alt="Apanikah Logo"
    className="logo-image"
  />
</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/shops">Shops</Link>

        {/* Check 1: Seller or customer */}
        {user && isSeller && (
          <Link to="/seller/dashboard">
            Seller Dashboard
          </Link>
        )}

        {/* Check 2: Logged in or logged out */}
        {user ? (
          <button onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
