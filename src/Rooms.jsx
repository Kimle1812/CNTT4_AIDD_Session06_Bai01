import {useEffect, useState} from 'react';
import {toDisplayDate, toIsoDate} from './dates.js';

const initialDate = '2026-12-14';

export default function Rooms({onBook, refreshKey}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [date, setDate] = useState(initialDate);
  const [dateText, setDateText] = useState(toDisplayDate(initialDate));
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const [roomResponse, bookingResponse] = await Promise.all([
          fetch('/api/rooms', {signal: controller.signal}),
          fetch(`/api/bookings?date=${date}`, {signal: controller.signal}),
        ]);
        if (!roomResponse.ok || !bookingResponse.ok) throw new Error('Không tải được thông tin phòng.');
        setRooms(await roomResponse.json());
        setBookings(await bookingResponse.json());
        setError('');
      } catch (loadError) {
        if (loadError.name !== 'AbortError') setError(loadError.message);
      }
    };
    load();
    return () => controller.abort();
  }, [date, refreshKey]);

  return (
    <section aria-labelledby="rooms-heading">
      <h1 id="rooms-heading">Phòng họp</h1>
      <label className="date-filter">
        Ngày xem
        <input
          aria-label="Ngày xem (dd/mm/yyyy)"
          inputMode="numeric"
          maxLength={10}
          placeholder="dd/mm/yyyy"
          value={dateText}
          onChange={(event) => {
            const value = event.target.value;
            const isoDate = toIsoDate(value);
            setDateText(value);
            if (isoDate) {
              setDate(isoDate);
              setError('');
            } else if (value.length === 10) {
              setError('Nhập ngày theo định dạng ngày/tháng/năm hợp lệ.');
            }
          }}
        />
      </label>
      {error && <p className="notice error" role="alert">{error}</p>}
      <div className="card-grid">
        {rooms.map((room) => {
          const reserved = bookings.filter((booking) => booking.roomId === room.id && booking.status === 'booked');
          return (
            <article className="card room-card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {reserved.length
                ? reserved.map((booking) => (
                  <p className="availability" key={booking.id}>
                    {booking.startTime}–{booking.endTime} đã đặt
                  </p>
                ))
                : <p className="availability">Còn trống cả ngày</p>}
              <button className="primary-button" onClick={() => onBook(String(room.id), date)}>
                Đặt phòng này
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
