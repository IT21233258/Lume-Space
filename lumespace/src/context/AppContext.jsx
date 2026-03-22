import { createContext, useContext, useState, useEffect } from 'react';
import { rooms, addOns, reviews } from '../data/rooms';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Auth state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('lumespace_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAdmin, setIsAdmin] = useState(() => {
    const saved = localStorage.getItem('lumespace_admin');
    return saved === 'true';
  });

  // Booking state
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('lumespace_bookings');
    return saved ? JSON.parse(saved) : [
      { id: 1, roomId: 1, userId: 1, userName: "Kavinda Silva", date: "2026-03-22", timeSlot: "Evening", status: "confirmed", total: 4300, addOns: ["Snack Pack"] },
      { id: 2, roomId: 2, userId: 2, userName: "Sachini Ranasinghe", date: "2026-03-22", timeSlot: "Night", status: "confirmed", total: 5700, addOns: ["Pizza Combo"] },
      { id: 3, roomId: 4, userId: 3, userName: "Amaya Fernando", date: "2026-03-23", timeSlot: "Evening", status: "pending", total: 3300, addOns: ["Snack Pack"] },
      { id: 4, roomId: 3, userId: 4, userName: "Ravindu Mendis", date: "2026-03-23", timeSlot: "Night", status: "confirmed", total: 9500, addOns: ["Birthday Decor", "Pizza Combo"] },
      { id: 5, roomId: 1, userId: 5, userName: "Tharindu Kumara", date: "2026-03-24", timeSlot: "Afternoon", status: "pending", total: 3000, addOns: ["Gaming Pack"] },
    ];
  });

  // Room management
  const [roomList, setRoomList] = useState(rooms);
  const [reviewList] = useState(reviews);

  // Save states to localStorage
  useEffect(() => {
    if (user) localStorage.setItem('lumespace_user', JSON.stringify(user));
    else localStorage.removeItem('lumespace_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('lumespace_admin', isAdmin.toString());
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('lumespace_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Auth functions
  const login = (email, password) => {
    // Demo login
    if (email === 'admin@lumespace.lk' && password === 'admin123') {
      setUser({ id: 0, name: 'Admin', email, role: 'admin' });
      setIsAdmin(true);
      return { success: true, isAdmin: true };
    }
    // Customer login
    setUser({ id: Date.now(), name: email.split('@')[0], email, role: 'customer' });
    setIsAdmin(false);
    return { success: true, isAdmin: false };
  };

  const signup = (name, email, password) => {
    const newUser = { id: Date.now(), name, email, role: 'customer' };
    setUser(newUser);
    setIsAdmin(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('lumespace_user');
    localStorage.removeItem('lumespace_admin');
  };

  // Booking functions
  const createBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      userId: user?.id,
      userName: user?.name || 'Guest',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [...prev, newBooking]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
  };

  // Room functions
  const addRoom = (room) => {
    setRoomList(prev => [...prev, { ...room, id: Date.now() }]);
  };

  const updateRoom = (roomId, updates) => {
    setRoomList(prev => prev.map(r => r.id === roomId ? { ...r, ...updates } : r));
  };

  const deleteRoom = (roomId) => {
    setRoomList(prev => prev.filter(r => r.id !== roomId));
  };

  // Stats
  const getStats = () => {
    const totalRevenue = bookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.total, 0);
    const totalBookings = bookings.length;
    const activeBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length;
    const totalRooms = roomList.length;
    const occupancyRate = Math.round((activeBookings / (totalRooms * 6)) * 100);
    
    return { totalRevenue, totalBookings, activeBookings, totalRooms, occupancyRate };
  };

  const value = {
    // Auth
    user, isAdmin, login, signup, logout,
    // Rooms
    rooms: roomList, addOns, reviews: reviewList,
    addRoom, updateRoom, deleteRoom,
    // Bookings
    bookings, createBooking, updateBookingStatus, cancelBooking,
    // Stats
    getStats
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
