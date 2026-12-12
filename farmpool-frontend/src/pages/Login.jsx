import { useState } from "react";
import {
  Sprout,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Tractor
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    setMessage(
      "Your login request was received.Authentication will be available after backend integration"
    )

    // Frontend demo only.
    // Real authentication will be connected to FastAPI later.
    alert("Login form submitted! Backend authentication is not connected yet.");
  }

  return (
    <div className="login-page">

      <div className="login-left">
        <Link to="/" className="login-logo">
          <Sprout size={32} />
          <span>FARMPOOL</span>
        </Link>

        <div className="login-welcome">
          <span className="login-tag">
            <Tractor size={16} /> SMART AGRICULTURE
          </span>

          <h1>
            Welcome Back to
            <span> FARMPOOL.</span>
          </h1>

          <p>
            Connect with farmers, access shared equipment
            and discover smarter agricultural opportunities.
          </p>
        </div>

        <div className="login-bottom">
          <Sprout size={20} />
          Smart Farming. Shared Growth.
        </div>
      </div>

      <div className="login-right">

        <div className="login-card">

          <div className="login-heading">
            <h2>Welcome Back!</h2>
            <p>Login to your FARMPOOL account.</p>
          </div>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <div className="login-input">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>

            <div className="login-input">
              <Lock size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                
              >

                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>

              <span className="forgot-password">
                Forgot password?
              </span>
            </div>

            <button type="submit" className="login-submit">
              Login to FARMPOOL <ArrowRight size={18} />
            </button>

          </form>

          <div className="login-register">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Login;