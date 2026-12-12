import { Sprout } from "lucide-react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Sprout size={28} />
        <h2>FARMPOOL</h2>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
            Login
        </Link>
        <button className="signup-btn">Get Started</button>
      </div>

    </nav>
  );
}

export default Navbar;