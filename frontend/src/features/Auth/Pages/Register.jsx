
import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/register.css";

function Register() {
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

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log({
      ...formData,
      accountType
    });

    alert("Registration form submitted successfully!");
  }

  return (
    <div className="register-container">

      {/* Left Section */}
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

      {/* Right Section */}
      <div className="register-right">
        <div className="register-card">

          <h2>Create Account</h2>

          <p className="register-subtitle">
            Join Manddi and start exploring.
          </p>

          {/* Account Type */}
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

            {/* Shopkeeper Fields */}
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

            <button type="submit" className="register-button">
              Create Account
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
