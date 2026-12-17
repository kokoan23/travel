import { ArrowRight, MapPin, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { TravelMap } from '@/components/TravelMap';
import { TripCard } from '@/components/TripCard';

export function MapPage({ trips, onAdd, onPickLocation, onSelectTrip, onDemo }) {
  const countries = new Set(trips.map((trip) => trip.country.trim().toLocaleLowerCase('ru'))).size;
  const years = new Set(trips.map((trip) => trip.date.slice(0, 4))).size;
  const recent = [...trips].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return <>
    <div className="page-intro">
      <div><p className="eyebrow"><span /> МЕСТА, КОТОРЫЕ ОСТАЮТСЯ С НАМИ</p><h1>У каждого места<br /><em>есть своя история.</em></h1><p className="intro-copy">Собирайте воспоминания о поездках на одной карте — от дальних путешествий до любимых уголков рядом.</p>
        <div className="intro-actions"><Button onClick={onAdd}><Plus /> Добавить поездку</Button><Button asChild variant="outline"><Link to="/journal">Открыть дневник <ArrowRight /></Link></Button></div>
      </div>
    </div>

    <div className="stat-row"><div><span className="stat-number">{String(trips.length).padStart(2, '0')}</span><span className="stat-label">ПОЕЗДОК</span></div><div><span className="stat-number">{String(countries).padStart(2, '0')}</span><span className="stat-label">СТРАН</span></div><div><span className="stat-number">{String(years).padStart(2, '0')}</span><span className="stat-label">ЛЕТ В ПУТИ</span></div><p><Sparkles size={16} /> Каждая точка — маленькая история</p></div>

    <section className="map-section" aria-labelledby="map-title"><div className="section-heading"><div><p className="section-overline">ВАШИ КООРДИНАТЫ</p><h2 id="map-title">Карта воспоминаний</h2></div><span className="section-aside"><span className="live-dot" /> {trips.length} {trips.length === 1 ? 'место' : 'мест'}</span></div>
      <div className="map-shell"><TravelMap trips={trips} onPickLocation={onPickLocation} onSelectTrip={onSelectTrip} /><div className="map-hint"><MapPin size={15} /><span>Нажмите на карту, чтобы добавить место</span></div></div>
    </section>

    <section className="memories-section" aria-labelledby="recent-title"><div className="section-heading"><div><p className="section-overline">СОХРАНЕНО С ЛЮБОВЬЮ</p><h2 id="recent-title">Последние истории</h2></div><Link className="text-link" to="/journal">Все поездки <ArrowRight size={16} /></Link></div>
      {recent.length > 0 ? <div className="trip-grid">{recent.map((trip) => <TripCard key={trip.id} trip={trip} onSelect={onSelectTrip} />)}</div> : <div className="empty-panel"><div className="empty-icon"><MapPin size={21} /></div><div><h3>Здесь появятся ваши истории</h3><p>Добавьте первую поездку или посмотрите, как выглядит заполненный дневник.</p><div className="mt-4 flex flex-wrap gap-2"><Button size="sm" onClick={onAdd}><Plus /> Добавить поездку</Button><Button size="sm" variant="outline" onClick={onDemo}>Посмотреть пример</Button></div></div></div>}
    </section>
  </>;
}
