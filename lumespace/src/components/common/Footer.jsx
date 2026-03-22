import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="logo-icon"><Sparkles size={20} /></div>
              <span>Lume<span className="logo-accent">Space</span></span>
            </Link>
            <p className="footer-desc">
              Premium private rooms for gaming, movies, parties & more.
              Your perfect space awaits.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" id="social-instagram" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="social-link" id="social-facebook" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="social-link" id="social-whatsapp" aria-label="WhatsApp"><MessageCircle size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/rooms">Browse Rooms</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
          </div>

          {/* Room Types */}
          <div className="footer-section">
            <h4>Room Types</h4>
            <Link to="/rooms">Gaming Rooms</Link>
            <Link to="/rooms">Movie Rooms</Link>
            <Link to="/rooms">Party Rooms</Link>
            <Link to="/rooms">Couple Pods</Link>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <MapPin size={16} />
              <span>123 Galle Road, Colombo 03, Sri Lanka</span>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <span>+94 77 123 4567</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>hello@lumespace.lk</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 LumeSpace. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
