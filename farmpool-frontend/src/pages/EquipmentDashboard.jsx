import "./EquipmentDashboard.css";
import { useState, useEffect } from "react";

import {
  getEquipment,
  createEquipment,
  updateEquipmentAvailability
} from "../api/api";

import {
  Sprout,
  LayoutDashboard,
  Tractor,
  ClipboardList,
  Plus,
  MapPin,
  IndianRupee,
  CheckCircle,
  Clock,
  Warehouse
} from "lucide-react";

function EquipmentDashboard() {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [saving, setSaving] = useState(false);

  // GPS COORDINATES
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [gpsMessage, setGpsMessage] = useState("");

  // LOAD EQUIPMENT FROM BACKEND
  useEffect(() => {
    async function loadEquipment() {
      try {
        const data = await getEquipment();

        setEquipment(
          data.map(item => ({
            ...item,
            type: item.category,
            price: item.price_per_day,
            status: item.available ? "Available" : "Unavailable"
          }))
        );
      } catch (err) {
        console.error("Equipment loading error:", err);
        setError("Unable to load equipment. Check backend connection.");
      } finally {
        setLoading(false);
      }
    }

    loadEquipment();
  }, []);

  // GET CURRENT GPS LOCATION
  function getCurrentLocation() {
    if (!navigator.geolocation) {
      setGpsMessage("GPS is not supported by this browser.");
      return;
    }

    setGpsMessage("Getting your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setGpsMessage("Location captured successfully!");
      },
      (error) => {
        console.error("GPS error:", error);
        setGpsMessage(
          "Unable to get location. Please allow location access."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  }

  // ADD EQUIPMENT TO BACKEND DATABASE
  async function addEquipment(e) {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const newEquipment = await createEquipment({
        name: name,
        category: "Farm Machinery",
        location: location,
        latitude: latitude,
        longitude: longitude,
        price_per_day: Number(price)
      });

      setEquipment(prev => [
        ...prev,
        {
          ...newEquipment,
          type: newEquipment.category,
          price: newEquipment.price_per_day,
          status: newEquipment.available ? "Available" : "Unavailable"
        }
      ]);

      setName("");
      setPrice("");
      setLocation("");
      setLatitude(null);
      setLongitude(null);
      setGpsMessage("");
      setShowForm(false);

      alert("Equipment added successfully!");

    } catch (err) {
      console.error("Add equipment error:", err);
      alert("Unable to add equipment. Please check backend.");
    } finally {
      setSaving(false);
    }
  }

  // UPDATE AVAILABILITY IN BACKEND DATABASE
  async function toggleAvailability(id) {
    const currentItem = equipment.find(item => item.id === id);

    if (!currentItem) return;

    const newAvailable = currentItem.status !== "Available";

    try {
      const updatedItem = await updateEquipmentAvailability(
        id,
        newAvailable
      );

      setEquipment(prev =>
        prev.map(item =>
          item.id === id
            ? {
                ...item,
                ...updatedItem,
                type: updatedItem.category,
                price: updatedItem.price_per_day,
                status: updatedItem.available
                  ? "Available"
                  : "Unavailable"
              }
            : item
        )
      );

    } catch (err) {
      console.error("Availability update error:", err);
      alert("Unable to update availability. Please try again.");
    }
  }

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <Sprout size={28} />
          <h2>FARMPOOL</h2>
        </div>

        <p className="sidebar-label">OWNER MENU</p>

        <a href="/owner-dashboard" className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </a>

        <a href="#my-equipment" className="sidebar-link">
          <Tractor size={19} />
          My Equipment
        </a>

        <a href="#owner-requests" className="sidebar-link">
          <ClipboardList size={19} />
          Farmer Requests
        </a>

        <a href="/dashboard" className="sidebar-link">
          <Warehouse size={19} />
          Farmer Dashboard
        </a>

        <div className="sidebar-bottom">
          <Sprout size={20} />
          <p>FARMPOOL Owners</p>
          <small>Share your resources</small>
        </div>

      </aside>

      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">

        {/* TOPBAR */}
        <header className="dashboard-topbar">

          <div>
            <h2>Equipment Owner Dashboard</h2>
            <p>Manage your agricultural equipment.</p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">O</div>

            <div>
              <strong>Equipment Owner</strong>
              <small>Owner Account</small>
            </div>
          </div>

        </header>

        {/* WELCOME */}
        <section className="dashboard-welcome">

          <div>
            <span>OWNER WORKSPACE</span>

            <h1>Welcome, Equipment Owner! 🚜</h1>

            <p>
              List your equipment, manage availability
              and connect with farmers.
            </p>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="dashboard-stats">

          <div className="stat-card">
            <div className="stat-icon green">
              <Tractor size={24} />
            </div>

            <p>Total Equipment</p>
            <h2>{equipment.length}</h2>
            <small>Your listed machinery</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <CheckCircle size={24} />
            </div>

            <p>Available</p>

            <h2>
              {equipment.filter(e => e.status === "Available").length}
            </h2>

            <small>Ready for rental</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock size={24} />
            </div>

            <p>Unavailable</p>

            <h2>
              {equipment.filter(e => e.status === "Unavailable").length}
            </h2>

            <small>Currently unavailable</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <ClipboardList size={24} />
            </div>

            <p>Farmer Requests</p>
            <h2>0</h2>
            <small>Demo data</small>
          </div>

        </section>

        {/* EQUIPMENT SECTION */}
        <section className="owner-section" id="my-equipment">

          <div className="resource-heading">

            <div>
              <h2>My Equipment</h2>
              <p>Manage your machinery listings.</p>
            </div>

            <button
              className="add-equipment-btn"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={18} />
              Add Equipment
            </button>

          </div>

          {/* ADD EQUIPMENT FORM */}
          {showForm && (

            <form className="equipment-form" onSubmit={addEquipment}>

              <h3>Add New Equipment</h3>

              <label>Equipment Name</label>

              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Example: Tractor"
                required
              />

              <label>Rental Price per Day (₹)</label>

              <input
                type="number"
                min="1"
                value={price}
                onChange={e => setPrice(e.target.value)}
                placeholder="Example: 1500"
                required
              />

              <label>Location</label>

              <input
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Village / City"
                required
              />

              {/* GPS BUTTON */}
              <button
                type="button"
                className="request-btn"
                onClick={getCurrentLocation}
              >
                <MapPin size={16} />
                Use My Current Location
              </button>

              {gpsMessage && (
                <p style={{ color: "green", marginTop: "8px" }}>
                  {gpsMessage}
                </p>
              )}

              {latitude !== null && longitude !== null && (
                <p style={{ fontSize: "13px" }}>
                  GPS: {latitude.toFixed(6)}, {longitude.toFixed(6)}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Equipment"}
              </button>

            </form>

          )}

          {/* LOADING AND ERRORS */}
          {loading && <p>Loading equipment...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && equipment.length === 0 && (
            <p>No equipment found.</p>
          )}

          {/* EQUIPMENT CARDS */}
          <div className="resource-grid">

            {equipment.map(item => (

              <article className="resource-card" key={item.id}>

                <div className="resource-icon">
                  <Tractor size={30} />
                </div>

                <span className="available-label">
                  {item.status}
                </span>

                <h3>{item.name}</h3>

                <p>{item.type}</p>

                <div className="resource-location">
                  <MapPin size={15} />
                  {item.location}
                </div>

                <h4>
                  <IndianRupee
                    size={15}
                    style={{ display: "inline" }}
                  />
                  {item.price} / day
                </h4>

                <button
                  className="request-btn"
                  onClick={() => toggleAvailability(item.id)}
                >
                  Change Availability
                </button>

              </article>

            ))}

          </div>

        </section>

        {/* FARMER REQUESTS */}
        <section className="activity-section" id="owner-requests">

          <h2>Farmer Requests</h2>

          <div className="activity-item">

            <ClipboardList size={20} />

            <div>
              <strong>No requests yet</strong>

              <p>
                Farmer rental requests will appear here
                when connected to the backend.
              </p>
            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default EquipmentDashboard;