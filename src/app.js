import { listBookings } from './api.js';

const list = document.getElementById('bookings');
const error = document.getElementById('error');

function fmt(date) {
  return new Date(date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

export async function render() {
  list.innerHTML = '';
  try {
    const bookings = await listBookings();
    for (const b of bookings.filter((x) => !x.cancelled)) {
      const li = document.createElement('li');
      li.textContent = `Room ${b.roomId} — ${fmt(b.start)} → ${fmt(b.end)}`;
      list.appendChild(li);
    }
  } catch (e) {
    error.textContent = e.message;
  }
}

render();
