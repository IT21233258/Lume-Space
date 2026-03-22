import { Link } from 'react-router-dom';
import { Star, Users, Clock, Wifi, Gamepad2, Tv, Music, Heart } from 'lucide-react';
import './RoomCard.css';

const typeIcons = {
  Gaming: <Gamepad2 size={14} />,
  Movie: <Tv size={14} />,
  Party: <Music size={14} />,
  Couple: <Star size={14} />,
  Romantic: <Heart size={14} color="#fb7185" />,
  Tournament: <Gamepad2 size={14} />,
  'Co-working': <Wifi size={14} />
};

export default function RoomCard({ room, index = 0 }) {
  return (
    <Link
      to={`/rooms/${room.id}`}
      className="room-card animate-fadeInUp"
      style={{ animationDelay: `${index * 100}ms` }}
      id={`room-card-${room.id}`}
    >
      {/* Image */}
      <div className="room-card-image">
        <img src={room.images[0]} alt={room.name} loading="lazy" />
        <div className="room-card-overlay" />
        {room.badge && (
          <span className={`room-card-badge badge badge-${room.badge === 'Sensual' ? 'rose' : (room.popular ? 'purple' : 'blue')}`}>
            {room.badge}
          </span>
        )}
        {!room.available && (
          <div className="room-card-unavailable">
            <span>Fully Booked</span>
          </div>
        )}
        <div className="room-card-price-tag">
          <span className="price-amount">LKR {room.priceDay.toLocaleString()}</span>
          <span className="price-period">/session</span>
        </div>
      </div>

      {/* Content */}
      <div className="room-card-content">
        <div className="room-card-header">
          <div className="room-card-type">
            {typeIcons[room.type]}
            <span>{room.type}</span>
          </div>
          <div className="room-card-rating">
            <Star size={14} fill="currentColor" />
            <span>{room.rating}</span>
            <span className="rating-count">({room.reviewCount})</span>
          </div>
        </div>

        <h3 className="room-card-name">{room.name}</h3>
        <p className="room-card-desc">{room.shortDesc}</p>

        <div className="room-card-meta">
          <div className="meta-item">
            <Users size={14} />
            <span>Up to {room.capacity}</span>
          </div>
          <div className="meta-item">
            <Clock size={14} />
            <span>3hr sessions</span>
          </div>
        </div>

        <div className="room-card-amenities">
          {room.amenities.slice(0, 3).map((amenity, i) => (
            <span key={i} className="amenity-tag">{amenity}</span>
          ))}
          {room.amenities.length > 3 && (
            <span className="amenity-more">+{room.amenities.length - 3}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
