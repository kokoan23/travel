export const CATEGORIES = ['Город', 'Природа', 'Море', 'Горы', 'Другое'];
export const DEMO_TRIPS = [
  { id: 'demo-1', city: 'Санкт-Петербург', country: 'Россия', latitude: 59.9386, longitude: 30.3141, date: '2025-07-12', category: 'Город', rating: 5, notes: 'Белые ночи, прогулки вдоль каналов и много кофе.', tags: ['архитектура', 'прогулки'] },
  { id: 'demo-2', city: 'Казань', country: 'Россия', latitude: 55.7887, longitude: 49.1221, date: '2024-09-04', category: 'Город', rating: 5, notes: 'Длинные прогулки, вкусная еда и закат у Кремля.', tags: ['еда', 'выходные'] },
  { id: 'demo-3', city: 'Сочи', country: 'Россия', latitude: 43.5992, longitude: 39.7257, date: '2023-08-18', category: 'Море', rating: 4, notes: 'Море, горы и ощущение настоящего отпуска.', tags: ['лето', 'море'] },
];

export function validTrip(trip) {
  return trip && typeof trip === 'object' && typeof trip.id === 'string' && trip.id.length > 0 &&
    typeof trip.city === 'string' && trip.city.trim().length > 0 && typeof trip.country === 'string' && trip.country.trim().length > 0 &&
    Number.isFinite(trip.latitude) && trip.latitude >= -90 && trip.latitude <= 90 && Number.isFinite(trip.longitude) && trip.longitude >= -180 && trip.longitude <= 180 &&
    typeof trip.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(trip.date) && CATEGORIES.includes(trip.category) &&
    Number.isInteger(trip.rating) && trip.rating >= 1 && trip.rating <= 5 && typeof trip.notes === 'string' &&
    Array.isArray(trip.tags) && trip.tags.every((tag) => typeof tag === 'string') &&
    (trip.photo === undefined || trip.photo === '' || (typeof trip.photo === 'string' && trip.photo.length <= 500_000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(trip.photo)));
}

export function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function formatDate(date) {
  const parsed = new Date(`${date}T12:00:00`);
  return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(parsed);
}

export function filterTrips(trips, { query = '', category = 'Все', year = 'Все', sort = 'newest' }) {
  const term = query.trim().toLocaleLowerCase('ru');
  return trips.filter((trip) => {
    const text = [trip.city, trip.country, trip.notes, ...trip.tags].join(' ').toLocaleLowerCase('ru');
    return text.includes(term) && (category === 'Все' || trip.category === category) && (year === 'Все' || trip.date.startsWith(year));
  }).sort((a, b) => sort === 'oldest' ? a.date.localeCompare(b.date) : sort === 'rating' ? b.rating - a.rating || b.date.localeCompare(a.date) : b.date.localeCompare(a.date));
}
