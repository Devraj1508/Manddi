
import { Link } from "react-router-dom";
import "../style/login.css";

function Login() {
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

          <form>
            <div className="auth-input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="auth-input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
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

            <button type="submit" className="auth-button">
              Login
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
