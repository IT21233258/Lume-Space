import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, X, ExternalLink } from 'lucide-react';
import './MyBookings.css';

export default function MyBookings() {
  const { bookings, rooms, cancelBooking, user } = useApp();

  if (!user) {
    return (
      <div className="my-bookings-page">
        <div className="container empty-state">
          <h2>Please login to view your bookings</h2>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    );
  }

  const myBookings = bookings.filter(b => b.userId === user.id);

  const statusColor = {
    confirmed: 'green',
    pending: 'orange',
    cancelled: 'red'
  };

  return (
    <div className="my-bookings-page">
      <div className="container">
        <h1 className="page-title animate-fadeInUp">My Bookings</h1>

        {myBookings.length === 0 ? (
          <div className="empty-state animate-fadeInUp">
            <p>You haven't made any bookings yet.</p>
            <Link to="/rooms" className="btn btn-primary">Browse Rooms</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {myBookings.map((booking, i) => {
              const room = rooms.find(r => r.id === booking.roomId);
              return (
                <div
                  key={booking.id}
                  className="booking-card glass-card animate-fadeInUp"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="booking-card-image">
                    <img src={room?.images[0] || ''} alt={booking.roomName || room?.name} />
                  </div>
                  <div className="booking-card-content">
                    <div className="booking-card-header">
                      <h3>{booking.roomName || room?.name}</h3>
                      <span className={`badge badge-${statusColor[booking.status]}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="booking-card-details">
                      <div className="booking-detail"><Calendar size={14} /> {booking.date}</div>
                      <div className="booking-detail"><Clock size={14} /> {booking.timeSlot}</div>
                      <div className="booking-detail"><MapPin size={14} /> Colombo 03</div>
                    </div>
                    {booking.addOns?.length > 0 && (
                      <div className="booking-addons">
                        {booking.addOns.map((addon, j) => (
                          <span key={j} className="addon-pill">{addon}</span>
                        ))}
                      </div>
                    )}
                    <div className="booking-card-footer">
                      <span className="booking-total">LKR {booking.total?.toLocaleString()}</span>
                      <div className="booking-actions">
                        <Link to={`/rooms/${booking.roomId}`} className="btn btn-secondary btn-sm">
                          <ExternalLink size={14} /> View Room
                        </Link>
                        {booking.status !== 'cancelled' && (
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="btn btn-outline btn-sm cancel-btn"
                          >
                            <X size={14} /> Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
