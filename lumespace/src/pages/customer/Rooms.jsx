import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import RoomCard from '../../components/customer/RoomCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import './Rooms.css';

const typeFilters = ['All', 'Gaming', 'Movie', 'Party', 'Couple', 'Romantic', 'Tournament', 'Co-working'];
const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'capacity', label: 'Largest Capacity' },
];

export default function Rooms() {
  const { rooms } = useApp();
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const filteredRooms = useMemo(() => {
    let filtered = [...rooms];

    // Search filter
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    }

    // Type filter
    if (activeType !== 'All') {
      filtered = filtered.filter(r => r.type === activeType);
    }

    // Sort
    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => a.priceDay - b.priceDay); break;
      case 'price-high': filtered.sort((a, b) => b.priceDay - a.priceDay); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'capacity': filtered.sort((a, b) => b.capacity - a.capacity); break;
      default: filtered.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    return filtered;
  }, [rooms, search, activeType, sortBy]);

  return (
    <div className="rooms-page">
      {/* Header */}
      <section className="rooms-hero">
        <div className="rooms-hero-bg" />
        <div className="container">
          <h1 className="animate-fadeInUp">Our Premium Rooms</h1>
          <p className="animate-fadeInUp delay-100">
            Discover the perfect space for your next adventure
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="rooms-filters" id="rooms-filters">
        <div className="container">
          <div className="filters-bar">
            {/* Search */}
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search rooms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
                id="room-search"
              />
              {search && (
                <button onClick={() => setSearch('')} className="search-clear">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select input-field"
              id="room-sort"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* Mobile Filter Toggle */}
            <button
              className="filter-toggle btn btn-secondary btn-sm"
              onClick={() => setShowFilters(!showFilters)}
              id="filter-toggle"
            >
              <SlidersHorizontal size={16} /> Filter
            </button>
          </div>

          {/* Type Filters */}
          <div className={`type-filters ${showFilters ? 'show' : ''}`}>
            {typeFilters.map(type => (
              <button
                key={type}
                className={`type-btn ${activeType === type ? 'active' : ''}`}
                onClick={() => setActiveType(type)}
                id={`filter-${type.toLowerCase()}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Room Grid */}
      <section className="rooms-grid-section">
        <div className="container">
          {filteredRooms.length > 0 ? (
            <>
              <p className="results-count">{filteredRooms.length} rooms found</p>
              <div className="grid grid-3">
                {filteredRooms.map((room, i) => (
                  <RoomCard key={room.id} room={room} index={i} />
                ))}
              </div>
            </>
          ) : (
            <div className="no-results">
              <h3>No rooms found</h3>
              <p>Try adjusting your filters or search term.</p>
              <button
                onClick={() => { setSearch(''); setActiveType('All'); }}
                className="btn btn-secondary"
                id="clear-filters"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
