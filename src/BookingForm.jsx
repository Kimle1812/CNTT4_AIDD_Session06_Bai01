import {useEffect, useState} from 'react';
import {toDisplayDate, toIsoDate} from './dates.js';

export default function BookingForm({roomId, date, onBooked}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: roomId || '1',
    owner: 'Nam',
    title: '',
    date: date || '2026-12-14',
    startTime: '09:00',
    endTime: '10:00',
  });
  const [dateText, setDateText] = useState(toDisplayDate(date || '2026-12-14'));
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng.');
        return response.json();
      })
      .then(setRooms)
      .catch((error) => setMessage(error.message));
  }, []);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không thể đặt phòng.');
      setMessage('Đã đặt phòng thành công.');
      onBooked();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section aria-labelledby="booking-heading">
      <h1 id="booking-heading">Đặt phòng</h1>
      <form className="booking-form" onSubmit={submit}>
        <label>Phòng
          <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select>
        </label>
        <label>Nội dung
          <input required {...field('title')} />
        </label>
        <label>Ngày
          <input
            required
            inputMode="numeric"
            maxLength={10}
            pattern="\d{2}/\d{2}/\d{4}"
            placeholder="dd/mm/yyyy"
            value={dateText}
            onChange={(event) => {
              const value = event.target.value;
              const isoDate = toIsoDate(value);
              setDateText(value);
              if (isoDate) {
                setForm({...form, date: isoDate});
                setMessage('');
              } else if (value.length === 10) {
                setMessage('Nhập ngày theo định dạng ngày/tháng/năm hợp lệ.');
              }
            }}
          />
        </label>
        <label>Từ
          <input required type="time" {...field('startTime')} />
        </label>
        <label>Đến
          <input required type="time" {...field('endTime')} />
        </label>
        <button className="primary-button">Đặt phòng</button>
        {message && <p className="notice" role="status">{message}</p>}
      </form>
    </section>
  );
}
