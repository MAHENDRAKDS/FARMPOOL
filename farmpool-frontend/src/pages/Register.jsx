import { useState } from "react";
import { Link } from "react-router-dom";
import { Sprout, ArrowLeft, UserPlus } from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    role: "Farmer",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Welcome to FARMPOOL, ${formData.name}! Registration prototype submitted.`
    );

    setFormData({
      name: "",
      phone: "",
      location: "",
      role: "Farmer",
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f8f1",
      padding: "30px",
    }}>
      <Link to="/" style={{
        color: "#26733b",
        textDecoration: "none",
      }}>
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <div style={{
        maxWidth: "500px",
        margin: "35px auto",
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      }}>
        <div style={{ textAlign: "center" }}>
          <Sprout size={45} color="#26733b" />
          <h1 style={{ color: "#205c31" }}>Join FARMPOOL</h1>
          <p>Become part of our smart agriculture ecosystem.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            value={formData.phone}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Village / City"
            value={formData.location}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Select Your Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Farmer">Farmer</option>
            <option value="Equipment Owner">Equipment Owner</option>
            <option value="Storage Provider">Storage Provider</option>
          </select>

          <button type="submit" style={buttonStyle}>
            <UserPlus size={18} /> Register Now
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0 18px",
  border: "1px solid #ccc",
  borderRadius: "7px",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  background: "#26733b",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
};

export default Register;