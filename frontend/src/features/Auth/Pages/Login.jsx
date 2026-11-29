
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";

function Login() {
  const navigate = useNavigate();

  // Store email and password
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle login form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      // Store JWT token for the current browser session
      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem(
        "user",
        JSON.stringify(result.data)
      );

      // Navigate after successful login
      navigate("/");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">
        <h1>Welcome to <span>Manddi</span></h1>

        <p>
          Discover local markets, compare prices,
          explore products in 3D and find the best deals.
        </p>

        <div className="auth-features">
          <div>✓ Discover local products</div>
          <div>✓ Compare prices across shops</div>
          <div>✓ Explore products in 3D</div>
          <div>✓ Find exact shop locations</div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <h2>Login to Manddi</h2>
          <p className="auth-subtitle">
            Welcome back! Please enter your details.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="auth-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">Forgot password?</a>
            </div>

            {error && (
              <p style={{ color: "red" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
