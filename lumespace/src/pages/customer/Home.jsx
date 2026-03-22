import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import RoomCard from '../../components/customer/RoomCard';
import {
  Sparkles, ArrowRight, Shield, Clock, Headphones, Star,
  Gamepad2, Tv, Music, Users, Zap, Award, Heart
} from 'lucide-react';
import './Home.css';

export default function Home() {
  const { rooms, reviews } = useApp();
  const featuredRooms = rooms.filter(r => r.popular).slice(0, 3);

  const features = [
    { icon: <Shield size={28} />, title: "100% Private", desc: "Your own locked space. No strangers, no interruptions." },
    { icon: <Clock size={28} />, title: "Instant Booking", desc: "Book in seconds. Choose your room, time, and add-ons." },
    { icon: <Headphones size={28} />, title: "Premium Setup", desc: "Top-tier gaming rigs, 4K screens, and Dolby sound." },
    { icon: <Zap size={28} />, title: "Smart Pricing", desc: "Day & night rates. Special offers for regulars." },
  ];

  const stats = [
    { value: "500+", label: "Happy Customers" },
    { value: "6", label: "Premium Rooms" },
    { value: "4.8", label: "Average Rating" },
    { value: "24/7", label: "Available" },
  ];

  const roomTypes = [
    { icon: <Gamepad2 size={32} />, name: "Gaming", desc: "PC & Console gaming" },
    { icon: <Tv size={32} />, name: "Movies", desc: "Cinema experience" },
    { icon: <Music size={32} />, name: "Parties", desc: "Celebrate together" },
    { icon: <Heart size={32} color="#fb7185" />, name: "Romantic", desc: "Intimate & sensual" },
  ];

  return (
    <div className="home-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="hero-section">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid-pattern" />
        </div>

        <div className="container hero-content">
          <div className="hero-badge animate-fadeInDown">
            <Sparkles size={14} />
            <span>Sri Lanka's Premium Private Rooms</span>
          </div>

          <h1 className="hero-title animate-fadeInUp">
            Your Private
            <span className="hero-gradient"> Space </span>
            for
            <br />
            <span className="hero-gradient">Unforgettable</span> Moments
          </h1>

          <p className="hero-subtitle animate-fadeInUp delay-100">
            Premium gaming, cinematic movie nights, epic parties — all in
            your own private, luxury room. Book your escape today.
          </p>

          <div className="hero-actions animate-fadeInUp delay-200">
            <Link to="/rooms" className="btn btn-primary btn-lg" id="hero-explore-btn">
              Explore Rooms <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary btn-lg" id="hero-learn-btn">
              How It Works
            </Link>
          </div>

          {/* Stats Strip */}
          <div className="hero-stats animate-fadeInUp delay-300">
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROOM TYPES ===== */}
      <section className="section room-types-section" id="room-types">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Experience</h2>
            <p>From intense gaming battles to romantic movie nights — we have the perfect room for every mood.</p>
          </div>
          <div className="room-types-grid">
            {roomTypes.map((type, i) => (
              <Link
                to="/rooms"
                key={i}
                className="room-type-card animate-fadeInUp"
                style={{ animationDelay: `${i * 100}ms` }}
                id={`room-type-${type.name.toLowerCase()}`}
              >
                <div className="room-type-icon">{type.icon}</div>
                <h3>{type.name}</h3>
                <p>{type.desc}</p>
                <div className="room-type-arrow">
                  <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED ROOMS ===== */}
      <section className="section featured-section" id="featured-rooms">
        <div className="container">
          <div className="section-header">
            <h2>Featured Rooms</h2>
            <p>Our most popular spaces, loved by hundreds of visitors.</p>
          </div>
          <div className="grid grid-3">
            {featuredRooms.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/rooms" className="btn btn-outline" id="view-all-rooms-btn">
              View All Rooms <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY LUMESPACE ===== */}
      <section className="section features-section" id="features">
        <div className="container">
          <div className="section-header">
            <h2>Why LumeSpace?</h2>
            <p>We're not just rooms — we're experiences. Here's what makes us different.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, i) => (
              <div
                key={i}
                className="feature-card glass-card animate-fadeInUp"
                style={{ animationDelay: `${i * 100}ms` }}
                id={`feature-${i}`}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>Book in 3 Simple Steps</h2>
            <p>Getting your private room is easier than ordering food.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card animate-fadeInUp">
              <div className="step-number">01</div>
              <h3>Choose Your Room</h3>
              <p>Browse our premium rooms and pick the perfect one for your vibe.</p>
            </div>
            <div className="step-connector" />
            <div className="step-card animate-fadeInUp delay-200">
              <div className="step-number">02</div>
              <h3>Pick Date & Time</h3>
              <p>Select your preferred date and time slot. Add any extras you want.</p>
            </div>
            <div className="step-connector" />
            <div className="step-card animate-fadeInUp delay-400">
              <div className="step-number">03</div>
              <h3>Show Up & Enjoy</h3>
              <p>Arrive at your booked time. Your private room is all set up and waiting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="section reviews-section" id="reviews">
        <div className="container">
          <div className="section-header">
            <h2>What Our Visitors Say</h2>
            <p>Real reviews from real experiences.</p>
          </div>
          <div className="reviews-grid">
            {reviews.slice(0, 4).map((review, i) => (
              <div
                key={review.id}
                className="review-card glass-card animate-fadeInUp"
                style={{ animationDelay: `${i * 100}ms` }}
                id={`review-${review.id}`}
              >
                <div className="review-header">
                  <div className="review-avatar">{review.avatar}</div>
                  <div>
                    <p className="review-user">{review.user}</p>
                    <div className="review-stars">
                      {Array.from({ length: 5 }, (_, j) => (
                        <Star
                          key={j}
                          size={14}
                          fill={j < review.rating ? 'currentColor' : 'none'}
                          className={j < review.rating ? 'star' : 'star empty'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-glow" />
            <Award size={48} className="cta-icon" />
            <h2>Ready for an Unforgettable Experience?</h2>
            <p>Book your premium private room today and make memories that last forever.</p>
            <div className="cta-actions">
              <Link to="/rooms" className="btn btn-primary btn-lg" id="cta-book-btn">
                Book Now <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg" id="cta-contact-btn">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
