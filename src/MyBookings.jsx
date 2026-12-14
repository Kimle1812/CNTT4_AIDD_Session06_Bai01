import {useEffect, useState} from 'react';
import {toDisplayDate} from './dates.js';

export default function MyBookings({refreshKey}) {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = async (signal) => {
    const response = await fetch('/api/bookings?owner=Nam', {signal});
    if (!response.ok) throw new Error('Không tải được lịch đã đặt.');
    setBookings(await response.json());
  };

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal)
      .then(() => setError(''))
      .catch((loadError) => {
        if (loadError.name !== 'AbortError') setError(loadError.message);
      });
    return () => controller.abort();
  }, [refreshKey]);

  const cancel = async (booking) => {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch “${booking.title}” không?`)) return;
    try {
      const response = await fetch(`/api/bookings/${booking.id}`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không thể hủy lịch.');
      await load();
      setMessage('Lịch đã được hủy.');
      setError('');
    } catch (cancelError) {
      setError(cancelError.message);
    }
  };

  return (
    <section aria-labelledby="bookings-heading">
      <h1 id="bookings-heading">Lịch của tôi</h1>
      {message && <p className="notice success" role="status">{message}</p>}
      {error && <p className="notice error" role="alert">{error}</p>}
      {bookings.length === 0 && !error
        ? <p>Bạn chưa có lịch đặt phòng nào.</p>
        : (
          <div className="card-grid">
            {bookings.map((booking) => (
              <article className="card booking-card" key={booking.id}>
                <h2>{booking.title}</h2>
                <p>{booking.roomName}</p>
                <p>{toDisplayDate(booking.date)} · {booking.startTime}–{booking.endTime}</p>
                <p>
                  <span className={`status-badge ${booking.status === 'cancelled' ? 'cancelled' : 'booked'}`}>
                    {booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </p>
                {booking.status === 'booked' && (
                  <button className="secondary-button" onClick={() => cancel(booking)}>Hủy lịch</button>
                )}
              </article>
            ))}
          </div>
        )}
    </section>
  );
}
