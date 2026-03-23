import { createContext, useContext, useState, useEffect } from 'react';
import { rooms, addOns, reviews } from '../data/rooms';

const AppContext = createContext();

export function AppProvider({ children }) {
  const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';

  const getStoredToken = () => localStorage.getItem('lumespace_token');

  const fetchJson = async (path, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    const token = getStoredToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = data.message || 'Request failed';
      throw new Error(message);
    }

    return data;
  };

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

  const fallbackImages = rooms?.[0]?.images?.length ? rooms[0].images : [''];

  const mapRoom = (room) => {
    const priceDay = room.pricePerNight || 0;
    const priceNight = Math.round(priceDay * 1.3);
    const images = room.images && room.images.length > 0 ? room.images : fallbackImages;

    return {
      id: room._id,
      name: room.name,
      type: room.type || 'Standard',
      description: room.description || '',
      priceDay,
      priceNight,
      capacity: room.capacity || 1,
      images,
      amenities: room.amenities || [],
      features: room.amenities || [],
      available: room.isAvailable !== false,
      rating: room.rating || 0,
      reviewCount: room.reviewCount || 0,
      badge: room.isAvailable ? 'Available' : 'Booked',
      popular: room.rating >= 4.5,
    };
  };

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

  useEffect(() => {
    let isMounted = true;

    const loadRooms = async () => {
      try {
        const response = await fetchJson('/rooms', { method: 'GET' });
        if (!isMounted) return;
        const apiRooms = Array.isArray(response.data) ? response.data.map(mapRoom) : null;
        if (apiRooms && apiRooms.length > 0) {
          setRoomList(apiRooms);
        }
      } catch (error) {
        console.warn('Failed to load rooms from API, using local data.');
      }
    };

    loadRooms();

    return () => {
      isMounted = false;
    };
  }, []);

  // Auth functions
  const login = async (email, password) => {
    try {
      const response = await fetchJson('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (response.token) {
        localStorage.setItem('lumespace_token', response.token);
      }

      const apiUser = response.user || {};
      const role = apiUser.role || 'customer';

      setUser({
        id: apiUser.id || apiUser._id,
        name: apiUser.name || email.split('@')[0],
        email: apiUser.email || email,
        role,
      });
      setIsAdmin(role === 'admin');

      return { success: true, isAdmin: role === 'admin' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await fetchJson('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });

      if (response.token) {
        localStorage.setItem('lumespace_token', response.token);
      }

      const apiUser = response.user || {};
      setUser({
        id: apiUser.id || apiUser._id,
        name: apiUser.name || name,
        email: apiUser.email || email,
        role: apiUser.role || 'customer',
      });
      setIsAdmin(false);

      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('lumespace_user');
    localStorage.removeItem('lumespace_admin');
    localStorage.removeItem('lumespace_token');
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
