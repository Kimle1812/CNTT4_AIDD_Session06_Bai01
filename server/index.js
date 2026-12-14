import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const clauses = [];
    const values = [];
    if (url.searchParams.has('owner')) {
      clauses.push('bookings.owner = ?');
      values.push(url.searchParams.get('owner'));
    }
    if (url.searchParams.has('date')) {
      clauses.push('bookings.date = ?');
      values.push(url.searchParams.get('date'));
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    return send(response, 200, db.prepare(`
      SELECT bookings.id, bookings.room_id AS roomId, rooms.name AS roomName,
        bookings.owner, bookings.title, bookings.date,
        bookings.start_time AS startTime, bookings.end_time AS endTime, bookings.status
      FROM bookings JOIN rooms ON rooms.id = bookings.room_id ${where}
      ORDER BY bookings.date, bookings.start_time
    `).all(...values));
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return send(response, 400, {error: 'Dữ liệu đặt phòng không hợp lệ'});
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return send(response, 400, {error: 'Dữ liệu đặt phòng không hợp lệ'});
    }
    const {roomId, owner, title, date, startTime, endTime} = payload;
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE room_id = ? AND date = ? AND status = 'booked' AND start_time < ? AND end_time > ?")
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  const bookingId = url.pathname.match(/^\/api\/bookings\/(\d+)$/)?.[1];
  if (request.method === 'PATCH' && bookingId) {
    const booking = db.prepare('SELECT status FROM bookings WHERE id = ?').get(bookingId);
    if (!booking) return send(response, 404, {error: 'Không tìm thấy lịch đặt'});
    if (booking.status !== 'cancelled') {
      db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(bookingId);
    }
    return send(response, 200, {ok: true, status: 'cancelled'});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
