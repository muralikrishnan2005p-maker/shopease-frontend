import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-logo" onClick={() => navigate("/")}>
        🛍️ ShopEase
      </h1>
      <div className="navbar-links">
        <span className="navbar-link" onClick={() => navigate("/")}>
          Products
        </span>
        {token ? (
          <>
            <span className="navbar-link" onClick={() => navigate("/cart")}>
              🛒 Cart
            </span>
            <span className="navbar-link" onClick={() => navigate("/orders")}>
              My Orders
            </span>
            <button className="btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="btn-outline" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="btn-primary" onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;