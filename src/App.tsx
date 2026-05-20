import { createBrowserRouter, RouterProvider, Navigate, useRouteError } from 'react-router-dom';
import { ReservationProvider } from './context/ReservationContext';
import KioskLayout from './components/KioskLayout/KioskLayout';
import WelcomePage from './pages/Welcome/WelcomePage';
import OverviewPage from './pages/Overview/OverviewPage';
import SeatsPage from './pages/Seats/SeatsPage';
import ConfirmPage from './pages/Confirm/ConfirmPage';
import PaymentPage from './pages/Payment/PaymentPage';
import TicketPage from './pages/Ticket/TicketPage';

function RootErrorBoundary() {
  const error = useRouteError() as { status?: number; statusText?: string };
  if (error?.status === 404) {
    return <Navigate to="/" replace />;
  }
  return (
    <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Er is iets misgegaan</h1>
      <p>{error?.statusText ?? 'Onbekende fout'}</p>
      <a href="/">Terug naar start</a>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <KioskLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      { index: true,                  element: <WelcomePage /> },
      { path: 'overzicht',            element: <OverviewPage /> },
      { path: 'stoelen/:screeningId', element: <SeatsPage /> },
      { path: 'bevestiging',          element: <ConfirmPage /> },
      { path: 'betaling',             element: <PaymentPage /> },
      { path: 'ticket',               element: <TicketPage /> },
      { path: '*',                    element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return (
    <ReservationProvider>
      <RouterProvider router={router} />
    </ReservationProvider>
  );
}
