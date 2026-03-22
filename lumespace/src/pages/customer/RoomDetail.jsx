import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { addOns, timeSlots } from '../../data/rooms';
import {
  ArrowLeft, Star, Users, Clock, MapPin, Check,
  ChevronLeft, ChevronRight, Calendar, ShoppingCart, Sparkles
} from 'lucide-react';
import './RoomDetail.css';

export default function RoomDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rooms, reviews, user, createBooking } = useApp();
  const room = rooms.find(r => r.id === parseInt(id));

  const [currentImage, setCurrentImage] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [showBookingConfirm, setShowBookingConfirm] = useState(false);

  const roomReviews = useMemo(() =>
    reviews.filter(r => r.roomId === parseInt(id)),
    [reviews, id]
  );

  if (!room) {
    return (
      <div className="room-not-found">
        <h2>Room not found</h2>
        <Link to="/rooms" className="btn btn-primary">Back to Rooms</Link>
      </div>
    );
  }

  const toggleAddOn = (addOnId) => {
    setSelectedAddOns(prev =>
      prev.includes(addOnId)
        ? prev.filter(id => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const selectedSlotData = timeSlots.find(s => s.id === selectedSlot);
  const isNight = selectedSlotData?.period === 'night';
  const roomPrice = isNight ? room.priceNight : room.priceDay;
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const addOn = addOns.find(a => a.id === id);
    return sum + (addOn?.price || 0);
  }, 0);
  const totalPrice = roomPrice + addOnsTotal;

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!selectedDate || !selectedSlot) return;

    createBooking({
      roomId: room.id,
      roomName: room.name,
      date: selectedDate,
      timeSlot: selectedSlotData.label,
      addOns: selectedAddOns.map(id => addOns.find(a => a.id === id)?.name),
      total: totalPrice
    });

    setShowBookingConfirm(true);
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="room-detail-page">
      {/* Back Button */}
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn" id="back-btn">
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="container room-detail-layout">
        {/* Left: Room Info */}
        <div className="room-info">
          {/* Image Gallery */}
          <div className="room-gallery" id="room-gallery">
            <div className="gallery-main">
              <img src={room.images[currentImage]} alt={room.name} />
              {room.images.length > 1 && (
                <>
                  <button
                    className="gallery-nav gallery-prev"
                    onClick={() => setCurrentImage(prev => prev === 0 ? room.images.length - 1 : prev - 1)}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    className="gallery-nav gallery-next"
                    onClick={() => setCurrentImage(prev => prev === room.images.length - 1 ? 0 : prev + 1)}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
              {room.badge && <span className="badge badge-purple gallery-badge">{room.badge}</span>}
            </div>
            <div className="gallery-thumbs">
              {room.images.map((img, i) => (
                <button
                  key={i}
                  className={`gallery-thumb ${currentImage === i ? 'active' : ''}`}
                  onClick={() => setCurrentImage(i)}
                >
                  <img src={img} alt={`${room.name} ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Room Details */}
          <div className="room-info-content">
            <div className="room-type-badge">
              <span className="badge badge-purple">{room.type}</span>
              {!room.available && <span className="badge badge-red">Fully Booked</span>}
            </div>
            <h1>{room.name}</h1>
            <p className="room-description">{room.description}</p>

            <div className="room-meta-row">
              <div className="meta-pill"><Users size={16} /> Up to {room.capacity} people</div>
              <div className="meta-pill"><Clock size={16} /> 3 hour sessions</div>
              <div className="meta-pill"><MapPin size={16} /> Colombo 03</div>
              <div className="meta-pill">
                <Star size={16} fill="currentColor" className="star-icon" />
                {room.rating} ({room.reviewCount} reviews)
              </div>
            </div>

            {/* Pricing */}
            <div className="pricing-card glass-card">
              <h3>Pricing</h3>
              <div className="pricing-grid">
                <div className="pricing-item">
                  <span className="pricing-label">☀️ Day Rate</span>
                  <span className="pricing-value">LKR {room.priceDay.toLocaleString()}</span>
                  <span className="pricing-note">9AM - 6PM</span>
                </div>
                <div className="pricing-item">
                  <span className="pricing-label">🌙 Night Rate</span>
                  <span className="pricing-value night">LKR {room.priceNight.toLocaleString()}</span>
                  <span className="pricing-note">6PM - 3AM</span>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="amenities-section">
              <h3>Amenities & Features</h3>
              <div className="amenities-grid">
                {room.amenities.map((amenity, i) => (
                  <div key={i} className="amenity-item">
                    <Check size={16} />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="features-section-detail">
              <h3>What's Included</h3>
              <div className="features-tags">
                {room.features.map((feature, i) => (
                  <span key={i} className="feature-tag">{feature}</span>
                ))}
              </div>
            </div>

            {/* Reviews */}
            {roomReviews.length > 0 && (
              <div className="room-reviews-section">
                <h3>Reviews ({roomReviews.length})</h3>
                <div className="room-reviews-list">
                  {roomReviews.map(review => (
                    <div key={review.id} className="room-review-item">
                      <div className="review-avatar">{review.avatar}</div>
                      <div className="review-body">
                        <div className="review-top">
                          <span className="review-name">{review.user}</span>
                          <div className="review-stars-small">
                            {Array.from({ length: 5 }, (_, j) => (
                              <Star key={j} size={12} fill={j < review.rating ? 'currentColor' : 'none'} className={j < review.rating ? '' : 'empty'} />
                            ))}
                          </div>
                        </div>
                        <p className="review-text">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Booking Panel */}
        <div className="booking-panel" id="booking-panel">
          <div className="booking-panel-inner glass-card">
            <h2 className="booking-title">
              <Sparkles size={20} /> Book This Room
            </h2>

            {/* Date Selection */}
            <div className="booking-section">
              <label>Select Date</label>
              <div className="date-input-wrap">
                <Calendar size={16} />
                <input
                  type="date"
                  min={today}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field"
                  id="booking-date"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="booking-section">
              <label>Select Time Slot</label>
              <div className="time-slots-grid">
                {timeSlots.map(slot => (
                  <button
                    key={slot.id}
                    className={`time-slot-btn ${selectedSlot === slot.id ? 'selected' : ''} ${slot.period}`}
                    onClick={() => setSelectedSlot(slot.id)}
                    id={`slot-${slot.id}`}
                  >
                    <span className="slot-label">{slot.label}</span>
                    <span className="slot-time">{slot.time}</span>
                    <span className="slot-price">
                      LKR {(slot.period === 'night' ? room.priceNight : room.priceDay).toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="booking-section">
              <label>Add-ons (Optional)</label>
              <div className="addons-grid">
                {addOns.map(addOn => (
                  <button
                    key={addOn.id}
                    className={`addon-btn ${selectedAddOns.includes(addOn.id) ? 'selected' : ''}`}
                    onClick={() => toggleAddOn(addOn.id)}
                    id={`addon-${addOn.id}`}
                  >
                    <span className="addon-icon">{addOn.icon}</span>
                    <div className="addon-info">
                      <span className="addon-name">{addOn.name}</span>
                      <span className="addon-desc">{addOn.description}</span>
                    </div>
                    <span className="addon-price">+{addOn.price.toLocaleString()}</span>
                    {selectedAddOns.includes(addOn.id) && (
                      <span className="addon-check"><Check size={14} /></span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <div className="summary-row">
                <span>Room ({selectedSlotData ? (isNight ? 'Night' : 'Day') : '—'})</span>
                <span>LKR {selectedSlot ? roomPrice.toLocaleString() : '—'}</span>
              </div>
              {selectedAddOns.length > 0 && (
                <div className="summary-row">
                  <span>Add-ons ({selectedAddOns.length})</span>
                  <span>LKR {addOnsTotal.toLocaleString()}</span>
                </div>
              )}
              <div className="summary-divider" />
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>LKR {selectedSlot ? totalPrice.toLocaleString() : '—'}</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-lg booking-submit-btn"
              onClick={handleBooking}
              disabled={!selectedDate || !selectedSlot || !room.available}
              id="book-now-btn"
            >
              <ShoppingCart size={18} />
              {!user ? 'Login to Book' : 'Book Now'}
            </button>

            {!room.available && (
              <p className="booking-note">This room is currently fully booked. Please check back later.</p>
            )}
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {showBookingConfirm && (
        <div className="modal-overlay" onClick={() => setShowBookingConfirm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="confirm-icon">🎉</div>
            <h2>Booking Confirmed!</h2>
            <p>Your room <strong>{room.name}</strong> has been booked.</p>
            <div className="confirm-details">
              <div><strong>Date:</strong> {selectedDate}</div>
              <div><strong>Time:</strong> {selectedSlotData?.time}</div>
              <div><strong>Total:</strong> LKR {totalPrice.toLocaleString()}</div>
            </div>
            <p className="confirm-note">You will receive a confirmation via email.</p>
            <div className="confirm-actions">
              <Link to="/my-bookings" className="btn btn-primary" id="view-bookings-btn">
                View My Bookings
              </Link>
              <button onClick={() => setShowBookingConfirm(false)} className="btn btn-secondary" id="close-confirm-btn">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
