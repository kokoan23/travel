import { formatDate } from './trips';

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
const short = (value, max) => Array.from(value).length > max ? `${Array.from(value).slice(0, max - 1).join('')}…` : value;

// Экспортируем автономное изображение, не снимая скриншот карты и её тайлов.
export function downloadTripCard(trip) {
  const hasPhoto = typeof trip.photo === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(trip.photo);
  const city = escape(short(trip.city, hasPhoto ? 20 : 28));
  const cityFontSize = hasPhoto ? (Array.from(trip.city).length > 14 ? 40 : 54) : Array.from(trip.city).length > 22 ? 40 : Array.from(trip.city).length > 15 ? 50 : 70;
  const country = escape(short(trip.country, hasPhoto ? 26 : 40));
  const note = escape(short(trip.notes || 'Место, которое хочется сохранить в памяти.', hasPhoto ? 40 : 70));
  const category = escape(trip.category.toLocaleUpperCase('ru'));
  const date = escape(formatDate(trip.date));
  const stars = '★'.repeat(trip.rating) + '☆'.repeat(5 - trip.rating);
  const illustration = hasPhoto
    ? `<defs><clipPath id="photo-clip"><rect x="760" y="145" width="350" height="310" rx="18"/></clipPath></defs><image href="${escape(trip.photo)}" x="760" y="145" width="350" height="310" preserveAspectRatio="xMidYMid slice" clip-path="url(#photo-clip)"/>`
    : '<circle cx="1010" cy="145" r="150" fill="#e9eee2"/><circle cx="1010" cy="145" r="91" fill="none" stroke="#bdcdb8"/><path d="M944 145h132M1010 79v132" stroke="#bdcdb8"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f2f4ec"/><rect x="28" y="28" width="1144" height="574" rx="25" fill="#fff" stroke="#dfe6d9"/>${illustration}<text x="80" y="95" font-family="Inter,Arial,sans-serif" font-size="21" font-weight="bold" letter-spacing="3" fill="#708a71">ТИХОХОД / ДНЕВНИК ПУТЕШЕСТВИЙ</text><text x="80" y="190" font-family="Inter,Arial,sans-serif" font-size="24" letter-spacing="2" fill="#69816b">${category} · ${date}</text><text x="80" y="282" font-family="Inter,Arial,sans-serif" font-size="${cityFontSize}" fill="#24352b">${city}</text><text x="80" y="335" font-family="Inter,Arial,sans-serif" font-size="28" fill="#768678">${country}</text><text x="80" y="415" font-family="Inter,Arial,sans-serif" font-size="24" fill="#4c5d50">${note}</text><line x1="80" y1="490" x2="1120" y2="490" stroke="#e4e9e1"/><text x="80" y="548" font-family="Inter,Arial,sans-serif" font-size="28" letter-spacing="3" fill="#cc9b58">${stars}</text><text x="1120" y="548" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="20" fill="#87988a">Место, которое осталось со мной</text></svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'travel-memory.svg';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
