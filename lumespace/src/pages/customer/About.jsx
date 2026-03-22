import { Link } from 'react-router-dom';
import { Target, Heart, Shield, Award, Users, Zap, ArrowRight } from 'lucide-react';
import './About.css';

export default function About() {
  const team = [
    { name: "Founder", role: "CEO & Visionary", avatar: "F" },
    { name: "Manager", role: "Operations", avatar: "M" },
    { name: "Tech Lead", role: "Development", avatar: "T" },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="container">
          <h1 className="animate-fadeInUp">About <span className="hero-gradient">LumeSpace</span></h1>
          <p className="animate-fadeInUp delay-100">
            We're reimagining private entertainment in Sri Lanka. Premium rooms,
            world-class setups, and unforgettable experiences.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content animate-slideInLeft">
              <span className="badge badge-purple">Our Mission</span>
              <h2>Creating Spaces Where Memories Are Made</h2>
              <p>
                LumeSpace was born from a simple idea: everyone deserves a premium,
                private space to enjoy with friends, family, or that special someone.
                Whether it's an intense gaming session, a cinematic movie night, or
                an epic birthday party — we provide the perfect environment.
              </p>
              <p>
                Based in Colombo, Sri Lanka, we're bringing world-class private
                entertainment to the heart of the city. Our rooms are designed with
                top-tier equipment, luxury comfort, and a vibe that keeps you coming back.
              </p>
            </div>
            <div className="about-values animate-slideInRight">
              <div className="value-card glass-card">
                <Target size={24} />
                <h3>Premium Quality</h3>
                <p>Only the best equipment and setup for our rooms.</p>
              </div>
              <div className="value-card glass-card">
                <Shield size={24} />
                <h3>100% Privacy</h3>
                <p>Your room, your rules. Fully private and secure.</p>
              </div>
              <div className="value-card glass-card">
                <Heart size={24} />
                <h3>Customer First</h3>
                <p>Your experience is our top priority, always.</p>
              </div>
              <div className="value-card glass-card">
                <Zap size={24} />
                <h3>Innovation</h3>
                <p>Constantly upgrading to stay ahead of the curve.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            <div className="about-stat">
              <Users size={28} />
              <span className="about-stat-value">500+</span>
              <span className="about-stat-label">Happy Visitors</span>
            </div>
            <div className="about-stat">
              <Award size={28} />
              <span className="about-stat-value">4.8★</span>
              <span className="about-stat-label">Average Rating</span>
            </div>
            <div className="about-stat">
              <Target size={28} />
              <span className="about-stat-value">6</span>
              <span className="about-stat-label">Premium Rooms</span>
            </div>
            <div className="about-stat">
              <Zap size={28} />
              <span className="about-stat-value">1000+</span>
              <span className="about-stat-label">Sessions Hosted</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="about-cta glass-card">
            <h2>Ready to Experience LumeSpace?</h2>
            <p>Book your first session and see why everyone loves us.</p>
            <Link to="/rooms" className="btn btn-primary btn-lg">
              Browse Rooms <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
