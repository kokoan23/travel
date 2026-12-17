import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { formatDate } from '@/lib/trips';

export function TripCard({ trip, onSelect }) {
  return <button type="button" className="trip-card group" onClick={() => onSelect(trip)} aria-label={`Открыть поездку: ${trip.city}, ${trip.country}`}>
    {trip.photo && <img className="trip-card-photo" src={trip.photo} alt="" loading="lazy" />}
    <div className="trip-card-top"><span className="trip-category"><span className="category-dot" />{trip.category}</span><ArrowUpRight size={17} className="trip-arrow" /></div>
    <div className="trip-date">{formatDate(trip.date)}</div>
    <h3>{trip.city}</h3>
    <p className="trip-place"><MapPin size={14} />{trip.country}</p>
    <p className="trip-note">{trip.notes || 'Пока без заметки. Добавьте то, что хочется запомнить.'}</p>
    <div className="trip-card-bottom"><span className="rating"><Star size={14} fill="currentColor" /> {trip.rating}.0</span><span className="trip-tags">{trip.tags.slice(0, 2).map((tag) => `#${tag}`).join('  ')}</span></div>
  </button>;
}
