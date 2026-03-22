import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarCheck, Home, Users, DollarSign,
  TrendingUp, Clock, CheckCircle, XCircle, AlertCircle,
  ChevronRight, Plus, Edit, Trash2, Eye, Search
} from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { rooms, bookings, getStats, updateBookingStatus, deleteRoom, addRoom, updateRoom, isAdmin, user } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchBooking, setSearchBooking] = useState('');
  
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [roomForm, setRoomForm] = useState({
    name: '', type: 'Gaming', capacity: 2, priceDay: 0, priceNight: 0,
    description: '', shortDesc: '', available: true, image: ''
  });

  const handleOpenAddRoom = () => {
    setEditingRoom(null);
    setRoomForm({ name: '', type: 'Gaming', capacity: 2, priceDay: 0, priceNight: 0, description: '', shortDesc: '', available: true, image: '' });
    setShowRoomModal(true);
  };

  const handleOpenEditRoom = (room) => {
    setEditingRoom(room.id);
    setRoomForm({
      name: room.name,
      type: room.type,
      capacity: room.capacity,
      priceDay: room.priceDay,
      priceNight: room.priceNight,
      description: room.description || '',
      shortDesc: room.shortDesc || '',
      available: room.available,
      image: room.images && room.images.length > 0 ? room.images[0] : ''
    });
    setShowRoomModal(true);
  };

  const handleSaveRoom = (e) => {
    e.preventDefault();
    const payload = {
      ...roomForm,
      images: roomForm.image ? [roomForm.image] : ["https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=500&fit=crop"],
      amenities: editingRoom ? rooms.find(r => r.id === editingRoom).amenities : ['WiFi'],
      features: editingRoom ? rooms.find(r => r.id === editingRoom).features : [],
      rating: editingRoom ? rooms.find(r => r.id === editingRoom).rating : 0,
      reviewCount: editingRoom ? rooms.find(r => r.id === editingRoom).reviewCount : 0,
    };
    if (editingRoom) {
      updateRoom(editingRoom, payload);
    } else {
      addRoom(payload);
    }
    setShowRoomModal(false);
  };

  if (!isAdmin) {
    return (
      <div className="admin-restricted">
        <h2>Access Denied</h2>
        <p>You need admin privileges to view this page.</p>
        <Link to="/login" className="btn btn-primary">Login as Admin</Link>
      </div>
    );
  }

  const stats = getStats();

  const filteredBookings = bookings.filter(b => {
    if (!searchBooking) return true;
    const q = searchBooking.toLowerCase();
    return b.userName?.toLowerCase().includes(q) ||
      b.roomName?.toLowerCase().includes(q) ||
      b.status?.toLowerCase().includes(q);
  });

  const recentBookings = [...filteredBookings].reverse().slice(0, 10);

  const statusIcon = {
    confirmed: <CheckCircle size={16} />,
    pending: <AlertCircle size={16} />,
    cancelled: <XCircle size={16} />
  };

  const statusColor = {
    confirmed: 'green',
    pending: 'orange',
    cancelled: 'red'
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'bookings', label: 'Bookings', icon: <CalendarCheck size={18} /> },
    { id: 'rooms', label: 'Rooms', icon: <Home size={18} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
  ];

  // Revenue by day (mock chart data)
  const revenueData = [
    { day: 'Mon', amount: 12500 },
    { day: 'Tue', amount: 8700 },
    { day: 'Wed', amount: 15200 },
    { day: 'Thu', amount: 9800 },
    { day: 'Fri', amount: 22000 },
    { day: 'Sat', amount: 28500 },
    { day: 'Sun', amount: 19600 },
  ];
  const maxRevenue = Math.max(...revenueData.map(d => d.amount));

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar" id="admin-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <LayoutDashboard size={20} />
            <span>Admin Panel</span>
          </div>
          <div className="sidebar-user">
            <div className="sidebar-avatar">A</div>
            <div>
              <p className="sidebar-name">{user?.name}</p>
              <p className="sidebar-role">Administrator</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`sidebar-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              id={`tab-${tab.id}`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <ChevronRight size={14} className="sidebar-arrow" />
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="btn btn-secondary btn-sm sidebar-back">
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="admin-content">
            <h1 className="admin-title">Dashboard Overview</h1>

            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card glass-card">
                <div className="stat-card-icon revenue"><DollarSign size={24} /></div>
                <div>
                  <p className="stat-card-label">Total Revenue</p>
                  <p className="stat-card-value">LKR {stats.totalRevenue.toLocaleString()}</p>
                </div>
              </div>
              <div className="stat-card glass-card">
                <div className="stat-card-icon bookings"><CalendarCheck size={24} /></div>
                <div>
                  <p className="stat-card-label">Total Bookings</p>
                  <p className="stat-card-value">{stats.totalBookings}</p>
                </div>
              </div>
              <div className="stat-card glass-card">
                <div className="stat-card-icon rooms"><Home size={24} /></div>
                <div>
                  <p className="stat-card-label">Active Rooms</p>
                  <p className="stat-card-value">{stats.totalRooms}</p>
                </div>
              </div>
              <div className="stat-card glass-card">
                <div className="stat-card-icon occupancy"><TrendingUp size={24} /></div>
                <div>
                  <p className="stat-card-label">Occupancy Rate</p>
                  <p className="stat-card-value">{stats.occupancyRate}%</p>
                </div>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="chart-card glass-card">
              <h3>Weekly Revenue</h3>
              <div className="bar-chart">
                {revenueData.map((d, i) => (
                  <div key={i} className="bar-item">
                    <div className="bar-wrapper">
                      <div
                        className="bar-fill"
                        style={{ height: `${(d.amount / maxRevenue) * 100}%` }}
                      >
                        <span className="bar-value">{(d.amount / 1000).toFixed(1)}k</span>
                      </div>
                    </div>
                    <span className="bar-label">{d.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="recent-section glass-card">
              <div className="recent-header">
                <h3>Recent Bookings</h3>
                <button onClick={() => setActiveTab('bookings')} className="btn btn-secondary btn-sm">
                  View All
                </button>
              </div>
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Room</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.slice(0, 5).map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.userName}</td>
                        <td>{booking.roomName || rooms.find(r => r.id === booking.roomId)?.name}</td>
                        <td>{booking.date}</td>
                        <td>
                          <span className={`badge badge-${statusColor[booking.status]}`}>
                            {statusIcon[booking.status]} {booking.status}
                          </span>
                        </td>
                        <td>LKR {booking.total?.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="admin-content">
            <div className="admin-title-row">
              <h1 className="admin-title">Manage Bookings</h1>
              <div className="admin-search">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchBooking}
                  onChange={(e) => setSearchBooking(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
            <div className="table-card glass-card">
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Room</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Add-ons</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map(booking => (
                      <tr key={booking.id}>
                        <td>#{String(booking.id).slice(-4)}</td>
                        <td>{booking.userName}</td>
                        <td>{booking.roomName || rooms.find(r => r.id === booking.roomId)?.name}</td>
                        <td>{booking.date}</td>
                        <td>{booking.timeSlot}</td>
                        <td>
                          {booking.addOns?.length > 0
                            ? booking.addOns.join(', ')
                            : '—'}
                        </td>
                        <td>LKR {booking.total?.toLocaleString()}</td>
                        <td>
                          <span className={`badge badge-${statusColor[booking.status]}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-btns">
                            {booking.status === 'pending' && (
                              <button
                                onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                className="btn btn-sm action-confirm"
                                title="Confirm"
                              >
                                <CheckCircle size={14} />
                              </button>
                            )}
                            {booking.status !== 'cancelled' && (
                              <button
                                onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                className="btn btn-sm action-cancel"
                                title="Cancel"
                              >
                                <XCircle size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ROOMS TAB */}
        {activeTab === 'rooms' && (
          <div className="admin-content">
            <div className="admin-title-row">
              <h1 className="admin-title">Manage Rooms</h1>
              <button onClick={handleOpenAddRoom} className="btn btn-primary btn-sm">
                <Plus size={16} /> Add Room
              </button>
            </div>
            <div className="rooms-admin-grid">
              {rooms.map(room => (
                <div key={room.id} className="room-admin-card glass-card">
                  <div className="room-admin-image">
                    <img src={room.images[0]} alt={room.name} />
                    <span className={`badge badge-${room.available ? 'green' : 'red'}`}>
                      {room.available ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="room-admin-body">
                    <h3>{room.name}</h3>
                    <p className="room-admin-type">{room.type} • Up to {room.capacity}</p>
                    <div className="room-admin-pricing">
                      <div>
                        <span className="price-label">Day</span>
                        <span className="price-val">LKR {room.priceDay.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="price-label">Night</span>
                        <span className="price-val night">LKR {room.priceNight.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="room-admin-actions">
                      <Link to={`/rooms/${room.id}`} className="btn btn-secondary btn-sm" title="View">
                        <Eye size={14} />
                      </Link>
                      <button onClick={() => handleOpenEditRoom(room)} className="btn btn-outline btn-sm" title="Edit">
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => deleteRoom(room.id)}
                        className="btn btn-outline btn-sm delete-btn"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="admin-content">
            <h1 className="admin-title">Customer Management</h1>
            <div className="table-card glass-card">
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Total Bookings</th>
                      <th>Total Spent</th>
                      <th>Last Booking</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Group bookings by user */}
                    {Object.values(
                      bookings.reduce((acc, b) => {
                        if (!acc[b.userName]) {
                          acc[b.userName] = { name: b.userName, count: 0, spent: 0, lastDate: b.date };
                        }
                        acc[b.userName].count++;
                        acc[b.userName].spent += b.total || 0;
                        if (b.date > acc[b.userName].lastDate) acc[b.userName].lastDate = b.date;
                        return acc;
                      }, {})
                    ).map((customer, i) => (
                      <tr key={i}>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">{customer.name?.charAt(0)}</div>
                            {customer.name}
                          </div>
                        </td>
                        <td>{customer.count}</td>
                        <td>LKR {customer.spent.toLocaleString()}</td>
                        <td>{customer.lastDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Room Modal */}
      {showRoomModal && (
        <div className="modal-overlay" onClick={() => setShowRoomModal(false)}>
          <div className="modal-content admin-modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header admin-modal-header">
              <h2>{editingRoom ? 'Edit Room' : 'Add New Room'}</h2>
              <button onClick={() => setShowRoomModal(false)} className="close-modal-btn">
                <XCircle size={24} />
              </button>
            </div>
            <form onSubmit={handleSaveRoom} className="room-form">
              <div className="form-row">
                <div className="input-group">
                  <label>Room Name</label>
                  <input type="text" className="input-field" value={roomForm.name} onChange={e => setRoomForm({...roomForm, name: e.target.value})} required />
                </div>
                <div className="input-group">
                  <label>Room Type</label>
                  <select className="input-field" value={roomForm.type} onChange={e => setRoomForm({...roomForm, type: e.target.value})}>
                    <option value="Gaming">Gaming</option>
                    <option value="Movie">Movie</option>
                    <option value="Party">Party</option>
                    <option value="Couple">Couple</option>
                    <option value="Tournament">Tournament</option>
                    <option value="Co-working">Co-working</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>Capacity</label>
                  <input type="number" className="input-field" value={roomForm.capacity} onChange={e => setRoomForm({...roomForm, capacity: parseInt(e.target.value)})} required />
                </div>
                <div className="input-group">
                  <label>Status</label>
                  <select className="input-field" value={roomForm.available ? 'active' : 'inactive'} onChange={e => setRoomForm({...roomForm, available: e.target.value === 'active'})}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>Day Price (LKR)</label>
                  <input type="number" className="input-field" value={roomForm.priceDay} onChange={e => setRoomForm({...roomForm, priceDay: parseInt(e.target.value)})} required />
                </div>
                <div className="input-group">
                  <label>Night Price (LKR)</label>
                  <input type="number" className="input-field" value={roomForm.priceNight} onChange={e => setRoomForm({...roomForm, priceNight: parseInt(e.target.value)})} required />
                </div>
              </div>
              <div className="input-group">
                <label>Image URL</label>
                <input type="text" className="input-field" value={roomForm.image} onChange={e => setRoomForm({...roomForm, image: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Short Description</label>
                <input type="text" className="input-field" value={roomForm.shortDesc} onChange={e => setRoomForm({...roomForm, shortDesc: e.target.value})} required />
              </div>
              <div className="modal-actions admin-modal-actions">
                <button type="button" onClick={() => setShowRoomModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">{editingRoom ? 'Save Changes' : 'Create Room'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
