import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

function App() {
  const [page, setPage] = useState('rooms');
  const [roomId, setRoomId] = useState('1');
  const [bookingDate, setBookingDate] = useState('2026-12-14');
  const [refreshKey, setRefreshKey] = useState(0);

  const openBooking = (selectedRoom = '1', date = '2026-12-14') => {
    setRoomId(selectedRoom);
    setBookingDate(date);
    setPage('booking');
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#rooms" onClick={() => setPage('rooms')}>Đặt phòng họp</a>
        <nav aria-label="Điều hướng chính">
          <button className={page === 'booking' ? 'active' : ''} onClick={() => openBooking()}>
            Đặt phòng
          </button>
          <button className={page === 'rooms' ? 'active' : ''} onClick={() => setPage('rooms')}>
            Phòng họp
          </button>
          <button className={page === 'bookings' ? 'active' : ''} onClick={() => setPage('bookings')}>
            Lịch của tôi
          </button>
        </nav>
      </header>
      <main className="page-content">
        {page === 'rooms' && <Rooms onBook={openBooking} refreshKey={refreshKey} />}
        {page === 'booking' && (
          <BookingForm
            key={`${roomId}-${bookingDate}`}
            roomId={roomId}
            date={bookingDate}
            onBooked={() => setRefreshKey((key) => key + 1)}
          />
        )}
        {page === 'bookings' && <MyBookings refreshKey={refreshKey} />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
