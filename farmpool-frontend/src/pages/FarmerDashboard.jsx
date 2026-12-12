import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sprout,
  LayoutDashboard,
  Tractor,
  Warehouse,
  ClipboardList,
  Search,
  Bell,
  MapPin,
  Menu,
  X,
  User,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import "./FarmerDashboard.css";

function FarmerDashboard() {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const resources = [
    {
      id: 1,
      name: "Tractor",
      type: "Equipment",
      location: "Vijayawada",
      price: "₹800/hour",
      icon: "🚜",
    },
    {
      id: 2,
      name: "Harvester",
      type: "Equipment",
      location: "Guntur",
      price: "₹1,500/hour",
      icon: "🌾",
    },
    {
      id: 3,
      name: "Cold Storage",
      type: "Storage",
      location: "Eluru",
      price: "₹3/kg/month",
      icon: "🏭",
    },
  ];

  const filteredResources = resources.filter((item) =>
    `${item.name} ${item.type} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="fp-dashboard">

      {/* SIDEBAR */}
      <aside className={`fp-sidebar ${sidebarOpen ? "" : "collapsed"}`}>

        <div className="fp-logo">
          <Sprout size={30} />
          {sidebarOpen && <span>FARMPOOL</span>}
        </div>

        <nav className="fp-sidebar-nav">

          <Link to="/dashboard" className="fp-nav-item active">
            <LayoutDashboard size={20} />
            {sidebarOpen && <span>Dashboard</span>}
          </Link>

          <Link to="/owner-dashboard" className="fp-nav-item">
            <Tractor size={20} />
            {sidebarOpen && <span>Equipment Sharing</span>}
          </Link>

          <Link to="/storage" className="fp-nav-item">
            <Warehouse size={20} />
            {sidebarOpen && <span>Storage Finder</span>}
          </Link>

          <a href="#my-requests" className="fp-nav-item">
            <ClipboardList size={20} />
            {sidebarOpen && <span>My Requests</span>}
          </a>

          <Link to="/register" className="fp-nav-item">
            <User size={20} />
            {sidebarOpen && <span>Farmer Community</span>}
          </Link>

        </nav>

        <Link to="/" className="fp-back-home">
          <ArrowRight size={18} />
          {sidebarOpen && <span>Back to Home</span>}
        </Link>

      </aside>

      {/* MAIN AREA */}
      <main className="fp-main">

        {/* HEADER */}
        <header className="fp-header">

          <div className="fp-header-left">

            <button
              className="fp-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div>
              <h2>Farmer Dashboard</h2>
              <p>Welcome to your FARMPOOL workspace</p>
            </div>

          </div>

          <div className="fp-header-right">

            {/* NOTIFICATION */}
            <div className="fp-notification-wrapper">

              <button
                className="fp-icon-btn"
                aria-label="Notifications"
                onClick={() =>
                  setNotificationsOpen(!notificationsOpen)
                }
              >
                <Bell size={21} />
                <span className="fp-notification-dot"></span>
              </button>

              {notificationsOpen && (
                <div className="fp-notification-menu">
                  <h3>Notifications</h3>
                  <p>No new notifications.</p>
                </div>
              )}

            </div>

            {/* FARMER ACCOUNT */}
            <div className="fp-account-wrapper">

              <button
                className="fp-account-btn"
                onClick={() => setAccountOpen(!accountOpen)}
              >
                <User size={20} />
                <span>Farmer Account</span>
              </button>

              {accountOpen && (
                <div className="fp-account-menu">
                  <strong>Farmer Account</strong>
                  <p>FARMPOOL demo profile</p>
                  <Link to="/register">
                    Register / Update Profile
                  </Link>
                </div>
              )}

            </div>

          </div>

        </header>

        {/* DASHBOARD CONTENT */}
        <div className="fp-content">

          {/* WELCOME */}
          <section className="fp-welcome">
            <div>
              <h1>Grow Together, Farm Smarter! 🌱</h1>
              <p>
                Discover farming equipment and storage
                resources available around you.
              </p>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="fp-stats">

            <div className="fp-stat-card">
              <Tractor size={28} />
              <div>
                <h3>2</h3>
                <p>Equipment Resources</p>
              </div>
            </div>

            <div className="fp-stat-card">
              <Warehouse size={28} />
              <div>
                <h3>1</h3>
                <p>Storage Resources</p>
              </div>
            </div>

            <div className="fp-stat-card">
              <ClipboardList size={28} />
              <div>
                <h3>0</h3>
                <p>My Requests</p>
              </div>
            </div>

          </section>

          {/* RESOURCE SEARCH */}
          <section className="fp-resources">

            <div className="fp-section-heading">
              <div>
                <h2>Explore Available Resources</h2>
                <p>Find equipment and storage facilities.</p>
              </div>
            </div>

            <div className="fp-search">
              <Search size={20} />

              <input
                type="text"
                placeholder="Search equipment, storage or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* RESOURCE CARDS */}
            <div className="fp-resource-grid">

              {filteredResources.map((item) => (

                <article
                  className="fp-resource-card"
                  key={item.id}
                >

                  <div className="fp-resource-icon">
                    {item.icon}
                  </div>

                  <span className="fp-resource-type">
                    {item.type}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="fp-resource-location">
                    <MapPin size={15} />
                    {item.location}
                  </p>

                  <strong>{item.price}</strong>

                  <Link
                    to={
                      item.type === "Equipment"
                        ? "/owner-dashboard"
                        : "/storage"
                    }
                    className="fp-explore-btn"
                  >
                    Explore Resource
                    <ArrowRight size={16} />
                  </Link>

                </article>

              ))}

              {filteredResources.length === 0 && (
                <div className="fp-empty">
                  <Search size={30} />
                  <p>No matching resources found.</p>
                  <button onClick={() => setSearch("")}>
                    Clear Search
                  </button>
                </div>
              )}

            </div>

          </section>

          {/* MY REQUESTS */}
          <section className="fp-requests" id="my-requests">

            <div className="fp-requests-heading">
              <ClipboardList size={24} />
              <h2>My Requests</h2>
            </div>

            <div className="fp-no-requests">
              <CheckCircle size={30} />
              <p>You haven't submitted any requests yet.</p>
              <Link to="/owner-dashboard">
                Explore Equipment
                <ArrowRight size={16} />
              </Link>
            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default FarmerDashboard;