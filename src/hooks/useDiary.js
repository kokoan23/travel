import { useCallback, useEffect, useState } from 'react';
import { validTrip } from '@/lib/trips';

const TRIPS_KEY = 'travel-diary.trips.v1';
const THEME_KEY = 'travel-diary.theme';

function readStorage(key, fallback, validate) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return { value: fallback, error: '' };
    const value = JSON.parse(raw);
    if (!validate(value)) throw new Error('Некорректный формат');
    return { value, error: '' };
  } catch {
    return { value: fallback, error: 'Не удалось прочитать сохранённые данные. Проверьте доступ к хранилищу браузера.' };
  }
}

export function useDiary() {
  const [initial] = useState(() => {
    const trips = readStorage(TRIPS_KEY, [], (value) => Array.isArray(value) && value.every(validTrip) && new Set(value.map((t) => t.id)).size === value.length);
    const theme = readStorage(THEME_KEY, 'light', (value) => value === 'light' || value === 'dark');
    return { trips: trips.value, theme: theme.value, errors: { [TRIPS_KEY]: trips.error, [THEME_KEY]: theme.error } };
  });
  const [trips, setTrips] = useState(initial.trips);
  const [theme, setTheme] = useState(initial.theme);
  const [storageErrors, setStorageErrors] = useState(initial.errors);

  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);
  const save = useCallback((key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); setStorageErrors((errors) => ({ ...errors, [key]: '' })); }
    catch { setStorageErrors((errors) => ({ ...errors, [key]: 'Не удалось сохранить данные. Изменения доступны только до закрытия страницы.' })); }
  }, []);
  const updateTrips = useCallback((next) => { setTrips(next); save(TRIPS_KEY, next); }, [save]);
  const updateTheme = useCallback((next) => { setTheme(next); save(THEME_KEY, next); }, [save]);
  return { trips, theme, storageError: storageErrors[TRIPS_KEY] || storageErrors[THEME_KEY], updateTrips, updateTheme };
}
