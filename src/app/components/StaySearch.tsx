import { useState, type MouseEvent } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import TextField from '@mui/material/TextField';
import { CalendarDays, ChevronDown, Minus, Plus, Search, UsersRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { displayDate, emptyDates, validDates } from '../../lib/demo';
import type { StayDates } from '../../lib/types';

type Field = keyof StayDates | 'guests';
const dateFields = [
  { key: 'checkInDate', label: 'Check in' },
  { key: 'checkOutDate', label: 'Check out' },
] as const;

export function StaySearch() {
  const navigate = useNavigate();
  const [dates, setDates] = useState(emptyDates);
  const [guests, setGuests] = useState(2);
  const [popover, setPopover] = useState<{ field: Field; anchor: HTMLElement } | null>(null);
  const [error, setError] = useState('');

  function openField(field: Field, event: MouseEvent<HTMLButtonElement>) {
    setPopover({ field, anchor: event.currentTarget });
  }

  function findRooms() {
    if (!validDates(dates, true)) {
      setError('Choose check-in and check-out dates in order.');
      return;
    }

    const query = new URLSearchParams({ guests: String(guests) });
    if (dates.checkInDate) {
      query.set('checkInDate', dates.checkInDate);
      query.set('checkOutDate', dates.checkOutDate);
    }
    navigate({ pathname: '/rooms', search: query.toString() });
  }

  const activeDate = dateFields.find(({ key }) => key === popover?.field);

  return (
    <div className="stay-search" aria-label="Find a room">
      {dateFields.map(({ key, label }) => (
        <button className="search-field" type="button" key={key} onClick={(event) => openField(key, event)} aria-haspopup="dialog" aria-expanded={popover?.field === key}>
          <CalendarDays size={21} strokeWidth={1.65} />
          <span><strong>{label}</strong><small>{dates[key] ? displayDate(dates[key]) : 'Add date'}</small></span>
          <ChevronDown className="search-chevron" size={15} strokeWidth={1.6} />
        </button>
      ))}
      <button className="search-field search-guests" type="button" onClick={(event) => openField('guests', event)} aria-haspopup="dialog" aria-expanded={popover?.field === 'guests'}>
        <UsersRound size={21} strokeWidth={1.65} />
        <span><strong>Guests</strong><small>{guests} {guests === 1 ? 'guest' : 'guests'}</small></span>
        <ChevronDown className="search-chevron" size={15} strokeWidth={1.6} />
      </button>
      <Button variant="contained" className="search-submit" startIcon={<Search size={18} />} onClick={findRooms}>Find rooms</Button>
      {error && <span role="alert" className="search-error">{error}</span>}
      <Popover
        open={Boolean(popover)}
        anchorEl={popover?.anchor}
        onClose={() => setPopover(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': activeDate?.label ?? 'Guests' } }}
      >
        <div className="search-popover">
          {activeDate
            ? <>
                <TextField
                  autoFocus
                  type="date"
                  fullWidth
                  label={activeDate.label}
                  value={dates[activeDate.key]}
                  onChange={(event) => { setDates({ ...dates, [activeDate.key]: event.target.value }); setError(''); }}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
                <Button fullWidth onClick={() => setPopover(null)}>Done</Button>
              </>
            : <>
                <div className="guest-picker">
                  <IconButton onClick={() => setGuests(guests - 1)} disabled={guests <= 1} aria-label="Remove a guest"><Minus size={19} /></IconButton>
                  <output aria-live="polite">{guests}</output>
                  <IconButton onClick={() => setGuests(guests + 1)} disabled={guests >= 8} aria-label="Add a guest"><Plus size={19} /></IconButton>
                </div>
                <Button fullWidth onClick={() => setPopover(null)}>Done</Button>
              </>}
        </div>
      </Popover>
    </div>
  );
}
