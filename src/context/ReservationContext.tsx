import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { ReservationState, ReservationAction, Screening } from '../types';

const initialState: ReservationState = {
  selectedScreening: null,
  selectedSeats: [],
  ticketReady: false,
};

function reservationReducer(
  state: ReservationState,
  action: ReservationAction,
): ReservationState {
  switch (action.type) {
    case 'SELECT_SCREENING':
      return {
        ...state,
        selectedScreening: action.screening,
        selectedSeats: [],
      };
    case 'TOGGLE_SEAT': {
      const { seatId } = action;
      const alreadySelected = state.selectedSeats.includes(seatId);
      return {
        ...state,
        selectedSeats: alreadySelected
          ? state.selectedSeats.filter((s) => s !== seatId)
          : [...state.selectedSeats, seatId],
      };
    }
    case 'CLEAR_SEATS':
      return { ...state, selectedSeats: [] };
    case 'MARK_TICKET_READY':
      return { ...state, ticketReady: true };
    case 'CLEAR_TICKET_READY':
      return { ...state, ticketReady: false };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface ReservationContextValue {
  state: ReservationState;
  selectScreening: (screening: Screening) => void;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
  markTicketReady: () => void;
  clearTicketReady: () => void;
  reset: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reservationReducer, initialState);

  const selectScreening = (screening: Screening) =>
    dispatch({ type: 'SELECT_SCREENING', screening });

  const toggleSeat = (seatId: string) =>
    dispatch({ type: 'TOGGLE_SEAT', seatId });

  const clearSeats = () => dispatch({ type: 'CLEAR_SEATS' });

  const markTicketReady = () => dispatch({ type: 'MARK_TICKET_READY' });

  const clearTicketReady = () => dispatch({ type: 'CLEAR_TICKET_READY' });

  const reset = () => dispatch({ type: 'RESET' });

  return (
    <ReservationContext.Provider value={{ state, selectScreening, toggleSeat, clearSeats, markTicketReady, clearTicketReady, reset }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation(): ReservationContextValue {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return ctx;
}
