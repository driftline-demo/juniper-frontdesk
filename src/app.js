import { listBookings, cancelBooking } from './api.js';

const list = document.getElementById('bookings');
const error = document.getElementById('error');
const CANCELLATION_WINDOW_HOURS = 24;

function fmt(date) {
  return new Date(date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

function canCancel(booking, now = new Date()) {
  return (new Date(booking.start) - now) / 3600000 >= CANCELLATION_WINDOW_HOURS;
}

async function onCancel(booking) {
  error.textContent = '';
  const ok = window.confirm(`Cancel your booking of room ${booking.roomId} on ${fmt(booking.start)}? Your credits will be refunded.`);
  if (!ok) return;
  try {
    await cancelBooking(booking.id);
    await render();
  } catch (e) {
    error.textContent = e.message;
  }
}

export async function render() {
  list.innerHTML = '';
  try {
    const bookings = await listBookings();
    for (const b of bookings.filter((x) => !x.cancelled)) {
      const li = document.createElement('li');
      li.textContent = `Room ${b.roomId} — ${fmt(b.start)} → ${fmt(b.end)} `;
      if (canCancel(b)) {
        const button = document.createElement('button');
        button.textContent = 'Cancel';
        button.addEventListener('click', () => onCancel(b));
        li.appendChild(button);
      }
      list.appendChild(li);
    }
  } catch (e) {
    error.textContent = e.message;
  }
}

render();
