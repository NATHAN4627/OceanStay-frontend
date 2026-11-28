import type { Member, Room, StayDates } from './types';

export const demoRooms: Room[] = [
  {
    _id: 'shoreline-double',
    roomNumber: '201',
    roomName: 'Shoreline Double',
    roomDesc: 'Wake up to the water in a sunlit double room with soft linen, warm oak, and a window seat made for slow mornings.',
    roomType: 'ONE_DOUBLE',
    roomMaxGuests: 2,
    roomPrice: 150000,
    roomStatus: 'AVAILABLE',
    roomImages: ['/images/shoreline.jpg'],
    createdAt: '2026-11-26',
  },
  {
    _id: 'tide-twin',
    roomNumber: '302',
    roomName: 'Tide Twin',
    roomDesc: 'Two double beds and a wide ocean window make this a comfortable base for long conversations and unhurried days together.',
    roomType: 'TWO_DOUBLE',
    roomMaxGuests: 4,
    roomPrice: 220000,
    roomStatus: 'AVAILABLE',
    roomImages: ['/images/tide.jpg'],
    createdAt: '2026-11-25',
  },
  {
    _id: 'horizon-suite',
    roomNumber: '401',
    roomName: 'Horizon Suite',
    roomDesc: 'Our roomiest stay pairs four double beds with a private lounge and sweeping views of the coast as the light changes.',
    roomType: 'FOUR_DOUBLE',
    roomMaxGuests: 8,
    roomPrice: 360000,
    roomStatus: 'AVAILABLE',
    roomImages: ['/images/horizon.jpg'],
    createdAt: '2026-11-24',
  },
];

export const demoGuest: Member = {
  _id: 'demo-guest',
  memberNick: 'Ocean Guest',
  memberPhone: '',
  memberAddress: '',
  memberImage: '',
  memberType: 'USER',
  memberStatus: 'ACTIVE',
};

export const demoAdmin: Member = {
  ...demoGuest,
  _id: 'demo-admin',
  memberNick: 'OceanStay Admin',
  memberType: 'ADMIN',
};

export const demoMembers: Member[] = [
  demoGuest,
  { ...demoGuest, _id: 'demo-member-2', memberNick: 'Min Park' },
  { ...demoGuest, _id: 'demo-member-3', memberNick: 'Jamie Lee', memberStatus: 'BLOCK' },
];

export const emptyDates: StayDates = { checkInDate: '', checkOutDate: '' };

export const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
});

const shortDate = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export function displayDate(date?: string) {
  if (!date) return '—';
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? '—' : shortDate.format(parsed);
}

export function validDates({ checkInDate, checkOutDate }: StayDates, optional = false) {
  if (optional && !checkInDate && !checkOutDate) return true;
  return isCalendarDate(checkInDate) && isCalendarDate(checkOutDate) && checkInDate < checkOutDate;
}

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export const roomImage = (room: Room) => room.roomImages[0] || '/images/coast.jpg';

export function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function imageAllowed(file: File) {
  return ['image/jpeg', 'image/png'].includes(file.type) && file.size <= 2 * 1024 * 1024;
}

export function getFavorites(memberId: string): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(`oceanstay:favorites:${memberId}`) ?? '[]');
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavorites(memberId: string, ids: string[]) {
  try {
    localStorage.setItem(`oceanstay:favorites:${memberId}`, JSON.stringify(ids));
  } catch {
    // Favorites still work for this visit if the browser disables storage.
  }
}
