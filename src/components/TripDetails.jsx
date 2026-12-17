import { Download, MapPin, Pencil, Star, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/trips';
import { downloadTripCard } from '@/lib/export';

export function TripDetails({ trip, onClose, onEdit, onDelete }) {
  if (!trip) return null;
  return <Dialog open={Boolean(trip)} onOpenChange={(open) => { if (!open) onClose(); }}>
    <DialogContent>
      <div className="detail-kicker">ВОСПОМИНАНИЕ · {trip.category.toLocaleUpperCase('ru')}</div>
      <DialogTitle className="mt-3 font-display text-4xl">{trip.city}</DialogTitle>
      <DialogDescription className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin size={15} />{trip.country} <span className="mx-1">·</span> {formatDate(trip.date)}</DialogDescription>
      {trip.photo && <img className="trip-detail-photo" src={trip.photo} alt={`Фотография поездки: ${trip.city}`} />}
      <div className="detail-separator" />
      <div className="flex items-center gap-2 text-sm"><span className="detail-stars"><Star size={16} fill="currentColor" /> {trip.rating}.0</span><span className="text-muted-foreground">из 5</span></div>
      <p className="detail-note">{trip.notes || 'Здесь пока нет заметки об этой поездке.'}</p>
      {trip.tags.length > 0 && <div className="flex flex-wrap gap-2">{trip.tags.map((tag) => <span className="tag" key={tag}>#{tag}</span>)}</div>}
      <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5">
        <Button type="button" variant="outline" onClick={() => downloadTripCard(trip)}><Download /> Открытка SVG</Button>
        <Button type="button" variant="outline" onClick={() => onEdit(trip)}><Pencil /> Изменить</Button>
        <Button type="button" variant="ghost" className="ml-auto text-destructive" onClick={() => { if (window.confirm(`Удалить поездку «${trip.city}»?`)) onDelete(trip.id); }}><Trash2 /> Удалить</Button>
      </div>
    </DialogContent>
  </Dialog>;
}
