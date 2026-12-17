import { FilterX, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TripCard } from '@/components/TripCard';
import { CATEGORIES, filterTrips } from '@/lib/trips';
import { useMemo, useState } from 'react';

export function JournalPage({ trips, onAdd, onSelectTrip }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [year, setYear] = useState('Все');
  const [sort, setSort] = useState('newest');
  const years = [...new Set(trips.map((trip) => trip.date.slice(0, 4)))].sort().reverse();
  const activeYear = year === 'Все' || years.includes(year) ? year : 'Все';
  const filtered = useMemo(() => filterTrips(trips, { query, category, year: activeYear, sort }), [trips, query, category, activeYear, sort]);
  return <section className="journal-page"><div className="journal-heading"><div><p className="eyebrow"><span /> КОЛЛЕКЦИЯ ВАШИХ МОМЕНТОВ</p><h1>Ваш дневник<span className="heading-dot">.</span></h1><p className="intro-copy">Всё, что хочется не забыть, — в одном месте.</p></div><Button onClick={onAdd}><Plus /> Добавить поездку</Button></div>
    <div className="filters-panel"><div className="search-wrapper"><Search size={17} /><Input aria-label="Поиск по поездкам" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Город, страна или заметка" /></div><div className="filter-fields">
      <div className="filter-field"><label htmlFor="filter-category">Категория</label><Select value={category} onValueChange={setCategory}><SelectTrigger id="filter-category"><SelectValue /></SelectTrigger><SelectContent>{['Все', ...CATEGORIES].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
      <div className="filter-field"><label htmlFor="filter-year">Год</label><Select value={activeYear} onValueChange={setYear}><SelectTrigger id="filter-year"><SelectValue /></SelectTrigger><SelectContent>{['Все', ...years].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
      <div className="filter-field"><label htmlFor="filter-sort">Сортировка</label><Select value={sort} onValueChange={setSort}><SelectTrigger id="filter-sort"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="newest">Сначала новые</SelectItem><SelectItem value="oldest">Сначала старые</SelectItem><SelectItem value="rating">По оценке</SelectItem></SelectContent></Select></div>
    </div></div>
    <div className="journal-results"><h2>Все истории</h2><span>Найдено: {filtered.length}</span></div>
    {filtered.length > 0 ? <div className="trip-grid">{filtered.map((trip) => <TripCard key={trip.id} trip={trip} onSelect={onSelectTrip} />)}</div> : <div className="empty-panel"><div className="empty-icon"><FilterX size={21} /></div><div><h3>{trips.length ? 'Ничего не нашлось' : 'Ваш дневник пока пуст'}</h3><p>{trips.length ? 'Попробуйте изменить поиск или выбрать другие фильтры.' : 'Добавьте место, о котором хочется сохранить воспоминание.'}</p><div className="mt-4">{trips.length ? <Button variant="outline" size="sm" onClick={() => { setQuery(''); setCategory('Все'); setYear('Все'); setSort('newest'); }}>Сбросить фильтры</Button> : <Button size="sm" onClick={onAdd}><Plus /> Добавить поездку</Button>}</div></div></div>}
  </section>;
}
