import { useEffect, useRef, useState } from 'react';
import { Search, MapPin, LoaderCircle, Star, ImagePlus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { searchCities } from '@/lib/api';
import { prepareTripPhoto } from '@/lib/image';
import { CATEGORIES, makeId } from '@/lib/trips';

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function TripForm({ open, onOpenChange, trip, coordinates, onSave }) {
  const [values, setValues] = useState(() => ({ city: trip?.city ?? '', country: trip?.country ?? '', date: trip?.date ?? today(), category: trip?.category ?? 'Город', rating: trip?.rating ?? 5, notes: trip?.notes ?? '', tags: trip?.tags?.join(', ') ?? '' }));
  const [location, setLocation] = useState(() => trip ? { latitude: trip.latitude, longitude: trip.longitude } : coordinates ?? null);
  const [locationSource, setLocationSource] = useState(() => trip ? 'saved' : coordinates ? 'map' : '');
  const [results, setResults] = useState([]);
  const [searchState, setSearchState] = useState('idle');
  const [searchError, setSearchError] = useState('');
  const [error, setError] = useState('');
  const [photo, setPhoto] = useState(() => trip?.photo ?? '');
  const [photoError, setPhotoError] = useState('');
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const controller = useRef(null);
  useEffect(() => () => controller.current?.abort(), []);

  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  async function handleSearch() {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setSearchState('loading'); setSearchError(''); setResults([]);
    try {
      const matches = await searchCities(values.city, current.signal);
      if (current.signal.aborted) return;
      setResults(matches); setSearchState('done');
    } catch (reason) {
      if (reason.name === 'AbortError') return;
      setSearchError(reason.message === 'Failed to fetch' ? 'Не удалось найти город. Проверьте подключение и попробуйте ещё раз.' : reason.message);
      setSearchState('error');
    }
  }
  function chooseCity(result) {
    setValues((current) => ({ ...current, city: result.name, country: result.country || '' }));
    setLocation({ latitude: result.latitude, longitude: result.longitude });
    setLocationSource('search');
    setResults([]); setSearchState('idle'); setError('');
  }
  async function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setPhotoError('');
    setProcessingPhoto(true);
    try { setPhoto(await prepareTripPhoto(file)); }
    catch (reason) { setPhotoError(reason.message || 'Не удалось обработать изображение.'); }
    finally { setProcessingPhoto(false); }
  }
  function handleSubmit(event) {
    event.preventDefault();
    if (processingPhoto) return;
    const city = values.city.trim();
    const country = values.country.trim();
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(values.date) && !Number.isNaN(new Date(`${values.date}T12:00:00`).getTime());
    if (!city || !country || !validDate || !location) {
      setError(!location ? 'Найдите город или выберите точку на карте.' : 'Заполните название места, страну и дату поездки.');
      return;
    }
    const tags = [...new Set(values.tags.split(',').map((tag) => tag.trim()).filter(Boolean))].slice(0, 6);
    onSave({ id: trip?.id ?? makeId(), city, country, ...location, date: values.date, category: values.category, rating: values.rating, notes: values.notes.trim(), tags, photo });
    onOpenChange(false);
  }

  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogTitle className="font-display text-[28px] leading-tight">{trip ? 'Редактировать поездку' : 'Новое воспоминание'}</DialogTitle>
      <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">Выберите город или отметьте место на карте и расскажите о поездке.</DialogDescription>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="trip-city" className="form-label">Город или место <span>*</span></label>
          <div className="flex gap-2">
            <Input id="trip-city" value={values.city} maxLength={70} onChange={(event) => { update('city', event.target.value); if (locationSource === 'search') setLocation(null); setResults([]); setSearchState('idle'); controller.current?.abort(); }} placeholder="Например, Казань" />
            <Button type="button" variant="outline" onClick={handleSearch} disabled={searchState === 'loading'} aria-label="Найти город">{searchState === 'loading' ? <LoaderCircle className="animate-spin" /> : <Search />}<span className="hidden sm:inline">Найти</span></Button>
          </div>
          {searchState === 'loading' && <p className="field-hint" role="status">Ищем города…</p>}
          {searchState === 'done' && results.length === 0 && <p className="field-hint" role="status">Ничего не найдено. Попробуйте другое название.</p>}
          {searchError && <p className="form-error" role="alert">{searchError}</p>}
          {results.length > 0 && <ul className="search-results" aria-label="Результаты поиска">{results.map((result) => <li key={result.id}><button type="button" onClick={() => chooseCity(result)}><MapPin size={15} /><span>{[result.name, result.admin1, result.country].filter(Boolean).join(', ')}</span></button></li>)}</ul>}
          {results.length > 0 && <p className="field-hint">Данные: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">Open-Meteo</a> и GeoNames.</p>}
          {location && <p className="field-hint location-confirm"><MapPin size={13} /> Точка выбрана: {location.latitude.toFixed(3)}, {location.longitude.toFixed(3)}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="trip-country" className="form-label">Страна <span>*</span></label><Input id="trip-country" value={values.country} onChange={(e) => update('country', e.target.value)} maxLength={70} placeholder="Например, Россия" /></div>
          <div><label htmlFor="trip-date" className="form-label">Дата поездки <span>*</span></label><Input id="trip-date" type="date" value={values.date} onChange={(e) => update('date', e.target.value)} /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="trip-category" className="form-label">Категория</label><Select value={values.category} onValueChange={(value) => update('category', value)}><SelectTrigger id="trip-category"><SelectValue /></SelectTrigger><SelectContent>{CATEGORIES.map((category) => <SelectItem key={category} value={category}>{category}</SelectItem>)}</SelectContent></Select></div>
          <fieldset><legend className="form-label">Ваша оценка</legend><div className="rating-picker" role="radiogroup" aria-label="Оценка поездки">{[1, 2, 3, 4, 5].map((rating) => <button key={rating} type="button" role="radio" aria-checked={values.rating === rating} aria-label={`${rating} из 5`} onClick={() => update('rating', rating)}><Star size={21} fill={rating <= values.rating ? 'currentColor' : 'none'} /></button>)}</div></fieldset>
        </div>
        <div><label htmlFor="trip-notes" className="form-label">Впечатления</label><Textarea id="trip-notes" value={values.notes} onChange={(e) => update('notes', e.target.value)} maxLength={600} placeholder="Что вам запомнилось?" /></div>
        <div><label htmlFor="trip-tags" className="form-label">Теги <span className="font-normal text-muted-foreground">через запятую</span></label><Input id="trip-tags" value={values.tags} onChange={(e) => update('tags', e.target.value)} maxLength={120} placeholder="море, прогулки, лето" /></div>
        <div>
          <label htmlFor="trip-photo" className="form-label">Фотография <span className="font-normal text-muted-foreground">необязательно</span></label>
          {photo && <div className="photo-preview"><img src={photo} alt="Предпросмотр фотографии поездки" /><button type="button" className="photo-remove" onClick={() => { setPhoto(''); setPhotoError(''); }} disabled={processingPhoto} aria-label="Удалить фотографию"><Trash2 size={16} /></button></div>}
          <input id="trip-photo" className="photo-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoChange} disabled={processingPhoto} aria-describedby="trip-photo-help trip-photo-error" />
          <label htmlFor="trip-photo" className="photo-upload"><ImagePlus size={18} /><span>{processingPhoto ? 'Обрабатываем изображение…' : photo ? 'Заменить фотографию' : 'Выбрать фотографию'}</span></label>
          <p id="trip-photo-help" className="field-hint">JPG, PNG или WebP до 10 МБ. Фотография сохранится в этом браузере.</p>
          <p id="trip-photo-error" className="form-error" role="alert">{photoError}</p>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-5"><Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Отмена</Button><Button type="submit" disabled={processingPhoto}>{trip ? 'Сохранить изменения' : 'Добавить поездку'}</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}
