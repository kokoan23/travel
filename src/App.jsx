import { useState } from 'react';
import { Compass, Map, BookOpen, Moon, Sun, Plus } from 'lucide-react';
import { NavLink, Route, Routes } from 'react-router';
import { Button } from '@/components/ui/button';
import { TripForm } from '@/components/TripForm';
import { TripDetails } from '@/components/TripDetails';
import { MapPage } from '@/pages/MapPage';
import { JournalPage } from '@/pages/JournalPage';
import { useDiary } from '@/hooks/useDiary';
import { DEMO_TRIPS } from '@/lib/trips';

export default function App() {
  const { trips, theme, storageError, updateTrips, updateTheme } = useDiary();
  const [dialog, setDialog] = useState(null);
  const [selected, setSelected] = useState(null);
  const [formKey, setFormKey] = useState(0);

  function openForm(trip = null, coordinates = null) {
    setSelected(null);
    setFormKey((value) => value + 1);
    setDialog({ trip, coordinates });
  }
  function saveTrip(trip) {
    updateTrips(trips.some((entry) => entry.id === trip.id) ? trips.map((entry) => entry.id === trip.id ? trip : entry) : [trip, ...trips]);
  }
  function deleteTrip(id) { updateTrips(trips.filter((trip) => trip.id !== id)); setSelected(null); }
  function addDemo() { if (trips.length === 0) updateTrips(DEMO_TRIPS.map((trip) => ({ ...trip, tags: [...trip.tags] }))); }

  return <div className="app-shell">
    <header className="site-header"><div className="header-inner"><NavLink className="brand" to="/" aria-label="Тихоход, главная"><span className="brand-icon"><Compass size={22} strokeWidth={1.6} /></span><span>тихоход<small>ДНЕВНИК ПУТЕШЕСТВИЙ</small></span></NavLink>
      <nav className="desktop-nav" aria-label="Основная навигация"><NavLink to="/" end><Map size={16} /> Карта</NavLink><NavLink to="/journal"><BookOpen size={16} /> Дневник</NavLink></nav>
      <div className="header-actions"><Button variant="ghost" size="icon" aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'} onClick={() => updateTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <Moon /> : <Sun />}</Button><Button className="header-add" size="sm" onClick={() => openForm()}><Plus /> Новая поездка</Button></div>
    </div><nav className="mobile-nav" aria-label="Мобильная навигация"><NavLink to="/" end><Map size={16} /> Карта</NavLink><NavLink to="/journal"><BookOpen size={16} /> Дневник</NavLink></nav></header>
    <main className="main-container">{storageError && <p className="storage-warning" role="alert">{storageError}</p>}
      <Routes>
        <Route path="/" element={<MapPage trips={trips} onAdd={() => openForm()} onPickLocation={(coordinates) => openForm(null, coordinates)} onSelectTrip={setSelected} onDemo={addDemo} />} />
        <Route path="/journal" element={<JournalPage trips={trips} onAdd={() => openForm()} onSelectTrip={setSelected} />} />
        <Route path="*" element={<section className="empty-panel"><div><h1>Страница не найдена</h1><p>Откройте карту, чтобы продолжить.</p><Button asChild className="mt-4"><NavLink to="/">На карту</NavLink></Button></div></section>} />
      </Routes>
    </main>
    <footer className="site-footer"><span>ТИХОХОД <span>✳</span> ДНЕВНИК ПУТЕШЕСТВИЙ</span><span>СОЗДАНО ДЛЯ ВАШИХ ИСТОРИЙ</span></footer>
    {dialog && <TripForm key={formKey} open={Boolean(dialog)} onOpenChange={(open) => { if (!open) setDialog(null); }} trip={dialog.trip} coordinates={dialog.coordinates} onSave={saveTrip} />}
    <TripDetails trip={selected} onClose={() => setSelected(null)} onEdit={(trip) => openForm(trip)} onDelete={deleteTrip} />
  </div>;
}
