const cache = new Map();

export async function searchCities(query, signal) {
  const key = query.trim().toLocaleLowerCase();
  if (key.length < 2) throw new Error('Введите не менее двух букв названия города.');
  if (cache.has(key)) return cache.get(key);
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.search = new URLSearchParams({ name: query.trim(), count: '8', language: 'ru', format: 'json' }).toString();
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Ошибка сервиса поиска: HTTP ${response.status}.`);
  const data = await response.json();
  const results = Array.isArray(data.results) ? data.results : [];
  cache.set(key, results);
  return results;
}
