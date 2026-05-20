export interface HallRow {
  label: string;
  
  slots: number[];
}

export interface Hall {
  id: string;
  name: string;
  type: string;
  rows: HallRow[];
}

export type ScreeningCategory = 'premiere' | 'marathon' | 'special';

export interface Screening {
  id: string;
  title: string;
  subtitle: string;
  season: number;
  dateTime: string;
  hallId: string;
  posterUrl: string;
  price: number;
  takenSeats: string[];
  totalSeats: number;
  category: ScreeningCategory;
}

export interface EventsData {
  halls: Hall[];
  screenings: Screening[];
}

export type SeatStatus = 'free' | 'taken' | 'selected';

export interface ReservationState {
  selectedScreening: Screening | null;
  selectedSeats: string[];
  ticketReady: boolean;
}

export type ReservationAction =
  | { type: 'SELECT_SCREENING'; screening: Screening }
  | { type: 'TOGGLE_SEAT'; seatId: string }
  | { type: 'CLEAR_SEATS' }
  | { type: 'MARK_TICKET_READY' }
  | { type: 'CLEAR_TICKET_READY' }
  | { type: 'RESET' };

export type StepId = 'welkom' | 'overzicht' | 'stoelen' | 'bevestiging' | 'betaling' | 'ticket';

export interface Step {
  id: StepId;
  label: string;
  path: string;
}
