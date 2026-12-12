import {
  Sprout,
  Tractor,
  Warehouse,
  Users,
  ArrowRight,
  LayoutDashboard,
  ShieldCheck,
  Leaf,
  TrendingUp
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="modern-home">

      {/* HERO SECTION */}
      <section className="modern-hero" id="home">
        <div className="hero-content-modern">

          <span className="hero-tag">
            <Leaf size={16} /> SMART AGRICULTURE PLATFORM
          </span>

          <h1>
            Growing Together.
            <br />
            <span>Farming Smarter.</span>
          </h1>

          <p>
            Empowering farmers with shared agricultural
            equipment, reliable storage and a connected
            farming community.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="modern-primary-btn">
              Explore Platform <ArrowRight size={18} />
            </Link>

            <a href="#features" className="modern-secondary-btn">
              Discover Features
            </a>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={19} />
            <span>Built for farmers. Powered by collaboration.</span>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <div className="hero-image-content">
              <Sprout size={58} />
              <h3>Smart Farming</h3>
              <p>Shared resources. Better opportunities.</p>
            </div>
          </div>

          <div className="floating-card">
            <TrendingUp size={22} />
            <div>
              <strong>Grow Together</strong>
              <small>Share resources, reduce costs</small>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="modern-features" id="features">

        <div className="modern-section-heading">
          <span>OUR ECOSYSTEM</span>
          <h2>Everything Farmers Need</h2>
          <p>
            One platform connecting agricultural resources
            and farming opportunities.
          </p>
        </div>

        <div className="modern-feature-grid">

          <div className="modern-feature-card">
            <div className="modern-feature-icon">
              <Tractor size={32} />
            </div>
            <h3>Equipment Sharing</h3>
            <p>
              Access tractors, harvesters and farming
              machinery whenever you need them.
            </p>
            <Link to="/owner-dashboard">
              Explore Equipment <ArrowRight size={17} />
            </Link>
          </div>

          <div className="modern-feature-card">
            <div className="modern-feature-icon">
              <Warehouse size={32} />
            </div>
            <h3>Storage Finder</h3>
            <p>
              Discover agricultural storage facilities
              and find space for your harvest.
            </p>
            <Link to="/storage">
              Find Storage <ArrowRight size={17} />
            </Link>
          </div>

          <div className="modern-feature-card">
            <div className="modern-feature-icon">
              <Users size={32} />
            </div>
            <h3>Farmer Community</h3>
            <p>
              Connect with farmers and build a stronger
              agricultural community.
            </p>
            <Link to="/register">
              Join Community <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="modern-stats">
        <div>
          <Sprout size={30} />
          <h3>One Platform</h3>
          <p>For agricultural resources</p>
        </div>

        <div>
          <Tractor size={30} />
          <h3>Equipment</h3>
          <p>Shared farming machinery</p>
        </div>

        <div>
          <Warehouse size={30} />
          <h3>Storage</h3>
          <p>Find storage facilities</p>
        </div>

        <div>
          <Users size={30} />
          <h3>Community</h3>
          <p>Connected farmers</p>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="modern-dashboard">
        <div>
          <span>YOUR FARMING WORKSPACE</span>
          <h2>Manage Your Farming Activities</h2>
          <p>
            Access your dashboard to explore available
            resources and manage your farming activities.
          </p>

          <Link to="/dashboard" className="modern-primary-btn">
            Open Dashboard <ArrowRight size={18} />
          </Link>
        </div>

        <LayoutDashboard size={100} />
      </section>

      {/* ABOUT */}
      <section className="modern-about" id="about">
        <Sprout size={36} />
        <h2>About FARMPOOL</h2>
        <p>
          FARMPOOL is a smart agricultural ecosystem
          designed to bring farmers, equipment owners
          and storage providers together.
          Our goal is to make farming resources more
          accessible through sharing and collaboration.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="modern-footer">
        <h2><Sprout size={24} /> FARMPOOL</h2>
        <p>Smart Farming. Shared Growth.</p>
        <small>© 2026 FARMPOOL. Smart Agriculture Ecosystem.</small>
      </footer>

    </div>
  );
}

export default Home;