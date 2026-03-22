import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="container">
          <h1 className="animate-fadeInUp">Get In <span className="hero-gradient">Touch</span></h1>
          <p className="animate-fadeInUp delay-100">Have questions? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div className="contact-form-wrap glass-card animate-slideInLeft">
              <h2>Send us a Message</h2>
              {submitted && (
                <div className="contact-success">
                  ✅ Message sent successfully! We'll get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit} className="contact-form" id="contact-form">
                <div className="form-row">
                  <div className="input-group">
                    <label>Name</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Email</label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />
                </div>
                <div className="input-group">
                  <label>Message</label>
                  <textarea
                    className="input-field"
                    rows="5"
                    placeholder="Tell us more..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" id="contact-submit">
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="contact-info animate-slideInRight">
              <div className="contact-info-card glass-card">
                <MapPin size={24} />
                <h3>Visit Us</h3>
                <p>123 Galle Road<br />Colombo 03, Sri Lanka</p>
              </div>
              <div className="contact-info-card glass-card">
                <Phone size={24} />
                <h3>Call Us</h3>
                <p>+94 77 123 4567<br />+94 11 234 5678</p>
              </div>
              <div className="contact-info-card glass-card">
                <Mail size={24} />
                <h3>Email Us</h3>
                <p>hello@lumespace.lk<br />support@lumespace.lk</p>
              </div>
              <div className="contact-info-card glass-card">
                <Clock size={24} />
                <h3>Opening Hours</h3>
                <p>Mon - Sun: 9:00 AM - 3:00 AM<br />365 days a year</p>
              </div>
              <a href="https://wa.me/94771234567" target="_blank" rel="noopener" className="whatsapp-btn btn btn-primary btn-lg" id="whatsapp-btn">
                <MessageCircle size={20} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
