
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/context/AuthContext";
import "../style/register.css";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [accountType, setAccountType] = useState("customer");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    shopName: "",
    market: "",
    shopNumber: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // Handle registration
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,

          // Map frontend account type to backend role
          role: accountType === "shopkeeper" ? "seller" : "customer"
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }

      // Save user information in AuthContext
      login(result.data);

      // Navigate after successful registration
      navigate("/");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-container">

      <div className="register-left">
        <h1>Join <span>Manddi</span></h1>

        <p>
          Discover local markets, explore products in 3D,
          compare prices and connect with local shopkeepers.
        </p>

        <div className="register-features">
          <div>✓ Explore products from local markets</div>
          <div>✓ Compare prices across multiple shops</div>
          <div>✓ Find exact shop locations</div>
          <div>✓ Grow your local business</div>
        </div>
      </div>

      <div className="register-right">
        <div className="register-card">

          <h2>Create Account</h2>

          <p className="register-subtitle">
            Join Manddi and start exploring.
          </p>

          <div className="account-type">
            <button
              type="button"
              className={accountType === "customer" ? "active" : ""}
              onClick={() => setAccountType("customer")}
            >
              Customer
            </button>

            <button
              type="button"
              className={accountType === "shopkeeper" ? "active" : ""}
              onClick={() => setAccountType("shopkeeper")}
            >
              Shopkeeper
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="register-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="register-input-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            {accountType === "shopkeeper" && (
              <>
                <div className="register-input-group">
                  <label>Shop Name</label>
                  <input
                    type="text"
                    name="shopName"
                    value={formData.shopName}
                    onChange={handleChange}
                    placeholder="Enter your shop name"
                    required
                  />
                </div>

                <div className="register-input-group">
                  <label>Market Name</label>
                  <input
                    type="text"
                    name="market"
                    value={formData.market}
                    onChange={handleChange}
                    placeholder="Enter market name"
                    required
                  />
                </div>

                <div className="register-input-group">
                  <label>Shop Number</label>
                  <input
                    type="text"
                    name="shopNumber"
                    value={formData.shopNumber}
                    onChange={handleChange}
                    placeholder="Enter shop number"
                    required
                  />
                </div>
              </>
            )}

            <div className="register-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
              />
            </div>

            <div className="register-input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              />
            </div>

            {error && (
              <p style={{ color: "red" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="register-switch">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Register;
